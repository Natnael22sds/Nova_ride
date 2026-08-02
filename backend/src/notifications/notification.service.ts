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
      <div style="
        background:#f8f9fa;
        border-radius:8px;
        padding:20px 24px;
        margin:12px 0;
      ">
        <p style="margin:0 0 8px 0; font-size:15px; color:#555;">
          <strong>Payment Method:</strong> 💳 Credit/Debit Card
        </p>
        <p style="margin:0 0 16px 0; font-size:15px; color:#555;">
          <strong>Amount:</strong> 
          <span style="font-size:20px; color:#003087; font-weight:700;">
            $${booking.approvedFare} CAD
          </span>
        </p>
        ${
          paymentLink
            ? `
              <a
                href="${paymentLink}"
                style="
                  background:linear-gradient(135deg, #009cde 0%, #003087 100%);
                  color:#ffffff;
                  padding:14px 28px;
                  border-radius:8px;
                  text-decoration:none;
                  display:inline-block;
                  font-weight:600;
                  font-size:16px;
                  box-shadow:0 4px 12px rgba(0, 48, 135, 0.3);
                  transition:transform 0.2s, box-shadow 0.2s;
                  border:none;
                  cursor:pointer;
                "
                onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(0, 48, 135, 0.4)';"
                onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 12px rgba(0, 48, 135, 0.3)';"
              >
                💳 Pay with Card
              </a>
            `
            : `
              <p style="margin:0; color:#666; font-size:14px; font-style:italic;">
                ⏳ Your payment link will be sent shortly.
              </p>
            `
        }
      </div>
    `;
  } else if (booking.paymentOption === "PAYPAL") {
    paymentMessage = `
      <div style="
        background:#f8f9fa;
        border-radius:8px;
        padding:20px 24px;
        margin:12px 0;
      ">
        <p style="margin:0 0 8px 0; font-size:15px; color:#555;">
          <strong>Payment Method:</strong> 🅿️ PayPal
        </p>
        <p style="margin:0 0 16px 0; font-size:15px; color:#555;">
          <strong>Amount:</strong> 
          <span style="font-size:20px; color:#003087; font-weight:700;">
            $${booking.approvedFare} CAD
          </span>
        </p>
        ${
          paymentLink
            ? `
              <a
                href="${paymentLink}"
                style="
                  background:linear-gradient(135deg, #009cde 0%, #003087 100%);
                  color:#ffffff;
                  padding:14px 28px;
                  border-radius:8px;
                  text-decoration:none;
                  display:inline-block;
                  font-weight:600;
                  font-size:16px;
                  box-shadow:0 4px 12px rgba(0, 48, 135, 0.3);
                  transition:transform 0.2s, box-shadow 0.2s;
                  border:none;
                  cursor:pointer;
                "
                onmouseover="this.style.transform='translateY(-2px)'; this.style.boxShadow='0 6px 20px rgba(0, 48, 135, 0.4)';"
                onmouseout="this.style.transform='translateY(0)'; this.style.boxShadow='0 4px 12px rgba(0, 48, 135, 0.3)';"
              >
                🅿️ Pay with PayPal
              </a>
            `
            : `
              <p style="margin:0; color:#666; font-size:14px; font-style:italic;">
                ⏳ Your PayPal payment link will be sent shortly.
              </p>
            `
        }
      </div>
    `;
  } else {
    paymentMessage = `
      <div style="
        background:#f0fdf4;
        border:1px solid #bbf7d0;
        border-radius:8px;
        padding:16px 20px;
        margin:12px 0;
      ">
        <p style="margin:0; font-size:15px; color:#166534;">
          <strong>💵 Payment Method:</strong> Pay in Car
        </p>
        <p style="margin:8px 0 0 0; font-size:14px; color:#14532d;">
          Please have the exact amount ready for the driver.
        </p>
      </div>
    `;
  }

  const html = `
<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Airport Booking Approved - NovaRide</title>
</head>

<body style="
  margin:0;
  padding:40px 20px;
  background:#f5f7fa;
  font-family:Arial, Helvetica, sans-serif;
  color:#1e293b;
  line-height:1.6;
">

<!-- Email Container -->
<div style="
  max-width:620px;
  margin:0 auto;
  background:#ffffff;
  border-radius:16px;
  padding:44px 48px;
  box-shadow:0 4px 24px rgba(0,0,0,0.06);
  border:1px solid #e9edf2;
