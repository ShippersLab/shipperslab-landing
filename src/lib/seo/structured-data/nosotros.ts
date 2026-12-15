import type { AboutPage, BreadcrumbList, Graph } from "schema-dts";

import { languageTags, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/get-messages";
import { localizedUrl } from "@/i18n/paths";
import {
  buildFounders,
  homeLabel,
  ORGANIZATION_ID,
  websiteId,
} from "@/lib/seo/structured-data/shared";

export function buildNosotrosStructuredData(lang: Locale): Graph {
  const messages = getMessages(lang);
  const page = messages.nosotros;
  const url = localizedUrl("/nosotros", lang);

  const aboutPage: AboutPage = {
    "@type": "AboutPage",
    "@id": `${url}#webpage`,
    url,
    name: page.metaTitle,
    description: page.metaDescription,
    inLanguage: languageTags[lang],
    isPartOf: { "@id": websiteId(lang) },
    about: { "@id": ORGANIZATION_ID },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  const breadcrumb: BreadcrumbList = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: homeLabel(lang),
        item: localizedUrl("/", lang),
      },
      {
        "@type": "ListItem",
        position: 2,
        name: messages.nav.nosotros,
        item: url,
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [aboutPage, breadcrumb, ...buildFounders(lang)],
  };
}
