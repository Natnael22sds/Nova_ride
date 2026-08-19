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
      background:#f0f7ff;
      border-radius:8px;
      padding:20px 24px;
      margin:16px 0 8px 0;
    ">

      <p style="
        margin:0 0 6px 0;
        font-size:13px;
        color:#64748b;
        letter-spacing:0.3px;
        text-transform:uppercase;
        text-align:center;
      ">
        Pay with Card
      </p>

      <p style="
        margin:0 0 20px 0;
        font-size:28px;
        color:#003087;
        font-weight:700;
        letter-spacing:-0.5px;
        text-align:center;
      ">
        $${Number(booking.approvedFare).toFixed(2)} CAD
      </p>

      ${
        paymentLink
          ? `
            <div style="text-align:center; width:100%; padding:0 0 8px 0;">
              <a
                href="${paymentLink}"
                style="
                  background:#003087;
                  color:#fff;
                  padding:16px 32px;
                  border-radius:8px;
                  text-decoration:none;
                  display:inline-block;
                  font-weight:600;
                  font-size:16px;
                  letter-spacing:0.3px;
                  text-align:center;
                  min-width:200px;
                  box-sizing:border-box;
                  transition:opacity 0.2s;
                "
              >
                Pay Now →
              </a>
            </div>

            <p style="
              margin:12px 0 0 0;
              font-size:12px;
              color:#64748b;
              text-align:center;
            ">
              You can add an optional tip for your driver before payment.
            </p>
          `
          : `
            <p style="
              margin:0;
              color:#94a3b8;
              font-size:14px;
              text-align:center;
            ">
              Payment link coming soon
            </p>
          `
      }

    </div>
  `;
} else if (booking.paymentOption === "PAYPAL") {
    paymentMessage = `
      <div style="background:#f0f7ff; border-radius:8px; padding:20px 24px; margin:16px 0 8px 0;">
        <p style="margin:0 0 6px 0; font-size:13px; color:#64748b; letter-spacing:0.3px; text-transform:uppercase; text-align:center;">
          Pay with PayPal
        </p>
        <p style="margin:0 0 20px 0; font-size:28px; color:#003087; font-weight:700; letter-spacing:-0.5px; text-align:center;">
          $${Number(booking.approvedFare).toFixed(2)} CAD
        </p>
        ${
          paymentLink
            ? `
              <div style="text-align:center; width:100%; padding:0 0 8px 0;">
                <a href="${paymentLink}" style="
                  background:#003087;
                  color:#fff;
                  padding:16px 32px;
                  border-radius:8px;
                  text-decoration:none;
                  display:inline-block;
                  font-weight:600;
                  font-size:16px;
                  letter-spacing:0.3px;
                  text-align:center;
                  min-width:200px;
                  box-sizing:border-box;
                  transition:opacity 0.2s;
                ">
                  Pay with PayPal →
                </a>
              </div>
            `
            : `
              <p style="margin:0; color:#94a3b8; font-size:14px; text-align:center;">
                Payment link coming soon
              </p>
            `
        }
      </div>
    `;
  } else {
    paymentMessage = `
      <div style="background:#f0fdf4; border-radius:8px; padding:20px 24px; margin:16px 0 8px 0; border:1px solid #dcfce7;">
        <p style="margin:0 0 4px 0; font-size:16px; font-weight:600; color:#166534; text-align:center;">
          💵 Pay in Car
        </p>
        <p style="margin:0; font-size:14px; color:#14532d; text-align:center;">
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
  <style>
    @media only screen and (max-width: 480px) {
      .route-grid {
        grid-template-columns: 1fr !important;
        gap: 16px !important;
      }
      .container {
        padding: 24px 16px !important;
      }
      .payment-button {
        display: block !important;
        width: 100% !important;
        min-width: unset !important;
      }
    }
  </style>
</head>

<body style="
  margin:0;
  padding:40px 16px;
  background:#f8fafc;
  font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  color:#1a1a2e;
  line-height:1.6;
">

<div class="container" style="
  max-width:600px;
  margin:0 auto;
  background:#ffffff;
  border-radius:16px;
  padding:32px 20px;
  box-shadow:0 4px 24px rgba(0,0,0,0.06);
