import { Skeleton, SkeletonTable } from "@/components/ui/Skeleton";

export default function CvLoading() {
  return (
    <div className="mx-auto max-w-[1180px]" role="status" aria-label="Loading CV management">
      <div className="border-b border-line pb-7">
        <Skeleton className="h-2.5 w-28" />
        <Skeleton className="mt-5 h-9 w-[300px] max-w-full" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Skeleton className="aspect-[210/297] w-full" />
        <SkeletonTable rows={4} />
      </div>
    </div>
  );
}
