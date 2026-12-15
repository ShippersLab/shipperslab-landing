"use client";

import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { TextureButton } from "@/components/ui/button/texture-button";
import { Container } from "@/components/ui/section/container";
import { useI18n } from "@/i18n/provider";

type CaseProductProps = {
  title: string;
  description: string;
  label: string;
  href: string;
};

export function CaseProduct({ title, description, label, href }: CaseProductProps) {
  const { messages } = useI18n();

  return (
    <Container className="mt-24 sm:mt-32">
      <BlurReveal className="flex flex-col gap-8 rounded-lg border border-border bg-surface p-6 sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl leading-tight tracking-display text-ink sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base text-muted">{description}</p>
        </div>
        <TextureButton asChild variant="secondary" size="round" className="w-full sm:w-fit">
          <a href={href} target="_blank" rel="noopener noreferrer">
            {label}
            <span className="sr-only"> ({messages.common.opensNewTab})</span>
          </a>
        </TextureButton>
      </BlurReveal>
    </Container>
  );
}
