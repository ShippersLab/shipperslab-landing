import type { Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/get-messages";
import es from "@/i18n/messages/es.json";
import { site } from "@/lib/site";

export const organizationIdentity = {
  name: site.name,
  url: site.url,
  logo: `${site.url}/logo/accent.svg`,
  image: `${site.url}/opengraph-image.jpg`,
  description: es.seo.home.description,
  slogan: es.hero.title,
  email: site.emails.contact,
  areaServed: "Argentina",
  region: "Santa Fe",
  addressCountry: "AR",
  contactType: "sales",
  knowsAbout: [
    "Software a medida",
    "Sistemas de gestión",
    "Integraciones",
    "Bots con IA",
    "Agentes de IA",
    "Automatizaciones",
    "Desarrollo web",
    "Tiendas online",
    "Desarrollo de productos digitales y MVP",
  ],
  sameAs: [site.social.instagram, site.social.x, site.social.linkedin, site.social.github],
} as const;

export const organizationSummary = [
  "Qué hacemos: sistemas de gestión a medida, agentes de IA y automatizaciones, integraciones, webs, tiendas online, turnos y catálogos, y productos digitales desde cero.",
  "Para quién: pymes, comercios y emprendedores de Santa Fe y de toda Argentina.",
  `Cómo trabajamos: charla gratis de 30 minutos, alcance y precio por escrito, avances cada semana.`,
  `Cómo contactarnos: ${site.emails.contact}, WhatsApp o una llamada en ${site.calUrl}.`,
].join(" ");

const knowsAboutEn = [
  "Custom software",
  "Management systems",
  "Integrations",
  "AI bots",
  "AI agents",
  "Automation",
  "Web development",
  "Online stores",
  "Digital product and MVP development",
];

export function getOrganizationCopy(lang: Locale) {
  const messages = getMessages(lang);

  return {
    description: messages.seo.home.description,
    slogan: messages.hero.title,
    knowsAbout: lang === "es" ? [...organizationIdentity.knowsAbout] : knowsAboutEn,
    areaServed: lang === "es" ? organizationIdentity.areaServed : "Argentina",
  };
}
