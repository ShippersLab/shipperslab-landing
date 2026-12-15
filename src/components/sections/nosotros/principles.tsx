import { StaggerReveal } from "@/components/ui/animation/stagger-reveal";

type PrinciplesProps = {
  items: readonly { title: string; description: string }[];
};

export function Principles({ items }: PrinciplesProps) {
  return (
    <StaggerReveal as="ul" stagger={0.3} className="mt-10 grid gap-10 sm:mt-12 md:grid-cols-3">
      {items.map((item) => (
        <li key={item.title}>
          <h3 className="font-display text-xl leading-tight tracking-display text-ink">
            {item.title}
          </h3>
          <p className="mt-2 text-base text-muted">{item.description}</p>
        </li>
      ))}
    </StaggerReveal>
  );
}
