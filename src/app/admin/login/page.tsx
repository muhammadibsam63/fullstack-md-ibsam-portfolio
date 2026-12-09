import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  ShieldCheck,
  Database,
  Layers,
  Lock,
  Sparkles,
  Activity,
  Globe,
} from "lucide-react";
import LoginForm from "@/components/admin/LoginForm";
import LoginScene from "@/components/admin/LoginScene";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Sign in — Command Center",
  robots: { index: false, follow: false },
};

const features = [
  { icon: ShieldCheck, label: "Hashed passwords", note: "bcrypt · server-side only" },
  { icon: Database, label: "Live database", note: "MongoDB · Prisma" },
  { icon: Layers, label: "Instant publish", note: "Edits go live on save" },
  { icon: Lock, label: "Signed sessions", note: "httpOnly · 8 hour expiry" },
];

export default async function AdminLoginPage() {
  const session = await getSession().catch(() => null);
  if (session) redirect("/admin");

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#030303] text-ink">
      {/* Ambient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,214,0,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,214,0,0.06) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-[-10%] h-[640px] w-[640px] rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.18),transparent_62%)] blur-2xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 bottom-[-15%] h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.10),transparent_65%)] blur-3xl"
      />

      <div className="relative z-10 mx-auto grid min-h-screen max-w-[1320px] gap-12 px-6 py-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-20 lg:px-12">
        {/* Left column */}
        <div className="hidden lg:block">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-accent"
          >
            <ArrowLeft size={13} aria-hidden className="transition-transform group-hover:-translate-x-0.5" />
            Back to site
          </Link>

          <div className="mt-14">
            <div className="inline-flex items-center gap-2 border border-accent/30 bg-accent/[0.06] px-3 py-1.5">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent shadow-[0_0_10px_rgba(255,214,0,0.9)]" />
              <span className="font-mono text-[9px] uppercase tracking-[0.22em] text-accent">
                Private access · encrypted
              </span>
            </div>

            <h1 className="mt-8 font-display text-[clamp(3rem,6.4vw,5.6rem)] font-medium leading-[0.86] tracking-[-0.05em] text-ink">
              COMMAND
              <br />
              <span className="text-accent">CENTER.</span>
            </h1>

            <p className="mt-7 max-w-[46ch] text-[15px] leading-relaxed text-[#b8b8b8]">
              The control room behind IBSAM® TECH. Projects, skills, experience, media, the
              contact inbox and the CV are all managed here and published straight to the live
              site.
            </p>

            <div className="mt-10">
              <LoginScene />
            </div>

            <ul className="mt-10 grid grid-cols-2 gap-4">
              {features.map(({ icon: Icon, label, note }) => (
                <li
                  key={label}
                  className="group flex items-start gap-3 border-t border-white/[0.06] pt-4 transition-colors hover:border-accent/40"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-line text-accent transition-colors group-hover:border-accent/60 group-hover:bg-accent/[0.08]">
                    <Icon size={14} aria-hidden />
                  </span>
                  <div>
                    <p className="text-[13px] text-ink">{label}</p>
                    <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                      {note}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex items-center gap-6 border-t border-white/[0.06] pt-6">
              <div className="flex items-center gap-2">
                <Activity size={13} className="text-accent" aria-hidden />
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  System online
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Globe size={13} className="text-muted" aria-hidden />
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  Karachi · PK
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles size={13} className="text-accent" aria-hidden />
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                  v2.0
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: login card */}
        <div className="relative mx-auto w-full max-w-[460px]">
          <div
            aria-hidden
            className="absolute -inset-px bg-[linear-gradient(135deg,rgba(255,214,0,0.45),rgba(255,214,0,0.05)_40%,rgba(255,255,255,0.04)_70%,rgba(255,214,0,0.35))] opacity-70 blur-sm"
          />
          <div className="relative border border-white/[0.08] bg-[#0a0a0a]/95 p-8 backdrop-blur-xl md:p-10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="h-6 w-[3px] bg-accent" />
                <span className="font-display text-[17px] font-semibold tracking-[-0.015em] text-ink">
                  IBSAM<span className="mx-px align-super text-[8px] text-accent">®</span>
                  <span className="ml-1 text-[#8f8f8f]">TECH</span>
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 border border-accent/40 bg-accent/[0.08] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.18em] text-accent">
                <Lock size={9} aria-hidden />
                Admin
              </span>
            </div>

            <h2 className="mt-8 font-display text-[clamp(1.7rem,3.4vw,2.4rem)] leading-[0.95] tracking-[-0.03em] text-ink">
              Sign in to continue
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9a9a9a]">
              Sessions are signed httpOnly cookies and expire after eight hours. Five failed
              attempts lock the address for ten minutes.
            </p>

            <div className="mt-8">
              <LoginForm />
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-white/[0.06] pt-5">
              <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-[#5f5f5f]">
                Credentials from env
              </p>
              <Link
                href="/"
                className="font-mono text-[8px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent lg:hidden"
              >
                Back to site
              </Link>
            </div>
          </div>

          <p className="mt-5 text-center font-mono text-[8px] uppercase leading-relaxed tracking-[0.16em] text-[#4a4a4a]">
            Change ADMIN_EMAIL and ADMIN_PASSWORD before deploying.
          </p>
        </div>
      </div>
    </div>
  );
}
