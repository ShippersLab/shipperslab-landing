import type { MetadataRoute } from "next";

import { SERVICES_UPDATED, services } from "@/content/services";
import { locales } from "@/i18n/config";
import { languageAlternates, localizedUrl } from "@/i18n/paths";
import { getPublishedArticles } from "@/lib/articles";
import { projectRoutes } from "@/lib/projects";

const routes: { path: string; priority: number; lastModified?: string }[] = [
  { path: "", priority: 1 },
  ...services.map((service) => ({
    path: service.path,
    priority: 0.8,
    lastModified: SERVICES_UPDATED,
  })),
  { path: "/casos", priority: 0.8 },
  ...projectRoutes.map((route) => ({ path: `/casos/${route.slug}`, priority: 0.7 })),
  { path: "/nosotros", priority: 0.7 },
  { path: "/articulos", priority: 0.7 },
  ...getPublishedArticles().map((post) => ({
    path: `/articulos/${post.slug}`,
    priority: 0.6,
    lastModified: post.dateModified,
  })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap((route) =>
    locales.map((lang) => ({
      url: localizedUrl(route.path || "/", lang),
      changeFrequency: "monthly" as const,
      ...(route.lastModified ? { lastModified: route.lastModified } : {}),
      priority: route.priority,
      alternates: { languages: languageAlternates(route.path || "/") },
    })),
  );
}
