"use client";

import { motion, useInView } from "motion/react";
import dynamic from "next/dynamic";
import { useRef, type ComponentType } from "react";

import type { DemoProps } from "@/components/sections/services/demos/kit/stage";
import { EASE_OUT } from "@/components/sections/services/motion";
import { AccentShader } from "@/components/sections/services/shader/accent-shader";
import { REDUCED_MOTION_VISIBLE } from "@/lib/animation/motion";
import { cn } from "@/lib/utils";

const BotsDemo = dynamic<DemoProps>(
  () => import("@/components/sections/services/demos/bots-demo").then((demo) => demo.BotsDemo),
  { ssr: false },
);
const PresenceDemo = dynamic<DemoProps>(
  () =>
    import("@/components/sections/services/demos/presence-demo").then((demo) => demo.PresenceDemo),
  { ssr: false },
);
const ProductsDemo = dynamic<DemoProps>(
  () => import("@/components/sections/services/demos/products").then((demo) => demo.ProductsDemo),
  { ssr: false },
);
const SystemsDemo = dynamic<DemoProps>(
  () =>
    import("@/components/sections/services/demos/systems-demo").then((demo) => demo.SystemsDemo),
  { ssr: false },
);

const DEMOS: Record<ServiceId, ComponentType<DemoProps>> = {
  systems: SystemsDemo,
  bots: BotsDemo,
  presence: PresenceDemo,
  products: ProductsDemo,
};

const SEEDS: Record<ServiceId, number> = {
  systems: 0,
  bots: 1,
  presence: 2,
  products: 3,
};

export type ServiceId = "systems" | "bots" | "presence" | "products";

export function ServiceVisual({ id }: { id: ServiceId }) {
  const ref = useRef<HTMLDivElement>(null);
  const playing = useInView(ref, { amount: 0.5 });
  const near = useInView(ref, { once: true, margin: "50% 0px" });
  const Demo = DEMOS[id];

  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(10px)" }}
      whileInView={{ opacity: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: EASE_OUT }}
      className={cn(
        "@container relative aspect-2/3 w-full overflow-hidden rounded-3xl bg-accent sm:aspect-square md:aspect-2/3 lg:aspect-4/5 xl:aspect-square",
        REDUCED_MOTION_VISIBLE,
      )}
    >
      <AccentShader seed={SEEDS[id]} />
      <div
        ref={ref}
        aria-hidden
        className="absolute inset-0 flex items-center justify-center p-5 sm:p-8 md:max-lg:p-5 lg:p-10 @max-[20rem]:[zoom:0.9] @max-[17rem]:[zoom:0.76]"
      >
        {near ? <Demo playing={playing} /> : null}
      </div>
    </motion.div>
  );
}
