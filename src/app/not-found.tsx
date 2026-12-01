import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen items-center overflow-hidden bg-bg">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,214,0,0.09),transparent_65%)]" />
      <div className="shell relative py-24">
        <p className="eyebrow">Error 404</p>
        <h1 className="display mt-8 text-[clamp(4rem,18vw,14rem)] leading-none">
          404<span className="text-accent">.</span>
        </h1>
        <p className="mt-4 max-w-[46ch] text-[15px] leading-relaxed text-muted">
          This page does not exist. The link may be out of date, or the route was never part
          of the archive.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-accent h-[48px] px-6">
            <ArrowLeft size={15} aria-hidden />
            Back home
          </Link>
          <Link href="/projects" className="btn btn-ghost h-[48px] px-6">
            Browse projects
            <ArrowUpRight size={15} aria-hidden />
          </Link>
        </div>
        <div className="mt-16 border-t border-line pt-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
            IBSAM® TECH — 2026
          </p>
        </div>
      </div>
    </div>
  );
}
