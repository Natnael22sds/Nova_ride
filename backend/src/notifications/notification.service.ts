import { sendEmail } from "./email.service";

import {
  bookingCreatedTemplate,
  bookingApprovedTemplate,
  driverAssignedTemplate,
  paymentSuccessfulTemplate,
  paymentRefundedTemplate,
  bookingCancelledTemplate,
  driverAssignedCustomerTemplate,
  driverAssignedDriverTemplate,
  driverArrivedTemplate,
  driverEnRouteTemplate,
  passengerPickedUpTemplate,
  bookingCompletedTemplate,
  adminNewBookingTemplate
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
  booking: any,
  paymentLink?: string | null
) {

  let paymentMessage = "";

  if (booking.paymentOption === "CARD") {

    paymentMessage = `

      <p>
        Your card payment is ready.
      </p>

      <p>
        Amount:
        <strong>
          $${booking.estimatedFare} CAD
        </strong>
      </p>

      ${
        paymentLink
          ? `
            <p>
              <a
                href="${paymentLink}"
                style="
                  background:#f8fafc;
                  color:#fff;
                  padding:12px 20px;
                  border-radius:8px;
                  text-decoration:none;
                  display:inline-block;
                "
              >
                Pay with Card
              </a>
            </p>
          `
          : `
            <p>
              Your payment link will be sent shortly.
            </p>
          `
      }

    `;

  }

  else if (booking.paymentOption === "PAYPAL") {

    paymentMessage = `

      <p>
        Your PayPal payment is ready.
      </p>

      <p>
        Amount:
        <strong>
          $${booking.estimatedFare} CAD
        </strong>
      </p>

      ${
        paymentLink
          ? `
            <p>
              <a
                href="${paymentLink}"
                style="
                  background:#0070BA;
                  color:#fff;
                  padding:12px 20px;
                  border-radius:8px;
                  text-decoration:none;
                  display:inline-block;
                "
              >
                Pay with PayPal
              </a>
            </p>
          `
          : `
            <p>
              Your PayPal payment link will be sent shortly.
            </p>
          `
      }

    `;

  }

  else {

    paymentMessage = `

      <p>
        Payment Method:
        <strong>
          💵 Pay in Car
        </strong>
      </p>

    `;

  }

  const html = `

  <h2>
    NovaRide Booking Approved
  </h2>

  <p>
    Hello ${booking.customerName},
  </p>

  <p>
    Your booking has been approved.
  </p>

  <h3>
    Booking Details
  </h3>

  <p>
    <strong>
      Booking Reference:
    </strong>
    ${booking.bookingReference}
  </p>

  <p>
    <strong>
      Route:
    </strong>
    <br/>
    ${booking.pickupAddress}
    <br/>
    ↓
    <br/>
    ${booking.destinationAddress}
  </p>

  <p>
    <strong>
      Pickup Time:
    </strong>
    ${booking.pickupDateTime}
  </p>

  <p>
    <strong>
      Fare:
    </strong>
    $${booking.estimatedFare} CAD
  </p>

  ${paymentMessage}

  <br/>

  <p>
    Thank you for choosing NovaRide.
  </p>

  `;

  await sendEmail({

    to:
      booking.customerEmail,

    subject:
      "NovaRide Booking Approved",

    html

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


export async function sendAdminNewBookingNotification(
booking:any
){

const adminEmail =
process.env.ADMIN_NOTIFICATION_EMAIL;

if(!adminEmail){

console.warn(
"ADMIN_NOTIFICATION_EMAIL not configured."
);

return;

}

await sendEmail({

to:adminEmail,

subject:
`🚖 New Booking Received - ${booking.bookingReference}`,

html:
adminNewBookingTemplate(
booking
)

});

}