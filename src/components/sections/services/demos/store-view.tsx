"use client";

import { motion } from "motion/react";

import { EASE_OUT } from "@/components/sections/services/motion";
import { CheckIcon, ShoeIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const SWATCHES = ["from-accent/70 to-accent/20", "from-ink/70 to-ink/20"];

export function StoreView({
  show,
  added,
  reduce,
}: {
  show: boolean;
  added: boolean;
  reduce: boolean;
}) {
  const t = useI18n().messages.home.services.demos.presence;

  return (
    <motion.div
      initial={false}
      animate={{ opacity: show ? 1 : 0, y: show ? 0 : 12 }}
      transition={{ duration: reduce ? 0 : 0.6, ease: EASE_OUT }}
      className="absolute inset-0 flex flex-col px-4"
    >
      <p className="text-lg font-medium text-ink">{t.name}</p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {t.products.map((product, index) => (
          <div key={product.name} className="flex flex-col">
            <span
              className={cn(
                "flex h-24 items-center justify-center rounded-xl bg-linear-to-br text-paper sm:h-32",
                SWATCHES[index],
              )}
            >
              <ShoeIcon size={52} strokeWidth={1.25} />
            </span>
            <span className="mt-2.5 text-sm text-ink">{product.name}</span>
            <span className="text-sm text-muted tabular-nums">{product.price}</span>
            <span
              className={cn(
                "mt-2.5 flex items-center justify-center gap-1.5 rounded-full py-2 text-sm font-medium text-paper transition-colors duration-300 ease-out",
                added && index === 0 ? "bg-accent" : "bg-ink",
              )}
            >
              {added && index === 0 ? <CheckIcon size={14} /> : null}
              {added && index === 0 ? t.added : t.buy}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
