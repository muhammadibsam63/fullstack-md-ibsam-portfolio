import Link from "next/link";
import { CheckCircle2, AlertTriangle, Upload, Trash2, FileText, ArrowUpRight, Check } from "lucide-react";
import { db } from "@/lib/db";
import { FALLBACK_CV, getActiveCv } from "@/lib/profile";
import { activateCvAction, deleteCvAction, uploadCvAction } from "@/app/admin/actions";

export const dynamic = "force-dynamic";

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function AdminCvPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { saved, error } = await searchParams;
  const documents = await db.cvDocument
    .findMany({ orderBy: { createdAt: "desc" } })
    .catch(() => []);
  const active = await getActiveCv();
  const publicHref = active?.url ?? FALLBACK_CV;

  return (
    <div className="mx-auto max-w-[1080px]">
      <header className="border-b border-line pb-7">
        <p className="eyebrow">Documents</p>
        <h1 className="display mt-4 text-[clamp(1.9rem,4vw,3rem)]">CV.</h1>
        <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-muted">
          The active PDF is served from the stable public route{" "}
          <code className="text-accent">/cv</code>, so every Download CV button on the site
          always resolves to the current document.
        </p>
      </header>

      {saved ? (
        <p className="mt-5 flex items-center gap-2 border border-accent/40 bg-accent/[0.05] p-4 text-[13px] text-accent">
          <CheckCircle2 size={14} aria-hidden /> CV uploaded, activated and published.
        </p>
      ) : null}
      {error ? (
        <p className="mt-5 flex items-start gap-2 border border-[#5a3a00] bg-[#1a1305] p-4 text-[13px] text-[#d0b98a]">
          <AlertTriangle size={14} className="mt-0.5 shrink-0 text-accent" aria-hidden />
          {error === "size"
            ? "That PDF is larger than 8 MB."
            : error === "type"
              ? "Only PDF files are accepted."
              : "Choose a PDF file before uploading."}
        </p>
      ) : null}

      <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="border border-line bg-[#080808] p-5">
          <p className="mono-label">Active document</p>
          <div className="mt-4 flex items-start gap-3 border border-line bg-[#0b0b0b] p-4">
            <FileText size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
            <div className="min-w-0">
              <p className="truncate text-[13px] text-ink">{active?.filename ?? "Bundled CV PDF"}</p>
              <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                {active ? formatBytes(active.size) : "Bundled with the project"} ·{" "}
                {active ? active.createdAt.toISOString().slice(0, 10) : "static fallback"}
              </p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href={publicHref} target="_blank" rel="noreferrer" className="btn btn-accent h-[40px] px-4 text-[11px]">
              <ArrowUpRight size={13} aria-hidden /> Open PDF
            </Link>
            <Link href="/cv" target="_blank" rel="noreferrer" className="btn btn-ghost h-[40px] px-4 text-[11px]">
              Public /cv route
            </Link>
          </div>
          <p className="mt-4 font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em] text-[#5f5f5f]">
            Public URL: {publicHref}
          </p>
        </div>

        <form action={uploadCvAction} className="border border-line bg-[#080808] p-5">
          <p className="mono-label">Upload new CV</p>
          <div className="mt-4">
            <label htmlFor="cv" className="mono-label block">PDF file</label>
            <input
              id="cv"
              name="cv"
              type="file"
              accept="application/pdf"
              required
              className="mt-2 w-full border border-line bg-[#0b0b0b] p-2 text-[11px] text-muted file:mr-3 file:border-0 file:bg-accent file:px-3 file:py-1.5 file:font-mono file:text-[10px] file:uppercase file:tracking-[0.14em] file:text-black"
            />
          </div>
          <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[#5f5f5f]">
            PDF only · max 8 MB · the new file becomes active immediately
          </p>
          <button type="submit" className="btn btn-accent mt-5 h-[44px] w-full px-4 text-[12px]">
            <Upload size={14} aria-hidden /> Upload and activate
          </button>
        </form>
      </section>

      <section className="mt-6 border border-line bg-[#080808]">
        <div className="border-b border-line px-5 py-4">
          <p className="font-display text-[15px] text-ink">Document history</p>
          <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
            {documents.length} uploaded file{documents.length === 1 ? "" : "s"}
          </p>
        </div>
        {documents.length === 0 ? (
          <p className="px-5 py-10 text-sm text-muted">
            No uploaded CV yet — the bundled PDF is being served from /cv fallback.
          </p>
        ) : (
          <ul className="divide-y divide-line">
            {documents.map((document) => (
              <li key={document.id} className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 text-[13px] text-ink">
                    <FileText size={13} className="text-accent" aria-hidden />
                    <span className="truncate">{document.filename}</span>
                    {document.active ? (
                      <span className="inline-flex items-center gap-1 border border-accent/40 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-accent">
                        <Check size={9} aria-hidden /> Active
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    {formatBytes(document.size)} · {document.createdAt.toISOString().slice(0, 16).replace("T", " ")}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Link href={document.url} target="_blank" rel="noreferrer" className="border border-line px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-muted">
                    Open
                  </Link>
                  {document.active ? null : (
                    <form action={activateCvAction}>
                      <input type="hidden" name="id" value={document.id} />
                      <button type="submit" className="border border-accent/40 px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent">
                        Set active
                      </button>
                    </form>
                  )}
                  <form action={deleteCvAction}>
                    <input type="hidden" name="id" value={document.id} />
                    <button type="submit" className="inline-flex items-center gap-1.5 border border-[#5a2222] px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#e08b8b]">
                      <Trash2 size={10} aria-hidden /> Delete
                    </button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <p className="mt-6 border-l border-accent/40 pl-5 text-sm leading-relaxed text-muted">
        Storage note: uploads go to Vercel Blob in production and to
        <code className="text-accent">public/uploads</code> during local development, so a new PDF
        is served from <code className="text-accent">/cv</code> straight after uploading.
      </p>
    </div>
  );
}
