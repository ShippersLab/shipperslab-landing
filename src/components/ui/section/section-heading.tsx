import type { ReactNode } from "react";

import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
  descriptionClassName?: string;
  titleClassName?: string;
  titleDelay?: number;
  descriptionDelay?: number;
};

export function SectionHeading({
  title,
  description,
  action,
  className,
  descriptionClassName,
  titleClassName,
  titleDelay = 0,
  descriptionDelay = 0.15,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-8 text-left sm:flex-row sm:items-end sm:justify-between",
        className,
      )}
    >
      <div className="max-w-2xl">
        <h2
          className={cn(
            "font-display text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.05] tracking-display text-balance text-ink",
            titleClassName,
          )}
        >
          <DiaTextReveal
            as="span"
            text={title}
            colors={["var(--accent)"]}
            textColor="var(--ink)"
            duration={0.9}
            delay={titleDelay}
            inViewMargin="0px 0px -10% 0px"
            className="inline"
          />
        </h2>
        {description ? (
          <WordReveal
            text={description}
            delay={descriptionDelay}
            className={cn("mt-6 max-w-xl text-base text-muted sm:text-lg", descriptionClassName)}
          />
        ) : null}
      </div>
      {action ? (
        <BlurReveal delay={0.3} className="shrink-0">
          {action}
        </BlurReveal>
      ) : null}
    </div>
  );
}
