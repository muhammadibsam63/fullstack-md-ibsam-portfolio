import fs from "node:fs";
import path from "node:path";

/**
 * The portrait is optional. When the real photograph is placed at
 * public/images/portrait.jpg (or .png/.webp) it is used automatically;
 * otherwise an editorial monogram plate is rendered instead so the
 * composition never shows a broken image.
 */
export function portraitSrc(): string | null {
  const candidates = [
    "/images/portrait.jpg",
    "/images/portrait.jpeg",
    "/images/portrait.png",
    "/images/portrait.webp",
  ];
  for (const candidate of candidates) {
    const filePath = path.join(process.cwd(), "public", candidate);
    try {
      if (fs.existsSync(filePath) && fs.statSync(filePath).size > 1024) return candidate;
    } catch {
      // ignore
    }
  }
  return null;
}
