import { StaggerReveal } from "@/components/ui/animation/stagger-reveal";
import { SkeletonImage } from "@/components/ui/skeleton/skeleton-image";

type MerchGalleryProps = {
  items: readonly { image: string; alt: string }[];
  delay?: number;
};

export function MerchGallery({ items, delay }: MerchGalleryProps) {
  return (
    <StaggerReveal
      as="ul"
      delay={delay}
      className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-6"
    >
      {items.map((item, index) => (
        <li key={item.image}>
          <div className="relative aspect-4/3 overflow-hidden rounded-lg">
            <SkeletonImage
              src={item.image}
              alt={item.alt}
              fill
              quality={100}
              loading={index < 2 ? "eager" : "lazy"}
              fetchPriority={index === 0 ? "high" : "auto"}
              sizes="(min-width: 1200px) 564px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </li>
      ))}
    </StaggerReveal>
  );
}
