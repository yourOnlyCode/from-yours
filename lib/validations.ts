import { z } from "zod";

export const cardIntents = ["congratulations", "get-well", "thank-you", "postcard"] as const;

export const createCardSchema = z.object({
  recipientName: z.string().min(1, "Recipient name is required"),
  recipientEmail: z.string().email("Valid email is required"),
  intent: z.enum(cardIntents),
  template: z.string().min(1, "Template is required"),
  message: z.string().optional(),
  mediaUrls: z.array(z.string().url()).optional(),
});

export const magicLinkSchema = z.object({
  email: z.string().email("Valid email is required"),
});

export type CreateCardInput = z.infer<typeof createCardSchema>;
export type MagicLinkInput = z.infer<typeof magicLinkSchema>;
