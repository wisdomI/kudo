import { z } from "zod";

export const websiteTypes = [
  "Business website",
  "E-commerce website",
  "Landing page",
  "Portfolio website",
  "Redesign",
  "Maintenance",
  "Not sure yet",
] as const;

export const budgetRanges = [
  "Starter — $80 or ₦80,000",
  "$80–$200 or ₦80,000–₦200,000",
  "$200–$500 or ₦200,000–₦500,000",
  "Above $500 or ₦500,000",
  "Help me decide",
] as const;

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Tell us your name.")
    .max(80, "That name is too long."),
  businessName: z
    .string()
    .trim()
    .min(2, "Tell us the business name.")
    .max(80, "That name is too long."),
  email: z
    .string()
    .trim()
    .max(120, "That email is too long.")
    .email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a phone or WhatsApp number.")
    .max(20, "That number is too long.")
    .regex(
      /^[0-9+\s()-]+$/,
      "Use digits, spaces, and a country code if you have one.",
    ),
  websiteType: z
    .string()
    .trim()
    .min(1, "Choose a website type.")
    .refine(
      (value) => (websiteTypes as readonly string[]).includes(value),
      "Choose a website type.",
    ),
  budget: z
    .string()
    .trim()
    .min(1, "Choose a budget range.")
    .refine(
      (value) => (budgetRanges as readonly string[]).includes(value),
      "Choose a budget range.",
    ),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little about the project — at least a sentence.")
    .max(2000, "Keep this under 2,000 characters."),
  faxNumber: z.string().max(200).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactResult = {
  ok: boolean;
  delivered: boolean;
  mode?: "development";
  message: string;
  fieldErrors?: Record<string, string[]>;
};
