import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SkillUniverse from "@/components/site/SkillUniverse";
import { getProjects, getSkills } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Skills & Technology Universe",
  description:
    "The engineering universe of Muhammad Ibsam — frontend, backend, database, blockchain learning and development tools, with a project-linked skill explorer.",
  alternates: { canonical: "/skills" },
};

export default async function SkillsPage() {
  const [skills, projects] = await Promise.all([getSkills(), getProjects()]);
  const disciplines = new Set(skills.map((skill) => skill.group)).size;

  const projectRefs = projects.map((project) => ({
    slug: project.slug,
    title: project.title,
    technologies: project.technologies,
  }));

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-[132px] md:pt-[160px]">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-35" />
        <div className="pointer-events-none absolute left-[62%] top-16 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.08),transparent_65%)]" />
        <div className="shell relative">
          <p className="eyebrow">Skills / 03 — Technical universe</p>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h1 className="display display-lg">
              ENGINEERING
              <br />
              <span className="text-accent">MY SKILLS.</span>
            </h1>
            <div className="lg:pb-2">
              <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted">
                The tools, technologies and systems I use to turn ideas into working digital
                products.
              </p>
              <p className="mt-5 max-w-[52ch] text-[13px] leading-relaxed text-[#7a7a7a]">
                Five disciplines, one connected map. Every technology is honest about its tier —
                there are no invented proficiency percentages.
              </p>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
            {[
              ["Technologies", String(skills.length).padStart(2, "0")],
              ["Disciplines", String(disciplines).padStart(2, "0")],
              ["Projects linked", String(projects.length).padStart(2, "0")],
              ["Ratings", "None"],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">{label}</dt>
                <dd className="mt-2 font-display text-lg text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="pb-24 md:pb-32">
        <div className="shell">
          <SkillUniverse skills={skills} projects={projectRefs} />
        </div>
      </section>

      <section className="border-y border-line bg-[#070707] py-20">
        <div className="shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">See it applied</p>
            <h2 className="display mt-5 max-w-[26ch] text-[clamp(1.8rem,3.6vw,2.9rem)]">
              SKILLS ARE PROVEN BY WHAT SHIPS.
            </h2>
            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-muted">
              Every technology above appears somewhere in the work — a live product, an experiment
              or the system running this site.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/projects" className="btn btn-accent h-[50px] px-6">
              View projects
              <ArrowRight size={16} aria-hidden />
            </Link>
            <Link href="/lab" className="btn btn-ghost h-[50px] px-6">
              Enter the Lab
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
