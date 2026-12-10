import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProjectGallery from "@/components/site/ProjectGallery";
import ProjectUniverse from "@/components/site/ProjectUniverseClient";
import SectionHeader from "@/components/site/SectionHeader";
import Reveal from "@/components/ui/Reveal";
import { getProjects } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Selected Work — Eleven Live Projects",
  description:
    "Eleven live web projects by Muhammad Ibsam across full-stack applications, frontend interfaces, 3D experiments, e-commerce and hackathon builds.",
  alternates: { canonical: "/projects" },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-[108px] md:pt-[140px]">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-35" />
        <div className="pointer-events-none absolute right-0 top-16 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.08),transparent_65%)]" />
        <div className="shell relative">
          <p className="eyebrow">Archive / 02</p>
          <div className="mt-7 grid gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:items-end">
            <h1 className="display text-[clamp(2.2rem,9vw,4rem)] md:text-[clamp(2.4rem,6vw,5rem)]">
              SELECTED
              <br />
              <span className="text-accent">WORK.</span>
            </h1>
            <div className="lg:pb-3">
              <p className="max-w-[42ch] text-[15px] leading-relaxed text-muted">
                Eleven digital experiences built through experimentation, engineering and
                creativity — every one of them live and verifiable.
              </p>
              <div className="mt-6 flex items-center gap-6">
                <p className="font-display text-4xl text-ink">{String(projects.length).padStart(2, "0")}</p>
                <p className="mono-label max-w-[120px] leading-relaxed">Live projects documented</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-24">
        <div className="shell">
          <ProjectGallery projects={projects} />
        </div>
      </section>

      <section className="border-y border-line bg-[#070707] py-16 md:py-24">
        <div className="shell">
          <SectionHeader
            eyebrow="The project universe"
            title={
              <>
                TEN PROJECTS.
                <br />
                ONE <span className="text-accent">SYSTEM.</span>
              </>
            }
            description="A 3D map of the archive. Each node is a real project — click it or use the list to open the case study."
          />
          <Reveal className="mt-14">
            <div data-reveal-item>
              <ProjectUniverse projects={projects} />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-16">
        <div className="shell flex flex-col items-start justify-between gap-8 border border-line bg-bg-soft p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="eyebrow">Next</p>
            <h2 className="display mt-5 max-w-[20ch] text-[clamp(1.8rem,3.6vw,2.9rem)]">
              WANT THE FULL STORY BEHIND A BUILD?
            </h2>
          </div>
          <Link href="/contact" className="btn btn-accent h-[50px] px-6">
            Ask me anything
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
