import { ArticleList } from "@/components/sections/articles/article-list";
import { ArticleTable } from "@/components/sections/articles/article-table";
import { BlurReveal } from "@/components/ui/animation/blur-reveal";
import { Reveal } from "@/components/ui/animation/reveal";
import { TextureButton } from "@/components/ui/button/texture-button";
import { FaqAccordion } from "@/components/ui/faq-accordion";
import { RichText } from "@/components/ui/rich-text";
import type { ArticleContent } from "@/content/articles/types";
import { LocalizedLink } from "@/i18n/link";
import { slugifyHeading } from "@/lib/articles";

export function ArticleBody({ article }: { article: ArticleContent }) {
  return (
    <div className="prose-article prose mt-10">
      {article.intro.map((paragraph) => (
        <Reveal as="p" key={paragraph}>
          <RichText text={paragraph} />
        </Reveal>
      ))}

      {article.sections.map((section) => (
        <section key={section.title} id={slugifyHeading(section.title)}>
          <BlurReveal>
            <h2>{section.title}</h2>
          </BlurReveal>
          {section.paragraphs.map((paragraph) => (
            <Reveal as="p" key={paragraph}>
              <RichText text={paragraph} />
            </Reveal>
          ))}
          {section.items ? <ArticleList items={section.items} ordered={section.ordered} /> : null}
          {section.table ? (
            <BlurReveal>
              <ArticleTable table={section.table} />
            </BlurReveal>
          ) : null}
          {section.closing ? (
            <Reveal as="p">
              <RichText text={section.closing} />
            </Reveal>
          ) : null}
          {section.download ? (
            <Reveal className="not-prose mt-6 flex">
              <TextureButton asChild variant="secondary" size="round" className="w-fit">
                <a href={section.download.href} download>
                  {section.download.label}
                </a>
              </TextureButton>
            </Reveal>
          ) : null}
          {section.link ? (
            <Reveal className="not-prose mt-6 flex">
              <TextureButton asChild variant="secondary" size="round" className="w-fit">
                <LocalizedLink href={section.link.href}>{section.link.label}</LocalizedLink>
              </TextureButton>
            </Reveal>
          ) : null}
        </section>
      ))}

      <section id={slugifyHeading(article.checklist.title)}>
        <BlurReveal>
          <h2>{article.checklist.title}</h2>
        </BlurReveal>
        <Reveal as="p">{article.checklist.intro}</Reveal>
        <ArticleList items={article.checklist.items} />
        <Reveal as="p">{article.checklist.closing}</Reveal>
      </section>

      <section id={slugifyHeading(article.faq.title)}>
        <BlurReveal>
          <h2>{article.faq.title}</h2>
        </BlurReveal>
        <BlurReveal className="not-prose">
          <FaqAccordion items={article.faq.items} className="mt-6" />
        </BlurReveal>
      </section>
    </div>
  );
}
