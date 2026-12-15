"use client";

import Image from "next/image";

import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const EMPLOYERS = [
  {
    name: "Mercado Libre",
    src: "/companies/mercado-libre-bw.webp",
    width: 110,
    height: 28,
    className: "h-7",
  },
  {
    name: "Coderhouse",
    src: "/companies/coderhouse.svg",
    width: 673,
    height: 81,
    className: "h-3.5",
  },
  { name: "PUMA", src: "/companies/puma.svg", width: 24, height: 19, className: "h-5" },
  { name: "NFTYDoor", src: "/companies/nftydoor.svg", width: 1092, height: 243, className: "h-5" },
];

const LOGO_DELAYS = [
  "[animation-delay:400ms]",
  "[animation-delay:460ms]",
  "[animation-delay:520ms]",
  "[animation-delay:580ms]",
];

const TRACK_CLASS =
  "flex shrink-0 animate-marquee-loop items-center gap-12 pr-12 [animation-duration:22s] motion-reduce:animate-none";

function Logos({ intro }: { intro: boolean }) {
  return EMPLOYERS.map((employer, index) => (
    <li
      key={employer.name}
      className={cn(
        "flex shrink-0 items-center",
        intro && ["animate-hero-image", LOGO_DELAYS[index]],
      )}
    >
      <Image
        src={employer.src}
        alt={employer.name}
        width={employer.width}
        height={employer.height}
        quality={100}
        className={`${employer.className} w-auto brightness-0 select-none`}
      />
    </li>
  ));
}

export function HeroEmployers({ fullWidth = false }: { fullWidth?: boolean }) {
  const { messages } = useI18n();
  const intro = !fullWidth;

  return (
    <div>
      <p
        className={cn(
          "font-sans text-base leading-6 text-muted",
          intro && "animate-hero-image [animation-delay:300ms] [animation-duration:500ms]",
        )}
      >
        {messages.home.hero.employersLine}:
      </p>
      <div
        className={cn(
          "mt-4 flex overflow-hidden opacity-55 mask-x-from-80% mask-x-to-100%",
          !fullWidth && "max-w-[720px]",
        )}
      >
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined} className={TRACK_CLASS}>
            <Logos intro={intro} />
          </ul>
        ))}
      </div>
    </div>
  );
}
