import { Container } from "@/components/ui/section/container";
import { Skeleton } from "@/components/ui/skeleton/skeleton";
import { SkeletonStatus } from "@/components/ui/skeleton/skeleton-status";

function TextLines({ lines, className }: { lines: number; className?: string }) {
  return (
    <div className={className}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          className={index === lines - 1 ? "mt-3 h-4 w-2/3" : "mt-3 h-4 w-full first:mt-0"}
        />
      ))}
    </div>
  );
}

function CaseRowSkeleton() {
  return (
    <div className="mt-14 grid gap-4 border-t border-border pt-8 first:mt-0 sm:mt-20 sm:pt-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
      <Skeleton className="h-8 w-48" />
      <TextLines lines={3} className="max-w-2xl" />
    </div>
  );
}

export function ArticlesIndexSkeleton() {
  return (
    <SkeletonStatus>
      <Container>
        <div className="py-16 sm:py-24">
          <Skeleton className="h-12 w-full max-w-lg sm:h-14" />
          <TextLines lines={2} className="mt-6 max-w-xl" />
        </div>
        <div className="grid gap-x-6 gap-y-16 pb-24 sm:pb-32 md:grid-cols-2">
          {[0, 1, 2, 3].map((item) => (
            <div key={item}>
              <Skeleton className="aspect-16/10 w-full" />
              <Skeleton className="mt-5 h-6 w-4/5" />
              <TextLines lines={2} className="mt-3" />
            </div>
          ))}
        </div>
      </Container>
    </SkeletonStatus>
  );
}

export function ArticleSkeleton() {
  return (
    <SkeletonStatus className="mx-auto w-full max-w-article px-4 sm:px-6">
      <div className="py-12 sm:py-20">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="mt-6 h-10 w-full" />
        <Skeleton className="mt-3 h-10 w-2/3" />
        <Skeleton className="mt-5 h-4 w-56" />
        <Skeleton className="mt-10 aspect-16/10 w-full" />
        <TextLines lines={5} className="mt-10" />
      </div>
    </SkeletonStatus>
  );
}

export function CaseDetailSkeleton() {
  return (
    <SkeletonStatus>
      <Container className="pt-12 sm:pt-20">
        <Skeleton className="h-5 w-28" />
        <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="w-full max-w-2xl">
            <Skeleton className="h-12 w-2/3 sm:h-14" />
            <TextLines lines={2} className="mt-6 max-w-xl" />
          </div>
          <Skeleton className="h-10 w-full rounded-full sm:mt-2.5 sm:w-44" />
        </div>
        <Skeleton className="mt-12 aspect-video w-full rounded-lg sm:mt-16" />
        <div className="mt-24 sm:mt-32">
          <CaseRowSkeleton />
          <CaseRowSkeleton />
        </div>
      </Container>
    </SkeletonStatus>
  );
}
