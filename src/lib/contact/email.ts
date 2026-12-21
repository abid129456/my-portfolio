import nodemailer from "nodemailer";
import type { ContactMessageInput } from "./validation";

function createSmtpTransporter() {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const password = process.env.SMTP_PASSWORD;
  const receiver = process.env.CONTACT_RECEIVER_EMAIL;
  const port = Number(process.env.SMTP_PORT);

  if (!host || !user || !password || !receiver || !Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("SMTP configuration is incomplete.");
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass: password },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 10_000,
  });

  return { transporter, user, receiver };
}

export async function verifyContactSmtp() {
  await createSmtpTransporter().transporter.verify();
}

export function getSafeSmtpError(error: unknown) {
  const value = error && typeof error === "object" ? error as Record<string, unknown> : {};
  let message = error instanceof Error ? error.message : "Unknown SMTP error";
  const password = process.env.SMTP_PASSWORD;
  if (password) message = message.split(password).join("[redacted]");
  message = message.replace(/(authorization|password|pass)\s*[:=]\s*\S+/gi, "$1=[redacted]").slice(0, 300);
  return {
    code: typeof value.code === "string" ? value.code : undefined,
    command: typeof value.command === "string" ? value.command : undefined,
    responseCode: typeof value.responseCode === "number" ? value.responseCode : undefined,
    message,
  };
}

export async function sendContactNotification(input: ContactMessageInput, messageId: string) {
  const { transporter, user, receiver } = createSmtpTransporter();
  await transporter.sendMail({
    from: user,
    to: receiver,
    replyTo: input.email,
    subject: "Portfolio contact",
    text: [
      `Name: ${input.name}`,
      `Email: ${input.email}`,
      "",
      input.message,
      "",
      `Message ID: ${messageId}`,
    ].join("\n"),
  });
}
