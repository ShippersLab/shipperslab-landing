"use client";

import { useRef } from "react";

import { gsap, useGSAP } from "@/lib/animation/gsap";

const DIM_OPACITY = 0.15;

export function TitleReveal({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".services-word",
          { opacity: DIM_OPACITY },
          {
            opacity: 1,
            ease: "none",
            stagger: 0.1,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 85%",
              end: "bottom 45%",
              scrub: true,
            },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <h2
      ref={ref}
      className="mx-auto max-w-4xl text-balance text-center font-display text-[clamp(2.5rem,5.5vw,4.25rem)] leading-[1.05] tracking-display"
    >
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`} className="services-word inline-block">
          {word}
          {" "}
        </span>
      ))}
    </h2>
  );
}
