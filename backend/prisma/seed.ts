import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const email = "admin@gmail.com";
  const plainPassword = "admin";
  const hashedPassword = await bcrypt.hash(plainPassword, 10);

  // Check if admin already exists
  const existingAdmin = await prisma.admin.findUnique({
    where: { email },
  });

  if (!existingAdmin) {
    await prisma.admin.create({
      data: {
        email,
        password: hashedPassword,
      },
    });
    console.log("✅ Admin user created successfully!");
  } else {
    console.log("⚠️ Admin already exists. Skipping seed.");
  }
}

main()
  .catch((err) => {
    console.error("❌ Seeding failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
