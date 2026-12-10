"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
// Font Awesome icons are loaded globally via @fortawesome/fontawesome-free in the root layout.
import { site, navLinks } from "@/lib/content";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const frame = useRef<number | null>(null);
  const panelRef = useRef<HTMLDivElement | null>(null);

  /* One passive listener, gated by requestAnimationFrame. */
  useEffect(() => {
    const onScroll = () => {
      if (frame.current !== null) return;
      frame.current = window.requestAnimationFrame(() => {
        frame.current = null;
        setScrolled(window.scrollY > 16);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame.current !== null) window.cancelAnimationFrame(frame.current);
    };
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  /* Scroll lock + Escape + focus management while the mobile menu is open. */
  useEffect(() => {
    if (!open) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    const first = panelRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();

    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = useCallback(
    (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href)),
    [pathname],
  );

  return (
    <>
      <header
        data-header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled
            ? "border-b border-line bg-[#050505]/92 backdrop-blur-xl supports-[backdrop-filter]:bg-[#050505]/78"
            : "border-b border-white/[0.04] bg-transparent"
        }`}
      >
        {/* Refined gold accent line — appears only after the first scroll. */}
        <span
          aria-hidden
          className={`absolute inset-x-0 top-0 h-px origin-left bg-[linear-gradient(90deg,#FFD600,rgba(255,214,0,0.35)_45%,transparent)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrolled ? "scale-x-100" : "scale-x-0"
          }`}
        />

        <div
          className={`shell grid items-center gap-4 transition-[height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] lg:grid-cols-[1fr_auto_1fr] ${
            scrolled ? "h-[62px]" : "h-[78px]"
          }`}
        >
          {/* Brand */}
          <Link
            href="/"
            aria-label={`${site.brand} — home`}
            className="group flex w-fit items-center gap-2.5"
          >
            <span
              aria-hidden
              className={`h-[26px] w-[3px] bg-accent transition-all duration-500 ${
                scrolled ? "h-[20px]" : "h-[26px]"
              }`}
            />
            <span className="flex flex-col justify-center">
              <span className="font-display text-[15px] font-semibold leading-none tracking-[-0.015em] text-ink">
                IBSAM<span className="mx-px align-super text-[8px] text-accent">®</span>
                <span className="ml-1 text-[#8f8f8f] transition-colors group-hover:text-ink">
                  TECH
                </span>
              </span>
              <span className="mt-1 hidden font-mono text-[7.5px] uppercase tracking-[0.28em] text-[#7a7a7a] sm:block">
                Full-Stack Developer
              </span>
            </span>
          </Link>

          {/* Centered navigation */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-5 xl:gap-7">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`group relative inline-flex py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-colors ${
                        active ? "text-ink" : "text-[#8d8d8d] hover:text-ink"
                      }`}
                    >
                      {link.label}
                      <span
                        aria-hidden
                        className={`absolute -bottom-[3px] left-0 h-px bg-accent transition-[width] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          active ? "w-full" : "w-0 group-hover:w-full"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Actions */}
          <div className="hidden items-center justify-end gap-2.5 md:flex">
            <a
              href={site.cvPath}
              download
              className={`btn btn-ghost h-[38px] px-3.5 text-[11px] transition-all ${
                scrolled ? "" : "border-white/15"
              }`}
            >
              <i className="fa-solid fa-download text-[11px]" aria-hidden />
              Download CV
            </a>
            <Link href="/contact" className="btn btn-accent h-[38px] px-4 text-[11px]">
              Hire Me
              <i className="fa-solid fa-arrow-right text-[9px]" aria-hidden />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="ml-auto flex h-10 w-10 items-center justify-center border border-line text-ink transition-colors hover:border-accent/50 lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <i className="fa-solid fa-xmark text-[16px]" aria-hidden /> : <i className="fa-solid fa-bars text-[16px]" aria-hidden />}
          </button>
        </div>
      </header>

      {open ? (
        <div
          id="mobile-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-[#050505] pt-[62px] lg:hidden"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-grid-fine opacity-20" />
          <div
            aria-hidden
            className="pointer-events-none absolute -right-24 top-24 h-[320px] w-[320px] rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.08),transparent_65%)]"
          />

          <nav aria-label="Mobile" className="shell relative flex flex-1 flex-col py-8">
            <ul className="flex flex-col">
              {navLinks.map((link, index) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href} className="border-b border-line">
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      style={{ animationDelay: `${index * 35}ms` }}
                      className={`flex items-baseline justify-between py-4 font-display text-[2rem] leading-none tracking-[-0.03em] transition-colors ${
                        active ? "text-accent" : "text-ink hover:text-accent"
                      }`}
                    >
                      {link.label}
                      <span className="font-mono text-[9px] tracking-[0.2em] text-[#6f6f6f]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 flex flex-col gap-3">
              <a href={site.cvPath} download className="btn btn-ghost w-full">
                <i className="fa-solid fa-download text-[13px]" aria-hidden /> Download CV
              </a>
              <Link href="/cv" onClick={() => setOpen(false)} className="btn btn-ghost w-full">
                <i className="fa-solid fa-file-lines text-[13px]" aria-hidden /> View Online CV
              </Link>
              <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-accent w-full">
                Hire Me
                <i className="fa-solid fa-arrow-right text-[11px]" aria-hidden />
              </Link>
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-line pt-5">
              <p className="mono-label">{site.location}</p>
              <a
                href={`mailto:${site.email}`}
                className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent"
              >
                Email
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
