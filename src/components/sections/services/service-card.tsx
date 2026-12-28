"use client";

import { motion } from "motion/react";

import { EASE_OUT } from "@/components/sections/services/motion";
import { ServiceVisual, type ServiceId } from "@/components/sections/services/service-visual";
import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { StaggerReveal } from "@/components/ui/animation/stagger-reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { ArrowUpRightIcon, CheckIcon } from "@/components/ui/icons";
import { LocalizedLink } from "@/i18n/link";
import { REDUCED_MOTION_VISIBLE } from "@/lib/animation/motion";
import { cn } from "@/lib/utils";

type ServiceCardProps = {
  id: ServiceId;
  index: number;
  label: string;
  title: string;
  description: string;
  benefits: readonly string[];
  href: string;
  linkLabel: string;
};

export function ServiceCard({
  id,
  index,
  label,
  title,
  description,
  benefits,
  href,
  linkLabel,
}: ServiceCardProps) {
  const reverse = index % 2 === 1;

  return (
    <li
      className={cn(
        "grid items-center gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:gap-16 lg:gap-24",
        reverse && "md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]",
      )}
    >
      <div className={cn("w-full", reverse && "md:order-2")}>
        <ServiceVisual id={id} />
      </div>
      <div className="flex max-w-md flex-col items-start">
        <motion.span
          initial={{ opacity: 0, y: 14, scale: 0.9, filter: "blur(6px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "0px 0px -12% 0px" }}
          transition={{ duration: 0.7, ease: EASE_OUT }}
          className={cn(
            "inline-flex origin-left rounded-full border border-paper/50 bg-accent/85 px-3.5 py-1.5 text-sm font-medium text-paper ring-1 ring-accent/30 backdrop-blur-md",
            REDUCED_MOTION_VISIBLE,
          )}
        >
          {label}
        </motion.span>
        <h3 className="mt-7 font-display text-3xl leading-tight tracking-display text-balance sm:text-4xl">
          <DiaTextReveal
            as="span"
            text={title}
            colors={["var(--accent)"]}
            textColor="var(--ink)"
            duration={0.9}
            delay={0.12}
            inViewMargin="0px 0px -10% 0px"
            className="inline"
          />
        </h3>
        <WordReveal
          text={description}
          delay={0.3}
          className="mt-5 text-base text-muted sm:text-lg"
        />
        <StaggerReveal
          as="ul"
          delay={0.5}
          className="mt-10 flex w-full flex-col border-t border-border"
        >
          {benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-center gap-3 border-b border-border py-3.5 text-base text-ink"
            >
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15 text-ink">
                <CheckIcon size={12} />
              </span>
              {benefit}
            </li>
          ))}
        </StaggerReveal>
        <BlurReveal delay={0.8} className="mt-6">
          <LocalizedLink
            href={href}
            className="group inline-flex items-center gap-2 rounded-sm text-base font-medium text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink pointer-coarse:py-3"
          >
            {linkLabel}
            <ArrowUpRightIcon
              size={16}
              className="shrink-0 text-muted transition-colors duration-200 ease-out group-hover:text-ink"
            />
          </LocalizedLink>
        </BlurReveal>
      </div>
    </li>
  );
}
