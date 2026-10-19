"use client";

import { useRef } from "react";
import { enterTrigger, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * Counts a stat up from 0 when it scrolls into view.
 * Only animates plain numbers like "2,500+" or "24"; placeholders like "[20XX]" render as-is.
 */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const match = value.match(/^(\D*)([\d,]+(?:\.\d+)?)(.*)$/);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el || !match || value.includes("[")) return;
      const [, prefix, num, suffix] = match;
      const target = parseFloat(num.replace(/,/g, ""));
      const decimals = num.includes(".") ? num.split(".")[1].length : 0;
      // Keep the source's style: "5,000+" counts with commas, a year like "2008" without.
      const useGrouping = num.includes(",");
      const format = (n: number) =>
        prefix +
        n.toLocaleString("en-US", {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
          useGrouping,
        }) +
        suffix;

      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const state = { n: 0 };
        el.textContent = format(0);
        gsap.to(state, {
          n: target,
          duration: 1.6,
          ease: "power2.out",
          onUpdate: () => {
            el.textContent = format(state.n);
          },
          scrollTrigger: enterTrigger(el, "top 90%"),
        });
        return () => {
          el.textContent = value;
        };
      });
    },
    { scope: ref, dependencies: [value] },
  );

  return (
    <span ref={ref} className={className}>
      {value}
    </span>
  );
}
