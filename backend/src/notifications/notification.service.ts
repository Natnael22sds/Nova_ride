import { sendEmail } from "./email.service";

import {
  bookingCreatedTemplate,
  bookingApprovedTemplate
} from "./email.templates";
import {
  driverAssignedTemplate
} from "./email.templates";
import {
 paymentSuccessfulTemplate
} from "./email.templates";
import {
 paymentRefundedTemplate
} from "./email.templates";
import {
 bookingCancelledTemplate
} from "./email.templates";
import {
 driverAssignedCustomerTemplate,
 driverAssignedDriverTemplate
} from "./email.templates";
import {
  driverArrivedTemplate
} from "./email.templates";
import {
  driverEnRouteTemplate
} from "./email.templates";
import {
  passengerPickedUpTemplate
} from "./email.templates";
import {
  bookingCompletedTemplate
} from "./email.templates";


export async function sendDriverEnRouteNotification(
  booking: any
){

  if(!booking.customerEmail){

    console.error(
      "Customer email missing"
    );

    return;

  }


  await sendEmail({

    to:
      booking.customerEmail,


    subject:
      "Your NovaRide Driver Is On The Way 🚕",


    html:
      driverEnRouteTemplate(
        booking
      )

  });

}

export async function sendBookingCompletedNotification(
  booking:any
){

  if(!booking.customerEmail){

    console.error(
      "Customer email missing"
    );

    return;

  }



  await sendEmail({

    to:
      booking.customerEmail,


    subject:
      "Your NovaRide Trip Is Complete ✅",


    html:
      bookingCompletedTemplate(
        booking
      )

  });

}

export async function sendPassengerPickedUpNotification(
  booking:any
){

  if(!booking.customerEmail){

    console.error(
      "Customer email missing"
    );

    return;

  }


  await sendEmail({

    to:
      booking.customerEmail,


    subject:
      "Your NovaRide Trip Has Started 🚕",


    html:
      passengerPickedUpTemplate(
        booking
      )

  });

}


export async function sendDriverArrivedNotification(
  booking:any
){

  if(!booking.customerEmail){

    return;

  }


  await sendEmail({

    to:
      booking.customerEmail,

    subject:
      "Your NovaRide Driver Has Arrived 🚕",

    html:
      driverArrivedTemplate(
        booking
      )

  });

}


export async function sendBookingCreatedNotification(
  booking: any
) {

  if (!booking.customerEmail) {

    return;

  }


  await sendEmail({

    to:
      booking.customerEmail,

    subject:
      "NovaRide Booking Received",

    html:
      bookingCreatedTemplate(booking)

  });

}



export async function sendBookingApprovedNotification(
  booking: any
) {

  if (!booking.customerEmail) {

    return;

  }


  await sendEmail({

    to:
      booking.customerEmail,

    subject:
      "NovaRide Booking Approved",

    html:
      bookingApprovedTemplate(booking)

  });

}


export async function sendPaymentSuccessfulNotification(
 booking:any,
 payment:any
){

if(!booking.customerEmail){

 return;

}


await sendEmail({

 to:
 booking.customerEmail,


 subject:
 "NovaRide Payment Successful",


 html:
 paymentSuccessfulTemplate(
   booking,
   payment
 )

});

}


export async function sendDriverAssignedNotification(
 booking:any
){

if(!booking.customerEmail){

 return;

}


await sendEmail({

 to:
 booking.customerEmail,


 subject:
 "NovaRide Driver Assigned",


 html:
 driverAssignedTemplate(booking)

});


}

export async function sendPaymentRefundedNotification(
 booking:any,
 payment:any
){

 if(!booking.customerEmail){

   return;

 }


 await sendEmail({

   to:
     booking.customerEmail,


   subject:
     "NovaRide Payment Refund Completed",


   html:
     paymentRefundedTemplate(
       booking,
       payment
     )

 });

}


export async function sendBookingCancelledNotification(
 booking:any
){

 if(!booking.customerEmail){

   return;

 }


 await sendEmail({

   to:
     booking.customerEmail,


   subject:
     "NovaRide Booking Cancelled",


   html:
     bookingCancelledTemplate(
       booking
     )

 });

}

export async function sendDriverAssignedCustomerNotification(
 booking:any
){

 if(!booking.customerEmail){

   return;

 }


 await sendEmail({

   to:
     booking.customerEmail,


   subject:
     "NovaRide Driver Assigned 🚕",


   html:
     driverAssignedCustomerTemplate(
       booking
     )

 });

}





export async function sendDriverAssignedDriverNotification(
 booking:any
){

 const driverEmail =
   booking.driver?.user?.email;


 if(!driverEmail){

   return;

 }


 await sendEmail({

   to:
     driverEmail,


   subject:
     "NovaRide New Trip Assigned 🚕",


   html:
     driverAssignedDriverTemplate(
       booking
     )

 });

}