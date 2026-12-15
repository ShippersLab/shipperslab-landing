"use client";

import type { ReactNode } from "react";

import { CaseBack } from "@/components/sections/casos/case-back";
import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { SectionHeading } from "@/components/ui/section/section-heading";

type CaseHeaderProps = {
  backLabel: string;
  title: string;
  lead: string;
  children?: ReactNode;
};

export function CaseHeader({ backLabel, title, lead, children }: CaseHeaderProps) {
  return (
    <header>
      <BlurReveal>
        <CaseBack label={backLabel} />
      </BlurReveal>
      <SectionHeading
        as="h1"
        title={title}
        description={lead}
        action={children}
        className="mt-8"
        contentClassName={children ? undefined : "max-w-3xl"}
        descriptionClassName={children ? undefined : "max-w-2xl"}
        titleClassName="pb-[0.08em]"
      />
    </header>
  );
}
