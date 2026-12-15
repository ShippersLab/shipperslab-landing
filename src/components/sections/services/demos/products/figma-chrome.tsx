"use client";

import { motion } from "motion/react";

import { CursorIcon } from "@/components/ui/icons";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

export type Tool = "move" | "rect" | "text";

const TOOLS: Tool[] = ["move", "rect", "text"];

function ToolGlyph({ tool }: { tool: Tool }) {
  if (tool === "move") return <CursorIcon size={14} />;
  if (tool === "rect") return <span className="size-3 rounded-xs border-2 border-current" />;
  return <span className="text-sm leading-none font-medium">T</span>;
}

export function Toolbar({ tool }: { tool: Tool }) {
  return (
    <div className="flex h-10 shrink-0 items-center justify-between bg-ink px-2.5 text-paper">
      <div className="flex gap-1">
        {TOOLS.map((item) => (
          <span
            key={item}
            className={cn(
              "flex size-7 items-center justify-center rounded-md transition-colors duration-200 ease-out",
              item === tool ? "bg-accent" : "text-paper/70",
            )}
          >
            <ToolGlyph tool={item} />
          </span>
        ))}
      </div>
      <div className="flex items-center gap-2">
        <span className="flex">
          <span className="size-5 rounded-full border-2 border-ink bg-accent" />
          <span className="-ml-1.5 size-5 rounded-full border-2 border-ink bg-paper" />
        </span>
        <span className="text-xs text-paper/70 tabular-nums">100%</span>
      </div>
    </div>
  );
}

export function Layers({ count, selected }: { count: number; selected: number }) {
  const t = useI18n().messages.home.services.demos.products;

  return (
    <div className="w-20 shrink-0 border-r border-border p-2 text-xs">
      <p className="px-1 text-muted">{t.layersTitle}</p>
      <p className="mt-2 px-1 font-medium text-ink"># {t.frame}</p>
      <ul className="mt-1 flex flex-col gap-0.5">
        {t.layers.slice(0, count).map((layer, index) => (
          <motion.li
            key={layer}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            className={cn(
              "truncate rounded-sm py-1 pr-1 pl-3 text-ink transition-colors duration-200",
              index === selected && "bg-accent/15",
            )}
          >
            {layer}
          </motion.li>
        ))}
      </ul>
    </div>
  );
}

export function Selection({ label }: { label?: string }) {
  return (
    <span className="pointer-events-none absolute inset-0 border border-accent">
      <span className="absolute -top-1 -left-1 size-2 border border-accent bg-surface" />
      <span className="absolute -top-1 -right-1 size-2 border border-accent bg-surface" />
      <span className="absolute -bottom-1 -left-1 size-2 border border-accent bg-surface" />
      <span className="absolute -right-1 -bottom-1 size-2 border border-accent bg-surface" />
      {label ? (
        <span className="absolute top-full left-1/2 mt-1.5 -translate-x-1/2 rounded-sm bg-accent px-1.5 py-0.5 text-xs whitespace-nowrap text-paper tabular-nums">
          {label}
        </span>
      ) : null}
    </span>
  );
}
