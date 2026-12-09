import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import CertificateForm from "@/components/admin/CertificateForm";
import { getCertificate } from "@/lib/certificates";
import { updateCertificateAction } from "@/app/admin/certifications/actions";

export const dynamic = "force-dynamic";

export default async function EditCertificatePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const cert = await getCertificate(id);
  if (!cert) notFound();

  return (
    <div className="mx-auto max-w-[900px]">
      <Link href="/admin/certifications" className="mb-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
        <ArrowLeft size={13} /> Back
      </Link>
      <h1 className="display text-[clamp(1.9rem,4vw,3rem)]">EDIT CERTIFICATE.</h1>
      <div className="mt-8">
        <CertificateForm certificate={cert} action={updateCertificateAction} />
      </div>
    </div>
  );
}
