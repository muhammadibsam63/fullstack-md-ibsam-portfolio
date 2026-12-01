"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { site, navLinks } from "@/lib/content";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled
            ? "border-b border-line bg-[#050505]/88 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[74px] items-center justify-between gap-6">
          <Link
            href="/"
            aria-label={`${site.brand} — home`}
            className="group flex items-baseline gap-1 font-display text-[17px] font-semibold tracking-[-0.02em] text-ink"
          >
            IBSAM
            <span className="text-[9px] text-accent">®</span>
            <span className="text-muted">TECH</span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors ${
                        active ? "text-ink" : "text-muted"
                      }`}
                    >
                      {link.label}
                      <span
                        className={`absolute -bottom-0.5 left-0 h-px bg-accent transition-all duration-300 ${
                          active ? "w-full" : "w-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={site.cvPath}
              download
              className="btn btn-ghost h-[42px] px-4 text-[12px]"
            >
              <Download size={14} aria-hidden />
              Download CV
            </a>
            <Link href="/contact" className="btn btn-accent h-[42px] px-5 text-[12px]">
              Hire Me
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 items-center justify-center border border-line text-ink lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col bg-[#050505] pt-[74px] lg:hidden"
      >
        <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center">
          <ul className="space-y-1">
            {navLinks.map((link, index) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={`flex items-baseline justify-between border-b border-line py-4 font-display text-3xl ${
                    isActive(link.href) ? "text-accent" : "text-ink"
                  }`}
                >
                  {link.label}
                  <span className="font-mono text-[10px] tracking-[0.2em] text-muted">
                    0{index + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col gap-3 pb-10">
            <a href={site.cvPath} download className="btn btn-ghost w-full">
              <Download size={15} aria-hidden /> Download CV
            </a>
            <Link href="/contact" className="btn btn-accent w-full">
              Hire Me
            </Link>
            <p className="mono-label mt-4 text-center">{site.location}</p>
          </div>
        </nav>
      </div>
    </>
  );
}
