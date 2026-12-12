import { z } from "zod";

/** Shared by the form (instant feedback) and the server (the check that actually counts). */
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Please enter a valid email").max(255, "Email is too long"),
  subject: z
    .string()
    .trim()
    .max(150, "Subject is too long")
    .optional()
    .transform((v) => (v ? v : undefined)),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(2000, "Message is too long"),
  // Hidden "website" field: people never see it, spam bots fill it in.
  website: z.string().max(0).optional(),
});

export type ContactInput = z.input<typeof contactSchema>;
