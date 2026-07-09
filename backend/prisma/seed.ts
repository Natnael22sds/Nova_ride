import { PrismaClient, UserRole } from "@prisma/client";
import bcrypt from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  const existingAdmin = await prisma.user.findUnique({
    where: {
      email: "admin@novaride.ca",
    },
  });

  if (existingAdmin) {
    console.log("✅ Admin user already exists.");
    return;
  }

  const passwordHash = await bcrypt.hash("Admin@123", 10);

  await prisma.user.create({
    data: {
      fullName: "NovaRide Administrator",
      email: "admin@novaride.ca",
      passwordHash,
      role: UserRole.ADMIN,
    },
  });

  console.log("✅ Admin user created successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });