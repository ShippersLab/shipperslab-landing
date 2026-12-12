"use client";

import { MotionConfig, motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

import { AgentDemo } from "@/components/sections/services/demos/agent-demo";
import { BrowserDemo } from "@/components/sections/services/demos/browser-demo";
import { EASE_OUT } from "@/components/sections/services/demos/motion-presets";
import { ProductsDemo } from "@/components/sections/services/demos/products-demo";
import { SystemsDemo } from "@/components/sections/services/demos/systems-demo";
import { ShaderField } from "@/components/ui/background/shader-field";
import { cn } from "@/lib/utils";

const ACCENT_PALETTE = ["#FE5634", "#FF8F70", "#FFC9B8", "#FFF1EC"] as const;
const PADDED_PANEL = "p-5 sm:p-8";

const DEMOS = {
  systems: { Demo: SystemsDemo, panel: PADDED_PANEL },
  bots: { Demo: AgentDemo, panel: PADDED_PANEL },
  presence: { Demo: BrowserDemo, panel: "h-5/6 overflow-hidden" },
  products: { Demo: ProductsDemo, panel: PADDED_PANEL },
} as const;

export type ServiceId = keyof typeof DEMOS;

export function ServiceVisual({ id, from }: { id: ServiceId; from: "left" | "right" }) {
  const ref = useRef<HTMLDivElement>(null);
  const playing = useInView(ref, { amount: 0.5 });
  const seen = useInView(ref, { amount: 0.4, once: true });
  const reduce = useReducedMotion();
  const { Demo, panel } = DEMOS[id];

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, x: from === "left" ? -40 : 40, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 1, ease: EASE_OUT }}
      className="relative aspect-3/4 w-full overflow-hidden rounded-lg sm:aspect-square"
    >
      <ShaderField colors={ACCENT_PALETTE} className="absolute inset-0" />
      <div ref={ref} className="absolute inset-0 flex items-center justify-center p-4 sm:p-10">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: EASE_OUT, delay: 0.3 }}
          className={cn("w-full max-w-md rounded-lg border border-paper/60 bg-paper", panel)}
        >
          <MotionConfig reducedMotion="user">
            <Demo key={seen ? "seen" : "idle"} playing={playing} />
          </MotionConfig>
        </motion.div>
      </div>
    </motion.div>
  );
}
