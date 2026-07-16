import bcrypt from "bcrypt";
import prisma from "../src/prisma/client";

async function main() {

  const passwordHash = await bcrypt.hash(
    "Admin@123",
    10
  );


  const admin = await prisma.user.upsert({

    where: {
      email: "admin@novaride.ca"
    },

    update: {},

    create: {

      fullName: "NovaRide Admin",

      email: "admin@novaride.ca",

      passwordHash,

      role: "ADMIN"

    }

  });


  console.log("Admin created:", admin.email);

}


main()
.then(async () => {

  await prisma.$disconnect();

})
.catch(async (e) => {

  console.error(e);

  await prisma.$disconnect();

  process.exit(1);

});