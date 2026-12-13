import { StaggerReveal } from "@/components/ui/animation/stagger-reveal";

const LEAD_MAX_LENGTH = 42;

function splitLead(item: string) {
  const match = /[.?] /.exec(item);
  if (!match || match.index + 1 > LEAD_MAX_LENGTH) {
    return { lead: "", rest: item };
  }
  return {
    lead: item.slice(0, match.index + 1),
    rest: item.slice(match.index + 2),
  };
}

type ArticleListProps = {
  items: readonly string[];
  ordered?: boolean;
};

export function ArticleList({ items, ordered }: ArticleListProps) {
  return (
    <StaggerReveal as={ordered ? "ol" : "ul"}>
      {items.map((item) => {
        const { lead, rest } = splitLead(item);
        return (
          <li key={item}>
            {lead ? <span className="text-ink">{lead} </span> : null}
            {rest}
          </li>
        );
      })}
    </StaggerReveal>
  );
}
