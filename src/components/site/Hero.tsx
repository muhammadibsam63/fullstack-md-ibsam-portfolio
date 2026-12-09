"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import Portrait from "./Portrait";
import Signature from "./Signature";
import { site } from "@/lib/content";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

const rotating = [
  "Building web applications",
  "Crafting interactive interfaces",
  "Engineering backend systems",
  "Exploring modern technologies",
];

const defaultStats = [
  { value: "09", label: "Live projects" },
  { value: "02", label: "Hackathons" },
  { value: "SMIT", label: "Training" },
];

export default function Hero({
  availability,
  role,
  intro,
  portrait,
  portraitFocus,
  location,
  lines,
  stats,
}: {
  availability: string;
  role: string;
  intro: string;
  portrait: string | null;
  portraitFocus?: string;
  location?: string;
  lines?: string[];
  stats?: { value: string; label: string }[];
}) {
  const root = useRef<HTMLDivElement>(null);
  const nameLines = lines && lines.length > 0 ? lines : ["MUHAMMAD", "IBSAM"];

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    import("gsap").then(({ gsap }) => {
      if (cancelled || !root.current) return;
      ctx = gsap.context(() => {
        const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
        timeline
          .from("[data-hero-status]", { y: 14, opacity: 0, duration: 0.7 })
          .from(
            "[data-hero-signature] .signature-char",
            { yPercent: 115, opacity: 0, duration: 0.85, stagger: 0.022 },
            0.1,
          )
          .from("[data-hero-meta]", { y: 18, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.55)
          .from("[data-hero-frame]", { y: 36, opacity: 0, duration: 1.05 }, 0.35)
          .from("[data-hero-scene]", { opacity: 0, duration: 1.5 }, 0.2);
      }, element);
    });

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={root}
      className="relative isolate overflow-hidden pb-16 pt-[108px] md:pb-24 md:pt-[128px]"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-[0.5]" />
        <div className="absolute left-1/2 top-0 h-[620px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.07),transparent_62%)] blur-2xl" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <div className="shell grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-6 xl:gap-10">
        {/* Identity column */}
        <div className="relative z-10 min-w-0">
          <p data-hero-status className="eyebrow">
            {availability}
          </p>

          <p className="mt-7 flex items-center font-mono text-[9px] uppercase tracking-[0.28em] text-muted">
            <span className="signature-rule" aria-hidden />
            IBSAM® TECH — Portfolio
          </p>

          <h1 className="mt-3" data-hero-signature>
            <Signature lines={nameLines} size="xl" classNames="signature-hero" />
          </h1>

          <div data-hero-meta className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-accent">
              {role}
            </span>
            <span className="hidden h-3 w-px bg-line-strong sm:block" />
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              {location ?? site.location}
            </span>
          </div>

          <p data-hero-meta className="mt-5 max-w-[44ch] text-[15px] leading-relaxed text-muted md:text-base">
            {intro}
          </p>

          <ul data-hero-meta className="mt-5 space-y-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#b5b5b5] sm:text-[11px]">
            {rotating.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-accent">—</span>
                {item}
              </li>
            ))}
          </ul>

          <div data-hero-meta className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/projects" className="btn btn-accent h-[50px] px-6">
              Explore my work
              <ArrowRight size={16} aria-hidden />
            </Link>
            <Link href="/about" className="btn btn-ghost h-[50px] px-6">
              About me
            </Link>
            <a href={site.cvPath} download className="btn h-[50px] px-5 text-muted">
              <Download size={15} aria-hidden />
              Download CV
            </a>
          </div>

          <dl data-hero-meta className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-line pt-6">
            {(stats ?? defaultStats).map(({ value, label }) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-display text-xl text-ink">{value}</dd>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  {label}
                </p>
              </div>
            ))}
          </dl>
        </div>

        {/* Portrait column — the sculpture sits behind and to the left, the
            photograph gets its own stable frame above it. */}
        <div className="relative z-0 mx-auto w-full max-w-[640px] lg:mx-0 lg:ml-auto">
          <div
            data-hero-scene
            aria-hidden
            className="pointer-events-none absolute -left-[14%] top-[26%] hidden w-[82%] opacity-70 lg:block xl:-left-[18%]"
          >
            <div className="aspect-square w-full">
              <HeroScene />
            </div>
          </div>

          <div className="relative lg:pl-10">
            {/* Outer matte + gold bracket details */}
            <div
              data-hero-frame
              className="relative border border-line-strong bg-[#080808] p-2 sm:p-3"
            >
              <span className="pointer-events-none absolute -left-px -top-px z-20 h-8 w-8 border-l-2 border-t-2 border-accent" />
              <span className="pointer-events-none absolute -right-px -top-px z-20 h-8 w-8 border-r-2 border-t-2 border-accent" />
              <span className="pointer-events-none absolute -bottom-px -left-px z-20 h-8 w-8 border-b-2 border-l-2 border-accent" />
              <span className="pointer-events-none absolute -bottom-px -right-px z-20 h-8 w-8 border-b-2 border-r-2 border-accent" />
              <span className="pointer-events-none absolute -bottom-3 left-8 right-8 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent" />

              <div className="relative">
                <Portrait
                  variant="hero"
                  priority
                  src={portrait}
                  focus={portraitFocus}
                  className="w-full"
                />
              </div>

              <div className="flex items-center justify-between gap-3 px-1 pb-0.5 pt-2.5">
                <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-muted">
                  Portrait / Karachi, PK
                </p>
                <p className="font-mono text-[8px] uppercase tracking-[0.2em] text-accent">
                  Full-stack / 2026
                </p>
              </div>
            </div>

            <p className="absolute -right-6 top-16 hidden rotate-90 font-mono text-[8px] uppercase tracking-[0.32em] text-muted xl:block">
              MUHAMMAD IBSAM / 01
            </p>

            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              className="absolute -right-3 bottom-24 z-20 hidden h-11 w-11 items-center justify-center border border-line bg-[#050505]/90 text-ink backdrop-blur transition-colors hover:border-accent/50 sm:flex lg:-right-4"
              aria-label="GitHub profile"
            >
              <ArrowUpRight size={16} aria-hidden />
            </a>
          </div>
        </div>
      </div>

      <div className="shell mt-14 hidden items-center justify-between border-t border-line pt-5 md:flex">
        <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted">
          Scroll to explore
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.26em] text-muted">
          React / Next.js / Node / Three.js
        </p>
      </div>
    </section>
  );
}
