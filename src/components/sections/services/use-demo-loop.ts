"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function useDemoLoop(durations: readonly number[], playing: boolean) {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!playing || reduce) return undefined;
    const timer = setTimeout(
      () => setStep((value) => (value + 1) % durations.length),
      durations[step],
    );
    return () => clearTimeout(timer);
  }, [playing, reduce, step, durations]);

  return {
    step: reduce ? durations.length - 1 : step,
    setStep,
    reduce: Boolean(reduce),
  };
}