">

  <!-- Header -->
  <div style="
    display:flex;
    align-items:center;
    justify-content:space-between;
    flex-wrap:wrap;
    gap:12px;
    margin-bottom:24px;
    padding-bottom:20px;
    border-bottom:2px solid #f1f5f9;
  ">
    <span style="font-size:24px; font-weight:700; color:#003087; letter-spacing:-0.5px;">NovaRide</span>
    <span style="
      background:#16a34a;
      color:#fff;
      font-size:13px;
      font-weight:600;
      padding:6px 18px;
      border-radius:100px;
      letter-spacing:0.3px;
      white-space:nowrap;
    ">
      ✓ Approved
    </span>
  </div>

  <!-- Greeting -->
  <h2 style="margin:0 0 6px 0; font-size:24px; font-weight:700; color:#0f172a; letter-spacing:-0.5px;">
    ✈️ Booking Confirmed
  </h2>
  <p style="color:#64748b; margin:0 0 24px 0; font-size:16px;">
    Hi ${booking.customerName}, your airport ride is confirmed.
  </p>

  <!-- Booking Details -->
  <div style="
    background:#f8fafc;
    border-radius:12px;
    padding:16px 20px;
    margin-bottom:24px;
    border:1px solid #eef2f6;
  ">
    <div style="margin-bottom:14px;">
      <p style="margin:0 0 4px 0; font-size:12px; color:#94a3b8; text-transform:uppercase; letter-spacing:0.5px; font-weight:600;">
        Reference
      </p>
      <p style="margin:0; font-size:18px; font-weight:600; color:#0f172a; letter-spacing:-0.3px;">
        #${booking.bookingReference}
      </p>
    </div>

<!-- Route - Left aligned -->
<div style="margin-bottom:14px;">
  <p style="
    margin:0 0 8px 0;
    font-size:12px;
    color:#94a3b8;
    text-transform:uppercase;
    letter-spacing:0.5px;
    font-weight:600;
  ">
    Route
  </p>

  <table
    role="presentation"
    cellpadding="0"
    cellspacing="0"
    border="0"
    width="100%"
    style="border-collapse:collapse;"
  >
    <!-- Pickup -->
    <tr>
      <td
        align="left"
        style="
          padding:0 0 6px 0;
          font-size:15px;
          line-height:20px;
          color:#0f172a;
          font-weight:500;
          word-break:break-word;
          text-align:left;
        "
      >
        ${booking.pickupAddress}
      </td>
    </tr>

    <!-- Arrow -->
    <tr>
      <td
        align="left"
        style="
          padding:2px 0;
          font-size:22px;
          line-height:22px;
          color:#94a3b8;
          font-family:Arial, Helvetica, sans-serif;
          text-align:left;
        "
      >
        ↓
      </td>
    </tr>

    <!-- Destination -->
    <tr>
      <td
        align="left"
        style="
          padding:6px 0 0 0;
          font-size:15px;
          line-height:20px;
          color:#0f172a;
          font-weight:500;
          word-break:break-word;
          text-align:left;
        "
      >
        ${booking.destinationAddress}
      </td>
    </tr>
  </table>
