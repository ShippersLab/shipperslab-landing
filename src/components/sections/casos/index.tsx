"use client";

import { ProjectCard } from "@/components/sections/casos/project-card";
import { SoonCard } from "@/components/sections/casos/soon-card";
import { useI18n } from "@/i18n/provider";
import { estacionarImages } from "@/lib/projects/estacionar";
import { eventopsImages } from "@/lib/projects/eventops";
import { tuturneroImages } from "@/lib/projects/tuturnero";

export function Casos() {
  const { messages } = useI18n();
  const page = messages.casos;

  return (
    <div className="mx-auto w-full max-w-content px-4 sm:px-6">
      <header className="py-16 text-center sm:py-24">
        <h1 className="font-display text-4xl tracking-display text-balance text-ink sm:text-6xl">
          {page.title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">{page.description}</p>
      </header>

      <div className="grid grid-cols-1 gap-x-6 gap-y-14 pb-24 sm:grid-cols-2 sm:pb-32">
        <ProjectCard
          href="/casos/tuturnero"
          image={tuturneroImages.hero}
          imageAlt={page.tuturnero.heroAlt}
          tags={page.tuturnero.tags}
          title={page.tuturnero.title}
          summary={page.tuturnero.summary}
          priority
        />
        <ProjectCard
          href="/casos/eventops"
          image={eventopsImages.hero}
          imageAlt={page.eventops.heroAlt}
          tags={page.eventops.tags}
          title={page.eventops.title}
          summary={page.eventops.summary}
        />
        <ProjectCard
          href="/casos/estacionar"
          image={estacionarImages.cover}
          imageAlt={page.estacionar.heroAlt}
          tags={page.estacionar.tags}
          title={page.estacionar.title}
          summary={page.estacionar.summary}
        />
        <SoonCard
          title={page.soon.title}
          description={page.soon.description}
          cta={page.ctaButton}
        />
      </div>
    </div>
  );
}
