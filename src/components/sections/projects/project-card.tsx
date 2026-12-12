"use client";

import { motion, useReducedMotion } from "motion/react";
import Image, { type StaticImageData } from "next/image";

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
        <div className="relative aspect-[424/368] overflow-hidden rounded-2xl border border-border bg-surface transition-opacity duration-200 ease-out group-hover:opacity-85">
          <Image
            src={image}
            alt={alt}
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover"
          />
        </div>
        <p className="mt-6 text-base text-ink">
          <span className="font-medium underline-offset-4 decoration-ink/0 transition-[text-decoration-color] duration-200 ease-out group-hover:underline group-hover:decoration-ink">
            {index + 1}. {title}.
          </span>{" "}
          {headline}
        </p>
        <p className="mt-2 text-base text-muted">{description}</p>
      </LocalizedLink>
    </motion.li>
  );
}
