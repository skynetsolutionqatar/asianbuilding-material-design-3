"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { useRef } from "react";
import { contact } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const columns = [
  {
    title: "Products",
    links: [
      ["Cement & concrete", "#index"],
      ["Steel & metal", "#index"],
      ["Tiles & finishing", "#index"],
      ["Plumbing & electrical", "#index"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Why SkyBuild", "#why"],
      ["Trade & projects", "#supply"],
      ["Brands", "#brands"],
      ["Visit us", "#visit"],
    ],
  },
];

/** Charcoal footer; the giant "SkyBuild" wordmark rises out of the floor as you arrive. */
export function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 25%", scrub: 0.8 },
        });
        tl.from("[data-word]", { yPercent: 55, ease: "none" }).from(
          "[data-dot]",
          { scale: 0, svgOrigin: "980 156", ease: "back.out(2)" },
          0.4,
        );
      });
    },
    { scope: root },
  );

  return (
    <footer ref={root} className="overflow-hidden bg-surface-deep text-body text-on-deep-muted">
      <div aria-hidden className="overflow-hidden px-6 pt-12">
        <svg viewBox="0 0 1000 236" className="block h-auto w-full overflow-visible">
          <text
            data-word
            x="0"
            y="176"
            textLength="960"
            lengthAdjust="spacingAndGlyphs"
            className="fill-surface-deep-2 font-sans text-[225px] font-medium"
          >
            SkyBuild
          </text>
          <circle data-dot cx="980" cy="156" r="20" className="fill-brand" />
        </svg>
      </div>

      <div className="wrap flex flex-col gap-14 pt-14 pb-8">
        <div className="flex flex-wrap gap-10">
          <div className="flex flex-[1.5_1_280px] flex-col gap-4">
            <Image
              src={asset("/brand/skybuild-logo-white.svg")}
              alt="SkyBuild"
              width={331}
              height={78}
              className="h-14 w-auto self-start"
            />
            <span className="max-w-[320px]">
              Importers, wholesalers and retailers of construction, finishing and MEP materials in Qatar.
            </span>
            <span lang="ar" dir="rtl" className="self-start font-arabic text-on-deep">
              سكاي بيلد
            </span>
          </div>

          {columns.map((c) => (
            <nav key={c.title} aria-label={c.title} className="flex flex-[1_1_150px] flex-col gap-2.5">
              <span className="label mb-1.5 text-brand">{c.title}</span>
              {c.links.map(([label, href]) => (
                <a key={label} href={href} className="self-start text-on-deep transition-colors hover:text-brand-text-inverse">
                  {label}
                </a>
              ))}
            </nav>
          ))}

          <div className="flex flex-[1_1_200px] flex-col gap-2.5">
            <span className="label mb-1.5 text-brand">Contact</span>
            <a href={contact.phoneHref} className="self-start text-on-deep hover:text-brand-text-inverse">
              {contact.phone}
            </a>
            <a href={contact.emailHref} className="self-start text-on-deep hover:text-brand-text-inverse">
              {contact.email}
            </a>
            <span className="text-on-deep">{contact.address}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line-deep pt-6 text-caption text-on-deep-subtle">
          <span>© 2026 SkyBuild. CR No. {contact.cr}</span>
          <span className="flex gap-5">
            {["Facebook", "Instagram", "LinkedIn"].map((s) => (
              <a key={s} href="#" className="text-on-deep-muted hover:text-brand-text-inverse">
                {s}
              </a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
