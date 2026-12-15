import { CaseProse } from "@/components/sections/casos/case-prose";
import { CaseRow } from "@/components/sections/casos/case-row";

type CaseSectionsProps = {
  sections: readonly { title: string; body: readonly string[] }[];
};

export function CaseSections({ sections }: CaseSectionsProps) {
  return (
    <div className="mt-24 flex flex-col gap-14 sm:mt-32 sm:gap-20">
      {sections.map((section) => (
        <CaseRow key={section.title} title={section.title}>
          <CaseProse paragraphs={section.body} />
        </CaseRow>
      ))}
    </div>
  );
}
