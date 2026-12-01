"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Project } from "@/lib/queries";
import ProjectCard, { ProjectPreview } from "./ProjectCard";
import { projectCategories } from "@/lib/projects";

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory = category === "All" || project.category === category;
      const haystack = [
        project.title,
        project.description,
        project.category,
        project.technologies.join(" "),
      ]
        .join(" ")
        .toLowerCase();
      return matchesCategory && (term.length === 0 || haystack.includes(term));
    });
  }, [projects, category, query]);

  return (
    <div>
      <div className="flex flex-col gap-6 border-y border-line py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {projectCategories.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={`shrink-0 border px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? "border-accent bg-accent text-black"
                    : "border-line text-muted"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-[320px]">
          <label htmlFor="project-search" className="sr-only">
            Search projects
          </label>
          <Search
            size={15}
            aria-hidden
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted"
          />
          <input
            id="project-search"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects or technology"
            className="field pl-10 pr-10 font-mono text-[12px] uppercase tracking-[0.08em]"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center text-muted"
              aria-label="Clear search"
            >
              <X size={14} aria-hidden />
            </button>
          ) : null}
        </div>
      </div>

      <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        Showing {filtered.length} of {projects.length} projects
      </p>

      {filtered.length === 0 ? (
        <div className="mt-14 border border-line bg-bg-soft px-6 py-20 text-center">
          <p className="font-display text-2xl text-ink">No projects match that search.</p>
          <p className="mt-3 text-sm text-muted">
            Try a different keyword or switch back to the full archive.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
            className="btn btn-accent mt-6"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <>
          {/* Featured row: first result gets a wider composition */}
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="flex flex-col gap-5">
              <ProjectPreview
                project={filtered[0]}
                priority
                sizes="(min-width: 1024px) 58vw, 92vw"
              />
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                    {filtered[0].number} / {filtered[0].category}
                  </p>
                  <h3 className="mt-2 font-display text-3xl text-ink">{filtered[0].title}</h3>
                </div>
                <a
                  href={`/projects/${filtered[0].slug}`}
                  className="btn btn-ghost h-[42px] px-4 text-[11px] uppercase tracking-[0.14em]"
                >
                  Case study
                </a>
              </div>
              <p className="max-w-[58ch] text-sm leading-relaxed text-muted">
                {filtered[0].description}
              </p>
            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1">
              {filtered.slice(1, 3).map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index + 1} />
              ))}
            </div>
          </div>

          {filtered.length > 3 ? (
            <div className="mt-16 grid gap-x-10 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
              {filtered.slice(3).map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index + 3} />
              ))}
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
