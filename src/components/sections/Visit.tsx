"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { useRef } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { contact, visitRows } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** "06 — Visit us": arched showroom photo beside the details table. */
export function Visit() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          "[data-arch]",
          { clipPath: "inset(18% 18% 0% 0% round 0 240px 0 0)" },
          {
            clipPath: "inset(0% 0% 0% 0% round 0 240px 0 0)",
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top 85%", end: "center 55%", scrub: 0.6 },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="visit" className="sec">
      <div className="wrap flex flex-wrap items-stretch gap-12">
        <div
          data-arch
          className="relative min-h-[360px] flex-[1.2_1_480px] overflow-hidden rounded-tr-[160px] sm:min-h-[480px] sm:rounded-tr-[240px]"
        >
          <Image
            src={asset("/images/about-2.jpg")}
            alt="SkyBuild showroom with large-format porcelain slabs on display racks"
            fill
            sizes="(min-width: 1024px) 600px, 100vw"
            className="object-cover"
          />
        </div>

        <Reveal className="flex flex-[1_1_380px] flex-col justify-center gap-7">
          <span className="label text-brand-text">06 — Visit us</span>
          <h2 className="m-0 text-display-l font-medium">
            See it. Check it.
            <br /> Take it today.
          </h2>
          <dl className="m-0 flex flex-col border-t-2 border-ink">
            {visitRows.map((r) => (
              <div key={r.label} className="flex justify-between gap-5 border-b border-line-strong py-[18px]">
                <dt className="font-medium">{r.label}</dt>
                <dd className="m-0 text-right text-ink-muted">
                  {r.href ? (
                    <a href={r.href} className="text-brand-text hover:text-brand-text-hover">
                      {r.value}
                    </a>
                  ) : (
                    r.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
          <div>
            <Button href={contact.mapsHref} target="_blank" rel="noopener" variant="dark" size="lg" arrow>
              Get directions
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
