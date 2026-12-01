import { Skeleton, SkeletonTable } from "@/components/ui/Skeleton";

export default function LabLoading() {
  return (
    <div className="mx-auto max-w-[1180px]" role="status" aria-label="Loading lab management">
      <div className="border-b border-line pb-7">
        <Skeleton className="h-2.5 w-28" />
        <Skeleton className="mt-5 h-9 w-[180px]" />
        <Skeleton className="mt-4 h-2.5 w-[520px] max-w-[80%]" />
      </div>
      <div className="mt-6">
        <SkeletonTable rows={8} />
      </div>
    </div>
  );
}
