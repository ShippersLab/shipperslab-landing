"use client";

import { motion } from "motion/react";
import Image from "next/image";

import { AsciiField } from "@/components/ui/background/ascii-field";
import { ShaderField } from "@/components/ui/background/shader-field";
import { LocalizedLink } from "@/i18n/link";
import { REDUCED_MOTION_VISIBLE } from "@/lib/animation/motion";
import type { CaseMedia } from "@/lib/projects/cases";

const CASE_PALETTE = ["#FE5634", "#FF8A66", "#E8431F", "#FFC2AE", "#FF6F4A"] as const;
const EASE_OUT = [0.23, 1, 0.32, 1] as const;

type CaseCardProps = {
  index: number;
  href: string;
  title: string;
  description: string;
  media: CaseMedia;
  alt: string;
  sizes: string;
  headingAs?: "h2" | "h3";
  eager?: boolean;
};

function CaseVisual({
  media,
  alt,
  sizes,
  eager,
}: Pick<CaseCardProps, "media" | "alt" | "sizes" | "eager">) {
  const loading = eager ? "eager" : "lazy";

  if (media.kind === "logo") {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex aspect-square h-1/2 items-center justify-center rounded-lg border border-paper/25 bg-paper/8 backdrop-blur-sm transition-colors duration-700 ease-out group-hover:bg-paper/15">
          <Image
            src={media.image}
            alt={alt}
            sizes="96px"
            quality={100}
            loading={loading}
            className="h-1/2 w-auto opacity-95 brightness-0 invert"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="absolute inset-x-6 top-8 bottom-0 overflow-hidden rounded-t-md transition-opacity duration-700 ease-out group-hover:opacity-80">
      <Image
        src={media.image}
        alt={alt}
        fill
        quality={100}
        sizes={sizes}
        loading={loading}
        className="object-cover object-top"
      />
    </div>
  );
}

export function CaseCard({
  index,
  href,
  title,
  description,
  media,
  alt,
  sizes,
  headingAs: Heading = "h3",
  eager,
}: CaseCardProps) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 16, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: index * 0.1 }}
      className={REDUCED_MOTION_VISIBLE}
    >
      <LocalizedLink
        href={href}
        className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <div className="relative isolate aspect-4/3 overflow-hidden rounded-lg bg-accent">
          <ShaderField preset="silk" colors={CASE_PALETTE} className="absolute inset-0" />
          <AsciiField seed={index * 2.3} className="absolute inset-0 opacity-60" />
          <CaseVisual media={media} alt={alt} sizes={sizes} eager={eager} />
        </div>
        <Heading className="mt-6 font-display text-2xl leading-tight tracking-display text-ink transition-colors duration-500 ease-out group-hover:text-muted">
          {title}
        </Heading>
        <p className="mt-2 text-base text-muted">{description}</p>
      </LocalizedLink>
    </motion.li>
  );
}
