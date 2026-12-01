import { Skeleton, SkeletonText } from "@/components/ui/Skeleton";

export default function LabLoading() {
  return (
    <div className="shell pb-24 pt-[132px] md:pt-[160px]" role="status" aria-label="Loading the lab">
      <Skeleton className="h-2.5 w-36" />
      <Skeleton className="mt-7 h-[clamp(3rem,7.4vw,6rem)] w-[min(520px,80vw)]" />
      <SkeletonText lines={2} className="mt-8 max-w-[54ch]" />
      <div className="mt-10 flex gap-2 border-y border-line py-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className="h-8 w-28" />
        ))}
      </div>
      <Skeleton className="mt-8 h-[420px] w-full sm:h-[540px]" />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index}>
            <Skeleton className="aspect-[4/3] w-full" />
            <Skeleton className="mt-4 h-3 w-3/4" />
            <Skeleton className="mt-2 h-2 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  );
}
