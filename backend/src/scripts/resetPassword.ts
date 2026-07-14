import prisma from "../prisma/client";
import bcrypt from "bcrypt";

async function main() {
  const newPassword = "Password123!";

  const hashedPassword = await bcrypt.hash(newPassword, 10);

  await prisma.user.update({
    where: {
      email: "michael@novaride.ca",
    },
    data: {
      passwordHash: hashedPassword,
    },
  });

  console.log("✅ Password reset successfully");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });