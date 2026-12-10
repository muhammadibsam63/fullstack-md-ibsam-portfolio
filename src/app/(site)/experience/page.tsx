import type { Metadata } from "next";
import Link from "next/link";

// Font Awesome is loaded globally via the root layout.
import CareerTimeline from "@/components/site/CareerTimeline";
import { getJourney } from "@/lib/queries";
import { getProfile } from "@/lib/profile";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Experience & Education",
  description:
    "The development journey of Muhammad Ibsam — matriculation, college study, SMIT web development training, two hackathons and continuous full-stack learning.",
  alternates: { canonical: "/experience" },
};

const currentFocus = [
  {
    title: "Full-stack development",
    copy: "Connecting React and Next.js interfaces to Node.js services, authentication and persistent data.",
  },
  {
    title: "Advanced software engineering",
    copy: "Schema design, caching, error boundaries, testing habits and the parts of a product that outlive the demo.",
  },
  {
    title: "3D and creative engineering",
    copy: "Three.js scenes, shader work and motion systems — the experiments live in the Lab.",
  },
  {
    title: "Blockchain foundations",
    copy: "Solidity and Foundry practice, kept clearly separate from professional experience.",
  },
];

export default async function ExperiencePage() {
  const [journey, profile] = await Promise.all([getJourney(), getProfile()]);

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-[132px] md:pt-[160px]">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
        <div className="pointer-events-none absolute right-10 top-24 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.07),transparent_65%)]" />
        <div className="shell relative">
          <p className="eyebrow">Experience / 05 — Career journey</p>

          <div className="mt-7 grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <h1 className="display text-[clamp(2.2rem,9vw,4rem)] md:text-[clamp(2.4rem,6vw,5rem)]">
              THE JOURNEY
              <br />
              <span className="text-accent">SO FAR.</span>
            </h1>
            <div className="lg:pb-2">
              <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted">
                Learning, building, experimenting and developing through real-world projects.
              </p>
              <p className="mt-5 max-w-[52ch] text-[13px] leading-relaxed text-[#7a7a7a]">
                Education, training and practical work presented exactly as it happened. There is no
                invented employment history on this page.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-line pt-6 sm:grid-cols-4">
            {[
              ["Milestones", String(journey.length).padStart(2, "0")],
              ["Education", "Matric + college"],
              ["Training", "SMIT"],
              ["Hackathons", profile.statHackathons],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">{label}</p>
                <p className="mt-2 font-display text-lg text-ink">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="shell grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-14">
          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="border border-line bg-[#080808]">
              <div className="border-b border-line px-5 py-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-accent">
                  Current status
                </p>
                <p className="mt-2 font-display text-[1.6rem] leading-tight text-ink">
                  College student
                </p>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  Studying while building, training and applying for internships.
                </p>
              </div>

              <dl className="divide-y divide-line">
                {[
                  ["Education", "Matric completed"],
                  ["Now studying", "College"],
                  ["Training", "Web Development — SMIT"],
                  ["Hackathons", `${profile.statHackathons} participations`],
                  ["Availability", profile.availability ? "Open to internships" : "Not available"],
                ].map(([label, value]) => (
                  <div key={label} className="flex items-baseline justify-between gap-4 px-5 py-3">
                    <dt className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted">
                      {label}
                    </dt>
                    <dd className="text-right text-[12px] text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-6 flex items-start gap-3 border-l border-accent/40 pl-4">
              <i className="fa-solid fa-graduation-cap mt-0.5 shrink-0 text-[13px] text-accent" aria-hidden />
              <p className="text-[12px] leading-relaxed text-muted">
                Dates are omitted where they cannot be verified. Milestones are described by what
                they were rather than by an invented title.
              </p>
            </div>
          </aside>

          <div>
            <div className="mb-4 flex items-baseline justify-between border-b border-line pb-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                Timeline
              </p>
              <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
                Expand any milestone
              </p>
            </div>
            <CareerTimeline items={journey} />
          </div>
        </div>
      </section>

      {/* CURRENTLY LEARNING */}
      <section className="relative overflow-hidden border-y border-line bg-[#070707] py-20 md:py-28">
        <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-20" />
        <div className="shell relative">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div>
              <p className="eyebrow">Now</p>
              <h2 className="display mt-6 text-[clamp(2.2rem,5vw,4rem)]">
                CURRENTLY
                <br />
                <span className="text-accent">LEARNING.</span>
              </h2>
              <p className="mt-6 max-w-[42ch] text-[15px] leading-relaxed text-muted">
                Full-stack development and advanced software engineering — the gap between a working
                prototype and a maintainable product.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 border border-line px-3 py-2 font-mono text-[9px] uppercase tracking-[0.16em] text-ink">
                <i className="fa-solid fa-sparkles text-[11px] text-accent" aria-hidden />
                Updated as the work changes
              </p>
            </div>

            <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
              {currentFocus.map((item, index) => (
                <li key={item.title} className="border-t border-line py-5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 font-display text-lg text-ink">{item.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.copy}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* INTERNSHIP AVAILABILITY */}
      <section className="py-20 md:py-28">
        <div className="shell grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="eyebrow">Availability</p>
            <h2 className="display mt-6 max-w-[24ch] text-[clamp(2rem,4.6vw,3.6rem)]">
              LOOKING FOR A TEAM
              <br />
              TO <span className="text-accent">LEARN FROM.</span>
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-muted">
              {profile.availability
                ? `${profile.availabilityText}. I am looking for an internship or entry-level full-stack role where I can work on production applications and learn from a senior team.`
                : "Currently not taking new opportunities, but the inbox stays open for future conversations."}
            </p>
          </div>

          <div className="border border-line bg-[#080808] p-6">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                Internship status
              </p>
              <span
                className={`inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] ${
                  profile.availability ? "text-accent" : "text-muted"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    profile.availability ? "bg-accent" : "bg-[#5a5a5a]"
                  }`}
                />
                {profile.availability ? "Open" : "Closed"}
              </span>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-ink">{profile.availabilityText}</p>
            <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
              {profile.location}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link href="/contact" className="btn btn-accent h-[44px] px-5 text-[12px]">
                Contact me
                <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden />
              </Link>
              <a href="/cv/download" download className="btn btn-ghost h-[44px] px-5 text-[12px]">
                Download CV
                <i className="fa-solid fa-arrow-up-right text-[11px]" aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}