import { sendEmail } from "./email.service";

import {
  bookingCreatedTemplate,
  // driverAssignedTemplate,
  paymentSuccessfulTemplate,
  paymentRefundedTemplate,
  bookingCancelledTemplate,
  // driverAssignedCustomerTemplate,
  // driverAssignedDriverTemplate,
  driverArrivedTemplate,
  driverEnRouteTemplate,
  passengerPickedUpTemplate,
  bookingCompletedTemplate,
  adminNewBookingTemplate,
} from "./email.templates";



export async function sendAirportBookingApprovedNotification(
  booking: any,
  paymentLink?: string | null
) {

  let paymentMessage = "";

  if (booking.paymentOption === "CARD") {
    paymentMessage = `
      <div style="background:#f0f7ff; border-radius:8px; padding:16px 20px; margin:12px 0;">
        <p style="margin:0 0 4px 0; font-size:14px; color:#555;">
          <strong>Pay with Card</strong>
        </p>
        <p style="margin:0 0 16px 0; font-size:20px; color:#003087; font-weight:700;">
          $${booking.approvedFare} CAD
        </p>
        ${
          paymentLink
            ? `
              <a href="${paymentLink}" style="
                background:#003087;
                color:#fff;
                padding:12px 24px;
                border-radius:6px;
                text-decoration:none;
                display:inline-block;
                font-weight:600;
                font-size:15px;
              ">
                Pay Now
              </a>
            `
            : `
              <p style="margin:0; color:#888; font-size:13px;">
                Payment link coming soon
              </p>
            `
        }
      </div>
    `;
  } else if (booking.paymentOption === "PAYPAL") {
    paymentMessage = `
      <div style="background:#f0f7ff; border-radius:8px; padding:16px 20px; margin:12px 0;">
        <p style="margin:0 0 4px 0; font-size:14px; color:#555;">
          <strong>Pay with PayPal</strong>
        </p>
        <p style="margin:0 0 16px 0; font-size:20px; color:#003087; font-weight:700;">
          $${booking.approvedFare} CAD
        </p>
        ${
          paymentLink
            ? `
              <a href="${paymentLink}" style="
                background:#003087;
                color:#fff;
                padding:12px 24px;
                border-radius:6px;
                text-decoration:none;
                display:inline-block;
                font-weight:600;
                font-size:15px;
              ">
                Pay with PayPal
              </a>
            `
            : `
              <p style="margin:0; color:#888; font-size:13px;">
                Payment link coming soon
              </p>
            `
        }
      </div>
    `;
  } else {
    paymentMessage = `
      <div style="background:#f0fdf4; border-radius:8px; padding:16px 20px; margin:12px 0;">
        <p style="margin:0; font-size:15px; color:#166534;">
          💵 Pay in Car
        </p>
        <p style="margin:6px 0 0 0; font-size:14px; color:#14532d;">
          Pay the driver upon arrival
        </p>
      </div>
    `;
  }

  const html = `
<!DOCTYPE html>
<html>

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Booking Approved</title>
</head>

<body style="
  margin:0;
  padding:30px 16px;
  background:#f7f9fc;
  font-family:Arial, sans-serif;
  color:#1a1a2e;
">

<div style="
  max-width:560px;
  margin:0 auto;
  background:#ffffff;
  border-radius:12px;
  padding:36px 32px;
  box-shadow:0 2px 12px rgba(0,0,0,0.06);
">

  <!-- Header -->
  <div style="
    display:flex;
    align-items:center;
    justify-content:space-between;
    margin-bottom:24px;
    padding-bottom:20px;
    border-bottom:2px solid #f0f2f5;
  ">
    <span style="font-size:20px; font-weight:700; color:#003087;">NovaRide</span>
    <span style="
      background:#16a34a;
      color:#fff;
      font-size:12px;
      font-weight:600;
      padding:4px 14px;
      border-radius:20px;
    ">
      Approved
    </span>
  </div>

  <!-- Greeting -->
  <h2 style="margin:0 0 4px 0; font-size:22px;">
    ✈️ Booking Confirmed
  </h2>
  <p style="color:#64748b; margin:0 0 20px 0; font-size:15px;">
    Hi ${booking.customerName}, your airport ride is ready.
  </p>

  <!-- Booking Details -->
  <div style="
    background:#f8fafc;
    border-radius:8px;
    padding:16px 20px;
    margin-bottom:20px;
    border:1px solid #e9edf2;
  ">
    <p style="margin:0 0 8px 0; font-size:13px; color:#94a3b8;">
      REFERENCE
    </p>
    <p style="margin:0 0 12px 0; font-size:16px; font-weight:600;">
      #${booking.bookingReference}
    </p>

    <p style="margin:0 0 4px 0; font-size:13px; color:#94a3b8;">
      ROUTE
    </p>
    <p style="margin:0 0 4px 0; font-size:14px;">
      ${booking.pickupAddress}
    </p>
    <p style="margin:0 0 12px 0; font-size:14px; color:#94a3b8;">
      → ${booking.destinationAddress}
    </p>

    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
      <div>
        <p style="margin:0 0 2px 0; font-size:13px; color:#94a3b8;">Flight</p>
        <p style="margin:0; font-size:14px; font-weight:500;">${booking.flightNumber}</p>
      </div>
      <div>
        <p style="margin:0 0 2px 0; font-size:13px; color:#94a3b8;">Pickup Time</p>
        <p style="margin:0; font-size:14px; font-weight:500;">
          ${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
            timeZone: "America/Halifax"
          })}
        </p>
      </div>
      <div>
        <p style="margin:0 0 2px 0; font-size:13px; color:#94a3b8;">Fare</p>
        <p style="margin:0; font-size:18px; font-weight:700; color:#003087;">
          $${booking.approvedFare}
        </p>
      </div>
    </div>
  </div>

  <!-- Airport Instructions -->
  <div style="
    background:#f0f9ff;
    border-radius:8px;
    padding:16px 20px;
    margin-bottom:20px;
    border-left:4px solid #2563eb;
  ">
    <p style="margin:0 0 8px 0; font-weight:600; font-size:15px;">
      ✈️ Pickup at Airport
    </p>
    <ol style="margin:0; padding-left:20px; font-size:14px; line-height:1.8; color:#1e293b;">
      <li>Go to <strong>Ground Transportation Desk</strong></li>
      <li>The desk is located <strong>at the far right corner of the terminal</strong></li>
      <li>Tell them <strong>your name</strong></li>
      <li>They will <strong>contact NovaRide to dispatch your driver</strong></li>
      <li>Driver will meet you at the designated pickup area</li>
    </ol>
    <p style="margin:8px 0 0 0; font-size:13px; color:#1e40af;">
      📞 Need help? Call +1 (902) 880-2719
    </p>
  </div>

  <!-- Payment -->
  <div style="margin-bottom:20px;">
    <p style="margin:0 0 8px 0; font-size:14px; font-weight:600;">
      Payment
    </p>
    ${paymentMessage}
  </div>

  <!-- Footer -->
  <p style="margin:0 0 6px 0; font-size:14px; color:#64748b;">
    Thanks for choosing NovaRide!
  </p>
  <p style="margin:0; font-size:14px; color:#64748b;">
    The NovaRide Team
  </p>

  <hr style="border:none; border-top:1px solid #f0f2f5; margin:24px 0 16px 0;">

  <p style="margin:0; font-size:12px; color:#cbd5e1; text-align:center;">
    © 2026 NovaRide
  </p>

</div>

</body>
</html>
  `;

  await sendEmail({
    to: booking.customerEmail,
    subject: "✈️ Your NovaRide Airport Booking is Confirmed",
    html
  });
}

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
      <div style="background:#f0f7ff; border-radius:8px; padding:16px 20px; margin:12px 0;">
        <p style="margin:0 0 4px 0; font-size:14px; color:#555;">
          <strong>Pay with Card</strong>
        </p>
        <p style="margin:0 0 16px 0; font-size:20px; color:#003087; font-weight:700;">
          $${booking.approvedFare} CAD
        </p>
        ${
          paymentLink
            ? `
              <a href="${paymentLink}" style="
                background:#003087;
                color:#fff;
                padding:12px 24px;
                border-radius:6px;
                text-decoration:none;
                display:inline-block;
                font-weight:600;
                font-size:15px;
              ">
                Pay Now
              </a>
            `
            : `
              <p style="margin:0; color:#888; font-size:13px;">
                Payment link coming soon
              </p>
            `
        }
      </div>
    `;
  } else if (booking.paymentOption === "PAYPAL") {
    paymentMessage = `
      <div style="background:#f0f7ff; border-radius:8px; padding:16px 20px; margin:12px 0;">
        <p style="margin:0 0 4px 0; font-size:14px; color:#555;">
          <strong>Pay with PayPal</strong>
        </p>
        <p style="margin:0 0 16px 0; font-size:20px; color:#003087; font-weight:700;">
          $${booking.approvedFare} CAD
        </p>
        ${
          paymentLink
            ? `
              <a href="${paymentLink}" style="
                background:#003087;
                color:#fff;
                padding:12px 24px;
                border-radius:6px;
                text-decoration:none;
                display:inline-block;
                font-weight:600;
                font-size:15px;
              ">
                Pay with PayPal
              </a>
            `
            : `
              <p style="margin:0; color:#888; font-size:13px;">
                Payment link coming soon
              </p>
            `
        }
      </div>
    `;
  } else {
    paymentMessage = `
      <div style="background:#f0fdf4; border-radius:8px; padding:16px 20px; margin:12px 0;">
        <p style="margin:0; font-size:15px; color:#166534;">
          💵 Pay in Car
        </p>
        <p style="margin:6px 0 0 0; font-size:14px; color:#14532d;">
          Pay the driver upon arrival
        </p>
      </div>
    `;
  }

  const html = `
