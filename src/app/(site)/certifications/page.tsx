import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, Trophy, GraduationCap, BookOpen } from "lucide-react";
import { getCertificates, getCertificateStats } from "@/lib/certificates";
import CertificationsGallery from "@/components/site/CertificationsGallery";
import Reveal from "@/components/ui/Reveal";
import SafeImage from "@/components/ui/SafeImage";
import SectionHeader from "@/components/site/SectionHeader";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Certifications & Achievements",
  description:
    "Certifications, professional credentials, hackathon participation, and learning achievements of Muhammad Ibsam.",
  alternates: { canonical: "/certifications" },
};

export default async function CertificationsPage() {
  const [certificates, stats] = await Promise.all([getCertificates(), getCertificateStats()]);

  const statItems = [
    { value: String(stats.published), label: "Published certificates" },
    { value: String(stats.featured), label: "Featured credentials" },
    { value: String(stats.hackathons), label: "Hackathon participations" },
    { value: String(stats.total), label: "Total records" },
  ];

  return (
    <div className="pt-[108px] pb-16 md:pt-[140px] md:pb-20">
      <div className="shell">
        <p className="eyebrow">Certifications &amp; Achievements</p>
        <h1 className="display mt-6 text-[clamp(2.2rem,8vw,5rem)]">
          CERTIFICATIONS.
          <br />
          <span className="text-accent">PROOF OF PROGRESS.</span>
        </h1>
        <p className="mt-6 max-w-[62ch] text-[15px] leading-relaxed text-muted">
          Every certification represents a step forward in my journey of continuous learning, technical
          exploration, and professional development.
        </p>

        {/* Stats */}
        <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {statItems.map((s) => (
            <div key={s.label} data-reveal-item className="border border-line bg-[#0a0a0a] p-5">
              <p className="font-display text-3xl text-ink">{s.value}</p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">{s.label}</p>
            </div>
          ))}
        </Reveal>

        {/* Featured */}
        {certificates.filter((c) => c.featured).slice(0, 1).map((c) => (
          <Reveal key={c.id} className="mt-16 border border-accent/30 bg-[#0a0a0a] p-6 md:p-8">
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="relative aspect-[4/3] overflow-hidden border border-line bg-[#070707]">
                <SafeImage
                  src={c.imageUrl}
                  alt={c.title}
                  fill
                  priority
                  sizes="(min-width: 1024px) 55vw, 92vw"
                  className="object-contain"
                  fallbackLabel="Certificate image pending"
                />
              </div>
              <div className="flex flex-col justify-center">
                <p className="eyebrow">Featured Achievement</p>
                <h2 className="display mt-4 text-[clamp(1.6rem,3.4vw,2.6rem)]">{c.title}</h2>
                <p className="mt-3 text-muted">{c.issuer}{c.platform ? ` · ${c.platform}` : ""}</p>
                {c.issueDate ? (
                  <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
                    Issued {c.issueDate.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                  </p>
                ) : null}
                {c.description ? <p className="mt-4 text-[14px] leading-relaxed text-muted">{c.description}</p> : null}
                {c.skills.length > 0 ? (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {c.skills.map((s) => (
                      <li key={s} className="chip">{s}</li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-6 flex flex-wrap gap-3">
                  {c.verifyUrl ? (
                    <a href={c.verifyUrl} target="_blank" rel="noreferrer noopener" className="btn btn-accent h-[44px] px-5 text-[12px]">
                      Verify Credential <ArrowRight size={14} aria-hidden />
                    </a>
                  ) : null}
                  {c.pdfUrl ? (
                    <a href={c.pdfUrl} download className="btn btn-ghost h-[44px] px-5 text-[12px]">
                      Download PDF
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </Reveal>
        ))}

        {/* Gallery */}
        <div className="mt-16">
          <SectionHeader
            eyebrow="Certificate collection"
            title={
              <>
                CREDENTIALS &amp;
                <br />
                <span className="text-accent">ACHIEVEMENTS.</span>
              </>
            }
            description="Professional certificates, hackathon participation, and continuous learning records."
          />
          <CertificationsGallery certificates={certificates} />
        </div>
      </div>
    </div>
  );
}
