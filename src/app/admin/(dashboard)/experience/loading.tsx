import { Skeleton, SkeletonTable } from "@/components/ui/Skeleton";

export default function ExperienceLoading() {
  return (
    <div className="mx-auto max-w-[1180px]" role="status" aria-label="Loading experience">
      <div className="border-b border-line pb-7">
        <Skeleton className="h-2.5 w-28" />
        <Skeleton className="mt-5 h-9 w-[300px] max-w-full" />
        <Skeleton className="mt-4 h-2.5 w-[460px] max-w-[80%]" />
      </div>
      <div className="mt-6">
        <SkeletonTable rows={6} />
      </div>
    </div>
  );
}
