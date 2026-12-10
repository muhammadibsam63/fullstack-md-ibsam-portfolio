import type { Metadata } from "next";
import Link from "next/link";
// Font Awesome loaded globally.
import Portrait from "@/components/site/Portrait";
import Reveal from "@/components/ui/Reveal";
import { aboutContentDefaults, getContent } from "@/lib/queries";
import { getCertificates } from "@/lib/certificates";
import { site } from "@/lib/content";
import { getProfile, portraitFor } from "@/lib/profile";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "About Muhammad Ibsam",
  description:
    "Muhammad Ibsam is a full-stack web developer from Karachi, trained at Saylani Mass IT Training, currently studying at college and building live web applications.",
  alternates: { canonical: "/about" },
};

const facts = (location: string) => [
  ["Location", location],
  ["Role", "Full-Stack Web Developer"],
  ["Education", "Matric completed"],
  ["Currently", "College student"],
  ["Training", "Web Development — SMIT"],
  ["Hackathons", "2 participations"],
  ["Status", "Open to internships"],
  ["Experience", "Entry level / fresher"],
];

const roadmap = [
  { title: "Next.js App Router in depth", note: "Server components, caching and rendering boundaries." },
  { title: "Backend architecture", note: "Express structure, validation layers and API contracts." },
  { title: "Databases", note: "Relational modelling with PostgreSQL and schema design." },
  { title: "Authentication & security", note: "Sessions, hashing, protected routes and authorization." },
  { title: "Creative engineering", note: "Three.js, shaders and motion that stays performant." },
];

export default async function AboutPage() {
  const [content, profile, certs] = await Promise.all([
    getContent("about", aboutContentDefaults),
    getProfile(),
    getCertificates(),
  ]);

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-[108px] md:pb-16 md:pt-[128px]">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
        <div className="shell relative">
          <p className="eyebrow">About / 01</p>
          <h1 className="display display-lg mt-7 max-w-[16ch]">
            DEVELOPER,
            <br />
            BUILDER,
            <br />
            <span className="text-accent">LEARNER.</span>
          </h1>
          <div className="mt-10 flex flex-col gap-4 border-t border-line pt-6 md:flex-row md:items-center md:justify-between">
            <p className="max-w-[52ch] text-[15px] leading-relaxed text-muted">{site.tagline}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
              {profile.location} — 24.8607° N, 67.0011° E
            </p>
          </div>
        </div>
      </section>

      <section className="pb-16">
        <div className="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal>
            <div data-reveal-item className="lg:sticky lg:top-28">
              <Portrait
                variant="about"
                className="max-w-[440px]"
                src={portraitFor(profile)}
                focus={profile.portraitFocus}
              />
              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5">
                <div>
                  <p className="mono-label">Focus</p>
                  <p className="mt-2 text-sm text-ink">Full-stack development</p>
                </div>
                <div>
                  <p className="mono-label">Based in</p>
                  <p className="mt-2 text-sm text-ink">Karachi, Pakistan</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal className="space-y-14">
            <div data-reveal-item>
              <p className="eyebrow">Introduction</p>
              <h2 className="display mt-5 text-[clamp(1.8rem,3.6vw,2.9rem)]">
                I BUILD FOR THE WEB, END TO END.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">{content.bio}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">
                My interest started with wanting to see an idea become something usable. That
                led to HTML and CSS, then JavaScript, then React, and eventually the server
                side — Express routes, MongoDB schemas, authentication and deployment. Today I
                build complete products rather than isolated screens.
              </p>
            </div>

            <div data-reveal-item>
              <p className="eyebrow">Background & training</p>
              <div className="mt-6 divide-y divide-line border-y border-line">
                {[
                  ["Matriculation", "Completed secondary education before moving into a technology-focused path."],
                  ["College", "Currently a college student, studying alongside project work."],
                  ["SMIT", "Web development training at Saylani Mass IT Training — the foundation for the live projects on this site."],
                  ["Hackathons", "Two hackathon participations, including the MaintainIQ asset-management build. No awards are claimed."],
                ].map(([title, copy]) => (
                  <div key={title} className="grid gap-2 py-5 sm:grid-cols-[180px_1fr] sm:gap-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">{title}</p>
                    <p className="text-sm leading-relaxed text-muted">{copy}</p>
                  </div>
                ))}
              </div>
            </div>

            <div data-reveal-item>
              <p className="eyebrow">Philosophy</p>
              <blockquote className="mt-6 border-l border-accent/50 pl-6">
                <p className="editorial text-[clamp(1.3rem,2.4vw,1.9rem)] leading-snug text-ink">
                  “{content.philosophy}”
                </p>
              </blockquote>
              <p className="mt-6 text-[15px] leading-relaxed text-muted">
                In practice that means interfaces are readable before they are animated, 3D is
                an addition rather than a requirement, and the data layer is treated as part of
                the product — not an afterthought.
              </p>
            </div>

            <div data-reveal-item>
              <p className="eyebrow">Current interests</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  "Interface systems and editorial layout",
                  "React architecture and state modelling",
                  "Backend APIs and authentication",
                  "Creative coding with Three.js and GSAP",
                  "Database design",
                  "Performance and accessibility",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 border border-line px-4 py-3">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                    <span className="text-sm text-[#cfcfcf]">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div data-reveal-item>
              <p className="eyebrow">Career goals</p>
              <p className="mt-5 text-[15px] leading-relaxed text-muted">{content.goals}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/contact" className="btn btn-accent h-[46px] px-5 text-[12px]">
                  Get in touch
                  <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden />
                </Link>
                <a href={site.cvPath} download className="btn btn-ghost h-[46px] px-5 text-[12px]">
                  Download CV
                  <i className="fa-solid fa-arrow-up-right text-[11px]" aria-hidden />
                </a>
              </div>
            </div>

            <div data-reveal-item>
              <p className="eyebrow">Learning roadmap</p>
              <ol className="mt-6 space-y-0">
                {roadmap.map((item, index) => (
                  <li key={item.title} className="flex gap-5 border-t border-line py-4">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-display text-lg text-ink">{item.title}</p>
                      <p className="mt-1 text-sm text-muted">{item.note}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-line bg-[#080808] py-14">
        <div className="shell">
          <p className="eyebrow">Achievements & learning</p>
          <h2 className="display mt-6 text-[clamp(1.8rem,3.6vw,2.9rem)]">CREDENTIALS &amp; MILESTONES.</h2>
          <p className="mt-4 max-w-[60ch] text-[15px] leading-relaxed text-muted">
            Professional certificates, training, and hackathon participation — kept distinct and
            never misrepresented as employment.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {certs.slice(0, 4).map((c) => (
              <div key={c.id} className="border border-line bg-[#0a0a0a] p-5">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">{c.category}</p>
                <h3 className="mt-2 font-display text-lg text-ink">{c.title}</h3>
                <p className="mt-1 text-sm text-muted">{c.issuer}</p>
                {c.issueDate ? (
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {c.issueDate.toLocaleDateString("en-US", { year: "numeric", month: "long" })}
                  </p>
                ) : null}
                <Link href="/certifications" className="mt-3 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  View <i className="fa-solid fa-arrow-up-right text-[10px]" aria-hidden />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-[#080808] py-14">
        <div className="shell">
          <p className="eyebrow">Profile at a glance</p>
          <dl className="mt-8 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {facts(profile.location).map(([label, value]) => (
              <div key={label} className="border-t border-line pt-4">
                <dt className="mono-label">{label}</dt>
                <dd className="mt-2 text-[15px] text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
