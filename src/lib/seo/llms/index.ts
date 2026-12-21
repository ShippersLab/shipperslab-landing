import { buildWhatsAppUrl } from "@/lib/contact/message";
import es from "@/i18n/messages/es.json";
import { getArticleContent } from "@/content/articles/content";
import { services as servicePages } from "@/content/services";
import { getServiceContent } from "@/content/services/content";
import { getPublishedArticles } from "@/lib/articles";
import { organizationSummary } from "@/lib/seo/shared/organization";
import { site, team } from "@/lib/site";

const SUMMARY =
  "ShippersLab es un estudio de software de Santa Fe, Argentina. Ingenieros y diseñadores que construyen sistemas de gestión a medida, integraciones, bots con IA y webs para pymes y comercios. Alcance y precio por escrito antes de arrancar.";

const AUDIENCES = [
  "Pymes que hoy se manejan con Excel, WhatsApp, papel o sistemas viejos.",
  "Empresas de servicios que coordinan operaciones, equipos y cobros.",
  "Comercios y emprendedores que necesitan que los encuentren, reserven o pidan online.",
];

const EXPERIENCE =
  "Ingenieros con experiencia en infraestructura, AWS, backend, frontend e IA, que trabajaron en empresas como Mercado Libre, Coderhouse, PUMA y NFTYDoor, y en productos para clientes del exterior. Hablás directamente con las personas que construyen tu proyecto.";

const EVENTOPS_CASE =
  "EventOps es un producto propio de ShippersLab, en producción, pensado para empresas de sonido, iluminación y eventos. Reemplaza las planillas: cada evento se carga una vez y de ahí salen el calendario, el presupuesto, los pagos y los gastos.";

const TUTURNERO_CASE = `${es.casos.tuturnero.identity} es un turnero online en producción para negocios de Argentina que trabajan con turnos: canchas de fútbol 5, fútbol 7 y pádel, consultorios, profesionales independientes, peluquerías y estética. Cada negocio publica su página en ${site.tuturneroUrl}, con una galería de fotos del negocio: el cliente reserva con un link o un QR, sin cuenta, y las reservas no tienen comisión. Se sincroniza con Google Calendar y crea el link de Google Meet de los turnos a distancia.`;

function bullets(lines: string[]) {
  return lines.map((line) => `- ${line}`).join("\n");
}

function link(name: string, url: string, note?: string) {
  return `- [${name}](${url})${note ? `: ${note}` : ""}`;
}

export function buildLlmsTxt() {
  const whatsappUrl = buildWhatsAppUrl(site.whatsappNumber, es.contact.form.whatsappMessage);
  const founders = team.map((member) => {
    const links = member.links.map((link) => `[${link.network}](${link.url})`).join(", ");
    return `- ${member.name}, ${es.team.members[member.id].role}. ${es.team.members[member.id].bio} ${links}`;
  });
  const services = servicePages.map((service) => {
    const content = getServiceContent(service.id, "es");
    return link(content.navLabel, `${site.url}${service.path}`, content.metaDescription);
  });

  return [
    `# ${site.name}`,
    `> ${SUMMARY}`,
    `Versión en inglés: ${site.url}/en (mismas páginas bajo ${site.url}/en/...)`,
    organizationSummary,
    `Para quién:\n\n${bullets(AUDIENCES)}`,
    `Experiencia: ${EXPERIENCE}`,
    `Fundadores:\n\n${founders.join("\n")}`,
    `## Caso: ${es.casos.tuturnero.identity}\n\n${TUTURNERO_CASE}\n\n${[
      link("Caso Tuturnero", `${site.url}/casos/tuturnero`),
      link(es.casos.tuturnero.identity, site.tuturneroUrl),
    ].join("\n")}`,
    `## Caso: EventOps\n\n${EVENTOPS_CASE}\n\n${[
      link("Caso EventOps", `${site.url}/casos/eventops`),
      link("EventOps", site.eventopsUrl),
    ].join("\n")}`,
    `## Servicios\n\n${services.join("\n")}`,
    `## Artículos\n\n${getPublishedArticles()
      .map((post) =>
        link(
          getArticleContent(post.slug, "es").title,
          `${site.url}/articulos/${post.slug}`,
          `${getArticleContent(post.slug, "es").excerpt} (${post.datePublished})`,
        ),
      )
      .join("\n")}`,
    `## Nosotros\n\n${link(
      "Nosotros",
      `${site.url}/nosotros`,
      "quiénes somos, qué buscamos, cómo trabajamos y los cofundadores",
    )}`,
    `## Contacto\n\n${[
      link("Email", `mailto:${site.emails.contact}`, site.emails.contact),
      ...(whatsappUrl ? [link("WhatsApp", whatsappUrl, "escribinos directo")] : []),
      link("Agendar una llamada", site.calUrl),
    ].join("\n")}`,
    `## Optional\n\n${[
      link(
        es.casos.tuturnero.identity,
        site.tuturneroUrl,
        "turnero online en producción para canchas, consultorios, profesionales independientes, peluquerías y estética en Argentina",
      ),
      link(
        "EventOps",
        site.eventopsUrl,
        "producto propio en producción, sistema para empresas de eventos",
      ),
      link(
        "Casos y experiencia",
        `${site.url}/casos`,
        "proyectos propios: Tuturnero, de ShippersLab, en producción; EventOps en producción; y Estacionar, aún sin publicar",
      ),
      link("Caso Estacionar", `${site.url}/casos/estacionar`, "proyecto propio aún sin publicar"),
      link("X", site.social.x),
      link("Instagram", site.social.instagram),
      link("LinkedIn", site.social.linkedin),
    ].join("\n")}`,
  ].join("\n\n");
}
