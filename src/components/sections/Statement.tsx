"use client";

import { useRef } from "react";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

// [text, highlighted?]
const parts: Array<[string, boolean]> = [
  ["We are a Qatar trading house for building materials. We buy direct from", false],
  ["trusted manufacturers,", true],
  ["hold", false],
  ["deep stock in Doha,", true],
  ["and sell at", false],
  ["fair trade prices", true],
  ["— to contractors, resellers and homeowners alike.", false],
];

/** "01 — Who we are". Words darken as you read down the page; markers draw in. */
export function Statement() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: "[data-statement]", start: "top 80%", end: "bottom 45%", scrub: 0.6 },
        });
        tl.from("[data-word]", { opacity: 0.16, stagger: 0.05, ease: "none", duration: 0.3 });
        gsap.utils.toArray<HTMLElement>("[data-mark]").forEach((m) => {
          const words = m.querySelectorAll("[data-word]");
          tl.fromTo(m, { "--hl": "0%" }, { "--hl": "100%", ease: "none", duration: words.length * 0.05 }, `<-${0.05}`);
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} className="sec pb-[72px]">
      <div className="wrap flex flex-wrap gap-x-16 gap-y-8">
        <span className="label flex-[0_0_200px] pt-3.5 text-brand-text">01 — Who we are</span>
        <p data-statement className="m-0 flex-[1_1_640px] text-statement font-normal">
          {parts.map(([text, mark], i) => {
            const words = text.split(" ").map((w, j) => (
              <span key={j} data-word>
                {w}
                {j < text.split(" ").length - 1 ? " " : ""}
              </span>
            ));
            return (
              <span key={i}>
                {mark ? (
                  <span data-mark className="marker box-decoration-clone">
                    {words}
                  </span>
                ) : (
                  words
                )}
                {i < parts.length - 1 ? " " : ""}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
