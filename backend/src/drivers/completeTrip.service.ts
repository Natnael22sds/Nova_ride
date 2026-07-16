import prisma from "../prisma/client";
import { bookingCompletedTemplate } from "../notifications/email.templates";



export async function completeTripService(
  token:string
){

const completedBooking =

await prisma.$transaction(

async(tx)=>{


const booking =
await tx.booking.findUnique({

where:{
  completeToken: token
},

include:{

driver:true,

vehicle:true,

payment:true

}

});




if(!booking){

throw new Error(
"Invalid completion link"
);

}





// Already completed
// Make endpoint idempotent

if(
booking.bookingStatus === "COMPLETED"
){

return booking;

}





// Complete booking

await tx.booking.update({

where:{
id:booking.id
},


data:{

bookingStatus:
"COMPLETED",


completedAt:
new Date()

}

});








// Release driver

if(booking.driverId){

await tx.driver.update({

where:{
id:booking.driverId
},


data:{

status:
"AVAILABLE"

}

});

}








// Release vehicle

if(booking.vehicleId){

await tx.vehicle.update({

where:{
id:booking.vehicleId
},


data:{

status:
"AVAILABLE",


driverId:null

}

});

}








// Pay in car collected

if(
booking.paymentOption === "PAY_IN_CAR"
){

await tx.booking.update({

where:{
id:booking.id
},


data:{

paymentStatus:
"PAID"

}

});

}





// Return complete booking data

return await tx.booking.findUnique({

where:{
id:booking.id
},


include:{

driver:{

include:{

user:true

}

},


vehicle:true,


payment:true

}

});


}

);






// Send customer email after transaction

try{


await bookingCompletedTemplate(
 completedBooking
);


}catch(error){


console.error(
"Completion email failed:",
error
);


}




return completedBooking;


}