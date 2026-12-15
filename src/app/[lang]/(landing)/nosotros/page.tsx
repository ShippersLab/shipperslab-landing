import type { Metadata } from "next";

import { Nosotros } from "@/components/sections/nosotros";
import { JsonLd } from "@/components/seo/json-ld";
import { getMessages } from "@/i18n/get-messages";
import { resolveLocale } from "@/i18n/params";
import { buildPageMetadata } from "@/lib/seo/metadata/page";
import { buildNosotrosStructuredData } from "@/lib/seo/structured-data";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/nosotros">): Promise<Metadata> {
  const lang = await resolveLocale(params);
  const messages = getMessages(lang).nosotros;

  return buildPageMetadata({
    title: messages.metaTitle,
    description: messages.metaDescription,
    path: "/nosotros",
    lang,
  });
}

export default async function NosotrosPage({ params }: PageProps<"/[lang]/nosotros">) {
  const lang = await resolveLocale(params);

  return (
    <>
      <JsonLd data={buildNosotrosStructuredData(lang)} />
      <Nosotros />
    </>
  );
}
