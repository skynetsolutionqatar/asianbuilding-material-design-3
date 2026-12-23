"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { useRef } from "react";
import { CountUp } from "@/components/motion/CountUp";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const tile = "flex flex-col justify-between rounded-xl p-7 sm:p-9 min-h-[240px]";

/** "03 — Why SkyBuild": the bento from V3. Tiles settle in from a slight scale. */
export function WhyUs() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from("[data-tile]", {
          y: 48,
          scale: 0.96,
          autoAlpha: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: { each: 0.08, from: "start" },
          clearProps: "transform,opacity,visibility",
          scrollTrigger: { trigger: "[data-bento]", start: "top 78%", once: true },
        });
        gsap.fromTo(
          "[data-tile-photo] img",
          { scale: 1.15 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: { trigger: "[data-bento]", start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="why" className="sec bg-surface-alt">
      <div className="wrap flex flex-col gap-12">
        <SectionHead
          label="03 — Why SkyBuild"
          title={
            <>
              Four reasons the trade
              <br className="max-sm:hidden" /> keeps coming back.
            </>
          }
        />

        <div
          data-bento
          className="grid grid-flow-dense auto-rows-[minmax(260px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div data-tile className={`${tile} bg-surface-brand text-on-brand sm:col-span-2`}>
            <span className="label">Genuine products</span>
            <div className="flex flex-col gap-2.5">
              <span className="text-heading-l font-medium">Traceable to the manufacturer.</span>
              <span className="max-w-[460px] text-body text-on-brand-muted">
                Bought direct or through authorised distributors, with data sheets and certificates for your
                approvals.
              </span>
            </div>
          </div>

          <div data-tile data-tile-photo className="relative min-h-[240px] overflow-hidden rounded-xl">
            <Image
              src={asset("/images/product-cement.jpg")}
              alt="Pallet of Portland cement bags, shrink-wrapped and ready to load"
              fill
              sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>

          <div data-tile className={`${tile} bg-surface-deep text-on-deep`}>
            <span className="label text-on-deep-muted">Ready stock</span>
            <div className="flex flex-col gap-1.5">
              <span className="text-stat font-medium text-brand">
                <CountUp value="3,500" />+
              </span>
              <span className="text-body text-on-deep-muted">items held in our Doha warehouse.</span>
            </div>
          </div>

          <div data-tile className={`${tile} border border-line-strong bg-surface`}>
            <span className="label text-brand-text">Trade pricing</span>
            <span className="text-heading font-medium">Wholesale rates by the pallet or truckload.</span>
          </div>

          <div
            data-tile
            className={`${tile} flex-row! flex-wrap items-end! gap-6 bg-surface-tint sm:col-span-2`}
          >
            <div className="flex max-w-[420px] flex-col gap-2.5">
              <span className="label text-brand-text">Trade accounts</span>
              <span className="text-heading-l font-medium">Credit terms for registered companies.</span>
            </div>
            <Button href="#quote" variant="dark" arrow>
              Apply for an account
            </Button>
          </div>

          <div data-tile className={`${tile} bg-surface-deep text-on-deep`}>
            <span className="label text-brand">Fast delivery</span>
            <div className="flex flex-col gap-2.5">
              <span className="text-heading font-medium">Same-day dispatch in Doha.</span>
              <span className="text-body text-on-deep-muted">Delivered to your site anywhere in Qatar.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
