import { createHash } from "node:crypto";
import { contactMessageSchema, type ContactMessageInput } from "./validation";

const MAX_BODY_BYTES = 8 * 1024;
type SaveContact = (input: ContactMessageInput) => Promise<{ id: string }>;
type NotifyContact = (input: ContactMessageInput, messageId: string) => Promise<void>;
type RateLimit = (key: string) => number | null;
export type NotificationFailure = { code?: string; command?: string; responseCode?: number; message: string };

type ContactHandlerDependencies = {
  save: SaveContact;
  notify: NotifyContact;
  rateLimit: RateLimit;
  logNotificationFailure?: (messageId: string, error: unknown) => void;
};

function json(body: Record<string, unknown>, status: number, headers?: HeadersInit) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });
}

async function readLimitedBody(request: Request): Promise<string | null> {
  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const body = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    body.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(body);
}

function getClientKey(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const address = request.headers.get("x-real-ip")?.trim() || forwardedFor || "unknown";
  return createHash("sha256").update(address).digest("hex");
}

export function createContactPostHandler(deps: ContactHandlerDependencies) {
  return async function POST(request: Request): Promise<Response> {
    const retryAfter = deps.rateLimit(getClientKey(request));
    if (retryAfter !== null) {
      return json({ ok: false, error: { code: "RATE_LIMITED", message: "Please wait before sending another message." } }, 429, { "Retry-After": String(retryAfter) });
    }

    const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
    if (contentType !== "application/json") {
      return json({ ok: false, error: { code: "UNSUPPORTED_MEDIA_TYPE", message: "Send the message as JSON." } }, 415);
    }

    let rawBody: string | null;
    try {
      rawBody = await readLimitedBody(request);
    } catch {
      return json({ ok: false, error: { code: "INVALID_BODY", message: "The request body is not valid UTF-8." } }, 400);
    }
    if (rawBody === null) {
      return json({ ok: false, error: { code: "BODY_TOO_LARGE", message: "The request body exceeds the 8 KB limit." } }, 413);
    }

    let payload: unknown;
    try {
      payload = JSON.parse(rawBody);
    } catch {
      return json({ ok: false, error: { code: "INVALID_JSON", message: "Send a valid JSON request body." } }, 400);
    }

    const parsed = contactMessageSchema.safeParse(payload);
    if (!parsed.success) {
      const fields = parsed.error.flatten().fieldErrors;
      return json({ ok: false, error: { code: "VALIDATION_ERROR", message: "Check the highlighted fields and try again.", fields } }, 400);
    }

    let saved: { id: string };
    try {
      saved = await deps.save(parsed.data);
    } catch {
      return json({ ok: false, error: { code: "SAVE_FAILED", message: "Your message could not be saved right now. Please try again shortly." } }, 503);
    }

    try {
      await deps.notify(parsed.data, saved.id);
      return json({ ok: true, data: { saved: true, notificationSent: true } }, 201);
    } catch (error) {
      deps.logNotificationFailure?.(saved.id, error);
      return json({ ok: true, data: { saved: true, notificationSent: false }, message: "Your message was saved, but the email notification could not be sent." }, 202);
    }
  };
}
