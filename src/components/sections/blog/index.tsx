"use client";

import { DraftBadge } from "@/components/sections/blog/draft-badge";
import { ServiceCta } from "@/components/sections/service-page/service-cta";
import { ArcBandsBackground } from "@/components/ui/background/arc-bands-background";
import { SkeletonImage } from "@/components/ui/skeleton/skeleton-image";
import { LocalizedLink } from "@/i18n/link";
import { useI18n } from "@/i18n/provider";
import type { BlogPostSummary } from "@/content/blog/types";
import { formatBlogDate, type BlogPostMeta } from "@/lib/blog";

type BlogIndexItem = BlogPostSummary & {
  meta: BlogPostMeta;
};

type BlogIndexProps = {
  posts: readonly BlogIndexItem[];
};

export function BlogIndex({ posts }: BlogIndexProps) {
  const { locale, messages } = useI18n();
  const page = messages.blog;

  return (
    <div className="mx-auto w-full max-w-narrow px-4 sm:px-6">
      <header className="py-16 text-center sm:py-24">
        <h1 className="font-display text-4xl tracking-display text-balance text-ink sm:text-6xl">
          {page.title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-base text-muted sm:text-lg">{page.description}</p>
      </header>

      <div className="pb-24 sm:pb-32">
        {posts.length === 0 ? (
          <p className="rounded-2xl border border-border p-8 text-center text-base text-muted sm:p-12 sm:text-lg">
            {page.empty}
          </p>
        ) : (
          <ul className="grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map(({ meta: post, title, excerpt, readingMinutes }) => (
              <li key={post.slug}>
                <LocalizedLink
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
                >
                  <div className="relative isolate aspect-[16/10] overflow-hidden rounded-2xl border border-border bg-border/30">
                    <ArcBandsBackground
                      aria-hidden
                      className="absolute inset-0 -z-10 bg-transparent opacity-90"
                    />
                    <SkeletonImage
                      src={post.cover}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 340px, (min-width: 640px) calc((100vw - 72px) / 2), 100vw"
                      className="object-contain p-2 mix-blend-multiply sm:p-3"
                    />
                  </div>
                  {post.published ? null : <DraftBadge label={page.draft} />}
                  <p className="mt-5 text-sm text-muted">
                    {formatBlogDate(post.datePublished, locale)} ·{" "}
                    {page.readingTime.replace("{minutes}", String(readingMinutes))}
                  </p>
                  <h2 className="mt-1 font-sans text-lg font-medium text-balance text-ink transition-colors duration-200 ease-out group-hover:text-muted">
                    {title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-base text-muted">{excerpt}</p>
                </LocalizedLink>
              </li>
            ))}
          </ul>
        )}

        <ServiceCta
          title={page.ctaTitle}
          description={page.ctaDescription}
          button={page.ctaButton}
        />
      </div>
    </div>
  );
}
