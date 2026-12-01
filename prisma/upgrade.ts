/**
 * Idempotent content upgrade for an existing database.
 *
 * Adds the reviewed skill catalogue (five disciplines with descriptions and
 * relationships), the expanded journey fields and the eight Lab experiments.
 * It does not touch projects, messages, media, the profile or the admin account.
 */
import { PrismaClient } from "@prisma/client";
import { journey } from "../src/lib/content";
import { skillCatalog } from "../src/lib/skillCatalog";
import { labCatalog } from "../src/lib/lab";

const prisma = new PrismaClient();

async function upgradeSkills() {
  const existing = await prisma.skill.findMany();
  const catalogueNames = new Set(skillCatalog.map((skill) => skill.name));

  let created = 0;
  let updated = 0;

  for (const [index, skill] of skillCatalog.entries()) {
    const match = existing.find(
      (row) => row.name.toLowerCase() === skill.name.toLowerCase(),
    );
    const data = {
      name: skill.name,
      group: skill.group,
      tier: skill.tier,
      summary: skill.summary,
      usage: skill.usage,
      related: JSON.stringify(skill.related),
      relatedProjects: JSON.stringify(skill.relatedProjects),
      order: index,
      published: true,
    };

    if (match) {
      await prisma.skill.update({ where: { id: match.id }, data });
      updated += 1;
    } else {
      await prisma.skill.create({ data });
      created += 1;
    }
  }

  // Old seed-only entries outside the five disciplines would be invisible on the
  // public page, so they are removed. Anything still referenced in the catalogue
  // is preserved above.
  const stale = existing.filter((row) => !catalogueNames.has(row.name));
  if (stale.length > 0) {
    await prisma.skill.deleteMany({
      where: { id: { in: stale.map((row) => row.id) } },
    });
  }

  return { created, updated, removed: stale.length };
}

async function upgradeExperience() {
  const existing = await prisma.experience.findMany();
  let updated = 0;
  let created = 0;

  for (const [index, item] of journey.entries()) {
    const match = existing.find(
      (row) => row.title.toLowerCase() === item.title.toLowerCase(),
    );
    const data = {
      title: item.title,
      organisation: item.organisation,
      description: item.description,
      details: item.details,
      category: item.category,
      period: item.period,
      order: index,
      published: true,
    };

    if (match) {
      await prisma.experience.update({ where: { id: match.id }, data });
      updated += 1;
    } else {
      await prisma.experience.create({ data });
      created += 1;
    }
  }

  const catalogueTitles = new Set(journey.map((item) => item.title.toLowerCase()));
  const stale = existing.filter((row) => !catalogueTitles.has(row.title.toLowerCase()));
  if (stale.length > 0) {
    await prisma.experience.deleteMany({
      where: { id: { in: stale.map((row) => row.id) } },
    });
  }

  return {
    created,
    updated,
    removed: stale.length,
    total: await prisma.experience.count(),
  };
}

async function upgradeLab() {
  let count = 0;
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
    count += 1;
  }
  return count;
}

async function main() {
  const skills = await upgradeSkills();
  const experience = await upgradeExperience();
  const lab = await upgradeLab();

  console.log("Upgrade complete.");
  console.log(`Skills: +${skills.created} created, ${skills.updated} updated, ${skills.removed} stale removed.`);
  console.log(
    `Experience: +${experience.created} created, ${experience.updated} updated, ${experience.removed} stale removed (${experience.total} total).`,
  );
  console.log(`Lab: ${lab} experiments ensured.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