</div>

    <!-- RESPONSIVE GRID - Stack on mobile -->
    <div class="route-grid" style="
      display:grid;
      grid-template-columns:1fr 1fr 1fr;
      gap:12px;
      padding-top:14px;
      border-top:1px solid #eef2f6;
    ">
      <div>
        <p style="margin:0 0 4px 0; font-size:12px; color:#94a3b8; text-transform:uppercase; letter-spacing:0.5px; font-weight:600;">
          Flight
        </p>
        <p style="margin:0; font-size:15px; font-weight:600; color:#0f172a;">
          ${booking.flightNumber}
        </p>
      </div>
      <div>
        <p style="margin:0 0 4px 0; font-size:12px; color:#94a3b8; text-transform:uppercase; letter-spacing:0.5px; font-weight:600;">
          Pickup Time
        </p>
        <p style="margin:0; font-size:15px; font-weight:600; color:#0f172a;">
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
        <p style="margin:0 0 4px 0; font-size:12px; color:#94a3b8; text-transform:uppercase; letter-spacing:0.5px; font-weight:600;">
          Fare
        </p>
        <p style="margin:0; font-size:22px; font-weight:700; color:#003087; letter-spacing:-0.5px;">
          $${Number(booking.approvedFare).toFixed(2)}
        </p>
      </div>
    </div>
  </div>

  <!-- Airport Instructions -->
  <div style="
    background:#f0f9ff;
    border-radius:12px;
    padding:16px 20px;
    margin-bottom:24px;
    border-left:4px solid #2563eb;
  ">
    <p style="margin:0 0 12px 0; font-weight:700; font-size:16px; color:#0f172a;">
      ✈️ Pickup at Airport
    </p>
    <ol style="margin:0; padding-left:20px; font-size:15px; line-height:1.9; color:#1e293b;">
      <li>Go to <strong>Ground Transportation Desk</strong></li>
      <li>The desk is located at the <strong>far right corner</strong> of the terminal</li>
      <li>Tell them <strong>your name</strong></li>
      <li>They'll contact <strong>NovaRide driver</strong></li>
      <li>Driver will meet you at the pre arranged pickup area</li>
    </ol>
    <p style="margin:12px 0 0 0; font-size:14px; color:#1e40af; font-weight:500; text-align:center;">
      📞 Need help? Call <strong style="font-weight:700;">+1 (902) 880-2719</strong>
    </p>
  </div>

  <!-- Payment -->
  <div style="margin-bottom:24px;">
    <p style="margin:0 0 4px 0; font-size:13px; font-weight:600; color:#0f172a; text-transform:uppercase; letter-spacing:0.5px;">
      Payment
    </p>
    ${paymentMessage}
  </div>

  <!-- Footer -->
  <div style="border-top:2px solid #f1f5f9; padding-top:20px; margin-top:4px;">
    <p style="margin:0 0 4px 0; font-size:16px; font-weight:500; color:#0f172a; text-align:center;">
      Thanks for choosing NovaRide!
    </p>
    <p style="margin:0; font-size:15px; color:#64748b; text-align:center;">
      The NovaRide Team
    </p>
  </div>

  <hr style="border:none; border-top:1px solid #f1f5f9; margin:24px 0 16px 0;">

  <p style="margin:0; font-size:13px; color:#94a3b8; text-align:center;">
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

  // ============================================
  // CARD PAYMENT
  // ============================================

  if (booking.paymentOption === "CARD") {

    paymentMessage = `
      <div style="
        background:#f0f7ff;
        border-radius:8px;
        padding:20px 24px;
        margin:16px 0 8px 0;
      ">

        <p style="
          margin:0 0 6px 0;
          font-size:13px;
          color:#64748b;
          letter-spacing:0.3px;
          text-transform:uppercase;
          text-align:center;
        ">
          Pay with Card
        </p>

        <p style="
          margin:0 0 20px 0;
          font-size:28px;
          color:#003087;
          font-weight:700;
          letter-spacing:-0.5px;
          text-align:center;
        ">
          $${Number(booking.approvedFare).toFixed(2)} CAD
        </p>

        ${
          paymentLink
            ? `
              <div style="text-align:center; width:100%; padding:0 0 8px 0;">
                <a
                  href="${paymentLink}"
                  style="
                    background:#003087;
                    color:#ffffff;
                    padding:16px 32px;
                    border-radius:8px;
                    text-decoration:none;
                    display:inline-block;
                    font-weight:600;
                    font-size:16px;
                    letter-spacing:0.3px;
                    text-align:center;
                    min-width:200px;
                    box-sizing:border-box;
                    transition:opacity 0.2s;
                  "
                >
                  Pay Now →
                </a>
              </div>

              <p style="
                margin:12px 0 0 0;
                font-size:12px;
                color:#64748b;
                text-align:center;
              ">
                You can add an optional tip for your driver before completing payment.
              </p>
            `
            : `
              <p style="
                margin:0;
                color:#94a3b8;
                font-size:14px;
                text-align:center;
              ">
                Payment link coming soon
              </p>
            `
        }

      </div>
    `;

  }

  // ============================================
  // CASH PAYMENT
  // ============================================

  else {

    paymentMessage = `
      <div style="
        background:#f0fdf4;
        border-radius:8px;
        padding:20px 24px;
        margin:16px 0 8px 0;
        border:1px solid #dcfce7;
      ">

        <p style="
          margin:0 0 4px 0;
          font-size:16px;
          font-weight:600;
          color:#166534;
          text-align:center;
        ">
          💵 Pay in Car
        </p>

        <p style="
          margin:0;
          font-size:14px;
          color:#14532d;
          text-align:center;
        ">
          Pay the driver upon arrival
        </p>

      </div>
    `;
  }


  // ============================================
  // EMAIL HTML
  // ============================================

  const html = `
<!DOCTYPE html>
<html>

<head>

  <meta charset="UTF-8">

  <meta
    name="viewport"
    content="width=device-width, initial-scale=1.0"
  >

  <title>Booking Approved</title>

  <style>
    @media only screen and (max-width: 480px) {
      .route-grid {
        grid-template-columns: 1fr !important;
        gap: 16px !important;
      }
      .container {
        padding: 24px 16px !important;
      }
      .payment-button {
        display: block !important;
        width: 100% !important;
        min-width: unset !important;
      }
    }
  </style>

</head>


<body style="
  margin:0;
  padding:40px 16px;
  background:#f8fafc;
  font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  color:#1a1a2e;
  line-height:1.6;
">


<div class="container" style="
  max-width:600px;
  margin:0 auto;
  background:#ffffff;
  border-radius:16px;
  padding:32px 20px;
  box-shadow:0 4px 24px rgba(0,0,0,0.06);
">


  <!-- ========================================= -->
  <!-- HEADER -->
  <!-- ========================================= -->

  <div style="
    margin-bottom:24px;
    padding-bottom:20px;
    border-bottom:2px solid #f1f5f9;
  ">

    <div style="
      display:flex;
      align-items:center;
      justify-content:space-between;
      flex-wrap:wrap;
      gap:12px;
    ">
      <span style="
        font-size:24px;
        font-weight:700;
        color:#003087;
        letter-spacing:-0.5px;
      ">
        NovaRide
      </span>

      <span style="
        background:#16a34a;
        color:#ffffff;
        font-size:13px;
        font-weight:600;
        padding:6px 18px;
        border-radius:100px;
        letter-spacing:0.3px;
        white-space:nowrap;
      ">
        ✓ Approved
      </span>
    </div>

  </div>


  <!-- ========================================= -->
  <!-- GREETING -->
  <!-- ========================================= -->

  <h2 style="
    margin:0 0 6px 0;
    font-size:24px;
    font-weight:700;
    color:#0f172a;
    letter-spacing:-0.5px;
  ">
    ✅ Booking Confirmed
  </h2>


  <p style="
    color:#64748b;
    margin:0 0 24px 0;
    font-size:16px;
  ">
    Hi ${booking.customerName}, your ride is confirmed.
  </p>


  <!-- ========================================= -->
  <!-- BOOKING DETAILS -->
  <!-- ========================================= -->

  <div style="
    background:#f8fafc;
    border-radius:12px;
    padding:16px 20px;
    margin-bottom:24px;
    border:1px solid #eef2f6;
  ">


    <!-- Reference -->

    <div style="
      margin-bottom:14px;
    ">

      <p style="
        margin:0 0 4px 0;
        font-size:12px;
        color:#94a3b8;
        text-transform:uppercase;
        letter-spacing:0.5px;
        font-weight:600;
      ">
        Reference
      </p>


      <p style="
        margin:0;
        font-size:18px;
        font-weight:600;
        color:#0f172a;
        letter-spacing:-0.3px;
      ">
        #${booking.bookingReference}
      </p>

    </div>


<!-- Route - Left aligned -->
<div style="margin-bottom:14px;">
  <p style="
    margin:0 0 8px 0;
    font-size:12px;
    color:#94a3b8;
    text-transform:uppercase;
    letter-spacing:0.5px;
    font-weight:600;
  ">
    Route
  </p>

  <table
    role="presentation"
    cellpadding="0"
    cellspacing="0"
    border="0"
    width="100%"
    style="border-collapse:collapse;"
  >
    <!-- Pickup -->
    <tr>
      <td
        align="left"
        style="
          padding:0 0 6px 0;
          font-size:15px;
          line-height:20px;
          color:#0f172a;
          font-weight:500;
          word-break:break-word;
          text-align:left;
        "
      >
        ${booking.pickupAddress}
      </td>
    </tr>

    <!-- Arrow -->
    <tr>
      <td
        align="left"
        style="
          padding:2px 0;
          font-size:22px;
          line-height:22px;
          color:#94a3b8;
          font-family:Arial, Helvetica, sans-serif;
          text-align:left;
        "
      >
        ↓
      </td>
    </tr>

    <!-- Destination -->
    <tr>
      <td
        align="left"
        style="
          padding:6px 0 0 0;
          font-size:15px;
          line-height:20px;
          color:#0f172a;
          font-weight:500;
          word-break:break-word;
          text-align:left;
        "
      >
        ${booking.destinationAddress}
      </td>
    </tr>
  </table>
</div>


    <!-- Pickup + Fare - RESPONSIVE GRID -->

    <div class="route-grid" style="
      padding-top:14px;
      border-top:1px solid #eef2f6;
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:12px;
    ">


      <div>

        <p style="
          margin:0 0 4px 0;
          font-size:12px;
          color:#94a3b8;
          text-transform:uppercase;
          letter-spacing:0.5px;
          font-weight:600;
        ">
          Pickup Time
        </p>


        <p style="
          margin:0;
          font-size:15px;
          font-weight:600;
          color:#0f172a;
        ">
          ${new Date(
            booking.pickupDateTime
          ).toLocaleString("en-CA", {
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

        <p style="
          margin:0 0 4px 0;
          font-size:12px;
          color:#94a3b8;
          text-transform:uppercase;
          letter-spacing:0.5px;
          font-weight:600;
        ">
          Fare
        </p>


        <p style="
          margin:0;
          font-size:22px;
          font-weight:700;
          color:#003087;
          letter-spacing:-0.5px;
        ">
          $${Number(booking.approvedFare).toFixed(2)} CAD
        </p>

      </div>


    </div>

  </div>


  <!-- ========================================= -->
  <!-- PAYMENT -->
  <!-- ========================================= -->

  <div style="
    margin-bottom:24px;
  ">

    <p style="
      margin:0 0 4px 0;
      font-size:13px;
      font-weight:600;
      color:#0f172a;
      text-transform:uppercase;
      letter-spacing:0.5px;
    ">
      Payment
    </p>


    ${paymentMessage}

  </div>


  <!-- ========================================= -->
  <!-- ADDITIONAL INFO -->
  <!-- ========================================= -->

  <div style="
    background:#fefce8;
    border-radius:12px;
    padding:16px 20px;
    margin-bottom:24px;
    border:1px solid #fde68a;
  ">

    <p style="
      margin:0;
      font-size:15px;
      color:#78350f;
      font-weight:500;
      text-align:center;
    ">
      📞 Need help?
      Call
      <strong style="font-weight:700;">
        +1 (902) 880-2719
      </strong>
    </p>

  </div>


  <!-- ========================================= -->
  <!-- FOOTER -->
  <!-- ========================================= -->

  <div style="
    border-top:2px solid #f1f5f9;
    padding-top:20px;
    margin-top:4px;
  ">

    <p style="
      margin:0 0 4px 0;
      font-size:16px;
      font-weight:500;
      color:#0f172a;
      text-align:center;
    ">
      Thanks for choosing NovaRide!
    </p>


    <p style="
      margin:0;
      font-size:15px;
      color:#64748b;
      text-align:center;
    ">
      The NovaRide Team
    </p>

  </div>


  <hr style="
    border:none;
    border-top:1px solid #f1f5f9;
    margin:24px 0 16px 0;
  ">


  <p style="
    margin:0;
    font-size:13px;
    color:#94a3b8;
    text-align:center;
  ">
    © 2026 NovaRide
  </p>


</div>

</body>

</html>
  `;


  await sendEmail({

    to: booking.customerEmail,

    subject:
      "✅ Your NovaRide Booking is Confirmed",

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

export async function sendDriverEnRouteNotification(
  booking: any
) {
  // email notification    // To be updated for future use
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