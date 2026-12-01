import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navLinks } from "@/lib/content";
import { getProfile, getSettings, whatsappUrl } from "@/lib/profile";

export default async function Footer() {
  const [profile, settings] = await Promise.all([getProfile(), getSettings()]);

  const socials = [
    { label: "GitHub", href: profile.github },
    { label: "Instagram", href: profile.instagram },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "WhatsApp", href: whatsappUrl(profile) },
    { label: "Email", href: `mailto:${profile.email}` },
  ].filter((item) => item.href);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#050505]">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.35]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.10),transparent_65%)] blur-2xl" />

      <div className="shell relative">
        <div className="border-b border-line py-16 md:py-24">
          <p className="eyebrow mb-8">Next step</p>
          <div className="grid gap-10 lg:grid-cols-[1.5fr_auto] lg:items-end">
            <h2 className="display max-w-3xl text-[clamp(2.3rem,5.6vw,4.9rem)]">
              LET&apos;S BUILD
              <br />
              SOMETHING <span className="text-accent">GREAT.</span>
            </h2>
            <Link href="/contact" className="btn btn-accent group h-[54px] self-start px-7 lg:self-end">
              Start a conversation
              <ArrowUpRight size={17} aria-hidden />
            </Link>
          </div>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted">About</p>
            <p className="mt-5 font-display text-lg text-ink">{profile.title}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Building considered interfaces and reliable application logic from {profile.location}.
            </p>
            {profile.availability ? (
              <p className="mt-5 inline-flex items-center gap-2 border border-line px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                {profile.availabilityText}
              </p>
            ) : null}
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted">Explore</p>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="link-quiet text-sm">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted">Connect</p>
            <ul className="mt-5 flex flex-col gap-2.5">
              {socials.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
                    className="link-quiet text-sm"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted">Contact</p>
            <ul className="mt-5 flex flex-col gap-2.5 text-sm text-ink">
              <li>
                <a href={`mailto:${profile.email}`} className="break-all">
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phone}`}>{profile.phone}</a>
              </li>
              <li className="text-muted">{profile.location}</li>
            </ul>
            <a
              href="/cv"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent"
            >
              Download CV <ArrowUpRight size={13} aria-hidden />
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-line py-7 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            © {new Date().getFullYear()} {profile.fullName} — All rights reserved
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            {settings.footerNote}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink"
          >
            Back to top
            <span aria-hidden className="flex h-7 w-7 items-center justify-center border border-line">
              ↑
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
