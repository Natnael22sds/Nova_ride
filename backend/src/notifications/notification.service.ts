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

  if (booking.paymentOption === "CARD" || booking.paymentOption === "PAYPAL") {
    const label = booking.paymentOption === "CARD" ? "Pay with Card" : "Pay with PayPal";
    const buttonLabel = booking.paymentOption === "CARD" ? "Pay Now" : "Pay with PayPal";

    paymentMessage = `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f0f7ff;border-radius:8px;">
        <tr>
          <td style="padding:20px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#64748b;letter-spacing:0.3px;text-transform:uppercase;padding-bottom:6px;">
                  ${label}
                </td>
              </tr>
              <tr>
                <td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:28px;color:#003087;font-weight:bold;letter-spacing:-0.5px;padding-bottom:20px;">
                  $${Number(booking.approvedFare).toFixed(2)} CAD
                </td>
              </tr>
              ${
                paymentLink
                  ? `
              <tr>
                <td align="center" style="padding-bottom:8px;">
                  <!--[if mso]>
                  <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${paymentLink}" style="height:52px;v-text-anchor:middle;width:260px;" arcsize="15%" fillcolor="#003087" stroke="f">
                  <w:anchorlock/>
                  <center style="color:#ffffff;font-family:Arial, sans-serif;font-size:16px;font-weight:bold;">${buttonLabel}</center>
                  </v:roundrect>
                  <![endif]-->
                  <!--[if !mso]><!-->
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:280px;">
                    <tr>
                      <td align="center" bgcolor="#003087" style="border-radius:8px;">
                        <a href="${paymentLink}" style="display:block;padding:16px 32px;font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;letter-spacing:0.3px;">
                          ${buttonLabel} &rarr;
                        </a>
                      </td>
                    </tr>
                  </table>
                  <!--<![endif]-->
                </td>
              </tr>
              <tr>
                <td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#64748b;padding-top:12px;">
                  You can add an optional tip for your driver before payment.
                </td>
              </tr>`
                  : `
              <tr>
                <td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:14px;color:#94a3b8;">
                  Payment link coming soon
                </td>
              </tr>`
              }
            </table>
          </td>
        </tr>
      </table>
    `;
  } else {
    paymentMessage = `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f0fdf4;border:1px solid #dcfce7;border-radius:8px;">
        <tr>
          <td style="padding:20px 24px;">
            <p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:bold;color:#166534;text-align:center;">
              Pay in Car
            </p>
            <p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:14px;color:#14532d;text-align:center;">
              Pay the driver upon arrival
            </p>
          </td>
        </tr>
      </table>
    `;
  }

  const formattedPickupTime = new Date(booking.pickupDateTime).toLocaleString("en-CA", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "America/Halifax"
  });

  const html = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>Booking Approved - NovaRide Premium Taxi & Limo Service</title>
