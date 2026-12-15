"use client";

import { useEffect, useRef } from "react";

import { createRenderer } from "@/components/sections/services/shader/renderer";
import { whenNearViewport } from "@/lib/animation/when-near";

export function AccentShader({ seed }: { seed: number }) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;
    return whenNearViewport(host, () => createRenderer(host, seed));
  }, [seed]);

  return <div ref={hostRef} aria-hidden className="absolute inset-0" />;
}
