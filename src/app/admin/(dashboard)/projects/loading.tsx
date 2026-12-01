import { Skeleton, SkeletonTable } from "@/components/ui/Skeleton";

export default function ProjectsLoading() {
  return (
    <div className="mx-auto max-w-[1180px]" role="status" aria-label="Loading projects">
      <div className="border-b border-line pb-7">
        <Skeleton className="h-2.5 w-28" />
        <Skeleton className="mt-5 h-9 w-[260px] max-w-full" />
        <Skeleton className="mt-4 h-2.5 w-[420px] max-w-[80%]" />
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        <Skeleton className="h-9 w-24" />
        <Skeleton className="h-9 w-28" />
        <Skeleton className="h-9 w-20" />
      </div>
      <div className="mt-6">
        <SkeletonTable rows={6} />
      </div>
    </div>
  );
}
