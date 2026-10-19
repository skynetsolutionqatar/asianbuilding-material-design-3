"use client";

import { Fragment, useRef } from "react";
import { tickerItems } from "@/content/site";
import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap";

function Row({ hidden }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10" aria-hidden={hidden || undefined}>
      {tickerItems.map((t) => (
        <Fragment key={t}>
          <span>{t}</span>
          <span aria-hidden className="size-2.5 shrink-0 rounded-pill bg-brand" />
        </Fragment>
      ))}
    </div>
  );
}

/** Category marquee. Drifts on its own and speeds up with scroll velocity. */
export function Ticker() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const loop = gsap.to("[data-track]", { xPercent: -50, ease: "none", duration: 40, repeat: -1 });
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => {
            const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 600, 5);
            gsap.to(loop, { timeScale: boost, duration: 0.2, overwrite: true });
            gsap.to(loop, { timeScale: 1, duration: 1.2, delay: 0.2, ease: "power2.out" });
          },
        });
        return () => st.kill();
      });
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      role="region"
      aria-label="Product categories"
      className="overflow-hidden border-t border-white/10 bg-surface-deep py-[22px] text-heading font-medium text-on-deep"
    >
      <div data-track className="flex w-max whitespace-nowrap">
        <Row />
        <Row hidden />
      </div>
    </div>
  );
}
