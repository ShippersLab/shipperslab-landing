"use client";

import type { ReactNode } from "react";

import { useI18n } from "@/i18n/provider";

type SkeletonStatusProps = {
  children: ReactNode;
  className?: string;
};

export function SkeletonStatus({ children, className }: SkeletonStatusProps) {
  const { messages } = useI18n();

  return (
    <div role="status" aria-busy="true" className={className}>
      <span className="sr-only">{messages.common.loading}</span>
      {children}
    </div>
  );
}
