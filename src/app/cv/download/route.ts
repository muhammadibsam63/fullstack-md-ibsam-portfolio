import { FALLBACK_CV, getActiveCv } from "@/lib/profile";

export const dynamic = "force-dynamic";

/**
 * Stable public CV download endpoint. Every "Download CV" button points here,
 * so replacing the PDF in the command centre updates every placement at once.
 * A relative Location keeps the visitor on the host they requested.
 */
export async function GET() {
  const active = await getActiveCv();
  return new Response(null, {
    status: 307,
    headers: {
      Location: active?.url ?? FALLBACK_CV,
      "Cache-Control": "no-store, max-age=0",
    },
  });
}
