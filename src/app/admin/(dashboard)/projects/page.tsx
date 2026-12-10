import Link from "next/link";
import { Plus, Pencil, Star, Eye, EyeOff, ExternalLink, Copy, ChevronUp, ChevronDown } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import { firstImage, parseGallery } from "@/lib/images";
import { db } from "@/lib/db";
import {
  duplicateProjectAction,
  toggleProjectFeatured,
  toggleProjectPublished,
  moveProjectAction,
} from "@/app/admin/actions";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  const projects = await db.project
    .findMany({ orderBy: [{ order: "asc" }] })
    .catch(() => []);

  return (
    <div className="mx-auto max-w-[1180px]">
      <header className="flex flex-col gap-4 border-b border-line pb-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Content studio</p>
          <h1 className="display mt-4 text-[clamp(1.9rem,4vw,3rem)]">PROJECTS.</h1>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-muted">
            Create, edit and publish case studies. Changes appear on the public archive
            immediately.
          </p>
        </div>
        <Link href="/admin/projects/new" className="btn btn-accent h-[42px] px-4 text-[12px]">
          <Plus size={14} aria-hidden />
          New project
        </Link>
      </header>

      <div className="mt-6 flex items-center justify-between border border-line bg-[#080808] px-5 py-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          {projects.length} records
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          {projects.filter((p) => p.published).length} published ·{" "}
          {projects.filter((p) => p.featured).length} featured
        </p>
      </div>

      {projects.length === 0 ? (
        <p className="mt-6 border border-line bg-[#080808] p-8 text-sm text-muted">
          No projects yet. Create one, or run <code className="text-accent">bun run db:seed</code>{" "}
          to load the eleven live projects.
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-line border border-line bg-[#080808]">
          {projects.map((project) => (
            <li key={project.id} className="flex flex-wrap items-center gap-4 px-4 py-4 md:px-5">
              <div className="relative h-[54px] w-[86px] shrink-0 overflow-hidden border border-line bg-[#0b0b0b]">
                <SafeImage
                  src={firstImage(project.thumbnail, parseGallery(project.gallery)[0])}
                  alt=""
                  fill
                  sizes="86px"
                  className="object-cover object-top"
                  fallbackLabel=""
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[14px] text-ink">{project.title}</p>
                  {project.featured ? (
                    <span className="border border-accent/40 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                      Featured
                    </span>
                  ) : null}
                  <span
                    className={`border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] ${
                      project.published
                        ? "border-line-strong text-[#d5d5d5]"
                        : "border-[#5a3a00] text-[#d0b98a]"
                    }`}
                  >
                    {project.published ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                  /projects/{project.slug} · {project.category} · order {project.order}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <form action={moveProjectAction}>
                  <input type="hidden" name="id" value={project.id} />
                  <input type="hidden" name="direction" value="up" />
                  <button type="submit" title="Move up" className="flex h-8 w-8 items-center justify-center border border-line text-muted">
                    <ChevronUp size={13} aria-hidden />
                  </button>
                </form>
                <form action={moveProjectAction}>
                  <input type="hidden" name="id" value={project.id} />
                  <input type="hidden" name="direction" value="down" />
                  <button type="submit" title="Move down" className="flex h-8 w-8 items-center justify-center border border-line text-muted">
                    <ChevronDown size={13} aria-hidden />
                  </button>
                </form>
                <form action={toggleProjectFeatured}>
                  <input type="hidden" name="id" value={project.id} />
                  <button
                    type="submit"
                    title={project.featured ? "Remove from featured" : "Mark as featured"}
                    className={`flex h-8 w-8 items-center justify-center border ${
                      project.featured ? "border-accent/50 text-accent" : "border-line text-muted"
                    }`}
                  >
                    <Star size={13} aria-hidden />
                  </button>
                </form>
                <form action={toggleProjectPublished}>
                  <input type="hidden" name="id" value={project.id} />
                  <button
                    type="submit"
                    title={project.published ? "Unpublish" : "Publish"}
                    className="flex h-8 w-8 items-center justify-center border border-line text-muted"
                  >
                    {project.published ? <EyeOff size={13} aria-hidden /> : <Eye size={13} aria-hidden />}
                  </button>
                </form>
                <a
                  href={`/projects/${project.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  title="View live page"
                  className="flex h-8 w-8 items-center justify-center border border-line text-muted"
                >
                  <ExternalLink size={13} aria-hidden />
                </a>
                <Link
                  href={`/admin/projects/${project.id}`}
                  title="Edit"
                  className="flex h-8 w-8 items-center justify-center border border-line-strong text-ink"
                >
                  <Pencil size={13} aria-hidden />
                </Link>
                <form action={duplicateProjectAction}>
                  <input type="hidden" name="id" value={project.id} />
                  <button
                    type="submit"
                    title="Duplicate as draft"
                    className="flex h-8 w-8 items-center justify-center border border-line text-muted"
                  >
                    <Copy size={13} aria-hidden />
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
