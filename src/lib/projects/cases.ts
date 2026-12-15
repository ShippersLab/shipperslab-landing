import type { StaticImageData } from "next/image";

import logo from "@/assets/images/projects/estacionar/logo.webp";
import eventopsCard from "@/assets/images/projects/eventops/card.webp";
import tuturneroCard from "@/assets/images/projects/tuturnero/card.webp";

export type CaseMedia =
  | { kind: "screenshot"; image: StaticImageData }
  | { kind: "logo"; image: StaticImageData };

export const caseMedia = {
  eventops: { kind: "screenshot", image: eventopsCard },
  tuturnero: { kind: "screenshot", image: tuturneroCard },
  estacionar: { kind: "logo", image: logo },
} satisfies Record<string, CaseMedia>;

export type CaseId = keyof typeof caseMedia;
