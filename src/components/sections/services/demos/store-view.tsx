"use client";

import { motion } from "motion/react";
import Image from "next/image";

import { EASE_OUT } from "@/components/sections/services/motion";
import { CheckIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const PHOTOS = [
  "/images/services/zapatillas-urbano.webp",
  "/images/services/zapatillas-running.webp",
];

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
            <span className="relative block h-24 overflow-hidden rounded-xl bg-accent/20 sm:h-32">
              <Image
                src={PHOTOS[index]}
                alt={product.name}
                fill
                quality={100}
                sizes="200px"
                className="object-cover"
              />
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
