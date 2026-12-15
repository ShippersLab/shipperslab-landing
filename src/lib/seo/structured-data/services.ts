import type { Graph, Service, WebPage } from "schema-dts";

import { getService, SERVICES_UPDATED, type ServicePageId } from "@/content/services";
import { getServiceContent } from "@/content/services/content";
import { languageTags, type Locale } from "@/i18n/config";
import { localizedUrl } from "@/i18n/paths";
import { plainText } from "@/lib/seo/shared/text";
import { buildFaqPage, buildPageBreadcrumbStructuredData } from "@/lib/seo/structured-data/pages";
import { ORGANIZATION_ID, websiteId } from "@/lib/seo/structured-data/shared";
import { site } from "@/lib/site";

export function buildServiceStructuredData(id: ServicePageId, lang: Locale): Graph {
  const entry = getService(id);
  const content = getServiceContent(id, lang);
  const url = localizedUrl(entry.path, lang);

  const service: Service = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: content.navLabel,
    serviceType: content.navLabel,
    description: plainText(content.metaDescription),
    url,
    areaServed: { "@type": "Country", name: "Argentina" },
    provider: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: site.name,
      url: site.url,
    },
  };

  const page: WebPage = {
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: content.metaTitle,
    description: content.metaDescription,
    inLanguage: languageTags[lang],
    dateModified: SERVICES_UPDATED,
    isPartOf: { "@id": websiteId(lang) },
    about: { "@id": `${url}#service` },
    breadcrumb: { "@id": `${url}#breadcrumb` },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [
      service,
      page,
      ...buildPageBreadcrumbStructuredData(entry.path, content.navLabel, lang)["@graph"],
      buildFaqPage(url, content.faq.items, lang),
    ],
  };
}
