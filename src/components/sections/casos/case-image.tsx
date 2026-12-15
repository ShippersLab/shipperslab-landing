import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const CASE_MEDIA_SIZES =
  "(min-width: 1200px) 1152px, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)";

type CaseImageProps = {
  children: ReactNode;
  className?: string;
};

export function CaseImage({ children, className }: CaseImageProps) {
  return (
    <div
      className={cn(
        "animate-hero-image relative aspect-video overflow-hidden rounded-lg border border-border bg-border/40",
        className,
      )}
    >
      {children}
    </div>
  );
}
