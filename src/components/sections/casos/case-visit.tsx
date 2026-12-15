"use client";

import { TextureButton } from "@/components/ui/button/texture-button";
import { useI18n } from "@/i18n/provider";

type CaseVisitProps = {
  href: string;
  label: string;
};

export function CaseVisit({ href, label }: CaseVisitProps) {
  const { messages } = useI18n();

  return (
    <TextureButton asChild variant="primary" size="round" className="w-full sm:w-fit">
      <a href={href} target="_blank" rel="noopener noreferrer">
        {label}
        <span className="sr-only"> ({messages.common.opensNewTab})</span>
      </a>
    </TextureButton>
  );
}
