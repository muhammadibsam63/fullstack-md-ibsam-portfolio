import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Database, Layers } from "lucide-react";
import LoginForm from "@/components/admin/LoginForm";
import LoginScene from "@/components/admin/LoginScene";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Sign in — Command Center",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getSession().catch(() => null);
  if (session) redirect("/admin");

  return (
    <div className="relative min-h-screen overflow-hidden bg-bg">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.10),transparent_65%)]" />

      <div className="shell relative grid min-h-screen gap-12 py-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
        <div className="hidden lg:block">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted"
          >
            <ArrowLeft size={13} aria-hidden />
            Back to site
          </Link>

          <p className="eyebrow mt-12">Private access</p>
          <h1 className="display mt-6 text-[clamp(2.6rem,5.6vw,4.6rem)]">
            COMMAND
            <br />
            <span className="text-accent">CENTER.</span>
          </h1>
          <p className="mt-6 max-w-[44ch] text-[15px] leading-relaxed text-muted">
            The admin workspace behind IBSAM® TECH. Projects, skills, experience, media and
            the contact inbox are all managed here and published straight to the live site.
          </p>

          <div className="mt-10">
            <LoginScene />
          </div>

          <ul className="mt-10 grid gap-4 sm:grid-cols-3">
            {[
              { icon: ShieldCheck, label: "Hashed passwords", note: "bcrypt, server-side" },
              { icon: Database, label: "Real database", note: "Prisma + Postgres" },
              { icon: Layers, label: "Live content", note: "Edits publish instantly" },
            ].map(({ icon: Icon, label, note }) => (
              <li key={label} className="border-t border-line pt-4">
                <Icon size={15} className="text-accent" aria-hidden />
                <p className="mt-3 text-[13px] text-ink">{label}</p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                  {note}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-[430px] border border-line bg-[#080808] p-7 md:p-9">
          <div className="flex items-center justify-between">
            <p className="font-display text-[17px] text-ink">IBSAM® TECH</p>
            <span className="border border-line px-2 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-accent">
              Admin
            </span>
          </div>
          <p className="mt-5 font-display text-[clamp(1.5rem,3vw,2rem)] text-ink">
            Sign in to continue
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Sessions are signed httpOnly cookies and expire after eight hours.
          </p>

          <div className="mt-7">
            <LoginForm />
          </div>

          <p className="mt-6 border-t border-line pt-5 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-[#5f5f5f]">
            Credentials are seeded from ADMIN_EMAIL and ADMIN_PASSWORD. Change them before
            deploying.
          </p>
        </div>
      </div>
    </div>
  );
}
