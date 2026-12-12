"use client";

import { AnimatePresence, motion } from "motion/react";
import type { Ref } from "react";

import { EASE_OUT, SPRING } from "@/components/sections/services/demos/motion-presets";
import { CheckIcon, OrdersIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const PRODUCT_TONES = ["bg-accent/20", "bg-ink/6", "bg-accent/10", "bg-border"] as const;

type LandingMockProps = {
  added: ReadonlySet<number>;
  onAdd: (index: number) => void;
  sectionRef: (key: string) => Ref<HTMLElement>;
};

export function CartBadge({ count }: { count: number }) {
  return (
    <span className="relative flex size-7 items-center justify-center rounded-md text-ink">
      <OrdersIcon size={16} />
      <AnimatePresence>
        {count > 0 ? (
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={SPRING}
            className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-accent text-label font-medium text-paper tabular-nums"
          >
            {count}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </span>
  );
}

export function LandingMock({ added, onAdd, sectionRef }: LandingMockProps) {
  const { messages } = useI18n();
  const page = messages.home.services.demo.presence;

  return (
    <div className="flex flex-col">
      <section ref={sectionRef("hero")} className="flex flex-col gap-4 px-5 pt-6 pb-8">
        <h4 className="text-2xl leading-tight font-semibold tracking-tight text-balance text-ink">
          {page.hero}
        </h4>
        <p className="text-xs text-muted">{page.heroBody}</p>
        <span className="w-fit rounded-sm bg-ink px-3 py-1.5 text-xs font-medium text-paper">
          {page.heroCta}
        </span>
        <div className="relative mt-2 h-28 overflow-hidden rounded-md bg-accent/15">
          <span className="absolute -right-6 -bottom-10 size-36 rounded-full bg-accent/40" />
          <span className="absolute bottom-4 left-6 h-16 w-12 rounded-sm bg-paper/80" />
          <span className="absolute bottom-4 left-20 h-12 w-10 rounded-sm bg-paper/60" />
        </div>
      </section>
      <section ref={sectionRef("products")} className="flex flex-col gap-3 px-5 pb-8">
        <span className="text-sm font-medium text-ink">{page.productsTitle}</span>
        <div className="grid grid-cols-2 gap-2.5">
          {page.products.map((product, index) => {
            const isAdded = added.has(index);
            return (
              <div
                key={product.name}
                className="flex flex-col gap-2 rounded-md border border-border p-2"
              >
                <span
                  className={cn(
                    "flex h-16 items-end justify-center rounded-sm pb-2",
                    PRODUCT_TONES[index],
                  )}
                >
                  <span className="h-10 w-7 rounded-sm bg-paper/80" />
                </span>
                <span className="flex items-center justify-between gap-1 text-label text-ink">
                  <span className="truncate">{product.name}</span>
                  <span className="text-muted tabular-nums">{product.price}</span>
                </span>
                <button
                  type="button"
                  onClick={() => onAdd(index)}
                  className={cn(
                    "flex items-center justify-center gap-1 rounded-sm py-1.5 text-xs font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink",
                    isAdded ? "bg-ink text-paper" : "border border-border text-ink",
                  )}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={isAdded ? "added" : "add"}
                      initial={{ opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                      className="flex items-center gap-1"
                    >
                      {isAdded ? <CheckIcon size={11} /> : null}
                      {isAdded ? page.added : page.add}
                    </motion.span>
                  </AnimatePresence>
                </button>
              </div>
            );
          })}
        </div>
      </section>
      <section
        ref={sectionRef("visit")}
        className="mx-5 mb-8 flex flex-col gap-2 rounded-md bg-ink p-5 text-paper"
      >
        <span className="text-lg font-semibold tracking-tight">{page.visitTitle}</span>
        <span className="text-xs text-paper/70">{page.visitBody}</span>
        <span className="mt-2 w-fit rounded-sm bg-paper px-3 py-1.5 text-xs font-medium text-ink">
          {page.visitCta}
        </span>
      </section>
      <footer
        ref={sectionRef("footer")}
        className="flex items-center justify-between border-t border-border px-5 py-4 text-label text-muted"
      >
        <span>{page.footer}</span>
        <span className="flex gap-3">
          {page.nav.map((link) => (
            <span key={link}>{link}</span>
          ))}
        </span>
      </footer>
    </div>
  );
}
