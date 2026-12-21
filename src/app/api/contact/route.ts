import { createContactPostHandler } from "@/lib/contact/handler";
import { getSafeSmtpError, sendContactNotification } from "@/lib/contact/email";
import { checkContactRateLimit } from "@/lib/contact/rate-limit";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export const POST = createContactPostHandler({
  rateLimit: checkContactRateLimit,
  save: async (input) => prisma.contactMessage.create({ data: { ...input, subject: "Portfolio contact" }, select: { id: true } }),
  notify: sendContactNotification,
  logNotificationFailure: (messageId, error) => console.error("Contact notification delivery failed", { messageId, ...getSafeSmtpError(error) }),
});
