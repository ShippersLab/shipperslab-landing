import type { ReactNode } from "react";

import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";

type CaseRowProps = {
  title: string;
  children: ReactNode;
};

export function CaseRow({ title, children }: CaseRowProps) {
  return (
    <div className="grid gap-4 border-t border-border pt-8 sm:pt-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <h2 className="font-display text-2xl leading-tight tracking-display text-ink sm:text-3xl">
        <DiaTextReveal text={title} colors={["var(--accent)"]} textColor="var(--ink)" />
      </h2>
      <div className="max-w-2xl">{children}</div>
    </div>
  );
}
