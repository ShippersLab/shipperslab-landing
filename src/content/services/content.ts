import "server-only";

import sistemasDeGestionEn from "@/content/services/sistemas-de-gestion/en.json";
import sistemasDeGestionEs from "@/content/services/sistemas-de-gestion/es.json";
import botsConIaEn from "@/content/services/bots-con-ia/en.json";
import botsConIaEs from "@/content/services/bots-con-ia/es.json";
import websYCatalogosEn from "@/content/services/webs-y-catalogos/en.json";
import websYCatalogosEs from "@/content/services/webs-y-catalogos/es.json";
import integracionesEn from "@/content/services/integraciones/en.json";
import integracionesEs from "@/content/services/integraciones/es.json";
import productosDigitalesEn from "@/content/services/productos-digitales/en.json";
import productosDigitalesEs from "@/content/services/productos-digitales/es.json";

import type { ServicePageId } from "@/content/services";
import type { ServiceContent } from "@/content/services/types";
import type { Locale } from "@/i18n/config";

const serviceContent = {
  "sistemas-de-gestion": { es: sistemasDeGestionEs, en: sistemasDeGestionEn },
  "bots-con-ia": { es: botsConIaEs, en: botsConIaEn },
  "webs-y-catalogos": { es: websYCatalogosEs, en: websYCatalogosEn },
  integraciones: { es: integracionesEs, en: integracionesEn },
  "productos-digitales": { es: productosDigitalesEs, en: productosDigitalesEn },
} satisfies Record<ServicePageId, Record<Locale, ServiceContent>>;

export function getServiceContent(id: ServicePageId, locale: Locale): ServiceContent {
  return serviceContent[id][locale];
}
