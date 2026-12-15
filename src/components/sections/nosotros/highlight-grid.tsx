import { ChartIcon, RefreshIcon, RobotIcon, RocketIcon } from "@/components/ui/icons";
import { StaggerReveal } from "@/components/ui/animation/stagger-reveal";

const ICONS = {
  growth: ChartIcon,
  time: RefreshIcon,
  automation: RobotIcon,
  ideas: RocketIcon,
};

type HighlightGridProps = {
  items: readonly { id: string; title: string; description: string }[];
};

export function HighlightGrid({ items }: HighlightGridProps) {
  return (
    <StaggerReveal
      as="ul"
      stagger={0.3}
      className="mt-10 grid gap-10 sm:mt-12 sm:grid-cols-2 lg:grid-cols-4"
    >
      {items.map((item) => {
        const Icon = ICONS[item.id as keyof typeof ICONS];

        return (
          <li key={item.id}>
            <span className="flex size-10 items-center justify-center rounded-lg border border-border text-ink">
              <Icon size={20} />
            </span>
            <h3 className="mt-5 font-display text-xl leading-tight tracking-display text-ink">
              {item.title}
            </h3>
            <p className="mt-2 text-base text-muted">{item.description}</p>
          </li>
        );
      })}
    </StaggerReveal>
  );
}
