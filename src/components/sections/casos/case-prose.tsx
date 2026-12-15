import { Reveal } from "@/components/ui/animation/reveal";
import { WordReveal } from "@/components/ui/animation/word-reveal";
import { InlineText } from "@/components/ui/inline-text";

const CASE_LINK_CLASS =
  "font-medium text-ink transition-colors duration-300 ease-out hover:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
const HAS_LINK = /\[[^\]]+\]\([^)]+\)/;
const PARAGRAPH_DELAY = 0.15;

type CaseProseProps = {
  paragraphs: readonly string[];
};

export function CaseProse({ paragraphs }: CaseProseProps) {
  return (
    <div className="flex flex-col gap-5 text-base leading-relaxed text-muted">
      {paragraphs.map((paragraph, index) =>
        HAS_LINK.test(paragraph) ? (
          <Reveal key={paragraph} as="p" delay={(0.2 + index * PARAGRAPH_DELAY) * 1000}>
            <InlineText className={CASE_LINK_CLASS} text={paragraph} />
          </Reveal>
        ) : (
          <WordReveal key={paragraph} text={paragraph} delay={0.2 + index * PARAGRAPH_DELAY} />
        ),
      )}
    </div>
  );
}
