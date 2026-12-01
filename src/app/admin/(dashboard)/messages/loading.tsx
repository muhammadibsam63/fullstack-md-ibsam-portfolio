import { Skeleton, SkeletonTable } from "@/components/ui/Skeleton";

export default function MessagesLoading() {
  return (
    <div className="mx-auto max-w-[1180px]" role="status" aria-label="Loading messages">
      <div className="border-b border-line pb-7">
        <Skeleton className="h-2.5 w-28" />
        <Skeleton className="mt-5 h-9 w-[280px] max-w-full" />
      </div>
      <div className="mt-6">
        <SkeletonTable rows={6} />
      </div>
    </div>
  );
}
