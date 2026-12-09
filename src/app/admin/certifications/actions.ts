"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { requireSession } from "@/lib/auth";
import { storeUpload, removeUpload } from "@/lib/storage";
import { z } from "zod";

const certSchema = z.object({
  title: z.string().min(1).max(200),
  issuer: z.string().min(1).max(200),
  platform: z.string().max(200).optional().default(""),
  credentialId: z.string().max(200).optional().default(""),
  issueDate: z.string().optional().default(""),
  expiryDate: z.string().optional().default(""),
  category: z.string().min(1).max(80),
  type: z.string().min(1).max(80),
  description: z.string().max(2000).optional().default(""),
  skills: z.string().optional().default(""),
  verifyUrl: z.string().max(500).optional().default(""),
  featured: z.string().optional(),
  published: z.string().optional(),
  order: z.string().optional().default("0"),
});

function parseSkills(raw: string): string[] {
  return raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function parseDate(raw: string): Date | null {
  if (!raw) return null;
  const d = new Date(raw);
  return isNaN(d.getTime()) ? null : d;
}

export async function createCertificateAction(formData: FormData) {
  await requireSession();
  const parsed = certSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { error: "Invalid certificate data." };
  }
  const d = parsed.data;

  let imageUrl = "";
  let pdfUrl = "";
  const imageFile = formData.get("image") as File | null;
  const pdfFile = formData.get("pdf") as File | null;

  if (imageFile && imageFile.size > 0) {
    const ext = imageFile.name.split(".").pop() || "png";
    const filename = `cert-${Date.now()}.${ext}`;
    imageUrl = await storeUpload(imageFile, filename);
  }
  if (pdfFile && pdfFile.size > 0) {
    const filename = `cert-${Date.now()}.pdf`;
    pdfUrl = await storeUpload(pdfFile, filename);
  }

  await db.certificate.create({
    data: {
      title: d.title,
      issuer: d.issuer,
      platform: d.platform,
      credentialId: d.credentialId,
      issueDate: parseDate(d.issueDate),
      expiryDate: parseDate(d.expiryDate),
      category: d.category,
      type: d.type,
      description: d.description,
      skills: JSON.stringify(parseSkills(d.skills)),
      imageUrl,
      pdfUrl,
      verifyUrl: d.verifyUrl,
      featured: d.featured === "on",
      published: d.published === "on",
      order: parseInt(d.order || "0", 10) || 0,
    },
  });

  revalidatePath("/certifications");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/certifications");
  redirect("/admin/certifications");
}

export async function updateCertificateAction(formData: FormData) {
  await requireSession();
  const id = String(formData.get("id") || "");
  if (!id) return { error: "Missing id." };

  const existing = await db.certificate.findUnique({ where: { id } });
  if (!existing) return { error: "Not found." };

  const parsed = certSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { error: "Invalid data." };
  const d = parsed.data;

  let imageUrl = existing.imageUrl;
  let pdfUrl = existing.pdfUrl;

  const imageFile = formData.get("image") as File | null;
  const pdfFile = formData.get("pdf") as File | null;

  if (imageFile && imageFile.size > 0) {
    await removeUpload(existing.imageUrl);
    const ext = imageFile.name.split(".").pop() || "png";
    const filename = `cert-${Date.now()}.${ext}`;
    imageUrl = await storeUpload(imageFile, filename);
  }
  if (pdfFile && pdfFile.size > 0) {
    await removeUpload(existing.pdfUrl);
    const filename = `cert-${Date.now()}.pdf`;
    pdfUrl = await storeUpload(pdfFile, filename);
  }

  await db.certificate.update({
    where: { id },
    data: {
      title: d.title,
      issuer: d.issuer,
      platform: d.platform,
      credentialId: d.credentialId,
      issueDate: parseDate(d.issueDate),
      expiryDate: parseDate(d.expiryDate),
      category: d.category,
      type: d.type,
      description: d.description,
      skills: JSON.stringify(parseSkills(d.skills)),
      imageUrl,
      pdfUrl,
      verifyUrl: d.verifyUrl,
      featured: d.featured === "on",
      published: d.published === "on",
      order: parseInt(d.order || "0", 10) || 0,
    },
  });

  revalidatePath("/certifications");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/certifications");
  redirect("/admin/certifications");
}

export async function deleteCertificateAction(formData: FormData) {
  await requireSession();
  const id = String(formData.get("id") || "");
  if (!id) return;
  const existing = await db.certificate.findUnique({ where: { id } });
  if (existing) {
    await removeUpload(existing.imageUrl);
    await removeUpload(existing.pdfUrl);
    await db.certificate.delete({ where: { id } });
  }
  revalidatePath("/certifications");
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/certifications");
}

export async function toggleCertificatePublishedAction(formData: FormData) {
  await requireSession();
  const id = String(formData.get("id") || "");
  const published = formData.get("published") === "true";
  await db.certificate.update({ where: { id }, data: { published } });
  revalidatePath("/certifications");
  revalidatePath("/");
  revalidatePath("/admin/certifications");
}
