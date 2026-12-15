"use client";

import { type RefObject } from "react";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/animation/gsap";

const MORPH_DISTANCE = 120;
const REDUCED_THRESHOLD = 24;
const PILL_MAX_WIDTH = 660;

function buildMorph(header: HTMLElement) {
  const width = () => {
    const style = getComputedStyle(header);
    return header.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
  };

  return gsap
    .timeline({ defaults: { ease: "none" }, paused: true })
    .fromTo(header, { paddingTop: 32 }, { paddingTop: 16 }, 0)
    .fromTo(
      "[data-nav-bar]",
      { width, paddingInline: 0 },
      { width: () => Math.min(PILL_MAX_WIDTH, width()), paddingInline: 16 },
      0,
    )
    .fromTo(
      "[data-nav-glass]",
      { opacity: 0, borderRadius: 0 },
      { opacity: 1, borderRadius: 9999 },
      0,
    )
    .fromTo("[data-nav-cta]", { borderRadius: 6 }, { borderRadius: 9999 }, 0);
}

export function useNavbarMorph(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const header = scope.current;
      if (!header) return;
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          start: 0,
          end: MORPH_DISTANCE,
          scrub: 0.6,
          invalidateOnRefresh: true,
          animation: buildMorph(header),
        });
      });

      media.add("(prefers-reduced-motion: reduce)", () => {
        const timeline = buildMorph(header);
        const sync = () => timeline.progress(window.scrollY > REDUCED_THRESHOLD ? 1 : 0);
        sync();
        window.addEventListener("scroll", sync, { passive: true });
        return () => window.removeEventListener("scroll", sync);
      });
    },
    { scope },
  );
}
