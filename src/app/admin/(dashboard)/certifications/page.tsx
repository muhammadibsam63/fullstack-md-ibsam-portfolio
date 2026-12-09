import Link from "next/link";
import { Plus, Pencil, Star, Eye, EyeOff, Trash2, Award } from "lucide-react";
import SafeImage from "@/components/ui/SafeImage";
import { db } from "@/lib/db";
import { getCertificates } from "@/lib/certificates";
import { deleteCertificateAction, toggleCertificatePublishedAction } from "@/app/admin/certifications/actions";

export const dynamic = "force-dynamic";

export default async function AdminCertificationsPage() {
  const certs = await getCertificates({ includeDrafts: true });

  return (
    <div className="mx-auto max-w-[1180px]">
      <header className="flex flex-col gap-4 border-b border-line pb-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="eyebrow">Content studio</p>
          <h1 className="display mt-4 text-[clamp(1.9rem,4vw,3rem)]">CERTIFICATIONS.</h1>
          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-muted">
            Create, edit and publish certificates. Changes appear on the public site immediately.
          </p>
        </div>
        <Link href="/admin/certifications/new" className="btn btn-accent h-[42px] px-4 text-[12px]">
          <Plus size={14} aria-hidden />
          New certificate
        </Link>
      </header>

      <div className="mt-6 flex items-center justify-between border border-line bg-[#080808] px-5 py-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          {certs.length} records
        </p>
        <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">
          {certs.filter((c) => c.published).length} published ·{" "}
          {certs.filter((c) => c.featured).length} featured
        </p>
      </div>

      {certs.length === 0 ? (
        <p className="mt-6 border border-line bg-[#080808] p-8 text-sm text-muted">
          No certificates yet. Create one to get started.
        </p>
      ) : (
        <ul className="mt-6 divide-y divide-line border border-line bg-[#080808]">
          {certs.map((cert) => (
            <li key={cert.id} className="flex flex-wrap items-center gap-4 px-4 py-4 md:px-5">
              <div className="relative h-[54px] w-[86px] shrink-0 overflow-hidden border border-line bg-[#0b0b0b]">
                {cert.imageUrl ? (
                  <SafeImage src={cert.imageUrl} alt="" fill sizes="86px" className="object-contain" fallbackLabel="" />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Award size={18} className="text-muted" />
                  </div>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-[14px] text-ink">{cert.title}</p>
                  {cert.featured ? (
                    <span className="border border-accent/40 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                      Featured
                    </span>
                  ) : null}
                  <span
                    className={`border px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] ${
                      cert.published
                        ? "border-line-strong text-[#d5d5d5]"
                        : "border-[#5a3a00] text-[#d0b98a]"
                    }`}
                  >
                    {cert.published ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="mt-1 truncate font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                  {cert.issuer} · {cert.category} · order {cert.order}
                </p>
              </div>

              <div className="flex items-center gap-1.5">
                <form action={toggleCertificatePublishedAction}>
                  <input type="hidden" name="id" value={cert.id} />
                  <input type="hidden" name="published" value={String(!cert.published)} />
                  <button
                    type="submit"
                    title={cert.published ? "Unpublish" : "Publish"}
                    className="flex h-8 w-8 items-center justify-center border border-line text-muted"
                  >
                    {cert.published ? <EyeOff size={13} aria-hidden /> : <Eye size={13} aria-hidden />}
                  </button>
                </form>
                <Link
                  href={`/admin/certifications/${cert.id}`}
                  title="Edit"
                  className="flex h-8 w-8 items-center justify-center border border-line-strong text-ink"
                >
                  <Pencil size={13} aria-hidden />
                </Link>
                <form action={deleteCertificateAction}>
                  <input type="hidden" name="id" value={cert.id} />
                  <button
                    type="submit"
                    title="Delete"
                    className="flex h-8 w-8 items-center justify-center border border-line text-muted hover:text-red-400"
                  >
                    <Trash2 size={13} aria-hidden />
                  </button>
                </form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
