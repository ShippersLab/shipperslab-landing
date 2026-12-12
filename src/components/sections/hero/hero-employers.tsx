"use client";

import Image from "next/image";

import { useI18n } from "@/i18n/provider";

const EMPLOYERS = [
  {
    name: "Mercado Libre",
    src: "/companies/mercado-libre-bw.png",
    width: 1000,
    height: 255,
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
  "[animation-delay:540ms]",
  "[animation-delay:620ms]",
  "[animation-delay:700ms]",
  "[animation-delay:780ms]",
];

const TRACK_CLASS =
  "flex shrink-0 animate-marquee-loop items-center gap-12 pr-12 [animation-duration:22s] motion-reduce:animate-none";

function Logos() {
  return EMPLOYERS.map((employer, index) => (
    <li
      key={employer.name}
      className={`flex shrink-0 animate-hero-image items-center ${LOGO_DELAYS[index]}`}
    >
      <Image
        src={employer.src}
        alt={employer.name}
        width={employer.width}
        height={employer.height}
        unoptimized
        className={`${employer.className} w-auto brightness-0 select-none`}
      />
    </li>
  ));
}

export function HeroEmployers() {
  const { messages } = useI18n();

  return (
    <div>
      <p className="animate-hero-image font-sans text-base leading-6 text-muted [animation-delay:400ms]">
        {messages.home.hero.employersLine}:
      </p>
      <div className="mt-4 flex max-w-[720px] overflow-hidden opacity-55 mask-x-from-80% mask-x-to-100%">
        {[0, 1, 2, 3].map((copy) => (
          <ul key={copy} aria-hidden={copy > 0 || undefined} className={TRACK_CLASS}>
            <Logos />
          </ul>
        ))}
      </div>
    </div>
  );
}
