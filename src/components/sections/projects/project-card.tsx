"use client";

import { motion, useReducedMotion } from "motion/react";
import Image, { type StaticImageData } from "next/image";

import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { LocalizedLink } from "@/i18n/link";
import { BLUR_EASE } from "@/lib/animation/motion";

type ProjectCardProps = {
  index: number;
  id: string;
  title: string;
  headline: string;
  description: string;
  image: StaticImageData;
  alt: string;
};

export function ProjectCard({
  index,
  id,
  title,
  headline,
  description,
  image,
  alt,
}: ProjectCardProps) {
  const reducedMotion = useReducedMotion();

  return (
    <motion.li
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: BLUR_EASE, delay: index * 0.08 }}
    >
      <LocalizedLink
        href={`/casos/${id}`}
        className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
      >
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface">
          <Image
            src={image}
            alt={alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-opacity duration-200 ease-out group-hover:opacity-85"
          />
        </div>
        <h3 className="mt-6 font-display text-2xl leading-tight tracking-display">
          <DiaTextReveal
            as="span"
            text={`${index + 1}. ${title}.`}
            colors={["var(--accent)"]}
            textColor="var(--ink)"
            duration={0.8}
            inViewMargin="0px 0px -10% 0px"
            className="inline"
          />
        </h3>
        <p className="mt-3 text-base text-ink">{headline}</p>
        <p className="mt-2 text-sm text-muted">{description}</p>
      </LocalizedLink>
    </motion.li>
  );
}
