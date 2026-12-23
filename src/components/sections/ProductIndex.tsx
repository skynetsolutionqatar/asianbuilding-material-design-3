"use client";

import Image from "next/image";
import { asset } from "@/lib/asset";
import { useRef, useState } from "react";
import { ArrowDown, ArrowRight } from "@/components/icons";
import { SectionHead } from "@/components/ui/SectionHead";
import { Button } from "@/components/ui/Button";
import { categories } from "@/content/site";
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

const ROW_GRID =
  "grid grid-cols-[48px_minmax(0,1fr)_48px] items-center gap-6 md:grid-cols-[72px_minmax(0,1.3fr)_minmax(0,1.6fr)_120px_48px]";

/**
 * "02 — Product index": the catalogue as a ruled table. On pointer devices a
 * photo of the hovered category follows the cursor.
 */
export function ProductIndex() {
  const root = useRef<HTMLElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const move = useRef<{ x: gsap.QuickToFunc; y: gsap.QuickToFunc } | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (hover: hover) and (min-width: 900px)`, () => {
        gsap.set("[data-preview]", { xPercent: -50, yPercent: -50 });
        move.current = {
          x: gsap.quickTo("[data-preview]", "x", { duration: 0.6, ease: "power3" }),
          y: gsap.quickTo("[data-preview]", "y", { duration: 0.6, ease: "power3" }),
        };
        return () => {
          move.current = null;
        };
      });

      // Rows rule in from the left as the table enters.
      mm.add(MOTION_OK, () => {
        gsap.from("[data-row]", {
          clipPath: "inset(0 100% 0 0)",
          duration: 1,
          ease: "expo.out",
          stagger: 0.06,
          clearProps: "clipPath",
          scrollTrigger: { trigger: "[data-table]", start: "top 80%", once: true },
        });
      });
    },
    { scope: root },
  );

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const m = move.current;
    if (!m) return;
    const box = e.currentTarget.getBoundingClientRect();
    m.x(e.clientX - box.left);
    m.y(e.clientY - box.top);
  };

  return (
    <section ref={root} id="index" className="sec relative pt-12" onPointerMove={onMove}>
      {/* Floating preview — decorative, so hidden from assistive tech. */}
      <div
        data-preview
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 z-10 hidden h-[200px] w-[280px] [@media(hover:hover)_and_(min-width:900px)]:block"
      >
        <div
          className="relative size-full overflow-hidden rounded-md shadow-float transition-[opacity,scale] duration-300 ease-(--ease-out-expo)"
          style={{ opacity: active === null ? 0 : 1, scale: active === null ? "0.85" : "1" }}
        >
          {categories.map((c, i) => (
            <Image
              key={c.name}
              src={asset(c.image)}
              alt=""
              fill
              sizes="280px"
              className="object-cover transition-opacity duration-300"
              style={{ opacity: active === i ? 1 : 0 }}
            />
          ))}
        </div>
      </div>

      <div className="wrap flex flex-col gap-10">
        <SectionHead
          label="02 — Product index"
          title="What we trade."
          aside={
            <Button href="#quote" variant="outline-dark" size="lg">
              Download catalogue (PDF) <ArrowDown size={15} />
            </Button>
          }
        />

        <div data-table className="border-t-2 border-ink" onPointerLeave={() => setActive(null)}>
          <div
            aria-hidden
            className={`${ROW_GRID} hidden border-b border-line-strong py-3 text-[11px] font-medium tracking-[.12em] text-ink-muted uppercase md:grid`}
          >
            <span>No.</span>
            <span>Category</span>
            <span>Includes</span>
            <span>Stock</span>
            <span />
          </div>
          <ul className="m-0 list-none p-0">
            {categories.map((c, i) => (
              <li key={c.name} data-row>
                <a
                  href="#quote"
                  onPointerEnter={() => setActive(i)}
                  onFocus={() => setActive(null)}
                  className={`${ROW_GRID} group border-b border-line-strong py-[26px] text-ink transition-[background-color,padding] duration-300 ease-(--ease-out-expo) hover:bg-surface-tint md:hover:px-4`}
                >
                  <span className="text-heading font-medium text-brand-text">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex flex-col gap-1">
                    <span className="text-heading font-medium">{c.name}</span>
                    <span className="text-small text-ink-muted md:hidden">{c.includes}</span>
                  </span>
                  <span className="hidden text-body text-ink-muted md:block">{c.includes}</span>
                  <span className="hidden items-center gap-2 text-small font-medium md:inline-flex">
                    <span
                      aria-hidden
                      className={`size-2 rounded-pill ${c.stock === "In stock" ? "bg-[#3e9a4a]" : "bg-brand"}`}
                    />
                    {c.stock}
                  </span>
                  <span
                    aria-hidden
                    className="grid size-12 place-items-center rounded-pill border border-ink transition-[background-color,border-color,transform] duration-300 group-hover:-rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-on-brand"
                  >
                    <ArrowRight size={16} />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
