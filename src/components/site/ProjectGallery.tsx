"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import type { Project } from "@/lib/queries";
import ProjectCard from "./ProjectCard";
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
                    : "border-line text-muted hover:border-line-strong hover:text-ink"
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
        /* One uniform editorial grid: 3 / 2 / 1 columns. Every card has the same
           structure, so no track is ever left empty and no row is uneven. */
        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
      )}
    </div>
  );
}
