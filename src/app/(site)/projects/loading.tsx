import { SkeletonPageHeader, SkeletonProject } from "@/components/ui/Skeleton";

export default function ProjectsLoading() {
  return (
    <div className="shell py-24" role="status" aria-label="Loading projects">
      <SkeletonPageHeader />
      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <SkeletonProject />
        <SkeletonProject />
        <SkeletonProject />
        <SkeletonProject />
      </div>
    </div>
  );
}
