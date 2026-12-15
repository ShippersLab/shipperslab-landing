"use client";

import { useEffect, useState } from "react";

export function useTimeline(marks: readonly number[], reduce: boolean) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    if (reduce) return undefined;
    const timers = marks.map((mark, index) => setTimeout(() => setPhase(index + 1), mark * 1000));
    return () => timers.forEach(clearTimeout);
  }, [marks, reduce]);

  return reduce ? marks.length : phase;
}
