import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { projectSeeds } from "../src/lib/projects";
import { journey } from "../src/lib/content";
import { skillCatalog } from "../src/lib/skillCatalog";
import { labCatalog } from "../src/lib/lab";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    console.error(
      "Set ADMIN_EMAIL and ADMIN_PASSWORD in .env (or in the environment) before seeding. " +
        "The password is stored only as a bcrypt hash.",
    );
    process.exit(1);
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.admin.upsert({
    where: { email },
    update: {},
    create: { email, name: "Muhammad Ibsam", passwordHash },
  });

  for (const project of projectSeeds) {
    const data = {
      title: project.title,
      subtitle: project.subtitle,
      description: project.description,
      overview: project.overview,
      purpose: project.purpose,
      problem: project.problem,
      features: JSON.stringify(project.features),
      technologies: JSON.stringify(project.technologies),
      category: project.category,
      thumbnail: project.thumbnail,
      gallery: JSON.stringify([project.thumbnail]),
      liveUrl: project.liveUrl,
      year: project.year,
      deployment: project.deployment,
      featured: project.featured,
      published: true,
      order: project.order,
      seoTitle: `${project.title} — Case Study | IBSAM® TECH`,
      seoDescription: project.description.slice(0, 155),
    };
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {},
      create: { slug: project.slug, ...data },
    });
  }

  await prisma.skill.deleteMany();
  for (const [index, skill] of skillCatalog.entries()) {
    await prisma.skill.create({
      data: {
        name: skill.name,
        group: skill.group,
        tier: skill.tier,
        summary: skill.summary,
        usage: skill.usage,
        related: JSON.stringify(skill.related),
        relatedProjects: JSON.stringify(skill.relatedProjects),
        order: index,
      },
    });
  }

  await prisma.experience.deleteMany();
  for (const [index, item] of journey.entries()) {
    await prisma.experience.create({
      data: {
        title: item.title,
        organisation: item.organisation,
        description: item.description,
        details: item.details,
        category: item.category,
        period: item.period,
        order: index,
      },
    });
  }

  for (const experiment of labCatalog) {
    const data = {
      title: experiment.title,
      description: experiment.description,
      category: experiment.category,
      order: experiment.order,
      published: true,
      enabled: true,
    };
    await prisma.labExperiment.upsert({
      where: { key: experiment.key },
      update: data,
      create: { key: experiment.key, ...data },
    });
  }

  console.log("Seed complete.");
  console.log(`Admin: ${email}`);
  console.log(`Skills: ${skillCatalog.length} · Milestones: ${journey.length} · Lab: ${labCatalog.length}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