<!DOCTYPE html>
<html>

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Booking Approved</title>
</head>

<body style="
  margin:0;
  padding:30px 16px;
  background:#f7f9fc;
  font-family:Arial, sans-serif;
  color:#1a1a2e;
">

<div style="
  max-width:560px;
  margin:0 auto;
  background:#ffffff;
  border-radius:12px;
  padding:36px 32px;
  box-shadow:0 2px 12px rgba(0,0,0,0.06);
">

  <!-- Header -->
  <div style="
    display:flex;
    align-items:center;
    justify-content:space-between;
    margin-bottom:24px;
    padding-bottom:20px;
    border-bottom:2px solid #f0f2f5;
  ">
    <span style="font-size:20px; font-weight:700; color:#003087;">NovaRide</span>
    <span style="
      background:#16a34a;
      color:#fff;
      font-size:12px;
      font-weight:600;
      padding:4px 14px;
      border-radius:20px;
    ">
      Approved
    </span>
  </div>

  <!-- Greeting -->
  <h2 style="margin:0 0 4px 0; font-size:22px;">
    ✅ Booking Confirmed
  </h2>
  <p style="color:#64748b; margin:0 0 20px 0; font-size:15px;">
    Hi ${booking.customerName}, your ride is confirmed.
  </p>

  <!-- Booking Details -->
  <div style="
    background:#f8fafc;
    border-radius:8px;
    padding:16px 20px;
    margin-bottom:20px;
    border:1px solid #e9edf2;
  ">
    <p style="margin:0 0 8px 0; font-size:13px; color:#94a3b8;">
      REFERENCE
    </p>
    <p style="margin:0 0 12px 0; font-size:16px; font-weight:600;">
      #${booking.bookingReference}
    </p>

    <p style="margin:0 0 4px 0; font-size:13px; color:#94a3b8;">
      ROUTE
    </p>
    <p style="margin:0 0 4px 0; font-size:14px;">
      ${booking.pickupAddress}
    </p>
    <p style="margin:0 0 12px 0; font-size:14px; color:#94a3b8;">
      → ${booking.destinationAddress}
    </p>

    <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px;">
      <div>
        <p style="margin:0 0 2px 0; font-size:13px; color:#94a3b8;">Pickup Time</p>
        <p style="margin:0; font-size:14px; font-weight:500;">
          ${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
            month: "short",
            day: "numeric",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
            timeZone: "America/Halifax"
          })}
        </p>
      </div>
      <div>
        <p style="margin:0 0 2px 0; font-size:13px; color:#94a3b8;">Fare</p>
        <p style="margin:0; font-size:18px; font-weight:700; color:#003087;">
          $${booking.approvedFare}
        </p>
      </div>
    </div>
  </div>

  <!-- Payment -->
  <div style="margin-bottom:20px;">
    <p style="margin:0 0 8px 0; font-size:14px; font-weight:600;">
      Payment
    </p>
    ${paymentMessage}
  </div>

  <!-- Additional Info -->
  <div style="
    background:#fefce8;
    border-radius:8px;
    padding:12px 16px;
    margin-bottom:20px;
    border:1px solid #fde68a;
  ">
    <p style="margin:0; font-size:14px; color:#78350f;">
      📞 Need help? Call +1 (902) 880-2719
    </p>
  </div>

  <!-- Footer -->
  <p style="margin:0 0 6px 0; font-size:14px; color:#64748b;">
    Thanks for choosing NovaRide!
  </p>
  <p style="margin:0; font-size:14px; color:#64748b;">
    The NovaRide Team
  </p>

  <hr style="border:none; border-top:1px solid #f0f2f5; margin:24px 0 16px 0;">

  <p style="margin:0; font-size:12px; color:#cbd5e1; text-align:center;">
    © 2026 NovaRide
  </p>

</div>

</body>
</html>
  `;

  await sendEmail({
    to: booking.customerEmail,
    subject: "✅ Your NovaRide Booking is Confirmed",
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


// await sendEmail({

//  to:
//  booking.customerEmail,


//  subject:
//  "NovaRide Driver Assigned",


//  html:
//  driverAssignedTemplate(booking)

// });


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


//  await sendEmail({

//    to:
//      booking.customerEmail,


//    subject:
//      "NovaRide Driver Assigned 🚕",


//    html:
//      driverAssignedCustomerTemplate(
//        booking
//      )

//  });

}





export async function sendDriverAssignedDriverNotification(
  booking:any
){

  const driverEmail =
    booking.driver?.user?.email;


  if(!driverEmail){

    return;

  }


  // await sendEmail({

  //   to:
  //     driverEmail,


  //   subject:
  //     "NovaRide New Trip Assigned 🚕",


  //   html:
  //     driverAssignedDriverTemplate(
  //       booking
  //     )

  // });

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