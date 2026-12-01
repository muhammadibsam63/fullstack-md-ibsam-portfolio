import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import { firstImage } from "@/lib/images";
import type { Project } from "@/lib/queries";

export function ProjectPreview({
  project,
  className = "",
  sizes = "(min-width: 1024px) 46vw, 92vw",
  priority = false,
}: {
  project: Project;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  return (
    <div className={`relative overflow-hidden border border-line bg-surface ${className}`}>
      <div className="flex items-center gap-2 border-b border-line bg-[#0a0a0a] px-4 py-2.5">
        <span className="h-1.5 w-1.5 rounded-full bg-[#333]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#333]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#333]" />
        <span className="ml-3 truncate font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
          {project.liveUrl.replace("https://", "")}
        </span>
      </div>
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0b0b0b]">
        <SafeImage
          src={firstImage(project.thumbnail)}
          alt={`${project.title} — project preview`}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover object-top"
          fallbackLabel={project.title}
          fallback={
            <div className="absolute inset-0 flex items-center justify-center bg-grid-fine">
              <span className="font-display text-4xl text-muted">{project.title}</span>
            </div>
          }
        />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_65%,rgba(5,5,5,0.55))]" />
      </div>
    </div>
  );
}

export default function ProjectCard({
  project,
  variant = "default",
  index = 0,
}: {
  project: Project;
  variant?: "default" | "feature";
  index?: number;
}) {
  const feature = variant === "feature";

  return (
    <article
      className={`group relative flex flex-col ${feature ? "" : "border-t border-line pt-8"}`}
      data-project-card
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
            {String(index + 1).padStart(2, "0")} / {project.category}
          </p>
          <h3
            className={`mt-3 font-display tracking-[-0.03em] text-ink ${
              feature ? "text-[clamp(1.9rem,3.6vw,3rem)]" : "text-2xl"
            }`}
          >
            {project.title}
          </h3>
        </div>
        <span className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
          {project.year}
        </span>
      </div>

      <Link
        href={`/projects/${project.slug}`}
        className="block focus-visible:outline-offset-4"
        aria-label={`View the ${project.title} case study`}
      >
        <ProjectPreview
          project={project}
          sizes={feature ? "(min-width: 1024px) 52vw, 92vw" : "(min-width: 1024px) 32vw, 92vw"}
        />
      </Link>

      <p className={`mt-5 max-w-[52ch] leading-relaxed text-muted ${feature ? "text-[15px]" : "text-sm"}`}>
        {project.description}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2">
        {project.technologies.slice(0, feature ? 5 : 3).map((tech) => (
          <li key={tech} className="chip">
            {tech}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap items-center gap-5">
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink"
        >
          View case study
          <ArrowUpRight size={13} aria-hidden />
        </Link>
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-muted"
        >
          Live demo
          <ArrowUpRight size={13} aria-hidden />
        </a>
      </div>
    </article>
  );
}
