import { Fragment } from "react";

import { LocalizedLink } from "@/i18n/link";

const LINK = /(\[[^\]]+\]\([^)]+\))/;
const PARTS = /^\[([^\]]+)\]\(([^)]+)\)$/;

export function RichText({ text }: { text: string }) {
  return text.split(LINK).map((chunk, index) => {
    const match = PARTS.exec(chunk);
    if (!match) return <Fragment key={index}>{chunk}</Fragment>;
    const [, label, href] = match;
    return href.startsWith("/") ? (
      <LocalizedLink key={index} href={href}>
        {label}
      </LocalizedLink>
    ) : (
      <a key={index} href={href} target="_blank" rel="noopener noreferrer">
        {label}
      </a>
    );
  });
}
