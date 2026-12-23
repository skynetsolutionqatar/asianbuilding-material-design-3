"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { useRef } from "react";
import { Check } from "@/components/icons";
import { CountUp } from "@/components/motion/CountUp";
import { Button } from "@/components/ui/Button";
import { brands, hero } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * V3 corporate hero. The page's one authored entrance: the headline rises
 * line by line, the photo unmasks from the orange block, then the stat card
 * and dispatch pill land on top of it.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out", duration: 1.1 } });
        tl.from("[data-h-rule]", { scaleX: 0, transformOrigin: "left", duration: 0.8 })
          .from("[data-h-eyebrow]", { autoAlpha: 0, x: -12, duration: 0.8 }, "<0.1")
          .from("[data-h-line]", { yPercent: 110, stagger: 0.09 }, "<0.05")
          .from("[data-h-fade]", { autoAlpha: 0, y: 18, stagger: 0.07, duration: 0.9 }, "<0.35")
          .from("[data-h-block]", { scaleY: 0, transformOrigin: "top", duration: 1 }, 0.15)
          .fromTo(
            "[data-h-photo]",
            { clipPath: "inset(100% 0% 0% 0% round 16px)" },
            { clipPath: "inset(0% 0% 0% 0% round 16px)", duration: 1.4 },
            0.35,
          )
          .from("[data-h-photo] img", { scale: 1.18, duration: 1.8 }, 0.35)
          .from("[data-h-card]", { y: 40, autoAlpha: 0, duration: 1 }, 0.95)
          .from("[data-h-pill]", { y: -12, autoAlpha: 0, duration: 0.8 }, 1.1)
          .from("[data-h-logos] > *", { autoAlpha: 0, y: 10, stagger: 0.05, duration: 0.7 }, 1.0);

        // Photo drifts slower than the page as the hero scrolls away.
        gsap.to("[data-h-photo] img", {
          yPercent: 8,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className="relative overflow-hidden bg-surface-deep text-on-deep">
      <div aria-hidden className="dot-grid absolute inset-0" />

      <div className="wrap relative flex flex-wrap items-center gap-14 pt-16 pb-[72px] sm:pt-24">
        <div className="flex min-w-0 flex-[1.1_1_520px] flex-col gap-7">
          <span className="inline-flex items-center gap-3.5 text-body font-medium text-brand-text-inverse">
            <i data-h-rule className="block h-0.5 w-10 bg-brand" />
            <span data-h-eyebrow>{hero.eyebrow}</span>
          </span>

          <h1 className="m-0 text-display-hero font-bold">
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-h-line className="block">
                {hero.title}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-h-line className="block text-brand">
                {hero.accent}
              </span>
            </span>
          </h1>

          <p data-h-fade className="m-0 max-w-[520px] text-lead text-on-deep-soft">
            {hero.lead}
          </p>

          <div data-h-fade className="flex flex-wrap gap-3">
            <Button href="#quote" variant="brand" size="lg" arrow>
              Get a price quote
            </Button>
            <Button href="#index" variant="outline-light" size="lg">
              Explore the catalogue
            </Button>
          </div>

          <ul data-h-fade className="m-0 flex list-none flex-wrap gap-x-7 gap-y-3 p-0 text-body text-on-deep-soft">
            {hero.checks.map((c) => (
              <li key={c} className="inline-flex items-center gap-2.5">
                <span className="grid size-[22px] place-items-center rounded-pill bg-brand/18 text-brand">
                  <Check size={12} strokeWidth={2.4} />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-w-0 flex-[1_1_460px] pt-6 pr-6 pb-14 max-sm:pr-3 max-sm:pb-24">
          <div data-h-block aria-hidden className="absolute top-0 right-0 h-[70%] w-[62%] rounded-md bg-brand" />
          <div data-h-photo className="relative h-[380px] overflow-hidden rounded-md bg-surface-deep-2 sm:h-[500px]">
            <Image
              src={asset("/images/hero-hero1.jpg")}
              alt="Inside the SkyBuild warehouse: racked pallets of cement and pipe, with a forklift in the aisle"
              fill
              priority
              sizes="(min-width: 1200px) 560px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div aria-hidden className="absolute inset-0 bg-linear-to-t from-surface-deep/35 to-transparent" />
          </div>

          <div
            data-h-card
            className="absolute bottom-0 left-0 flex items-center gap-6 rounded-md bg-surface px-6 py-5 text-ink shadow-float sm:-left-7"
          >
            {hero.stats.map((s, i) => (
              <div key={s.label} className="flex items-center gap-6">
                {i > 0 && <span aria-hidden className="w-px self-stretch bg-line" />}
                <div className="flex flex-col">
                  <span className="text-[34px] leading-[1.1] font-medium sm:text-[40px]">
                    <CountUp value={s.value} />
                    <span className="text-brand">+</span>
                  </span>
                  <span className="text-body text-ink-muted">{s.label}</span>
                </div>
              </div>
            ))}
          </div>

          <div
            data-h-pill
            className="absolute top-12 right-11 flex items-center gap-2.5 rounded-pill bg-surface-deep/85 px-4 py-2.5 text-small text-on-deep backdrop-blur-sm"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-pill bg-success opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex size-2 rounded-pill bg-success" />
            </span>
            {hero.badge}
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="wrap flex flex-wrap items-center gap-x-10 gap-y-5 py-7">
          <span className="flex-[0_0_200px] text-body leading-snug text-on-deep-muted">
            Authorised supplier of leading brands
          </span>
          <ul data-h-logos className="m-0 grid flex-[1_1_600px] list-none grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-3 p-0">
            {brands.slice(0, 6).map((b) => (
              <li key={b.slug} className="grid h-[52px] place-items-center rounded-[10px] border border-white/12 px-3">
                <Image src={asset(b.src)} alt={b.name} width={220} height={60} className="logo-invert h-7 w-auto opacity-70" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
