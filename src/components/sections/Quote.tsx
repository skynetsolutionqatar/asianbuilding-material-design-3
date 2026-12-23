"use client";

import { useActionState, useRef } from "react";
import { submitQuote } from "@/app/actions/quote";
import { TowerMark, ArrowUpRight, Check, WhatsApp } from "@/components/icons";
import { Reveal } from "@/components/motion/Reveal";
import { contact, customerTypes } from "@/content/site";
import type { QuoteField, QuoteState } from "@/lib/quote-schema";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const field =
  "h-14 w-full rounded-none border-0 border-b-2 border-ink bg-transparent px-0.5 text-body font-normal tracking-normal normal-case text-ink placeholder:text-on-brand-muted focus:border-white focus:outline-none aria-invalid:border-[#7a1c0c]";
const labelCls = "flex flex-col gap-1 text-label font-medium tracking-[.1em] uppercase";

/** "07 — Price quote": orange band with the underline form. */
export function Quote() {
  const root = useRef<HTMLElement>(null);
  const [state, action, pending] = useActionState<QuoteState, FormData>(submitQuote, { status: "idle" });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-arch-mark]",
          { yPercent: 10, rotate: -4 },
          {
            yPercent: -12,
            rotate: 2,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  const err = (f: QuoteField) => (state.status === "error" ? state.fieldErrors?.[f]?.[0] : undefined);
  const val = (f: QuoteField) => (state.status === "error" ? state.values?.[f] : undefined);
  const describe = (f: QuoteField) => (err(f) ? `${f}-error` : undefined);

  return (
    <section ref={root} id="quote" className="relative overflow-hidden bg-surface-brand text-on-brand">
      <TowerMark
        data-arch-mark
        className="pointer-events-none absolute -top-10 -right-16 h-[504px] w-[420px] text-ink opacity-[.16]"
      />
      <div className="wrap relative flex flex-wrap gap-14 py-20 sm:py-28">
        <Reveal className="flex flex-[1_1_420px] flex-col gap-6">
          <span className="label">07 — Price quote</span>
          <h2 className="m-0 text-display-l font-medium">
            Send us
            <br /> your list.
          </h2>
          <p className="m-0 max-w-[420px] text-lead text-on-brand-muted">
            We&rsquo;ll reply with itemised prices, stock status and a delivery date — usually within 4 working hours.
          </p>
          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noopener"
            className="inline-flex h-[52px] items-center gap-2.5 self-start rounded-sm border-2 border-ink px-6 font-medium transition-colors hover:bg-ink hover:text-on-action"
          >
            <WhatsApp />
            Or WhatsApp {contact.whatsapp}
          </a>
        </Reveal>

        <div className="min-w-0 flex-[1.2_1_520px]" aria-live="polite">
          {state.status === "success" ? (
            <div className="flex h-full flex-col justify-center gap-5 rounded-lg bg-surface-deep p-9 text-on-deep">
              <span className="grid size-12 place-items-center rounded-pill bg-brand text-on-brand">
                <Check size={22} strokeWidth={2.2} />
              </span>
              <h3 className="m-0 text-heading-l font-medium">Thanks — your list is with our sales team.</h3>
              <p className="m-0 text-body text-on-deep-muted">
                We&rsquo;ll call or WhatsApp you with prices and a delivery date. Need it faster? Call{" "}
                <a href={contact.phoneHref} className="text-brand-text-inverse underline underline-offset-4">
                  {contact.phone}
                </a>
                .
              </p>
            </div>
          ) : (
            <form action={action} noValidate className="grid grid-cols-1 content-start gap-x-8 gap-y-7 sm:grid-cols-2">
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

              <label className={labelCls}>
                Name
                <input
                  name="name"
                  autoComplete="name"
                  placeholder="Your name"
                  defaultValue={val("name")}
                  aria-invalid={!!err("name") || undefined}
                  aria-describedby={describe("name")}
                  className={field}
                />
                <FieldError id="name-error" msg={err("name")} />
              </label>

              <label className={labelCls}>
                Phone / WhatsApp
                <input
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+974"
                  defaultValue={val("phone")}
                  aria-invalid={!!err("phone") || undefined}
                  aria-describedby={describe("phone")}
                  className={field}
                />
                <FieldError id="phone-error" msg={err("phone")} />
              </label>

              <label className={labelCls}>
                Company
                <input
                  name="company"
                  autoComplete="organization"
                  placeholder="Optional"
                  defaultValue={val("company")}
                  className={field}
                />
              </label>

              <label className={labelCls}>
                I am a
                <select
                  name="customerType"
                  defaultValue={val("customerType") || customerTypes[0]}
                  className={cn(field, "cursor-pointer")}
                >
                  {customerTypes.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>

              <label className={cn(labelCls, "sm:col-span-2")}>
                Materials &amp; quantities
                <textarea
                  name="materials"
                  rows={3}
                  placeholder="e.g. 200 bags OPC cement, 60 m² porcelain 60×60, 50 lengths UPVC 110 mm"
                  defaultValue={val("materials")}
                  aria-invalid={!!err("materials") || undefined}
                  aria-describedby={describe("materials")}
                  data-lenis-prevent
                  className={cn(field, "h-auto resize-y pt-3.5")}
                />
                <FieldError id="materials-error" msg={err("materials")} />
              </label>

              <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
                <button
                  type="submit"
                  disabled={pending}
                  className="group inline-flex h-16 cursor-pointer items-center gap-3 rounded-sm bg-action px-9 text-lead font-medium text-on-action transition-colors hover:bg-surface-deep-2 disabled:cursor-wait disabled:opacity-70"
                >
                  {pending ? "Sending…" : "Get my quote"}
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
                {state.status === "error" && (
                  <p role="alert" className="m-0 text-body font-medium">
                    {state.message}
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function FieldError({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <span id={id} className="text-caption font-medium tracking-normal normal-case text-[#5c1508]">
      {msg}
    </span>
  );
}
