import Link from "next/link";
import { navLinks } from "@/lib/content";
import { getProfile, getSettings, whatsappUrl } from "@/lib/profile";

export default async function Footer() {
  const [profile, settings] = await Promise.all([getProfile(), getSettings()]);

  const socials = [
    { label: "GitHub", href: profile.github, icon: "fa-brands fa-github" },
    { label: "Instagram", href: profile.instagram, icon: "fa-brands fa-instagram" },
    { label: "LinkedIn", href: profile.linkedin, icon: "fa-brands fa-linkedin-in" },
    { label: "WhatsApp", href: whatsappUrl(profile), icon: "fa-brands fa-whatsapp" },
    { label: "Email", href: `mailto:${profile.email}`, icon: "fa-solid fa-envelope" },
  ].filter((item) => item.href);

  return (
    <footer className="relative overflow-hidden border-t border-line bg-[#050505]">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.35]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.10),transparent_65%)] blur-2xl" />

      <div className="shell relative">
        <div className="border-b border-line py-10 md:py-14">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <p className="eyebrow mb-5">Next step</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
                Open to internship opportunities
              </p>
            </div>
            <Link href="/contact" className="btn btn-ghost group h-[46px] px-5 text-[12px]">
              Start a conversation
              <i className="fa-solid fa-arrow-up-right text-[12px] transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted">About</p>
            <p className="mt-5 font-display text-lg text-ink">{profile.brand}</p>
            <p className="mt-1 text-sm text-[#b8b8b8]">{profile.title}</p>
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
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#b8b8b8] transition-colors hover:text-accent"
                  >
                    {link.label}
                    <i
                      className="fa-solid fa-arrow-up-right text-[7px] text-[#666] transition-colors group-hover:text-accent"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted">Connect</p>
            <ul className="mt-5 flex flex-col gap-3">
              {socials.map(({ label, href, icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={href.startsWith("http") ? "noreferrer noopener" : undefined}
                    className="group inline-flex items-center gap-2.5 text-sm text-[#b8b8b8] transition-colors hover:text-accent"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center border border-line text-[11px] text-muted transition-colors group-hover:border-accent/50 group-hover:text-accent">
                      <i className={icon} aria-hidden />
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-muted">Contact</p>
            <ul className="mt-5 flex flex-col gap-3 text-sm text-[#d5d5d5]">
              <li>
                <a href={`mailto:${profile.email}`} className="inline-flex items-start gap-2.5 break-all hover:text-accent">
                  <i className="fa-solid fa-envelope mt-1 w-3.5 shrink-0 text-muted" aria-hidden />
                  {profile.email}
                </a>
              </li>
              <li>
                <a href={`tel:${profile.phone}`} className="inline-flex items-center gap-2.5 hover:text-accent">
                  <i className="fa-solid fa-phone w-3.5 shrink-0 text-muted" aria-hidden />
                  {profile.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-muted">
                <i className="fa-solid fa-location-dot w-3.5 shrink-0" aria-hidden />
                {profile.location}
              </li>
            </ul>
            <a
              href="/cv"
              className="mt-5 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-accent"
            >
              <i className="fa-solid fa-file-lines text-[11px]" aria-hidden />
              View full CV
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
              <i className="fa-solid fa-arrow-up text-[10px]" />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
