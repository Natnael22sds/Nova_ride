import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();


async function main() {


  await prisma.routeFare.createMany({

    data:[

      {
        pickupAddress:
          "Halifax Stanfield International Airport",

        destinationAddress:
          "Downtown Halifax",

        fare:40,

        active:true
      },


      {
        pickupAddress:
          "Halifax Stanfield International Airport",

        destinationAddress:
          "Dartmouth",

        fare:55,

        active:true
      },


      {
        pickupAddress:
          "Downtown Halifax",

        destinationAddress:
          "Halifax Stanfield International Airport",

        fare:40,

        active:true
      },


      {
        pickupAddress:
          "Dartmouth",

        destinationAddress:
          "Halifax Stanfield International Airport",

        fare:55,

        active:true
      }

    ]

  });


  console.log(
    "✅ Route fares seeded"
  );

}


main()
.catch((error)=>{

  console.error(error);

  process.exit(1);

})
.finally(async()=>{

  await prisma.$disconnect();

});