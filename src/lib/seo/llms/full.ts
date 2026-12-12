import es from "@/i18n/messages/es.json";
import { getPublishedBlogPosts } from "@/lib/blog";
import { projectRoutes } from "@/lib/projects";
import { blogCopy, buildBlogPost } from "@/lib/seo/llms/blog";
import { buildCasos, buildProject } from "@/lib/seo/llms/cases";
import { assertSourceCopy, joinBlocks } from "@/lib/seo/llms/copy";
import { buildHome, buildIdentity } from "@/lib/seo/llms/home";
import { organizationIdentity, organizationSummary } from "@/lib/seo/shared/organization";

export function buildLlmsFullTxt() {
  const published = getPublishedBlogPosts().filter((post) => post.published);
  const document = joinBlocks([
    buildIdentity(),
    organizationSummary,
    `Versión en inglés: ${organizationIdentity.url}/en (mismas páginas bajo ${organizationIdentity.url}/en/...)`,
    buildHome(),
    buildCasos(),
    ...projectRoutes.map((route) => buildProject(route.slug)),
    ...published.map((post) => buildBlogPost(post.slug)),
  ]);

  assertSourceCopy(organizationIdentity, document);
  assertSourceCopy(es.hero, document);
  assertSourceCopy(es.services, document);
  assertSourceCopy(es.casos, document);
  for (const post of published) {
    assertSourceCopy(blogCopy(post.slug), document);
  }

  return `${document}\n`;
}
