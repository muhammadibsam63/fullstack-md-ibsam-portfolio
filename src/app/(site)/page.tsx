import type { Metadata } from "next";
import Link from "next/link";
// Font Awesome loaded globally.
import Hero from "@/components/site/Hero";
import Statement from "@/components/site/Statement";
import SectionHeader from "@/components/site/SectionHeader";
import ProjectCard, { ProjectPreview } from "@/components/site/ProjectCard";
import TechOrbit from "@/components/site/TechOrbitClient";
import Journey from "@/components/site/Journey";
import Portrait from "@/components/site/Portrait";
import Reveal from "@/components/ui/Reveal";
import SafeImage from "@/components/ui/SafeImage";
import { getContent, getJourney, getProjects, homeContentDefaults } from "@/lib/queries";
import { getCertificates } from "@/lib/certificates";
import { getProfile, portraitFor } from "@/lib/profile";
import { services, skillGroups } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Full-Stack Web Developer in Karachi",
  description:
    "Portfolio of Muhammad Ibsam — full-stack web developer building React, Next.js and Node.js applications, with eleven live projects and interactive case studies.",
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [projects, journey, content, profile, featuredCerts] = await Promise.all([
    getProjects(),
    getJourney(),
    getContent("home", homeContentDefaults),
    getProfile(),
    getCertificates({ featuredOnly: true }),
  ]);

  const heroStats = [
    { value: profile.statProjects, label: "Live projects" },
    { value: profile.statHackathons, label: "Hackathons" },
    { value: profile.statTraining, label: "Training" },
  ];

  const featured = projects.filter((project) => project.featured).slice(0, 3);
  const lead = featured[0] ?? projects[0];
  const rest = (featured.length > 1 ? featured.slice(1) : projects.slice(1)).slice(0, 2);

  return (
    <>
      <Hero
        availability={profile.availability ? profile.availabilityText : "Currently not available"}
        role={content.role}
        intro={content.intro}
        portrait={portraitFor(profile)}
        portraitFocus={profile.portraitFocus}
        location={profile.location}
        lines={profile.heroHeading
          .split("\n")
          .map((line) => line.trim())
          .filter(Boolean)}
        stats={heroStats}
      />

      <Statement text={content.statement} />

      {/* FEATURED WORK */}
      <section className="relative py-16 md:py-20">
        <div className="shell">
          <SectionHeader
            eyebrow="Selected work"
            title={
              <>
                BUILT, SHIPPED,
                <br />
                AND <span className="text-accent">LIVE.</span>
              </>
            }
            description="Three projects from a set of eleven live applications. Each one is documented with its real interface, verified features and actual stack."
            action={
              <Link href="/projects" className="btn btn-ghost h-[46px] px-5 text-[12px]">
                All projects
                <i className="fa-solid fa-arrow-up-right text-[11px]" aria-hidden />
              </Link>
            }
          />

          {lead ? (
            <Reveal className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr]">
              <div data-reveal-item>
                <Link href={`/projects/${lead.slug}`} aria-label={`${lead.title} case study`}>
                  <ProjectPreview project={lead} priority sizes="(min-width: 1024px) 62vw, 92vw" />
                </Link>
              </div>
              <div data-reveal-item className="flex flex-col justify-between gap-8">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent">
                    {lead.number} — Featured
                  </p>
                  <h3 className="mt-4 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] text-ink">
                    {lead.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-muted">{lead.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {lead.technologies.map((tech) => (
                      <li key={tech} className="chip">{tech}</li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link href={`/projects/${lead.slug}`} className="btn btn-accent h-[44px] px-5 text-[12px]">
                    Read case study
                    <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden />
                  </Link>
                  <a
                    href={lead.liveUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="btn btn-ghost h-[44px] px-5 text-[12px]"
                  >
                    Live demo
                    <i className="fa-solid fa-arrow-up-right text-[11px]" aria-hidden />
                  </a>
                </div>
              </div>
            </Reveal>
          ) : null}

          <Reveal className="mt-10 grid grid-cols-1 gap-8 border-t border-line pt-8 md:grid-cols-2" delay={80}>
            {rest.map((project, index) => (
              <div key={project.slug} data-reveal-item>
                <ProjectCard project={project} index={index + 1} />
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* TECHNOLOGY UNIVERSE */}
      <section className="relative border-y border-line bg-[#070707] py-16 md:py-20">
        <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-25" />
        <div className="shell relative">
          <SectionHeader
            eyebrow="Technology universe"
            title={
              <>
                THE STACK
                <br />
                BEHIND THE <span className="text-accent">WORK.</span>
              </>
            }
            description="Tools I use to build, connect and ship. The labels stay readable; the constellation is the atmosphere."
          />
          <Reveal className="mt-10">
            <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8">
              {[
                ["fa-brands fa-html5", "HTML5"],
                ["fa-brands fa-css3-alt", "CSS3"],
                ["fa-brands fa-js", "JavaScript"],
                ["fa-brands fa-react", "React"],
                ["fa-brands fa-node-js", "Node.js"],
                ["fa-brands fa-git-alt", "Git"],
                ["fa-brands fa-github", "GitHub"],
                ["fa-brands fa-npm", "npm"],
              ].map(([icon, label]) => (
                <li key={label} data-reveal-item className="flex flex-col items-center gap-2 border border-line bg-[#0a0a0a] px-2 py-4 transition-colors hover:border-accent/50">
                  <i className={`${icon} text-[22px] text-accent`} aria-hidden />
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-muted">{label}</span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="mt-10">
            <div data-reveal-item>
              <TechOrbit />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-16 md:py-20">
        <div className="shell grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div data-reveal-item className="relative">
              <Portrait
                variant="about"
                className="max-w-[480px]"
                src={portraitFor(profile)}
                focus={profile.portraitFocus}
              />
              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {profile.location}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                  Est. learning 2024
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal className="flex flex-col justify-center">
            <p data-reveal-item className="eyebrow">About</p>
            <h2 data-reveal-item className="display mt-6 text-[clamp(2rem,4.6vw,3.8rem)]">
              A DEVELOPER IN
              <br />
              <span className="text-accent">PROGRESS</span> — AND ON PURPOSE.
            </h2>
            <p data-reveal-item className="mt-6 max-w-[58ch] text-[15px] leading-relaxed text-muted">
              I am Muhammad Ibsam, a full-stack web developer from Karachi. My work sits
              between design and engineering: interfaces built with React and Next.js, backed
              by Node.js, Express and real databases. I have completed my matric, am studying
              at college, and trained in web development at Saylani Mass IT Training (SMIT).
            </p>
            <p data-reveal-item className="mt-4 max-w-[58ch] text-[15px] leading-relaxed text-muted">
              I have built eleven live projects and taken part in two hackathons. I am not
              claiming years of industry experience — I am showing what focused, practical
              building looks like at this stage of my career.
            </p>

            <div data-reveal-item className="mt-8 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4">
              {[
                ["11", "Live projects"],
                ["2", "Hackathons"],
                ["SMIT", "Training"],
                ["BSC", "College student"],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="font-display text-2xl text-ink">{value}</p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">{label}</p>
                </div>
              ))}
            </div>

            <div data-reveal-item className="mt-8 flex flex-wrap gap-3">
              <Link href="/about" className="btn btn-accent h-[46px] px-5 text-[12px]">
                More about me
                <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden />
              </Link>
              <Link href="/contact" className="btn btn-ghost h-[46px] px-5 text-[12px]">
                Get in touch
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="border-y border-line bg-[#070707] py-16 md:py-20">
        <div className="shell grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow">Development journey</p>
            <h2 className="display mt-6 text-[clamp(2.2rem,5vw,4.2rem)]">
              THE ROAD
              <br />
              SO <span className="text-accent">FAR.</span>
            </h2>
            <p className="mt-5 max-w-[42ch] text-[15px] leading-relaxed text-muted">
              Real milestones only — education, training, hackathons and practical project
              work. No invented job titles.
            </p>
            <Link href="/experience" className="btn btn-ghost mt-8 h-[46px] px-5 text-[12px]">
              Full experience
              <i className="fa-solid fa-arrow-up-right text-[11px]" aria-hidden />
            </Link>
          </div>
          <Journey items={journey} />
        </div>
      </section>

      {/* WHAT I BUILD */}
      <section className="py-16 md:py-20">
        <div className="shell">
          <SectionHeader
            eyebrow="What I build"
            title={
              <>
                SERVICES, NOT
                <br />
                <span className="text-accent">PROMISES.</span>
              </>
            }
            description="Areas I actively work in while building my capability. If something is outside my current range, I will say so rather than pretend."
            action={
              <Link href="/services" className="btn btn-ghost h-[46px] px-5 text-[12px]">
                All services
                <i className="fa-solid fa-arrow-up-right text-[11px]" aria-hidden />
              </Link>
            }
          />

          <div className="mt-8 grid gap-x-10 gap-y-0 sm:grid-cols-2">
            {services.slice(0, 6).map((service, index) => (
              <article
                key={service.title}
                className="grid grid-cols-[auto_1fr] gap-5 border-t border-line py-7"
              >
                <span className="font-mono text-[10px] tracking-[0.16em] text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-xl text-ink">{service.title}</h3>
                  <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <li key={tag} className="chip">{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* HACKATHONS */}
      <section className="border-y border-line bg-[#0a0a0a] py-12">
        <div className="shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
            <p className="eyebrow">Hackathon experience</p>
            <p className="font-display text-2xl text-ink sm:text-3xl">
              Two builds. <span className="text-muted">No awards claimed.</span>
            </p>
          </div>
          <Link href="/projects/smit-hackathon" className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            See MaintainIQ
            <i className="fa-solid fa-arrow-up-right text-[11px]" aria-hidden />
          </Link>
        </div>
      </section>

      {/* TECHNOLOGY ECOSYSTEM */}
      <section className="relative overflow-hidden border-y border-line bg-[#070707] py-16 md:py-20">
        <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-20" />
        <div className="shell relative">
          <SectionHeader
            eyebrow="Technology ecosystem"
            title={
              <>
                THE STACK,
                <br />
                <span className="text-accent">MAPPED.</span>
              </>
            }
            description="Five disciplines, forty-plus tools. No proficiency bars — just the real technologies I work with and the projects they ship in."
            action={
              <Link href="/skills" className="btn btn-accent h-[46px] px-5 text-[12px]">
                Full skills breakdown
                <i className="fa-solid fa-arrow-up-right text-[11px]" aria-hidden />
              </Link>
            }
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {skillGroups.map((group, index) => {
              const icons = [
                "fa-solid fa-code",
                "fa-solid fa-server",
                "fa-solid fa-database",
                "fa-solid fa-link",
                "fa-solid fa-screwdriver-wrench",
              ];
              return (
                <article
                  key={group.title}
                  className="group relative border border-line bg-[#0a0a0a] p-5 transition-colors hover:border-accent/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-9 w-9 items-center justify-center border border-line text-accent transition-colors group-hover:border-accent/50">
                      <i className={icons[index] ?? "fa-solid fa-cube"} aria-hidden />
                    </span>
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg text-ink">{group.title}</h3>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {group.items.map((tech) => (
                      <li
                        key={tech}
                        className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.1em] text-[#b0b0b0] transition-colors group-hover:border-line-strong"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS PREVIEW */}
      <section className="border-y border-line bg-[#070707] py-16 md:py-20">
        <div className="shell">
          <SectionHeader
            eyebrow="Learning never stops"
            title={
              <>
                RECOGNIZING THE
                <br />
                <span className="text-accent">MILESTONES.</span>
              </>
            }
            description="Certifications, professional credentials, and hackathon participation that shape my development journey."
            action={
              <Link href="/certifications" className="btn btn-ghost h-[46px] px-5 text-[12px]">
                Explore all achievements
                <i className="fa-solid fa-arrow-up-right text-[11px]" aria-hidden />
              </Link>
            }
          />
          <Reveal className="mt-8 grid gap-5 sm:grid-cols-2">
            {featuredCerts.map((cert) => (
              <div key={cert.id} data-reveal-item className="group border border-line bg-[#0a0a0a]">
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-[#070707]">
                  <SafeImage
                    src={cert.imageUrl}
                    alt={cert.title}
                    fill
                    sizes="(min-width: 640px) 45vw, 92vw"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    fallbackLabel="Certificate image pending"
                  />
                </div>
                <div className="p-5">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-accent">{cert.category}</p>
                  <h3 className="mt-2 font-display text-xl text-ink">{cert.title}</h3>
                  <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                  {cert.issueDate ? (
                    <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                      {cert.issueDate.toLocaleDateString("en-US", { year: "numeric", month: "long" })}
                    </p>
                  ) : null}
                  <Link href="/certifications" className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
                    View certificate <i className="fa-solid fa-arrow-up-right text-[11px]" aria-hidden />
                  </Link>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative overflow-hidden border-t border-line bg-[#070707] py-16 md:py-20">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,214,0,0.10),transparent_55%)]" />
        <div className="pointer-events-none absolute -left-40 bottom-0 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.06),transparent_65%)]" />
        <div className="shell relative">
          <div className="flex flex-wrap items-center gap-3 border-b border-line pb-6">
            <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Open to opportunities
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
              Karachi, Pakistan
            </span>
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
            <div>
              <h2 className="display max-w-[16ch] text-[clamp(2.5rem,7vw,6rem)]">
                {content.ctaTitle.split(" ").slice(0, 2).join(" ")}
                <br />
                {content.ctaTitle.split(" ").slice(2).join(" ").replace(/.$/, "")}
                <span className="text-accent">.</span>
              </h2>
            </div>

            <div className="lg:pb-2">
              <p className="max-w-[42ch] text-[15px] leading-relaxed text-muted">
                Looking for an internship or entry-level full-stack role. I reply to every genuine message.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/contact" className="btn btn-accent group h-[52px] px-7 text-[12px]">
                  Start a conversation
                  <i className="fa-solid fa-arrow-right text-[12px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                </Link>
                <a href={`mailto:${profile.email}`} className="btn btn-ghost h-[52px] px-7 text-[12px]">
                  <i className="fa-solid fa-envelope text-[12px]" aria-hidden />
                  {profile.email}
                </a>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-5 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                <span className="inline-flex items-center gap-2">
                  <i className="fa-solid fa-briefcase text-[10px] text-accent" aria-hidden />
                  Internships / entry-level roles
                </span>
                <span className="inline-flex items-center gap-2">
                  <i className="fa-solid fa-comment-dots text-[10px] text-accent" aria-hidden />
                  Replies within 24 hours
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
