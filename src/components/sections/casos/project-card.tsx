import { type StaticImageData } from "next/image";

import { SkeletonImage } from "@/components/ui/skeleton/skeleton-image";
import { LocalizedLink } from "@/i18n/link";

type ProjectCardProps = {
  href: string;
  image: StaticImageData;
  imageAlt: string;
  tags: readonly string[];
  title: string;
  summary: string;
  priority?: boolean;
};

export function ProjectCard({
  href,
  image,
  imageAlt,
  tags,
  title,
  summary,
  priority,
}: ProjectCardProps) {
  return (
    <LocalizedLink
      href={href}
      className="group flex h-full flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border">
        <SkeletonImage
          src={image}
          alt={imageAlt}
          fill
          preload={priority}
          fetchPriority={priority ? "high" : "auto"}
          quality={90}
          sizes="(min-width: 1100px) 520px, (min-width: 640px) calc((100vw - 72px) / 2), 100vw"
          className="object-cover"
        />
      </div>
      <p className="mt-5 text-sm text-muted">{tags.slice(0, 2).join(" · ")}</p>
      <h2 className="mt-1 font-sans text-lg font-medium text-ink transition-colors duration-200 ease-out group-hover:text-muted">
        {title}
      </h2>
      <p className="mt-2 line-clamp-2 text-base text-muted">{summary}</p>
    </LocalizedLink>
  );
}
