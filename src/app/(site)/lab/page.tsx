import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import LabStudio from "@/components/lab/LabStudio";
import { getLabExperiments } from "@/lib/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Creative Lab",
  description:
    "An experimental studio of real WebGL and motion work by Muhammad Ibsam — particle systems, metallic 3D objects, shader playgrounds and interactive typography.",
  alternates: { canonical: "/lab" },
};

export default async function LabPage() {
  const experiments = await getLabExperiments();
  const disciplines = new Set(experiments.map((experiment) => experiment.category)).size;

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-[108px] md:pt-[140px]">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-35" />
        <div className="pointer-events-none absolute right-0 top-20 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.09),transparent_65%)]" />
        <div className="shell relative">
          <p className="eyebrow">Lab / 07 — Interactive studio</p>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h1 className="display text-[clamp(2.2rem,9vw,4rem)] md:text-[clamp(2.4rem,6vw,5rem)]">
              CREATIVE
              <br />
              <span className="text-accent">LAB.</span>
            </h1>
            <div className="lg:pb-2">
              <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted">
                An experimental space where engineering, motion, mathematics and digital art come
                together.
              </p>
              <p className="mt-5 max-w-[52ch] text-[13px] leading-relaxed text-[#7a7a7a]">
                Every scene below runs live in the browser. Adjust the controls, orbit the objects,
                pause the animation — nothing here is a video or a screenshot.
              </p>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
            {[
              ["Experiments", String(experiments.length).padStart(2, "0")],
              ["Disciplines", String(disciplines).padStart(2, "0")],
              ["Runtime", "WebGL / R3F"],
              ["Motion", "GSAP / RAF"],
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
          <LabStudio experiments={experiments} />
        </div>
      </section>

      <section className="border-y border-line bg-[#070707] py-16">
        <div className="shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="eyebrow">From experiment to production</p>
            <h2 className="display mt-5 max-w-[26ch] text-[clamp(1.8rem,3.6vw,2.9rem)]">
              EVERY EXPERIMENT BECOMES A SKILL.
            </h2>
            <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-muted">
              The same renderer, animation and interaction work behind the client projects on this
              site. The Lab is where the techniques get tested first.
            </p>
          </div>
          <Link href="/skills" className="btn btn-ghost h-[50px] px-6">
            See the stack
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
