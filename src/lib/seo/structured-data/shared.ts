import type { Person } from "schema-dts";

import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/get-messages";
import { localizedUrl } from "@/i18n/paths";
import { site, team } from "@/lib/site";

export const ORGANIZATION_ID = `${site.url}/#organization`;

export function websiteId(lang: Locale) {
  return `${localizedUrl("/", lang)}/#website`;
}

export function homeLabel(lang: Locale) {
  return getMessages(lang).articles.home;
}

export function casosLabel(lang: Locale) {
  return getMessages(lang).nav.casos;
}

export function buildFounders(lang: Locale): Person[] {
  const messages = getMessages(lang);

  return team.map((member) => ({
    "@type": "Person",
    "@id": `${site.url}/#${member.id}`,
    name: member.name,
    jobTitle: messages.team.members[member.id].role,
    ...(member.avatar ? { image: `${site.url}${member.avatar}` } : {}),
    worksFor: { "@id": ORGANIZATION_ID },
    sameAs: member.links.map((link) => link.url),
  }));
}
