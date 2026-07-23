import bcrypt from "bcrypt";
import prisma from "../src/prisma/client";
import { AIRPORT, airportFares } from "./airportFares";


async function main() {


  const adminPassword =
    await bcrypt.hash("Admin@#123", 10);

  const dispatcherPassword =
    await bcrypt.hash("Dispatcher@#123", 10);

  const driverPassword =
    await bcrypt.hash("Driver@#123", 10);



  // ==========================
  // ADMIN
  // ==========================

  const admin = await prisma.user.upsert({

    where: {
      email: "Roberakaba000@gmail.com"
    },

    update: {},

    create: {

      fullName: "NovaRide Admin",

      email: "Roberakaba000@gmail.com",

      passwordHash: adminPassword,

      role: "ADMIN"

    }

  });


  console.log(
    "Admin:",
    admin.email
  );



  // ==========================
  // DISPATCHER
  // ==========================

  const dispatcher = await prisma.user.upsert({

    where: {
      email: "dispatcher@novaride.com"
    },

    update: {},

    create: {

      fullName: "NovaRide Dispatcher",

      email: "dispatcher@novaride.com",

      passwordHash: dispatcherPassword,

      role: "DISPATCHER"

    }

  });


  console.log(
    "Dispatcher:",
    dispatcher.email
  );



  // ==========================
  // DRIVER USER
  // ==========================

  const driverUser = await prisma.user.upsert({

    where: {
      email: "driver@novaride.com"
    },

    update: {},

    create: {

      fullName: "Michael Johnson",

      email: "driver@novaride.com",

      passwordHash: driverPassword,

      role: "DRIVER"

    }

  });



  // ==========================
  // DRIVER PROFILE
  // ==========================

  const driver = await prisma.driver.upsert({

    where: {
      userId: driverUser.id
    },

    update: {},

    create: {

      userId: driverUser.id,

      phone: "+19025551234",

      licenseNumber: "NS-458721"

    }

  });


  console.log(
    "Driver:",
    driver.id
  );



  // ==========================
  // VEHICLE
  // ==========================

  const vehicle = await prisma.vehicle.upsert({

    where: {
      plateNumber: "HAL-1024"
    },

    update: {},

    create: {

      make: "Toyota",

      model: "Highlander",

      year: 2024,

      color: "Black",

      plateNumber: "HAL-1024",

      vehicleType: "HIGHLANDER",

      passengerCapacity: 7,

      luggageCapacity: 4,

      driverId: driver.id

    }

  });


  console.log(
    "Vehicle:",
    vehicle.plateNumber
  );



  // ==========================
  // ROUTE FARES
  // ==========================

  for (const route of airportFares) {


    // Airport -> Destination

    await prisma.routeFare.upsert({

      where: {
        pickupAddress_destinationAddress: {
          pickupAddress: AIRPORT,
          destinationAddress: route.destination,
        },
      },

      update: {

        fare: route.fare,

        active: true,

      },

      create: {

        pickupAddress: AIRPORT,

        destinationAddress: route.destination,

        fare: route.fare,

      },

    });



    // Destination -> Airport

    await prisma.routeFare.upsert({

      where: {
        pickupAddress_destinationAddress: {
          pickupAddress: route.destination,
          destinationAddress: AIRPORT,
        },
      },

      update: {

        fare: route.fare,

        active: true,

      },

      create: {

        pickupAddress: route.destination,

        destinationAddress: AIRPORT,

        fare: route.fare,

      },

    });

  }


  console.log(
    `Route fares seeded: ${airportFares.length * 2}`
  );



  console.log(
    "NovaRide seed completed successfully 🚖"
  );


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