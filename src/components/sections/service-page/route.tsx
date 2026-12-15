import type { Metadata } from "next";

import { ServicePage } from "@/components/sections/service-page";
import { JsonLd } from "@/components/seo/json-ld";
import { getService, services, type ServicePageId } from "@/content/services";
import { getServiceContent } from "@/content/services/content";
import { getMessages } from "@/i18n/get-messages";
import { resolveLocale } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo/metadata/page";
import { buildServiceStructuredData } from "@/lib/seo/structured-data";

type ServiceRouteProps = {
  params: Promise<{ lang: string }>;
};

export function createServiceRoute(id: ServicePageId) {
  const service = getService(id);

  async function generateMetadata({ params }: ServiceRouteProps): Promise<Metadata> {
    const lang = await resolveLocale(params);
    const content = getServiceContent(id, lang);

    return buildPageMetadata({
      title: content.metaTitle,
      description: content.metaDescription,
      path: service.path,
      lang,
    });
  }

  async function Page({ params }: ServiceRouteProps) {
    const lang = await resolveLocale(params);
    const messages = getMessages(lang);
    const related = services
      .filter((other) => other.id !== id)
      .map((other) => ({ href: other.path, label: getServiceContent(other.id, lang).navLabel }));

    return (
      <>
        <JsonLd data={buildServiceStructuredData(id, lang)} />
        <ServicePage
          content={getServiceContent(id, lang)}
          homeLabel={messages.articles.home}
          related={related}
          relatedTitle={messages.articles.servicesTitle}
        />
      </>
    );
  }

  return { generateMetadata, Page };
}
