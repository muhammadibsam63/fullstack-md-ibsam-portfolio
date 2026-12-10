import type { Metadata } from "next";
import Link from "next/link";
// Font Awesome loaded globally.
import { services } from "@/lib/content";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Areas Muhammad Ibsam works in: custom websites, responsive development, React and Next.js applications, full-stack builds, APIs, e-commerce and optimization.",
  alternates: { canonical: "/services" },
};

const process = [
  ["Understand", "Clarify the real goal, the audience and what already exists."],
  ["Structure", "Define routes, data and the interface hierarchy before styling."],
  ["Build", "Implement the front end and the server layer as one system."],
  ["Refine", "Test responsiveness, accessibility, performance and edge states."],
  ["Ship", "Deploy, verify the live behaviour and hand over documentation."],
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-[108px] md:pt-[128px]">
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-30" />
        <div className="shell relative">
          <p className="eyebrow">Services / 05</p>
          <h1 className="display display-lg mt-7 max-w-[16ch]">
            WHAT I
            <br />
            <span className="text-accent">BUILD.</span>
          </h1>
          <p className="mt-8 max-w-[58ch] text-[15px] leading-relaxed text-muted">
            These are the areas I work in as a developer building my professional range. This
            is not an agency claim — it is an honest map of what I can take on today and where
            my capability is heading.
          </p>
        </div>
      </section>

      <section className="pb-12">
        <div className="shell">
          {services.map((service, index) => (
            <article
              key={service.title}
              className="grid gap-4 border-t border-line py-8 md:grid-cols-[90px_1fr_1fr] md:items-start md:gap-8 md:py-10"
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h2 className="font-display text-[clamp(1.3rem,2.2vw,1.8rem)] text-ink">
                {service.title}
              </h2>
              <div>
                <p className="max-w-[52ch] text-sm leading-relaxed text-muted">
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
      </section>

      <section className="border-y border-line bg-[#080808] py-14">
        <div className="shell">
          <p className="eyebrow">How I work</p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {process.map(([title, copy], index) => (
              <div key={title} className="border-t border-line pt-5">
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-3 font-display text-lg text-ink">{title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="shell flex flex-col items-start justify-between gap-6 border border-line p-8 md:flex-row md:items-center md:p-12">
          <div>
            <p className="eyebrow">Availability</p>
            <h2 className="display mt-5 max-w-[24ch] text-[clamp(1.8rem,3.6vw,2.7rem)]">
              HAVE SOMETHING IN MIND?
            </h2>
            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-muted">
              I am seeking an internship or entry-level role, and I take on focused freelance
              builds alongside study.
            </p>
          </div>
          <Link href="/contact" className="btn btn-accent h-[50px] px-6">
            Start a conversation
            <i className="fa-solid fa-arrow-right text-[12px]" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
