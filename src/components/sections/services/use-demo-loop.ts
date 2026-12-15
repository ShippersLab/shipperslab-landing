"use client";

import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";

export function useDemoLoop(durations: readonly number[], playing: boolean) {
  const reduce = useReducedMotion();
  const [loop, setLoop] = useState({ step: 0, cycle: 0 });
  const exitStep = durations.length - 1;

  useEffect(() => {
    if (!playing || reduce) return undefined;
    const timer = setTimeout(
      () =>
        setLoop(({ step, cycle }) =>
          step < durations.length - 1 ? { step: step + 1, cycle } : { step: 0, cycle: cycle + 1 },
        ),
      durations[loop.step],
    );
    return () => clearTimeout(timer);
  }, [playing, reduce, loop, durations]);

  return {
    step: reduce ? exitStep - 1 : loop.step,
    cycle: loop.cycle,
    leaving: !reduce && loop.step === exitStep,
    reduce: Boolean(reduce),
  };
}