">

  <!-- Header -->
  <div style="
    border-bottom:2px solid #f1f5f9;
    padding-bottom:24px;
    margin-bottom:28px;
    display:flex;
    align-items:center;
    justify-content:space-between;
  ">
    <img src="https://www.novari.de/assets/logo.png" alt="NovaRide" style="height:40px; width:auto;">
    <span style="
      background:#16a34a;
      color:#ffffff;
      font-size:13px;
      font-weight:600;
      padding:6px 18px;
      border-radius:20px;
      letter-spacing:0.5px;
    ">
      ✓ APPROVED
    </span>
  </div>

  <!-- Greeting -->
  <h2 style="
    margin:0 0 6px 0;
    color:#0f172a;
    font-size:26px;
    font-weight:700;
  ">
    ✈️ Booking Approved
  </h2>
  <p style="color:#475569; margin-bottom:28px; font-size:16px;">
    Your NovaRide airport transfer has been confirmed.
  </p>

  <p style="font-size:16px;">
    Hello <strong style="color:#0f172a;">${booking.customerName}</strong>,
  </p>

  <p style="font-size:15px; color:#475569; margin-bottom:28px;">
    We're pleased to confirm your airport booking. Please review the details below and follow the arrival instructions carefully.
  </p>

  <hr style="
    border:none;
    border-top:2px solid #f1f5f9;
    margin:28px 0;
  ">

  <!-- Booking Details -->
  <h3 style="
    margin:0 0 20px 0;
    font-size:17px;
    color:#0f172a;
    display:flex;
    align-items:center;
  ">
    <span style="
      display:inline-block;
      width:4px;
      height:18px;
      background:#2563eb;
      border-radius:2px;
      margin-right:12px;
    "></span>
    📋 Booking Details
  </h3>

  <div style="
    background:#f8fafc;
    border-radius:10px;
    padding:20px 24px;
    border:1px solid #e9edf2;
  ">
    <table style="width:100%; border-collapse:collapse;">
      <tbody>
        <tr style="border-bottom:1px solid #e9edf2;">
          <td style="padding:10px 0; color:#64748b; font-size:14px; font-weight:600; width:40%;">
            Reference
          </td>
          <td style="padding:10px 0; font-size:14px; font-weight:600; color:#0f172a;">
            #${booking.bookingReference}
          </td>
        </tr>
        <tr style="border-bottom:1px solid #e9edf2;">
          <td style="padding:10px 0; color:#64748b; font-size:14px; font-weight:600;">
            Route
          </td>
          <td style="padding:10px 0; font-size:14px;">
            <span style="display:block;">${booking.pickupAddress}</span>
            <span style="display:block; color:#94a3b8; font-size:12px; margin:2px 0;">↓</span>
            <span style="display:block;">${booking.destinationAddress}</span>
          </td>
        </tr>
        <tr style="border-bottom:1px solid #e9edf2;">
          <td style="padding:10px 0; color:#64748b; font-size:14px; font-weight:600;">
            Flight Number
          </td>
          <td style="padding:10px 0; font-size:14px; font-weight:500;">
            <span style="
              background:#dbeafe;
              color:#1e40af;
              padding:2px 12px;
              border-radius:12px;
              font-size:13px;
            ">
              ${booking.flightNumber}
            </span>
          </td>
        </tr>
        <tr style="border-bottom:1px solid #e9edf2;">
          <td style="padding:10px 0; color:#64748b; font-size:14px; font-weight:600;">
            Pickup Time
          </td>
          <td style="padding:10px 0; font-size:14px; font-weight:500;">
            ${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "numeric",
              minute: "2-digit",
              hour12: true,
              timeZone: "America/Halifax"
            })}
          </td>
        </tr>
        <tr>
          <td style="padding:10px 0; color:#64748b; font-size:14px; font-weight:600;">
            Fare
          </td>
          <td style="padding:10px 0; font-size:18px; font-weight:700; color:#2563eb;">
            $${booking.approvedFare} CAD
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <hr style="
    border:none;
    border-top:2px solid #f1f5f9;
    margin:32px 0;
  ">

  <!-- Airport Instructions -->
  <div style="
    background:linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
    border-left:5px solid #2563eb;
    border-radius:10px;
    padding:22px 26px;
    margin-bottom:8px;
  ">
    <h3 style="
      margin:0 0 16px 0;
      color:#0f172a;
      font-size:17px;
    ">
      ✈️ Airport Pickup Instructions
    </h3>

    <p style="margin:0 0 16px 0; color:#1e293b; font-size:15px;">
      After arriving at <strong>Halifax Stanfield International Airport</strong> (YHZ), please follow these steps:
    </p>

    <ol style="
      margin:0;
      padding-left:22px;
      color:#1e293b;
      font-size:14px;
      line-height:2;
    ">
      <li>Proceed to the <strong>Ground Transportation Desk</strong></li>
      <li>The desk is located at the <strong>far right corner</strong> of the terminal</li>
      <li>Provide the staff with your <strong>full name</strong></li>
      <li>They will contact NovaRide to dispatch your driver</li>
      <li>Your driver will meet you at the <strong>designated pickup area</strong></li>
    </ol>

    <div style="
      background:#ffffff;
      border-radius:8px;
      padding:12px 16px;
      margin-top:16px;
      border:1px solid #bfdbfe;
    ">
      <p style="margin:0; font-size:14px; color:#1e40af;">
        <strong>⚠️ Important:</strong> Please read these instructions before leaving the terminal.
        If you have any issues, call us at <strong>+1 (902) 880-2719</strong>.
      </p>
    </div>
  </div>

  <hr style="
    border:none;
    border-top:2px solid #f1f5f9;
    margin:32px 0;
  ">

  <!-- Payment Section -->
  <h3 style="
    margin:0 0 16px 0;
    font-size:17px;
    color:#0f172a;
    display:flex;
    align-items:center;
  ">
    <span style="
      display:inline-block;
      width:4px;
      height:18px;
      background:#22c55e;
      border-radius:2px;
      margin-right:12px;
    "></span>
    💳 Payment Information
  </h3>

  ${paymentMessage}

  <hr style="
    border:none;
    border-top:2px solid #f1f5f9;
    margin:32px 0;
  ">

  <!-- Additional Info -->
  <div style="
    background:#fefce8;
    border:1px solid #fde68a;
    border-radius:8px;
    padding:16px 20px;
    margin-bottom:28px;
  ">
    <p style="margin:0; font-size:14px; color:#78350f; display:flex; align-items:flex-start;">
      <span style="font-size:18px; margin-right:12px;">💡</span>
      <span>
        <strong>Need to make changes?</strong> Contact us at least 2 hours before your scheduled pickup time to modify or cancel your booking.
      </span>
    </p>
  </div>

  <!-- Sign-off -->
  <p style="font-size:15px; color:#475569; margin-bottom:8px;">
    Thank you for choosing NovaRide. We look forward to serving you.
  </p>

  <p style="font-size:15px; margin-bottom:4px;">
    Safe travels,<br>
    <strong style="color:#0f172a; font-size:16px;">The NovaRide Team</strong>
  </p>

  <hr style="
    border:none;
    border-top:2px solid #f1f5f9;
    margin:28px 0 20px 0;
  ">

  <!-- Footer -->
  <div style="
    text-align:center;
    color:#94a3b8;
    font-size:12px;
    line-height:1.8;
  ">
    <p style="margin:0 0 4px 0;">
      © 2026 NovaRide. All rights reserved.
    </p>
    <p style="margin:0 0 4px 0;">
      <a href="#" style="color:#94a3b8; text-decoration:underline; margin:0 6px;">Privacy Policy</a>
      •
      <a href="#" style="color:#94a3b8; text-decoration:underline; margin:0 6px;">Terms of Service</a>
      •
      <a href="#" style="color:#94a3b8; text-decoration:underline; margin:0 6px;">Unsubscribe</a>
    </p>
    <p style="margin:0; color:#cbd5e1; font-size:11px;">
      This email was sent to ${booking.customerEmail || 'you'}.
    </p>
  </div>

