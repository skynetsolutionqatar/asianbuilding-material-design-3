"use server";

import { z } from "zod";
import { contact } from "@/content/site";
import { quoteSchema, type QuoteField, type QuoteState } from "@/lib/quote-schema";

const FIELDS: QuoteField[] = ["name", "phone", "company", "customerType", "materials"];

export async function submitQuote(_prev: QuoteState, formData: FormData): Promise<QuoteState> {
  // Honeypot: bots fill hidden fields. Pretend it worked.
  if (String(formData.get("website") ?? "").length > 0) return { status: "success" };

  const values = Object.fromEntries(FIELDS.map((f) => [f, String(formData.get(f) ?? "")])) as Record<
    QuoteField,
    string
  >;

  const parsed = quoteSchema.safeParse(values);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values,
    };
  }

  const q = parsed.data;
  const text = [
    `Name: ${q.name}`,
    `Phone / WhatsApp: ${q.phone}`,
    `Company: ${q.company || "—"}`,
    `Customer type: ${q.customerType}`,
    "",
    "Materials & quantities:",
    q.materials,
  ].join("\n");

  // Email goes out through Resend's REST API once these are set (see .env.example).
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.QUOTE_TO_EMAIL;
  const from = process.env.QUOTE_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[quote] Email not configured — request logged instead:\n" + text);
      return { status: "success" };
    }
    console.error("[quote] RESEND_API_KEY, QUOTE_TO_EMAIL or QUOTE_FROM_EMAIL is missing.");
    return failed(values);
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, subject: `Quote request — ${q.name} (${q.customerType})`, text }),
    });
    if (!res.ok) {
      console.error("[quote] Resend error:", res.status, await res.text());
      return failed(values);
    }
  } catch (err) {
    console.error("[quote] Send failed:", err);
    return failed(values);
  }

  return { status: "success" };
}

function failed(values: Record<QuoteField, string>): QuoteState {
  return {
    status: "error",
    message: `We couldn't send your list just now. Please call or WhatsApp us on ${contact.phone}.`,
    values,
  };
}
