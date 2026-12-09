import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

/**
 * Upload storage.
 *
 * Production hosting (Vercel) cannot write to the deployed filesystem, so when
 * a Blob read/write token is present every upload goes to Vercel Blob and the
 * public URL is stored in the database. Local development without a token keeps
 * writing to public/uploads, so nothing changes on the developer machine.
 */

function blobToken(): string {
  return (process.env.BLOB_READ_WRITE_TOKEN ?? "").trim();
}

export function usesBlobStorage(): boolean {
  return blobToken().length > 0;
}

/** Persists virtual-address bytes and returns the public URL for the file. */
export async function storeUpload(file: File, filename: string): Promise<string> {
  const bytes = await file.arrayBuffer();

  if (usesBlobStorage()) {
    const { put } = await import("@vercel/blob");
    const blob = await put(`uploads/${filename}`, bytes, {
      access: "public",
      token: blobToken(),
      contentType: file.type || undefined,
      addRandomSuffix: false,
    });
    return blob.url;
  }

  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), Buffer.from(bytes));
  return `/uploads/${filename}`;
}

/** Removes a stored file. Bundled site assets (e.g. /images/...) are ignored. */
export async function removeUpload(url: string | null | undefined): Promise<void> {
  const value = (url ?? "").trim();
  if (!value) return;

  if (/^https?:\/\//i.test(value)) {
    let host = "";
    try {
      host = new URL(value).hostname;
    } catch {
      return;
    }
    if (!host.endsWith(".blob.vercel-storage.com") || !usesBlobStorage()) return;
    const { del } = await import("@vercel/blob");
    await del(value, { token: blobToken() }).catch(() => undefined);
    return;
  }

  if (value.startsWith("/uploads/")) {
    await unlink(path.join(process.cwd(), "public", value.replace(/^\//, ""))).catch(() => undefined);
  }
}
