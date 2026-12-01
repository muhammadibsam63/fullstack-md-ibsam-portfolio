import { Skeleton, SkeletonTable } from "@/components/ui/Skeleton";

export default function MediaLoading() {
  return (
    <div className="mx-auto max-w-[1180px]" role="status" aria-label="Loading media library">
      <div className="border-b border-line pb-7">
        <Skeleton className="h-2.5 w-28" />
        <Skeleton className="mt-5 h-9 w-[320px] max-w-full" />
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <Skeleton key={index} className="aspect-[4/3] w-full" />
        ))}
      </div>
      <div className="mt-6">
        <SkeletonTable rows={4} />
      </div>
    </div>
  );
}
