import { PrismaClient } from "@prisma/client";

const db = new PrismaClient();

async function main() {
  const existing = await db.certificate.count();
  if (existing > 0) {
    console.log(`Already ${existing} certificates; skipping seed.`);
    return;
  }

  await db.certificate.create({
    data: {
      title: "Google AI Professional Certificate",
      issuer: "Google",
      platform: "Coursera",
      credentialId: "NU7DH79SWSOQ",
      issueDate: new Date("2026-11-25"),
      category: "AI & Technology",
      type: "Professional Certificate",
      description:
        "Professional Certificate covering AI Fundamentals, AI for Brainstorming and Planning, AI for Research and Insights, AI for Writing and Communicating, AI for Content Creation, AI for Data Analysis, AI for App Building, and AI for App Deployment. Completed 8 courses, built a portfolio of 20+ artifacts using AI, and vibe coded a custom AI solution.",
      skills: JSON.stringify([
        "AI Fundamentals",
        "AI Research",
        "AI Writing",
        "AI Content Creation",
        "AI Data Analysis",
        "AI App Building",
        "AI App Deployment",
      ]),
      verifyUrl: "https://coursera.org/verify/professional-cert/NU7DH79SWSOQ",
      imageUrl: "/uploads/certificates/google-ai-professional-certificate.jpg",
      pdfUrl: "/uploads/certificates/google-ai-professional-certificate.pdf",
      featured: true,
      published: true,
      order: 0,
    },
  });

  await db.certificate.create({
    data: {
      title: "Saylani Coding Night — Hackathon (Certificate of Participation)",
      issuer: "Saylani IT Training Programme",
      platform: "Saylani Welfare International Trust",
      credentialId: "SMIT/2026/HACKATHON/488321",
      issueDate: null,
      category: "Hackathons",
      type: "Hackathon Participation",
      description:
        "Certificate of Participation in the Saylani Coding Night Hackathon (12 Hours). A participation achievement, not a professional certification or hackathon victory.",
      skills: JSON.stringify(["Hackathon", "Team Collaboration", "Problem Solving"]),
      verifyUrl: "",
      imageUrl: "/uploads/certificates/saylani-coding-night-488321.jpg",
      pdfUrl: "/uploads/certificates/saylani-coding-night-488321.pdf",
      featured: false,
      published: true,
      order: 1,
    },
  });

  console.log("Seeded 2 certificates.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
