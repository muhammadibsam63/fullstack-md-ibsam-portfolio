import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProjectForm from "@/components/admin/ProjectForm";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function NewProjectPage() {
  const media = await db.mediaAsset
    .findMany({ orderBy: { createdAt: "desc" }, take: 24 })
    .catch(() => []);

  return (
    <div className="mx-auto max-w-[1180px]">
      <header className="border-b border-line pb-7">
        <Link
          href="/admin/projects"
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
        >
          <ArrowLeft size={13} aria-hidden />
          All projects
        </Link>
        <h1 className="display mt-5 text-[clamp(1.8rem,3.6vw,2.6rem)]">NEW PROJECT.</h1>
        <p className="mt-3 text-sm text-muted">
          Fill in what is verified. Empty fields fall back to sensible defaults.
        </p>
      </header>

      <div className="mt-7">
        <ProjectForm media={media} />
      </div>
    </div>
  );
}
