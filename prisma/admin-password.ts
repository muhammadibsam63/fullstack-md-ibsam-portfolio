import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = (process.env.ADMIN_EMAIL ?? "muhammadibsam63@gmail.com").toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "ibsam6447";
  const passwordHash = await bcrypt.hash(password, 12);

  const existing = await prisma.admin.findFirst({ where: { email } });
  if (existing) {
    await prisma.admin.update({
      where: { id: existing.id },
      data: { email, passwordHash },
    });
    console.log(`Updated password for ${email}`);
  } else {
    await prisma.admin.create({
      data: { email, name: "Muhammad Ibsam", passwordHash },
    });
    console.log(`Created admin ${email}`);
  }
  const count = await prisma.admin.count();
  console.log(`Admins in database: ${count}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
