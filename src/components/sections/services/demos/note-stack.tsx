"use client";

import { motion, useReducedMotion } from "motion/react";

import { SPRING } from "@/components/sections/services/motion";
import { CashierIcon, CheckIcon, InvoiceIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";

const ICONS = [CashierIcon, CheckIcon, InvoiceIcon];
const PEEK = 10;

export function NoteStack({ count }: { count: number }) {
  const t = useI18n().messages.home.services.demos.systems;
  const reduce = useReducedMotion();

  return (
    <div className="relative h-20">
      {t.notes.map((note, index) => {
        const Icon = ICONS[index];
        const shown = count > index;
        const depth = Math.max(count - 1 - index, 0);
        return (
          <motion.div
            key={note.title}
            initial={false}
            animate={
              shown
                ? { opacity: 1, y: -depth * PEEK, scale: 1 - depth * 0.06 }
                : { opacity: 0, y: 24, scale: 0.92 }
            }
            transition={reduce ? { duration: 0 } : SPRING}
            className="absolute inset-x-0 bottom-0 flex origin-top items-center gap-3 rounded-2xl bg-surface px-4 py-3"
          >
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-paper">
              <Icon size={18} />
            </span>
            <span className="flex-1 truncate text-sm font-medium text-ink">{note.title}</span>
            <span className="text-sm text-muted tabular-nums">{note.value}</span>
          </motion.div>
        );
      })}
    </div>
  );
}
