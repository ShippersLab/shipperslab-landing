"use client";

import { TextureButton } from "@/components/ui/button/texture-button";
import { SectionHeading } from "@/components/ui/section/section-heading";
import { LocalizedLink } from "@/i18n/link";
import { useI18n } from "@/i18n/provider";
import { eventopsImages } from "@/lib/projects/eventops";
import { estacionarImages } from "@/lib/projects/estacionar";
import { tuturneroImages } from "@/lib/projects/tuturnero";
import { ProjectCard } from "@/components/sections/projects/project-card";

const images = {
  eventops: eventopsImages.hero,
  tuturnero: tuturneroImages.hero,
  estacionar: estacionarImages.cover,
} as const;

type ProjectId = keyof typeof images;

export function Projects() {
  const { messages } = useI18n();
  const copy = messages.home.projects;

  return (
    <section id="proyectos" className="mx-auto w-full max-w-content px-4 py-24 sm:px-6 sm:py-32">
      <SectionHeading
        title={copy.title}
        description={copy.description}
        action={
          <TextureButton asChild variant="secondary" size="square">
            <LocalizedLink href="/casos">{copy.allCta}</LocalizedLink>
          </TextureButton>
        }
      />
      <ul className="mt-16 grid grid-cols-1 gap-x-5 gap-y-16 sm:mt-20 lg:grid-cols-3">
        {copy.items.map((item, index) => (
          <ProjectCard
            key={item.id}
            index={index}
            id={item.id}
            title={item.title}
            headline={item.headline}
            description={item.description}
            image={images[item.id as ProjectId]}
            alt={messages.casos[item.id as ProjectId].heroAlt}
          />
        ))}
      </ul>
    </section>
  );
}
