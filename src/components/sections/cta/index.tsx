"use client";

import { motion } from "motion/react";
import Image from "next/image";

import { DiaTextReveal } from "@/components/ui/animation/dia-text-reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { TextureButton } from "@/components/ui/button/texture-button";
import { useI18n } from "@/i18n/provider";
import { BLUR_EASE, blurItem, REDUCED_MOTION_VISIBLE, staggerGroup } from "@/lib/animation/motion";
import { buildWhatsAppUrl } from "@/lib/contact/message";
import { SALTO_BLUR_DATA_URL } from "@/lib/images/blur-data";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const textGroup = staggerGroup(0.3);

export function Cta() {
  const { messages } = useI18n();
  const copy = messages.cta;
  const whatsappUrl = buildWhatsAppUrl(site.whatsappNumber, messages.hero.whatsappMessage);

  return (
    <section className="mx-auto w-full max-w-content px-4 pb-24 sm:px-6 sm:pb-32">
      <div className="selection-paper relative isolate flex min-h-160 items-start justify-center overflow-hidden rounded-3xl px-6 pt-16 sm:min-h-128 sm:pt-24 lg:aspect-video lg:min-h-0 lg:pt-24">
        <motion.div
          aria-hidden
          initial={{ opacity: 0, filter: "blur(12px)" }}
          whileInView={{ opacity: 1, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: BLUR_EASE }}
          className={cn("absolute inset-0 -z-10", REDUCED_MOTION_VISIBLE)}
        >
          <Image
            src="/images/salto-accent.webp"
            alt=""
            fill
            quality={100}
            loading="lazy"
            placeholder="blur"
            blurDataURL={SALTO_BLUR_DATA_URL}
            sizes="(min-width: 1200px) 1152px, (min-width: 1024px) calc(100vw - 48px), (min-width: 640px) 910px, 1140px"
            className="object-cover object-top"
          />
        </motion.div>

        <motion.div
          variants={textGroup}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="flex max-w-xl flex-col items-center text-center"
        >
          <h2 className="font-display text-5xl leading-[1.05] tracking-display text-paper sm:text-6xl lg:text-7xl">
            <DiaTextReveal
              text={copy.title}
              colors={["var(--ink)"]}
              textColor="var(--paper)"
              className="pb-[0.1em]"
            />
          </h2>
          <WordReveal
            text={copy.description}
            delay={0.25}
            className="mt-4 text-sm text-balance text-paper/85 sm:text-base"
          />
          <motion.div variants={blurItem} className={cn("mt-8", REDUCED_MOTION_VISIBLE)}>
            <TextureButton asChild variant="paper" size="round" className="w-fit">
              {whatsappUrl ? (
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {copy.button}
                  <span className="sr-only">({messages.common.opensNewTab})</span>
                </a>
              ) : (
                <a href={`mailto:${site.emails.contact}`}>{copy.button}</a>
              )}
            </TextureButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
