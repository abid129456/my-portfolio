import { describe, expect, it, vi } from "vitest";
import { createContactPostHandler } from "../src/lib/contact/handler";

const validPayload = {
  name: "Jane Smith",
  email: "jane@example.com",
  message: "I would like to talk about a website project.",
};

function makeRequest(body: unknown, ip = "198.51.100.10") {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json", "x-real-ip": ip },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

function makeHandler(overrides: Partial<Parameters<typeof createContactPostHandler>[0]> = {}) {
  const save = vi.fn(async () => ({ id: "message-id" }));
  const notify = vi.fn(async () => undefined);
  const rateLimit = vi.fn(() => null);
  const logNotificationFailure = vi.fn();
  const dependencies = { save, notify, rateLimit, logNotificationFailure, ...overrides };
  const handler = createContactPostHandler(dependencies);
  return {
    handler,
    save: dependencies.save,
    notify: dependencies.notify,
    rateLimit: dependencies.rateLimit,
    logNotificationFailure: dependencies.logNotificationFailure,
  };
}

describe("POST /api/contact handler", () => {
  it("saves a valid contact and sends a notification", async () => {
    const { handler, save, notify } = makeHandler();
    const response = await handler(makeRequest(validPayload));

    expect(response.status).toBe(201);
    expect(await response.json()).toMatchObject({ ok: true, data: { saved: true, notificationSent: true } });
    expect(save).toHaveBeenCalledWith(validPayload);
    expect(notify).toHaveBeenCalledWith(validPayload, "message-id");
  });

  it("returns field validation errors for an invalid email", async () => {
    const { handler, save } = makeHandler();
    const response = await handler(makeRequest({ ...validPayload, email: "not-an-email" }));

    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ ok: false, error: { code: "VALIDATION_ERROR", fields: { email: expect.any(Array) } } });
    expect(save).not.toHaveBeenCalled();
  });

  it("rejects missing required fields", async () => {
    const { handler, save } = makeHandler();
    const response = await handler(makeRequest({ email: validPayload.email }));

    expect(response.status).toBe(400);
    const result = await response.json();
    expect(result.error.fields).toHaveProperty("name");
    expect(save).not.toHaveBeenCalled();
  });

  it("rejects an invalid JSON request body", async () => {
    const { handler, save } = makeHandler();
    const response = await handler(makeRequest("{bad json"));

    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({ ok: false, error: { code: "INVALID_JSON" } });
    expect(save).not.toHaveBeenCalled();
  });

  it("returns a safe service error when database saving fails", async () => {
    const { handler, save, notify } = makeHandler({ save: vi.fn(async () => { throw new Error("private database detail"); }) });
    const response = await handler(makeRequest(validPayload));

    expect(response.status).toBe(503);
    expect(await response.text()).not.toContain("private database detail");
    expect(notify).not.toHaveBeenCalled();
    expect(save).toHaveBeenCalledOnce();
  });

  it("keeps a saved message and returns 202 when email delivery fails", async () => {
    const { handler, save, notify, logNotificationFailure } = makeHandler({ notify: vi.fn(async () => { throw new Error("private SMTP detail"); }) });
    const response = await handler(makeRequest(validPayload));

    expect(response.status).toBe(202);
    expect(await response.json()).toMatchObject({ ok: true, data: { saved: true, notificationSent: false } });
    expect(save).toHaveBeenCalledOnce();
    expect(notify).toHaveBeenCalledOnce();
    expect(logNotificationFailure).toHaveBeenCalledWith("message-id");
  });

  it("rejects requests after the rate limit is reached", async () => {
    const { handler, save, rateLimit } = makeHandler({ rateLimit: vi.fn(() => 45) });
    const response = await handler(makeRequest(validPayload));

    expect(response.status).toBe(429);
    expect(response.headers.get("retry-after")).toBe("45");
    expect(await response.json()).toMatchObject({ ok: false, error: { code: "RATE_LIMITED" } });
    expect(rateLimit).toHaveBeenCalledOnce();
    expect(save).not.toHaveBeenCalled();
  });

  it("rejects oversized request bodies", async () => {
    const { handler, save } = makeHandler();
    const response = await handler(new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "content-type": "application/json", "content-length": "9000" },
      body: JSON.stringify(validPayload),
    }));

    expect(response.status).toBe(413);
    expect(save).not.toHaveBeenCalled();
  });
});
