"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register once; every component imports gsap from here.
gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Media query for users who are fine with motion. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * ScrollTrigger config for a one-time entrance. Elements already on screen
 * when the animation is created (e.g. on page load) get `undefined`, so the
 * tween plays immediately instead of waiting for the user to scroll.
 */
export function enterTrigger(el: Element | null | undefined, start = "top 85%") {
  if (!el) return undefined;
  const onScreen = el.getBoundingClientRect().top < window.innerHeight;
  return onScreen ? undefined : { trigger: el, start, once: true };
}

export { gsap, ScrollTrigger, useGSAP };
