import es from "@/i18n/messages/es.json";
import {
  bullets,
  canonical,
  contactUrl,
  heading,
  joinBlocks,
  page,
  renderCopy,
} from "@/lib/seo/llms/copy";
import { organizationIdentity } from "@/lib/seo/shared/organization";
import { team } from "@/lib/site";

export function buildIdentity() {
  const founders = team.map((member) => {
    const links = member.links.map((item) => item.url).join(" ");
    return `- ${member.name}, ${es.team.members[member.id].role}. ${links}`;
  });

  const identity = [
    `url: ${organizationIdentity.url}`,
    `email: ${organizationIdentity.email}`,
    `areaServed: ${organizationIdentity.areaServed}`,
    `region: ${organizationIdentity.region}`,
    `addressCountry: ${organizationIdentity.addressCountry}`,
    `contactType: ${organizationIdentity.contactType}`,
    `logo: ${organizationIdentity.logo}`,
    `image: ${organizationIdentity.image}`,
  ].join("\n");

  return joinBlocks([
    `# ${organizationIdentity.name}`,
    `> ${organizationIdentity.description}`,
    organizationIdentity.slogan,
    identity,
    bullets(organizationIdentity.knowsAbout),
    bullets(organizationIdentity.sameAs),
    founders.join("\n"),
  ]);
}

function buildHomeServices() {
  const items = es.services.items.map((service) => {
    const preview = service.description.includes("{EventOps}")
      ? es.services.eventopsPreviewAlt
      : service.description.includes("{Tuturnero}")
        ? es.services.tuturneroPreviewAlt
        : undefined;

    return joinBlocks([
      heading(4, service.title),
      renderCopy(service.description),
      preview,
      bullets(service.includes.map(renderCopy)),
      service.audience,
    ]);
  });

  return joinBlocks([
    heading(3, es.services.title),
    es.services.description,
    ...items,
    `[${es.services.casesCta}](${canonical("/casos")})`,
  ]);
}

export function buildHome() {
  return page("/", [
    heading(3, es.hero.title),
    es.hero.description,
    es.hero.imageAlt,
    `[${es.hero.primaryCta}](${contactUrl()})`,
    es.hero.whatsappMessage,
    `[${es.hero.secondaryCta}](${canonical("/casos")})`,
    buildHomeServices(),
    heading(3, es.cta.title),
    es.cta.description,
    `[${es.cta.button}](${contactUrl()})`,
  ]);
}
