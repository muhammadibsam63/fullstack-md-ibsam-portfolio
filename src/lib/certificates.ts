import { db } from "./db";

export type CertificateRecord = {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  credentialId: string;
  issueDate: Date | null;
  expiryDate: Date | null;
  category: string;
  type: string;
  description: string;
  skills: string[];
  imageUrl: string;
  pdfUrl: string;
  verifyUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
};

function fromRow(row: {
  id: string;
  title: string;
  issuer: string;
  platform: string;
  credentialId: string;
  issueDate: Date | null;
  expiryDate: Date | null;
  category: string;
  type: string;
  description: string;
  skills: string;
  imageUrl: string;
  pdfUrl: string;
  verifyUrl: string;
  featured: boolean;
  published: boolean;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}): CertificateRecord {
  let skills: string[] = [];
  try {
    const parsed = JSON.parse(row.skills);
    if (Array.isArray(parsed)) skills = parsed.map(String);
  } catch {
    skills = [];
  }
  return { ...row, skills };
}

export const CERT_CATEGORIES = [
  "All",
  "Professional Certificates",
  "AI & Technology",
  "Web Development",
  "Hackathons",
  "Training & Education",
  "Other Achievements",
] as const;

export async function getCertificates(options?: {
  includeDrafts?: boolean;
  featuredOnly?: boolean;
}): Promise<CertificateRecord[]> {
  try {
    const rows = await db.certificate.findMany({
      where: {
        ...(options?.includeDrafts ? {} : { published: true }),
        ...(options?.featuredOnly ? { featured: true } : {}),
      },
      orderBy: [{ order: "asc" }, { createdAt: "asc" }],
    });
    return rows.map(fromRow);
  } catch {
    return [];
  }
}

export async function getCertificate(id: string): Promise<CertificateRecord | null> {
  try {
    const row = await db.certificate.findUnique({ where: { id } });
    if (!row) return null;
    return fromRow(row);
  } catch {
    return null;
  }
}

export async function getCertificateStats() {
  try {
    const [total, published, featured, hackathons] = await Promise.all([
      db.certificate.count(),
      db.certificate.count({ where: { published: true } }),
      db.certificate.count({ where: { featured: true, published: true } }),
      db.certificate.count({ where: { category: "Hackathons", published: true } }),
    ]);
    return { total, published, featured, hackathons };
  } catch {
    return { total: 0, published: 0, featured: 0, hackathons: 0 };
  }
}