</div>

</body>
</html>
  `;

  await sendEmail({
    to: booking.customerEmail,
    subject: "✈️ NovaRide Airport Booking Approved",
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

      <p>
        Your card payment is ready.
      </p>

      <p>
        Amount:
        <strong>
          $${booking.approvedFare} CAD
        </strong>
      </p>

      ${
        paymentLink
          ? `
            <p>
              <a
                href="${paymentLink}"
                style="
                  background:linear-gradient(135deg, #009cde 0%, #003087 100%);
                  color:#ffffff;
                  padding:12px 20px;
                  border-radius:8px;
                  text-decoration:none;
                  display:inline-block;
                  font-weight:600;
                  box-shadow:0 4px 10px rgba(0, 48, 135, 0.25);
                "
              >
                💳 Pay with Card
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
          $${booking.approvedFare} CAD
        </strong>
      </p>

      ${
        paymentLink
          ? `
            <p>
              <a
                href="${paymentLink}"
                style="
                  background:linear-gradient(135deg, #009cde 0%, #003087 100%);
                  color:#ffffff;
                  padding:12px 20px;
                  border-radius:8px;
                  text-decoration:none;
                  display:inline-block;
                  font-weight:600;
                  font-family:Arial, sans-serif;
                  box-shadow:0 4px 10px rgba(0, 48, 135, 0.25);
                "
              >
                🅿️ Pay with PayPal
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
  ${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "America/Halifax"
  })}
</p>

  <p>
    <strong>
      Approved Fare:
    </strong>
    $${booking.approvedFare} CAD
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