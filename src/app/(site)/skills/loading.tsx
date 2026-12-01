import { Skeleton, SkeletonText } from "@/components/ui/Skeleton";

export default function SkillsLoading() {
  return (
    <div className="shell pb-24 pt-[132px] md:pt-[160px]" role="status" aria-label="Loading skills">
      <Skeleton className="h-2.5 w-40" />
      <Skeleton className="mt-7 h-[clamp(3rem,7.4vw,6rem)] w-[min(600px,88vw)]" />
      <SkeletonText lines={2} className="mt-8 max-w-[54ch]" />
      <div className="mt-10 grid gap-4 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton key={index} className="h-12 w-full" />
        ))}
      </div>
      <div className="mt-10 grid gap-10 xl:grid-cols-[1.38fr_0.62fr]">
        <div>
          <Skeleton className="h-[300px] w-full" />
          {Array.from({ length: 3 }).map((_, section) => (
            <div key={section} className="mt-10">
              <Skeleton className="h-8 w-2/3" />
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {Array.from({ length: 4 }).map((__, index) => (
                  <Skeleton key={index} className="h-16 w-full" />
                ))}
              </div>
            </div>
          ))}
        </div>
        <Skeleton className="h-[320px] w-full" />
      </div>
    </div>
  );
}