<!--[if mso]>
<noscript>
<xml>
<o:OfficeDocumentSettings>
<o:PixelsPerInch>96</o:PixelsPerInch>
</o:OfficeDocumentSettings>
</xml>
</noscript>
<![endif]-->
<style>
  body, table, td, a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
  table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
  img { -ms-interpolation-mode:bicubic; border:0; outline:none; text-decoration:none; }
  body { margin:0; padding:0; width:100% !important; background-color:#f8fafc; }
  @media only screen and (max-width: 480px) {
    .email-container { width:100% !important; }
    .fluid-padding { padding-left:16px !important; padding-right:16px !important; }
    .stack-col { display:block !important; width:100% !important; padding:0 0 14px 0 !important; }
    .stack-col:last-child { padding-bottom:0 !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f8fafc;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#f8fafc;">
Your airport ride is confirmed for ${formattedPickupTime} — reference #${booking.bookingReference}.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f8fafc;">
<tr>
<td align="center" style="padding:24px 12px;">

<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width:600px;max-width:600px;background-color:#ffffff;border-radius:16px;">

<!-- Wordmark bar -->
<tr>
<td style="background-color:#003087;border-radius:16px 16px 0 0;padding:18px 32px;" class="fluid-padding">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:bold;color:#ffffff;letter-spacing:0.5px;">
NOVARIDE
</td>
<td align="right" style="font-family:Arial, Helvetica, sans-serif;font-size:11px;color:#a3c0e8;letter-spacing:1px;">
PREMIUM TAXI &amp; LIMO
</td>
</tr>
</table>
</td>
</tr>

<tr>
<td style="padding:32px 32px 8px 32px;" class="fluid-padding">

<!-- Status row -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-bottom:2px solid #f1f5f9;margin-bottom:24px;">
<tr>
<td style="padding-bottom:20px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:22px;font-weight:bold;color:#0f172a;letter-spacing:-0.5px;">
Booking Confirmed
</td>
<td align="right">
<span style="display:inline-block;background-color:#16a34a;color:#ffffff;font-family:Arial, Helvetica, sans-serif;font-size:12px;font-weight:bold;padding:6px 16px;border-radius:100px;letter-spacing:0.3px;white-space:nowrap;">
APPROVED
</span>
</td>
</tr>
</table>
</td>
</tr>
</table>

<p style="margin:0 0 24px 0;font-family:Arial, Helvetica, sans-serif;color:#64748b;font-size:16px;">
Hi ${booking.customerName}, your airport ride is confirmed. Here are the details.
</p>

<!-- Booking Details -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f8fafc;border:1px solid #eef2f6;border-radius:12px;margin-bottom:24px;">
<tr>
<td style="padding:16px 20px;">

<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.5px;font-weight:bold;">
Reference
</p>
<p style="margin:0 0 14px 0;font-family:Arial, Helvetica, sans-serif;font-size:18px;font-weight:bold;color:#0f172a;letter-spacing:-0.3px;">
#${booking.bookingReference}
</p>

<p style="margin:0 0 8px 0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.5px;font-weight:bold;">
Route
</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom:14px;">
<tr>
<td style="padding:0 0 6px 0;font-family:Arial, Helvetica, sans-serif;font-size:15px;line-height:20px;color:#0f172a;font-weight:500;">
${booking.pickupAddress}
</td>
</tr>
<tr>
<td style="padding:2px 0;font-family:Arial, Helvetica, sans-serif;font-size:18px;line-height:18px;color:#94a3b8;">
&darr;
</td>
</tr>
<tr>
<td style="padding:6px 0 0 0;font-family:Arial, Helvetica, sans-serif;font-size:15px;line-height:20px;color:#0f172a;font-weight:500;">
${booking.destinationAddress}
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #eef2f6;">
<tr>
<td width="33%" valign="top" class="stack-col" style="padding-top:14px;">
<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.5px;font-weight:bold;">Flight</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:15px;font-weight:bold;color:#0f172a;">${booking.flightNumber}</p>
</td>
<td width="33%" valign="top" class="stack-col" style="padding-top:14px;">
<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.5px;font-weight:bold;">Pickup Time</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:15px;font-weight:bold;color:#0f172a;">${formattedPickupTime}</p>
</td>
<td width="34%" valign="top" class="stack-col" style="padding-top:14px;">
<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.5px;font-weight:bold;">Fare</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:22px;font-weight:bold;color:#003087;letter-spacing:-0.5px;">$${Number(booking.approvedFare).toFixed(2)}</p>
</td>
</tr>
</table>

</td>
</tr>
</table>

<!-- Payment (after details, before instructions) -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:13px;font-weight:bold;color:#0f172a;text-transform:uppercase;letter-spacing:0.5px;padding-bottom:12px;">
Complete Payment
</td>
</tr>
<tr>
<td>
${paymentMessage}
</td>
</tr>
</table>

<!-- Airport Instructions -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f0f9ff;border-radius:12px;margin-bottom:24px;">
<tr>
<td style="padding:16px 20px;border-left:4px solid #2563eb;">
<p style="margin:0 0 12px 0;font-family:Arial, Helvetica, sans-serif;font-weight:bold;font-size:16px;color:#0f172a;">
Pickup at Airport
</p>
<ol style="margin:0;padding-left:20px;font-family:Arial, Helvetica, sans-serif;font-size:15px;line-height:1.9;color:#1e293b;">
<li>Go to the <strong>Ground Transportation Desk</strong></li>
<li>The desk is located at the <strong>far right corner</strong> of the terminal</li>
<li>Tell them <strong>your name</strong></li>
<li>They'll contact your <strong>NovaRide driver</strong></li>
<li>Your driver will meet you at the pre-arranged pickup area</li>
</ol>
<p style="margin:12px 0 0 0;font-family:Arial, Helvetica, sans-serif;font-size:14px;color:#1e40af;font-weight:500;text-align:center;">
Need help? Call <strong>+1 (902) 880-2719</strong>
</p>
</td>
</tr>
</table>

<!-- Footer -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:2px solid #f1f5f9;padding-top:20px;">
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:500;color:#0f172a;padding-bottom:4px;">
Thanks for choosing NovaRide!
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:15px;color:#64748b;padding-bottom:16px;">
The NovaRide Team
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="border-top:1px solid #f1f5f9;padding-top:16px;">
<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-align:center;">
NovaRide Premium Taxi &amp; Limo Service &middot; 113 Beech Tree Run, Beechville, NS B3T 2G5
</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-align:center;">
&copy; 2026 NovaRide &middot; <a href="https://novaride.ca" style="color:#003087;text-decoration:none;">novaride.ca</a>
</p>
</td>
</tr>
</table>

</td>
</tr>
</table>

</td>
</tr>
</table>

</body>
</html>`;

  await sendEmail({
    to: booking.customerEmail,
    subject: "Your NovaRide Airport Booking is Confirmed",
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

  if (booking.paymentOption === "CARD" || booking.paymentOption === "PAYPAL") {
    const label = booking.paymentOption === "CARD" ? "Pay with Card" : "Pay with PayPal";
    const buttonLabel = booking.paymentOption === "CARD" ? "Pay Now" : "Pay with PayPal";

    paymentMessage = `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f0f7ff;border-radius:8px;">
        <tr>
          <td style="padding:20px 24px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
              <tr>
                <td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#64748b;letter-spacing:0.3px;text-transform:uppercase;padding-bottom:6px;">
                  ${label}
                </td>
              </tr>
              <tr>
                <td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:28px;color:#003087;font-weight:bold;letter-spacing:-0.5px;padding-bottom:20px;">
                  $${Number(booking.approvedFare).toFixed(2)} CAD
                </td>
              </tr>
              ${
                paymentLink
                  ? `
              <tr>
                <td align="center" style="padding-bottom:8px;">
                  <!--[if mso]>
                  <v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" xmlns:w="urn:schemas-microsoft-com:office:word" href="${paymentLink}" style="height:52px;v-text-anchor:middle;width:260px;" arcsize="15%" fillcolor="#003087" stroke="f">
                  <w:anchorlock/>
                  <center style="color:#ffffff;font-family:Arial, sans-serif;font-size:16px;font-weight:bold;">${buttonLabel}</center>
                  </v:roundrect>
                  <![endif]-->
                  <!--[if !mso]><!-->
                  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:280px;">
                    <tr>
                      <td align="center" bgcolor="#003087" style="border-radius:8px;">
                        <a href="${paymentLink}" style="display:block;padding:16px 32px;font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:bold;color:#ffffff;text-decoration:none;letter-spacing:0.3px;">
                          ${buttonLabel} &rarr;
                        </a>
                      </td>
                    </tr>
                  </table>
                  <!--<![endif]-->
                </td>
              </tr>
              <tr>
                <td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#64748b;padding-top:12px;">
                  You can add an optional tip for your driver before completing payment.
                </td>
              </tr>`
                  : `
              <tr>
                <td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:14px;color:#94a3b8;">
                  Payment link coming soon
                </td>
              </tr>`
              }
            </table>
          </td>
        </tr>
      </table>
    `;
  } else {
    paymentMessage = `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f0fdf4;border:1px solid #dcfce7;border-radius:8px;">
        <tr>
          <td style="padding:20px 24px;">
            <p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:bold;color:#166534;text-align:center;">
              Pay in Car
            </p>
            <p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:14px;color:#14532d;text-align:center;">
              Pay the driver upon arrival
            </p>
          </td>
        </tr>
      </table>
    `;
  }

  const formattedPickupTime = new Date(booking.pickupDateTime).toLocaleString("en-CA", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: "America/Halifax"
  });

  const html = `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>Booking Approved - NovaRide Premium Taxi & Limo Service</title>
<!--[if mso]>
<noscript>
<xml>
<o:OfficeDocumentSettings>
<o:PixelsPerInch>96</o:PixelsPerInch>
</o:OfficeDocumentSettings>
</xml>
</noscript>
<![endif]-->
<style>
  body, table, td, a { -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%; }
  table, td { mso-table-lspace:0pt; mso-table-rspace:0pt; }
  img { -ms-interpolation-mode:bicubic; border:0; outline:none; text-decoration:none; }
  body { margin:0; padding:0; width:100% !important; background-color:#f8fafc; }
  @media only screen and (max-width: 480px) {
    .email-container { width:100% !important; }
    .fluid-padding { padding-left:16px !important; padding-right:16px !important; }
    .stack-col { display:block !important; width:100% !important; padding:0 0 14px 0 !important; }
    .stack-col:last-child { padding-bottom:0 !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f8fafc;">
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#f8fafc;">
Your ride is confirmed for ${formattedPickupTime} — reference #${booking.bookingReference}.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f8fafc;">
<tr>
<td align="center" style="padding:24px 12px;">

<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width:600px;max-width:600px;background-color:#ffffff;border-radius:16px;">

<!-- Wordmark bar -->
<tr>
<td style="background-color:#003087;border-radius:16px 16px 0 0;padding:18px 32px;" class="fluid-padding">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:bold;color:#ffffff;letter-spacing:0.5px;">
NOVARIDE
</td>
<td align="right" style="font-family:Arial, Helvetica, sans-serif;font-size:11px;color:#a3c0e8;letter-spacing:1px;">
PREMIUM TAXI &amp; LIMO
</td>
</tr>
</table>
</td>
</tr>

<tr>
<td style="padding:32px 32px 8px 32px;" class="fluid-padding">

<!-- Status row -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-bottom:2px solid #f1f5f9;margin-bottom:24px;">
<tr>
<td style="padding-bottom:20px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:22px;font-weight:bold;color:#0f172a;letter-spacing:-0.5px;">
Booking Confirmed
</td>
<td align="right">
<span style="display:inline-block;background-color:#16a34a;color:#ffffff;font-family:Arial, Helvetica, sans-serif;font-size:12px;font-weight:bold;padding:6px 16px;border-radius:100px;letter-spacing:0.3px;white-space:nowrap;">
APPROVED
</span>
</td>
</tr>
</table>
</td>
</tr>
</table>

<p style="margin:0 0 24px 0;font-family:Arial, Helvetica, sans-serif;color:#64748b;font-size:16px;">
Hi ${booking.customerName}, your ride is confirmed. Here are the details.
</p>

<!-- Booking Details -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f8fafc;border:1px solid #eef2f6;border-radius:12px;margin-bottom:24px;">
<tr>
<td style="padding:16px 20px;">

<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.5px;font-weight:bold;">
Reference
</p>
<p style="margin:0 0 14px 0;font-family:Arial, Helvetica, sans-serif;font-size:18px;font-weight:bold;color:#0f172a;letter-spacing:-0.3px;">
#${booking.bookingReference}
</p>

<p style="margin:0 0 8px 0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.5px;font-weight:bold;">
Route
</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom:14px;">
<tr>
<td style="padding:0 0 6px 0;font-family:Arial, Helvetica, sans-serif;font-size:15px;line-height:20px;color:#0f172a;font-weight:500;">
${booking.pickupAddress}
</td>
</tr>
<tr>
<td style="padding:2px 0;font-family:Arial, Helvetica, sans-serif;font-size:18px;line-height:18px;color:#94a3b8;">
&darr;
</td>
</tr>
<tr>
<td style="padding:6px 0 0 0;font-family:Arial, Helvetica, sans-serif;font-size:15px;line-height:20px;color:#0f172a;font-weight:500;">
${booking.destinationAddress}
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #eef2f6;">
<tr>
<td width="50%" valign="top" class="stack-col" style="padding-top:14px;">
<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.5px;font-weight:bold;">Pickup Time</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:15px;font-weight:bold;color:#0f172a;">${formattedPickupTime}</p>
</td>
<td width="50%" valign="top" class="stack-col" style="padding-top:14px;">
<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-transform:uppercase;letter-spacing:0.5px;font-weight:bold;">Fare</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:22px;font-weight:bold;color:#003087;letter-spacing:-0.5px;">$${Number(booking.approvedFare).toFixed(2)} CAD</p>
</td>
</tr>
</table>

</td>
</tr>
</table>

<!-- Payment -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-bottom:24px;">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:13px;font-weight:bold;color:#0f172a;text-transform:uppercase;letter-spacing:0.5px;padding-bottom:12px;">
Complete Payment
</td>
</tr>
<tr>
<td>
${paymentMessage}
</td>
</tr>
</table>

<!-- Help box -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#fefce8;border:1px solid #fde68a;border-radius:12px;margin-bottom:24px;">
<tr>
<td style="padding:16px 20px;">
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:15px;color:#78350f;font-weight:500;text-align:center;">
Need help? Call <strong>+1 (902) 880-2719</strong>
</p>
</td>
</tr>
</table>

<!-- Footer -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:2px solid #f1f5f9;padding-top:20px;">
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:500;color:#0f172a;padding-bottom:4px;">
Thanks for choosing NovaRide!
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:15px;color:#64748b;padding-bottom:16px;">
The NovaRide Team
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="border-top:1px solid #f1f5f9;padding-top:16px;">
<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-align:center;">
NovaRide Premium Taxi &amp; Limo Service &middot; 113 Beech Tree Run, Beechville, NS B3T 2G5
</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:12px;color:#94a3b8;text-align:center;">
&copy; 2026 NovaRide &middot; <a href="https://novaride.ca" style="color:#003087;text-decoration:none;">novaride.ca</a>
</p>
</td>
</tr>
</table>

</td>
</tr>
</table>

</td>
</tr>
</table>

</body>
</html>`;

  await sendEmail({
    to: booking.customerEmail,
    subject: "Your NovaRide Booking is Confirmed",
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
  booking: any
) {
  if (!booking.customerEmail) {
    return;
  }

  await sendEmail({
    to: booking.customerEmail,

    subject: "NovaRide Booking Cancelled",

    html: bookingCancelledTemplate(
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