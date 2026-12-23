"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { useRef } from "react";
import { SectionHead } from "@/components/ui/SectionHead";
import { supplyModes, supplyPhotos } from "@/content/site";
import { cn } from "@/lib/cn";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/** "04 — How we supply": A/B/C columns, then three photos that wipe open. */
export function Supply() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-col]", {
          y: 32,
          autoAlpha: 0,
          duration: 1,
          ease: "expo.out",
          stagger: 0.12,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: "[data-cols]", start: "top 80%", once: true },
        });
        gsap.from("[data-letter]", {
          yPercent: 100,
          duration: 1,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: "[data-cols]", start: "top 80%", once: true },
        });
        gsap.fromTo(
          "[data-sphoto]",
          { clipPath: "inset(0 0 100% 0 round 20px)" },
          {
            clipPath: "inset(0 0 0% 0 round 20px)",
            duration: 1.3,
            ease: "expo.out",
            stagger: 0.12,
            scrollTrigger: { trigger: "[data-photos]", start: "top 85%", once: true },
          },
        );
        gsap.utils.toArray<HTMLElement>("[data-sphoto] img").forEach((img, i) => {
          gsap.fromTo(
            img,
            { yPercent: -6 - i * 2 },
            {
              yPercent: 6 + i * 2,
              ease: "none",
              scrollTrigger: { trigger: "[data-photos]", start: "top bottom", end: "bottom top", scrub: true },
            },
          );
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="supply" className="sec">
      <div className="wrap flex flex-col gap-14">
        <SectionHead
          label="04 — How we supply"
          title={
            <>
              However you buy,
              <br /> we&rsquo;re set up for it.
            </>
          }
        />

        <div data-cols className="grid grid-cols-1 border-t-2 border-ink md:grid-cols-3">
          {supplyModes.map((m, i) => (
            <div
              key={m.letter}
              data-col
              className={cn(
                "flex flex-col gap-4 pt-9 pb-2 max-md:border-b max-md:border-line-strong max-md:pb-9",
                i === 0 && "md:pr-8",
                i === 1 && "md:border-l md:border-line-strong md:px-8",
                i === 2 && "md:border-l md:border-line-strong md:pl-8",
              )}
            >
              <span className="block overflow-hidden">
                <span data-letter aria-hidden className="block text-stat leading-[0.95] font-medium text-brand">
                  {m.letter}
                </span>
              </span>
              <h3 className="m-0 text-heading font-medium">{m.title}</h3>
              <p className="m-0 max-w-[36ch] text-body text-ink-muted">{m.text}</p>
            </div>
          ))}
        </div>

        <div data-photos className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {supplyPhotos.map((p) => (
            <div key={p.src} data-sphoto className="relative h-[260px] overflow-hidden rounded-lg">
              <Image
                src={asset(p.src)}
                alt={p.alt}
                fill
                sizes="(min-width: 640px) 33vw, 100vw"
                className="scale-[1.18] object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
