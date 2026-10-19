"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { enterTrigger, gsap, MOTION_OK, useGSAP } from "@/lib/gsap";

/**
 * Lifts content in once when it scrolls into view.
 * "children": direct children stagger in. "self": the wrapper moves as one.
 * Content is visible without JS and with reduced motion.
 */
export function Reveal({
  children,
  className,
  as: Tag = "div",
  mode = "children",
  stagger = 0.08,
  y = 28,
  duration = 0.9,
  start = "top 85%",
  id,
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  mode?: "children" | "self";
  stagger?: number;
  y?: number;
  duration?: number;
  start?: string;
  id?: string;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const targets = mode === "self" ? el : Array.from(el.children);
        gsap.from(targets, {
          y,
          autoAlpha: 0,
          duration,
          ease: "expo.out",
          stagger: mode === "self" ? 0 : stagger,
          clearProps: "transform,opacity,visibility",
          scrollTrigger: enterTrigger(el, start),
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  );
}
