import type { Graph, Person, ProfessionalService, WebSite } from "schema-dts";

import { services } from "@/content/services";
import { getServiceContent } from "@/content/services/content";
import { languageTags, type Locale } from "@/i18n/config";
import { getMessages } from "@/i18n/get-messages";
import { localizedUrl } from "@/i18n/paths";
import { getOrganizationCopy, organizationIdentity } from "@/lib/seo/shared/organization";
import { ORGANIZATION_ID, websiteId } from "@/lib/seo/structured-data/shared";
import { site, team } from "@/lib/site";

export function buildHomeStructuredData(lang: Locale): Graph {
  const messages = getMessages(lang);
  const copy = getOrganizationCopy(lang);

  const founders: Person[] = team.map((member) => ({
    "@type": "Person",
    "@id": `${site.url}/#${member.id}`,
    name: member.name,
    jobTitle: messages.team.members[member.id].role,
    ...(member.avatar ? { image: `${site.url}${member.avatar}` } : {}),
    worksFor: { "@id": ORGANIZATION_ID },
    sameAs: member.links.map((link) => link.url),
  }));

  const organization: ProfessionalService = {
    "@type": "ProfessionalService",
    "@id": ORGANIZATION_ID,
    name: organizationIdentity.name,
    url: organizationIdentity.url,
    logo: organizationIdentity.logo,
    image: organizationIdentity.image,
    description: copy.description,
    slogan: copy.slogan,
    email: organizationIdentity.email,
    areaServed: [
      { "@type": "Country", name: copy.areaServed },
      { "@type": "AdministrativeArea", name: "Santa Fe" },
    ],
    address: {
      "@type": "PostalAddress",
      addressRegion: "Santa Fe",
      addressCountry: organizationIdentity.addressCountry,
    },
    knowsAbout: copy.knowsAbout,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: organizationIdentity.contactType,
      email: organizationIdentity.email,
      areaServed: organizationIdentity.addressCountry,
      availableLanguage: ["es", "en"],
    },
    sameAs: [...organizationIdentity.sameAs],
    founder: founders,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: messages.footer.servicesTitle,
      itemListElement: services.map((service) => {
        const content = getServiceContent(service.id, lang);
        const url = localizedUrl(service.path, lang);

        return {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            "@id": `${url}#service`,
            name: content.navLabel,
            description: content.metaDescription,
            url,
            areaServed: "AR",
            provider: { "@id": ORGANIZATION_ID },
          },
        };
      }),
    },
  };

  const website: WebSite = {
    "@type": "WebSite",
    "@id": websiteId(lang),
    url: localizedUrl("/", lang),
    name: site.name,
    inLanguage: languageTags[lang],
    publisher: { "@id": ORGANIZATION_ID },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website],
  };
}
