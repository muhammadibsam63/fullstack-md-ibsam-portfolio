"use client";

import { useState } from "react";
import { Save, ArrowLeft, Upload, X } from "lucide-react";
import Link from "next/link";
import type { CertificateRecord } from "@/lib/certificates";
import { CERT_CATEGORIES } from "@/lib/certificates";
import SafeImage from "@/components/ui/SafeImage";

const TYPES = [
  "Professional Certificate",
  "Hackathon Participation",
  "Training Certificate",
  "Achievement",
  "Other",
];

export default function CertificateForm({
  certificate,
  action,
}: {
  certificate?: CertificateRecord | null;
  action: (formData: FormData) => unknown;
}) {
  const [skills, setSkills] = useState(certificate?.skills.join(", ") ?? "");

  return (
    <form action={(fd) => { void action(fd); }} className="space-y-6" encType="multipart/form-data">
      {certificate ? <input type="hidden" name="id" value={certificate.id} /> : null}

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mono-label mb-2 block">Title</label>
          <input name="title" defaultValue={certificate?.title ?? ""} required className="field" />
        </div>
        <div>
          <label className="mono-label mb-2 block">Issuer</label>
          <input name="issuer" defaultValue={certificate?.issuer ?? ""} required className="field" />
        </div>
        <div>
          <label className="mono-label mb-2 block">Platform</label>
          <input name="platform" defaultValue={certificate?.platform ?? ""} className="field" />
        </div>
        <div>
          <label className="mono-label mb-2 block">Credential ID</label>
          <input name="credentialId" defaultValue={certificate?.credentialId ?? ""} className="field" />
        </div>
        <div>
          <label className="mono-label mb-2 block">Category</label>
          <select name="category" defaultValue={certificate?.category ?? "Professional Certificates"} className="field">
            {CERT_CATEGORIES.filter((c) => c !== "All").map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mono-label mb-2 block">Type</label>
          <select name="type" defaultValue={certificate?.type ?? "Professional Certificate"} className="field">
            {TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="mono-label mb-2 block">Issue date</label>
          <input
            type="date"
            name="issueDate"
            defaultValue={certificate?.issueDate ? certificate.issueDate.toISOString().slice(0, 10) : ""}
            className="field"
          />
        </div>
        <div>
          <label className="mono-label mb-2 block">Expiry date (optional)</label>
          <input
            type="date"
            name="expiryDate"
            defaultValue={certificate?.expiryDate ? certificate.expiryDate.toISOString().slice(0, 10) : ""}
            className="field"
          />
        </div>
        <div>
          <label className="mono-label mb-2 block">Display order</label>
          <input type="number" name="order" defaultValue={certificate?.order ?? 0} className="field" />
        </div>
        <div>
          <label className="mono-label mb-2 block">Verification URL</label>
          <input name="verifyUrl" defaultValue={certificate?.verifyUrl ?? ""} className="field" />
        </div>
      </div>

      <div>
        <label className="mono-label mb-2 block">Description</label>
        <textarea name="description" defaultValue={certificate?.description ?? ""} rows={4} className="field" />
      </div>

      <div>
        <label className="mono-label mb-2 block">Skills (comma separated)</label>
        <input name="skills" value={skills} onChange={(e) => setSkills(e.target.value)} className="field" />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mono-label mb-2 block">Certificate image</label>
          <input type="file" name="image" accept="image/*" className="field" />
          {certificate?.imageUrl ? (
            <>
              <div className="relative mt-3 aspect-[4/3] w-full max-w-[220px] overflow-hidden border border-line bg-[#070707]">
                <SafeImage
                  src={certificate.imageUrl}
                  alt={certificate.title}
                  fill
                  sizes="220px"
                  className="object-contain"
                  fallbackLabel="No preview"
                />
              </div>
              <p className="mt-2 break-all font-mono text-[9px] text-muted">
                Current: {certificate.imageUrl}
              </p>
            </>
          ) : null}
        </div>
        <div>
          <label className="mono-label mb-2 block">Certificate PDF</label>
          <input type="file" name="pdf" accept="application/pdf" className="field" />
          {certificate?.pdfUrl ? (
            <p className="mt-2 break-all font-mono text-[9px] text-muted">
              Current: <a href={certificate.pdfUrl} target="_blank" rel="noreferrer" className="text-accent">{certificate.pdfUrl}</a>
            </p>
          ) : null}
        </div>
      </div>

      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2 text-sm text-ink">
          <input type="checkbox" name="featured" defaultChecked={certificate?.featured ?? false} />
          Featured
        </label>
        <label className="flex items-center gap-2 text-sm text-ink">
          <input type="checkbox" name="published" defaultChecked={certificate?.published ?? true} />
          Published
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn btn-accent h-[44px] px-5 text-[12px]">
          <Save size={14} aria-hidden /> Save
        </button>
        <Link href="/admin/certifications" className="btn btn-ghost h-[44px] px-5 text-[12px]">
          <ArrowLeft size={14} aria-hidden /> Cancel
        </Link>
      </div>
    </form>
  );
}
