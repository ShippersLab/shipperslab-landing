import { ArticleList } from "@/components/sections/articles/article-list";
import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { Reveal } from "@/components/ui/animation/reveal";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { RichText } from "@/components/ui/rich-text";
import type { ServiceContent } from "@/content/services/types";
import { slugifyHeading } from "@/lib/articles";

export function ServiceBody({ content }: { content: ServiceContent }) {
  return (
    <div className="prose-article prose mt-10">
      {content.sections.map((section) => (
        <section key={section.title} id={slugifyHeading(section.title)}>
          <BlurReveal>
            <h2>{section.title}</h2>
          </BlurReveal>
          {section.paragraphs?.map((paragraph) => (
            <Reveal as="p" key={paragraph}>
              <RichText text={paragraph} />
            </Reveal>
          ))}
          {section.items ? <ArticleList items={section.items} ordered={section.ordered} /> : null}
        </section>
      ))}

      <section id={slugifyHeading(content.faq.title)}>
        <BlurReveal>
          <h2>{content.faq.title}</h2>
        </BlurReveal>
        <BlurReveal className="not-prose">
          <FaqAccordion items={content.faq.items} className="mt-6" />
        </BlurReveal>
      </section>
    </div>
  );
}
