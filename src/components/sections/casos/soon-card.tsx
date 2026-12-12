import { PlusIcon } from "@/components/ui/icons";
import { LocalizedLink } from "@/i18n/link";

type SoonCardProps = {
  title: string;
  description: string;
  cta: string;
};

export function SoonCard({ title, description, cta }: SoonCardProps) {
  return (
    <LocalizedLink
      href="/empecemos"
      className="group flex h-full flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      <div className="flex aspect-[16/10] items-center justify-center rounded-2xl border border-dashed border-border transition-colors duration-200 ease-out group-hover:border-muted">
        <PlusIcon className="size-8 text-muted" />
      </div>
      <p className="mt-5 text-sm text-muted">{cta}</p>
      <h2 className="mt-1 font-sans text-lg font-medium text-ink">{title}</h2>
      <p className="mt-2 line-clamp-2 text-base text-muted">{description}</p>
    </LocalizedLink>
  );
}
