import { Skeleton, SkeletonImage, SkeletonText } from "@/components/ui/Skeleton";

export default function CaseStudyLoading() {
  return (
    <div className="shell py-24" role="status" aria-label="Loading case study">
      <Skeleton className="h-2.5 w-28" />
      <Skeleton className="mt-6 h-14 w-[min(720px,92%)]" />
      <SkeletonText lines={2} className="mt-6 max-w-[58ch]" />
      <SkeletonImage className="mt-12 aspect-[16/9]" label="Loading project image" />
      <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_0.5fr]">
        <SkeletonText lines={6} />
        <div className="space-y-4">
          <Skeleton className="h-2.5 w-24" />
          <Skeleton className="h-6 w-full" />
          <Skeleton className="h-6 w-3/4" />
          <Skeleton className="h-2.5 w-24" />
          <Skeleton className="h-6 w-2/3" />
        </div>
      </div>
    </div>
  );
}
