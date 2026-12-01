import { Skeleton, SkeletonText } from "@/components/ui/Skeleton";

export default function ExperienceLoading() {
  return (
    <div className="shell pb-24 pt-[132px] md:pt-[160px]" role="status" aria-label="Loading experience">
      <Skeleton className="h-2.5 w-44" />
      <Skeleton className="mt-7 h-[clamp(3rem,7.4vw,6rem)] w-[min(560px,86vw)]" />
      <SkeletonText lines={2} className="mt-8 max-w-[54ch]" />
      <div className="mt-10 grid gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-12 w-full" />
        ))}
      </div>
      <div className="mt-10 grid gap-12 lg:grid-cols-[0.78fr_1.22fr]">
        <Skeleton className="h-[320px] w-full" />
        <div className="space-y-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="border-t border-line pt-6">
              <Skeleton className="h-2.5 w-28" />
              <Skeleton className="mt-4 h-7 w-3/4" />
              <SkeletonText lines={2} className="mt-4" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
