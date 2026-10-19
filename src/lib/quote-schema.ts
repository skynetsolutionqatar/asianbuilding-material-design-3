import { z } from "zod";
import { customerTypes } from "@/content/site";

export const quoteSchema = z.object({
  name: z.string().trim().min(2, "Tell us your name."),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s()-]{8,}$/, "Enter a phone or WhatsApp number, e.g. +974 5555 1234."),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  customerType: z.enum(customerTypes, { message: "Choose what best describes you." }),
  materials: z.string().trim().min(5, "List at least one material and its quantity."),
});

export type QuoteField = keyof z.infer<typeof quoteSchema>;

export type QuoteState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<QuoteField, string[]>>;
      values?: Partial<Record<QuoteField, string>>;
    };
