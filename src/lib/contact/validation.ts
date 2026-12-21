import { z } from "zod";

export const contactMessageSchema = z.object({
  name: z.string().trim().min(2, "Enter at least 2 characters.").max(80, "Keep your name under 80 characters."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  message: z.string().trim().min(10, "Enter at least 10 characters.").max(3000, "Keep your message under 3000 characters."),
}).strict();

export type ContactMessageInput = z.infer<typeof contactMessageSchema>;
