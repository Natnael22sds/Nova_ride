export function bookingCreatedTemplate(booking: any) {
  const formattedPickupTime = new Date(booking.pickupDateTime).toLocaleString("en-CA", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Halifax"
  });

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>Booking Received - NovaRide Premium Taxi & Limo Service</title>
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
  body { margin:0; padding:0; width:100% !important; height:100% !important; background-color:#f2f2f2; }
  @media only screen and (max-width: 480px) {
    .email-container { width:100% !important; }
    .fluid-padding { padding-left:20px !important; padding-right:20px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;">
<!-- Preheader -->
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#f2f2f2;">
We've received your booking request ${booking.bookingReference} and it's being reviewed.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f2f2f2;">
<tr>
<td align="center" style="padding:24px 12px;">

<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width:600px;max-width:600px;background-color:#ffffff;border:1px solid #e2e2e2;border-radius:6px;">

<!-- Wordmark bar -->
<tr>
<td style="background-color:#b8860b;border-radius:6px 6px 0 0;padding:18px 40px;" class="fluid-padding">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:bold;color:#ffffff;letter-spacing:0.5px;">
NOVARIDE
</td>
<td align="right" style="font-family:Arial, Helvetica, sans-serif;font-size:11px;color:#f5e6c8;letter-spacing:1px;">
PREMIUM TAXI &amp; LIMO
</td>
</tr>
</table>
</td>
</tr>

<!-- Body -->
<tr>
<td style="padding:36px 40px 8px 40px;" class="fluid-padding">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center" style="padding-bottom:24px;border-bottom:1px solid #e8e8e8;">
<p style="margin:0 0 6px 0;font-family:Arial, Helvetica, sans-serif;font-size:22px;font-weight:bold;color:#b8860b;">Booking Received</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#888888;">Booking #${booking.bookingReference}</p>
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:15px;color:#333333;padding-bottom:12px;">
Hello <strong>${booking.customerName}</strong>,
</td>
</tr>
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:14px;line-height:1.6;color:#555555;padding-bottom:28px;">
Thank you for choosing NovaRide. We've received your booking request and it's currently being reviewed. Once it's confirmed, we'll send you another email with your final fare and next steps for payment.
</td>
</tr>
</table>

<!-- Booking details -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:13px;font-weight:bold;color:#888888;text-transform:uppercase;letter-spacing:0.5px;padding-bottom:12px;">
Booking Details
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">Booking Reference</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">${booking.bookingReference}</td>
</tr>
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Pickup</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${booking.pickupAddress}</td>
</tr>
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Destination</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${booking.destinationAddress}</td>
</tr>
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Flight Number</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${booking.flightNumber || "N/A"}</td>
</tr>
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Notes</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${booking.notes || "N/A"}</td>
</tr>
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Pickup Time</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${formattedPickupTime}</td>
</tr>
<tr>
<td style="padding:10px 0 24px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Status</td>
<td align="right" style="padding:10px 0 24px 0;font-size:15px;font-family:Arial, Helvetica, sans-serif;">
<span style="display:inline-block;background-color:#fdf3d9;color:#8a6d00;font-weight:bold;font-size:12px;padding:4px 10px;border-radius:12px;">PENDING</span>
</td>
</tr>
</table>

<!-- Support box -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding:0 0 28px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#fdf8ec;border:1px solid #f0dca0;border-radius:6px;">
<tr>
<td style="padding:16px 18px;border-left:3px solid #b8860b;">
<p style="margin:0 0 8px 0;font-family:Arial, Helvetica, sans-serif;font-size:15px;font-weight:bold;color:#8a6d00;">Need to make a change?</p>
<p style="margin:0 0 12px 0;font-family:Arial, Helvetica, sans-serif;font-size:13px;line-height:1.6;color:#555555;">
We'll notify you as soon as your booking is confirmed. If you need to update any details or have questions in the meantime, our Customer Support team is happy to help.
</p>
<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#555555;">
<strong>Email:</strong> <a href="mailto:novaridecustomerservice@gmail.com" style="color:#1565c0;text-decoration:none;">novaridecustomerservice@gmail.com</a>
</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#555555;">
<strong>Phone:</strong> <a href="tel:+19028802719" style="color:#1565c0;text-decoration:none;">+1 (902) 880-2719</a>
</p>
</td>
</tr>
</table>
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:13px;line-height:1.6;color:#888888;padding-bottom:8px;">
Kind regards,<br>The NovaRide Team
</td>
</tr>
</table>

</td>
</tr>

<!-- Footer -->
<tr>
<td style="padding:24px 40px 32px 40px;border-top:1px solid #eeeeee;" class="fluid-padding">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:14px;font-weight:bold;color:#b8860b;padding-bottom:8px;">
NovaRide Premium Taxi &amp; Limo Service
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:12px;line-height:1.6;color:#888888;padding-bottom:10px;">
113 Beech Tree Run, Beechville, NS B3T 2G5, Canada
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:12px;padding-bottom:14px;">
<a href="https://novaride.ca" style="color:#b8860b;text-decoration:none;font-weight:bold;">novaride.ca</a>
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:11px;color:#aaaaaa;">
This is a system-generated email. Please do not reply directly to this message.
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
}



export function bookingApprovedTemplate(booking: any) {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>Booking Approved</title>
</head>

<body style="
    margin:0;
    padding:40px 20px;
    background:#f5f5f5;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
">

<div style="
    max-width:600px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e5e5;
    border-radius:8px;
    padding:40px;
">

<h2 style="
    margin-top:0;
    margin-bottom:24px;
    color:#2e7d32;
">
Booking Approved
</h2>

<p>
Hello <strong>${booking.customerName}</strong>,
</p>

<p>
Great news! Your NovaRide booking has been approved. Our team is now preparing your ride, and you'll receive further updates if there are any changes.
</p>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Ride Information
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Reference</strong></td>
<td style="padding:10px 0;">${booking.bookingReference}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup</strong></td>
<td style="padding:10px 0;">${booking.pickupAddress}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Destination</strong></td>
<td style="padding:10px 0;">${booking.destinationAddress}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup Time</strong></td>
<td style="padding:10px 0;">
  ${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Halifax"
  })}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Status</strong></td>
<td style="padding:10px 0;">
<span style="
    color:#2e7d32;
    font-weight:600;
">
Approved
</span>
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<p style="margin-bottom:0;">
Please be ready at your pickup location a few minutes before your scheduled pickup time. We look forward to serving you.
</p>

<p style="margin-top:28px;">
Kind regards,<br>
<strong>NovaRide Team</strong>
</p>

</div>

</body>
</html>
`;
}

export function driverAssignedTemplate(booking: any) {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>Driver Assigned</title>
</head>

<body style="
    margin:0;
    padding:40px 20px;
    background:#f5f5f5;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
">

<div style="
    max-width:600px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e5e5;
    border-radius:8px;
    padding:40px;
">

<h2 style="
    margin-top:0;
    margin-bottom:24px;
    color:#2d6cdf;
">
Driver Assigned
</h2>

<p>
Hello <strong>${booking.customerName}</strong>,
</p>

<p>
Good news! A driver has been assigned to your NovaRide booking. Below are your driver's details along with your trip information.
</p>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Driver Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Name</strong></td>
<td style="padding:10px 0;">${booking.driver.user.fullName}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Phone</strong></td>
<td style="padding:10px 0;">${booking.driver.phone}</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Vehicle Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Vehicle</strong></td>
<td style="padding:10px 0;">
${booking.vehicle.make} ${booking.vehicle.model}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Plate Number</strong></td>
<td style="padding:10px 0;">${booking.vehicle.plateNumber}</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Trip Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Reference</strong></td>
<td style="padding:10px 0;">${booking.bookingReference}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup</strong></td>
<td style="padding:10px 0;">${booking.pickupAddress}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Destination</strong></td>
<td style="padding:10px 0;">${booking.destinationAddress}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup Time</strong></td>
<td style="padding:10px 0;">
  ${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Halifax"
  })}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Status</strong></td>
<td style="padding:10px 0;">
<span style="
    color:#2d6cdf;
    font-weight:600;
">
Driver Assigned
</span>
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<p style="margin-bottom:0;">
Please be ready at your pickup location a few minutes before the scheduled pickup time. If you have any questions, feel free to contact the NovaRide support team.
</p>

<p style="margin-top:28px;">
Kind regards,<br>
<strong>NovaRide Team</strong>
</p>

</div>

</body>
</html>
`;
}


export function airportBookingApprovedTemplate(
  booking: any
) {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>Airport Booking Confirmed</title>
</head>

<body style="
    margin:0;
    padding:40px 20px;
    background:#f5f5f5;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
">

<div style="
    max-width:600px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e5e5;
    border-radius:8px;
    padding:40px;
">

<h2 style="
    margin-top:0;
    margin-bottom:24px;
    color:#1a73e8;
">
Airport Booking Confirmed
</h2>

<p>
Hello <strong>${booking.customerName}</strong>,
</p>

<p>
Your NovaRide airport transfer booking has been approved and confirmed. We look forward to providing you with a safe, comfortable, and reliable airport transportation experience.
</p>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Booking Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;">
<strong>Booking Reference</strong>
</td>
<td style="padding:10px 0;">
${booking.bookingReference}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;">
<strong>Pickup Location</strong>
</td>
<td style="padding:10px 0;">
${booking.pickupLocation}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;">
<strong>Drop-off Location</strong>
</td>
<td style="padding:10px 0;">
${booking.dropoffLocation}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;">
<strong>Pickup Date</strong>
</td>
<td style="padding:10px 0;">
${booking.pickupDate}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;">
<strong>Pickup Time</strong>
</td>
<td style="padding:10px 0;">
${booking.pickupTime}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;">
<strong>Vehicle</strong>
</td>
<td style="padding:10px 0;">
${booking.vehicleType}
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">


<h3 style="
    margin-bottom:18px;
">
✈️ Airport Pickup Instructions
</h3>

<p>
After you arrive at <strong>Halifax Stanfield International Airport</strong>, please go to the <strong>Ground Transportation Desk</strong>.
</p>

<p>
The desk is located at the <strong>far right corner of the airport terminal</strong>.
</p>

<p>
Please tell the staff your name. They will contact us, and your driver will meet you at the <strong>pre-arranged pickup area</strong>.
</p>


<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">


<p>
If you have any questions or need assistance before your pickup, please contact our support team.
</p>


<p style="margin-top:28px;">
Thank you for choosing NovaRide.
</p>

<p style="margin-top:28px;">
Kind regards,<br>
<strong>NovaRide Team</strong>
</p>

</div>

</body>
</html>
`;
}



export function paymentSuccessfulTemplate(
  booking: any,
  payment: any
) {

  const cardBrand =
    payment.cardBrand
      ? payment.cardBrand.charAt(0).toUpperCase() +
        payment.cardBrand.slice(1)
      : null;

  const paymentMethod =
    cardBrand && payment.cardLast4
      ? `${cardBrand} •••• ${payment.cardLast4}`
      : payment.provider;

  const totalAmount =
    payment.amount !== undefined &&
    payment.amount !== null
      ? Number(payment.amount)
      : 0;

  const tipAmount =
    payment.tipAmount !== undefined &&
    payment.tipAmount !== null
      ? Number(payment.tipAmount)
      : 0;

  const rideFare =
    Math.max(
      totalAmount - tipAmount,
      0
    );

  const formattedRideFare =
    `CA$${rideFare.toFixed(2)}`;

  const formattedTip =
    `CA$${tipAmount.toFixed(2)}`;

  const formattedTotal =
    `CA$${totalAmount.toFixed(2)}`;

  const tipRow =
    tipAmount > 0
      ? `
      <tr>
        <td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Driver Tip</td>
        <td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${formattedTip}</td>
      </tr>`
      : "";

  const tipThankYou =
    tipAmount > 0
      ? `
      <tr>
        <td style="padding:0 0 24px 0;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f1f8f4;border:1px solid #c8e6c9;border-radius:6px;">
            <tr>
              <td style="padding:16px 18px;border-left:3px solid #2e7d32;">
                <p style="margin:0 0 6px 0;font-family:Arial, Helvetica, sans-serif;font-size:15px;font-weight:bold;color:#2e7d32;">Thank you for your tip</p>
                <p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:14px;line-height:1.6;color:#555555;">We appreciate your generosity — your <strong>${formattedTip}</strong> tip has been included with this payment.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>`
      : "";

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>Payment Receipt - NovaRide Premium Taxi & Limo Service</title>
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
  body { margin:0; padding:0; width:100% !important; height:100% !important; background-color:#f2f2f2; }
  @media only screen and (max-width: 480px) {
    .email-container { width:100% !important; }
    .fluid-padding { padding-left:20px !important; padding-right:20px !important; }
    .stack-cell { display:block !important; width:100% !important; text-align:left !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;">
<!-- Preheader (hidden preview text) -->
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#f2f2f2;">
Your payment of ${formattedTotal} for booking ${booking.bookingReference} was successful.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f2f2f2;">
<tr>
<td align="center" style="padding:24px 12px;">

<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width:600px;max-width:600px;background-color:#ffffff;border:1px solid #e2e2e2;border-radius:6px;">

<!-- Wordmark bar -->
<tr>
<td style="background-color:#1b5e20;border-radius:6px 6px 0 0;padding:18px 40px;" class="fluid-padding">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:bold;color:#ffffff;letter-spacing:0.5px;">
NOVARIDE
</td>
<td align="right" style="font-family:Arial, Helvetica, sans-serif;font-size:11px;color:#c8e6c9;letter-spacing:1px;">
PREMIUM TAXI &amp; LIMO
</td>
</tr>
</table>
</td>
</tr>

<!-- Body -->
<tr>
<td style="padding:36px 40px 8px 40px;" class="fluid-padding">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center" style="padding-bottom:24px;border-bottom:1px solid #e8e8e8;">
<p style="margin:0 0 6px 0;font-family:Arial, Helvetica, sans-serif;font-size:22px;font-weight:bold;color:#1b5e20;">Payment Receipt</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#888888;">Receipt #${booking.bookingReference}</p>
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:15px;color:#333333;padding-bottom:12px;">
Hello <strong>${booking.customerName}</strong>,
</td>
</tr>
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:14px;line-height:1.6;color:#555555;padding-bottom:28px;">
We've received your payment and your transaction is complete. A summary is below for your records.
</td>
</tr>
</table>

<!-- Payment details -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:13px;font-weight:bold;color:#888888;text-transform:uppercase;letter-spacing:0.5px;padding-bottom:12px;">
Payment Details
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">Booking Reference</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">${booking.bookingReference}</td>
</tr>
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Ride Fare</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${formattedRideFare}</td>
</tr>${tipRow}
<tr>
<td style="padding:16px 0 12px 0;color:#1b1b1b;font-size:16px;font-weight:bold;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">Total Paid</td>
<td align="right" style="padding:16px 0 12px 0;color:#1b5e20;font-size:19px;font-weight:bold;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">${formattedTotal}</td>
</tr>
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Payment Method</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${paymentMethod}</td>
</tr>
<tr>
<td style="padding:10px 0 24px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Status</td>
<td align="right" style="padding:10px 0 24px 0;font-size:15px;font-family:Arial, Helvetica, sans-serif;">
<span style="display:inline-block;background-color:#e8f5e9;color:#1b5e20;font-weight:bold;font-size:12px;padding:4px 10px;border-radius:12px;">PAID</span>
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${tipThankYou}</table>

<!-- Cancellation policy -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding:0 0 28px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#fdf6e8;border:1px solid #f0dca0;border-radius:6px;">
<tr>
<td style="padding:16px 18px;border-left:3px solid #c9930a;">
<p style="margin:0 0 8px 0;font-family:Arial, Helvetica, sans-serif;font-size:15px;font-weight:bold;color:#8a6d3b;">Cancellation &amp; Refund Policy</p>
<p style="margin:0 0 12px 0;font-family:Arial, Helvetica, sans-serif;font-size:13px;line-height:1.6;color:#555555;">
To cancel your booking, please contact our Customer Support team as soon as possible. Refunds are only available for cancellations made more than <strong>1 hour before your scheduled pickup time</strong>.
</p>
<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#555555;">
<strong>Email:</strong> <a href="mailto:novaridecustomerservice@gmail.com" style="color:#1565c0;text-decoration:none;">novaridecustomerservice@gmail.com</a>
</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#555555;">
<strong>Phone:</strong> <a href="tel:+19028802719" style="color:#1565c0;text-decoration:none;">+1 (902) 880-2719</a>
</p>
</td>
</tr>
</table>
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:13px;line-height:1.6;color:#888888;padding-bottom:8px;">
Please keep this email for your records. If you have questions about this payment or your booking, our Customer Support team is happy to help.
</td>
</tr>
</table>

</td>
</tr>

<!-- Footer -->
<tr>
<td style="padding:24px 40px 32px 40px;border-top:1px solid #eeeeee;" class="fluid-padding">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:14px;font-weight:bold;color:#1b5e20;padding-bottom:8px;">
NovaRide Premium Taxi &amp; Limo Service
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:12px;line-height:1.6;color:#888888;padding-bottom:10px;">
113 Beech Tree Run, Beechville, NS B3T 2G5, Canada
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:12px;padding-bottom:14px;">
<a href="https://novaride.ca" style="color:#1b5e20;text-decoration:none;font-weight:bold;">novaride.ca</a>
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:11px;color:#aaaaaa;">
This is a system-generated receipt. Please do not reply to this email.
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
}

export function paymentRefundedTemplate(
  booking: any,
  payment: any
) {

  const cardBrand =
    payment.cardBrand
      ? payment.cardBrand.charAt(0).toUpperCase() +
        payment.cardBrand.slice(1)
      : null;

  const paymentMethod =
    cardBrand && payment.cardLast4
      ? `${cardBrand} •••• ${payment.cardLast4}`
      : payment.provider;

  const refundAmount =
    payment.amount !== undefined &&
    payment.amount !== null
      ? Number(payment.amount)
      : 0;

  const formattedRefundAmount =
    `CA$${refundAmount.toFixed(2)}`;

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>Payment Refunded - NovaRide Premium Taxi & Limo Service</title>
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
  body { margin:0; padding:0; width:100% !important; height:100% !important; background-color:#f2f2f2; }
  @media only screen and (max-width: 480px) {
    .email-container { width:100% !important; }
    .fluid-padding { padding-left:20px !important; padding-right:20px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;">
<!-- Preheader -->
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#f2f2f2;">
Your refund of ${formattedRefundAmount} for booking ${booking.bookingReference} has been processed.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f2f2f2;">
<tr>
<td align="center" style="padding:24px 12px;">

<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width:600px;max-width:600px;background-color:#ffffff;border:1px solid #e2e2e2;border-radius:6px;">

<!-- Wordmark bar -->
<tr>
<td style="background-color:#0d47a1;border-radius:6px 6px 0 0;padding:18px 40px;" class="fluid-padding">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:bold;color:#ffffff;letter-spacing:0.5px;">
NOVARIDE
</td>
<td align="right" style="font-family:Arial, Helvetica, sans-serif;font-size:11px;color:#bbdefb;letter-spacing:1px;">
PREMIUM TAXI &amp; LIMO
</td>
</tr>
</table>
</td>
</tr>

<!-- Body -->
<tr>
<td style="padding:36px 40px 8px 40px;" class="fluid-padding">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center" style="padding-bottom:24px;border-bottom:1px solid #e8e8e8;">
<p style="margin:0 0 6px 0;font-family:Arial, Helvetica, sans-serif;font-size:22px;font-weight:bold;color:#0d47a1;">Payment Refunded</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#888888;">Booking #${booking.bookingReference}</p>
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:15px;color:#333333;padding-bottom:12px;">
Hello <strong>${booking.customerName}</strong>,
</td>
</tr>
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:14px;line-height:1.6;color:#555555;padding-bottom:12px;">
Your refund has been processed and issued back to your original payment method. We appreciate your understanding and thank you for choosing NovaRide.
</td>
</tr>
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:14px;line-height:1.6;color:#555555;padding-bottom:28px;">
Depending on your bank or payment provider, it may take a few business days for the refund to appear in your account.
</td>
</tr>
</table>

<!-- Refund details -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:13px;font-weight:bold;color:#888888;text-transform:uppercase;letter-spacing:0.5px;padding-bottom:12px;">
Refund Details
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">Booking Reference</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">${booking.bookingReference}</td>
</tr>
<tr>
<td style="padding:16px 0 12px 0;color:#1b1b1b;font-size:16px;font-weight:bold;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">Refund Amount</td>
<td align="right" style="padding:16px 0 12px 0;color:#0d47a1;font-size:19px;font-weight:bold;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">${formattedRefundAmount}</td>
</tr>
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Payment Method</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${paymentMethod}</td>
</tr>
<tr>
<td style="padding:10px 0 24px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Status</td>
<td align="right" style="padding:10px 0 24px 0;font-size:15px;font-family:Arial, Helvetica, sans-serif;">
<span style="display:inline-block;background-color:#e3f2fd;color:#0d47a1;font-weight:bold;font-size:12px;padding:4px 10px;border-radius:12px;">REFUNDED</span>
</td>
</tr>
</table>

<!-- Support box -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding:0 0 28px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f0f6fd;border:1px solid #bbdefb;border-radius:6px;">
<tr>
<td style="padding:16px 18px;border-left:3px solid #0d47a1;">
<p style="margin:0 0 8px 0;font-family:Arial, Helvetica, sans-serif;font-size:15px;font-weight:bold;color:#0d47a1;">Questions about this refund?</p>
<p style="margin:0 0 12px 0;font-family:Arial, Helvetica, sans-serif;font-size:13px;line-height:1.6;color:#555555;">
Our Customer Support team is happy to help with anything related to this refund or your booking.
</p>
<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#555555;">
<strong>Email:</strong> <a href="mailto:novaridecustomerservice@gmail.com" style="color:#1565c0;text-decoration:none;">novaridecustomerservice@gmail.com</a>
</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#555555;">
<strong>Phone:</strong> <a href="tel:+19028802719" style="color:#1565c0;text-decoration:none;">+1 (902) 880-2719</a>
</p>
</td>
</tr>
</table>
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:13px;line-height:1.6;color:#888888;padding-bottom:8px;">
Kind regards,<br>The NovaRide Team
</td>
</tr>
</table>

</td>
</tr>

<!-- Footer -->
<tr>
<td style="padding:24px 40px 32px 40px;border-top:1px solid #eeeeee;" class="fluid-padding">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:14px;font-weight:bold;color:#0d47a1;padding-bottom:8px;">
NovaRide Premium Taxi &amp; Limo Service
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:12px;line-height:1.6;color:#888888;padding-bottom:10px;">
113 Beech Tree Run, Beechville, NS B3T 2G5, Canada
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:12px;padding-bottom:14px;">
<a href="https://novaride.ca" style="color:#0d47a1;text-decoration:none;font-weight:bold;">novaride.ca</a>
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:11px;color:#aaaaaa;">
This is a system-generated email. Please do not reply directly to this message.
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
}



export function bookingCancelledTemplate(booking: any) {
  const formattedPickupTime = new Date(booking.pickupDateTime).toLocaleString("en-CA", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Halifax"
  });

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<title>Booking Cancelled - NovaRide Premium Taxi & Limo Service</title>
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
  body { margin:0; padding:0; width:100% !important; height:100% !important; background-color:#f2f2f2; }
  @media only screen and (max-width: 480px) {
    .email-container { width:100% !important; }
    .fluid-padding { padding-left:20px !important; padding-right:20px !important; }
  }
</style>
</head>
<body style="margin:0;padding:0;background-color:#f2f2f2;">
<!-- Preheader -->
<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:#f2f2f2;">
Your booking ${booking.bookingReference} has been cancelled.
</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f2f2f2;">
<tr>
<td align="center" style="padding:24px 12px;">

<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" class="email-container" style="width:600px;max-width:600px;background-color:#ffffff;border:1px solid #e2e2e2;border-radius:6px;">

<!-- Wordmark bar -->
<tr>
<td style="background-color:#b71c1c;border-radius:6px 6px 0 0;padding:18px 40px;" class="fluid-padding">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:16px;font-weight:bold;color:#ffffff;letter-spacing:0.5px;">
NOVARIDE
</td>
<td align="right" style="font-family:Arial, Helvetica, sans-serif;font-size:11px;color:#f5c6c6;letter-spacing:1px;">
PREMIUM TAXI &amp; LIMO
</td>
</tr>
</table>
</td>
</tr>

<!-- Body -->
<tr>
<td style="padding:36px 40px 8px 40px;" class="fluid-padding">

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center" style="padding-bottom:24px;border-bottom:1px solid #e8e8e8;">
<p style="margin:0 0 6px 0;font-family:Arial, Helvetica, sans-serif;font-size:22px;font-weight:bold;color:#b71c1c;">Booking Cancelled</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#888888;">Booking #${booking.bookingReference}</p>
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:24px;">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:15px;color:#333333;padding-bottom:12px;">
Hello <strong>${booking.customerName}</strong>,
</td>
</tr>
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:14px;line-height:1.6;color:#555555;padding-bottom:28px;">
Your NovaRide booking has been cancelled. Below are the details of the cancelled booking.
</td>
</tr>
</table>

<!-- Booking details -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:13px;font-weight:bold;color:#888888;text-transform:uppercase;letter-spacing:0.5px;padding-bottom:12px;">
Booking Details
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">Reference</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;border-top:1px solid #eeeeee;">${booking.bookingReference}</td>
</tr>
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Pickup</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${booking.pickupAddress}</td>
</tr>
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Destination</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${booking.destinationAddress}</td>
</tr>
<tr>
<td style="padding:10px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Pickup Time</td>
<td align="right" style="padding:10px 0;color:#333333;font-size:15px;font-family:Arial, Helvetica, sans-serif;">${formattedPickupTime}</td>
</tr>
<tr>
<td style="padding:10px 0 24px 0;color:#666666;font-size:15px;font-family:Arial, Helvetica, sans-serif;">Status</td>
<td align="right" style="padding:10px 0 24px 0;font-size:15px;font-family:Arial, Helvetica, sans-serif;">
<span style="display:inline-block;background-color:#fbe1e1;color:#b71c1c;font-weight:bold;font-size:12px;padding:4px 10px;border-radius:12px;">CANCELLED</span>
</td>
</tr>
</table>

<!-- Cancellation reason -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding:0 0 20px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#fdf3f3;border:1px solid #f0caca;border-radius:6px;">
<tr>
<td style="padding:16px 18px;border-left:3px solid #b71c1c;">
<p style="margin:0 0 8px 0;font-family:Arial, Helvetica, sans-serif;font-size:15px;font-weight:bold;color:#b71c1c;">Cancellation Reason</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:13px;line-height:1.6;color:#555555;">
${booking.cancellationReason || "No cancellation reason was provided."}
</p>
</td>
</tr>
</table>
</td>
</tr>
</table>

<!-- Support box -->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="padding:0 0 28px 0;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f8f9fa;border:1px solid #e5e5e5;border-radius:6px;">
<tr>
<td style="padding:16px 18px;border-left:3px solid #b71c1c;">
<p style="margin:0 0 8px 0;font-family:Arial, Helvetica, sans-serif;font-size:15px;font-weight:bold;color:#b71c1c;">Need Assistance?</p>
<p style="margin:0 0 12px 0;font-family:Arial, Helvetica, sans-serif;font-size:13px;line-height:1.6;color:#555555;">
If you have any questions about your cancelled booking or believe this cancellation was made in error, our Customer Support team is here to help.
</p>
<p style="margin:0 0 4px 0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#555555;">
<strong>Email:</strong> <a href="mailto:novaridecustomerservice@gmail.com" style="color:#1565c0;text-decoration:none;">novaridecustomerservice@gmail.com</a>
</p>
<p style="margin:0;font-family:Arial, Helvetica, sans-serif;font-size:13px;color:#555555;">
<strong>Phone:</strong> <a href="tel:+19028802719" style="color:#1565c0;text-decoration:none;">+1 (902) 880-2719</a>
</p>
</td>
</tr>
</table>
</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:14px;line-height:1.6;color:#555555;padding-bottom:12px;">
Thank you for choosing NovaRide. We hope to have the opportunity to serve you again in the future.
</td>
</tr>
<tr>
<td style="font-family:Arial, Helvetica, sans-serif;font-size:13px;line-height:1.6;color:#888888;padding-bottom:8px;">
Kind regards,<br>The NovaRide Team
</td>
</tr>
</table>

</td>
</tr>

<!-- Footer -->
<tr>
<td style="padding:24px 40px 32px 40px;border-top:1px solid #eeeeee;" class="fluid-padding">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:14px;font-weight:bold;color:#b71c1c;padding-bottom:8px;">
NovaRide Premium Taxi &amp; Limo Service
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:12px;line-height:1.6;color:#888888;padding-bottom:10px;">
113 Beech Tree Run, Beechville, NS B3T 2G5, Canada
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:12px;padding-bottom:14px;">
<a href="https://novaride.ca" style="color:#b71c1c;text-decoration:none;font-weight:bold;">novaride.ca</a>
</td>
</tr>
<tr>
<td align="center" style="font-family:Arial, Helvetica, sans-serif;font-size:11px;color:#aaaaaa;">
This is a system-generated email. Please do not reply directly to this message.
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
}

export function driverAssignedCustomerTemplate(booking: any) {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>Driver Assigned</title>
</head>

<body style="
    margin:0;
    padding:40px 20px;
    background:#f5f5f5;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
">

<div style="
    max-width:600px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e5e5;
    border-radius:8px;
    padding:40px;
">

<h2 style="
    margin-top:0;
    margin-bottom:24px;
    color:#2d6cdf;
">
Driver Assigned
</h2>

<p>
Hello <strong>${booking.customerName}</strong>,
</p>

<p>
Great news! A driver has been assigned to your NovaRide booking. Please review your trip details below.
</p>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Trip Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Booking Reference</strong></td>
<td style="padding:10px 0;">${booking.bookingReference}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Driver</strong></td>
<td style="padding:10px 0;">
${booking.driver?.user?.fullName || "Assigned Driver"}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Vehicle</strong></td>
<td style="padding:10px 0;">
${
  booking.vehicle
    ? [booking.vehicle.make, booking.vehicle.model]
        .filter(Boolean)
        .join(" ")
    : "Not available"
}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Plate Number</strong></td>
<td style="padding:10px 0;">
${booking.vehicle?.plateNumber || "Not available"}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup</strong></td>
<td style="padding:10px 0;">
${booking.pickupAddress}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Destination</strong></td>
<td style="padding:10px 0;">
${booking.destinationAddress}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup Time</strong></td>
<td style="padding:10px 0;">
${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "America/Halifax"
})}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Status</strong></td>
<td style="padding:10px 0;">
<span style="
    color:#2d6cdf;
    font-weight:600;
">
Driver Assigned
</span>
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<p style="margin-bottom:0;">
Please be ready at your pickup location a few minutes before your scheduled pickup time. If you need to make changes to your booking or have any questions, please contact the NovaRide support team.
</p>

<p style="margin-top:28px;">
Kind regards,<br>
<strong>NovaRide Team</strong>
</p>

</div>

</body>
</html>
`;
}




export function driverAssignedDriverTemplate(booking: any) {

const completeUrl =
  `${process.env.FRONTEND_URL}/complete-trip/${booking.completeToken}`;

return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>New Trip Assigned</title>
</head>

<body style="
    margin:0;
    padding:40px 20px;
    background:#f5f5f5;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
">

<div style="
    max-width:600px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e5e5;
    border-radius:8px;
    padding:40px;
">

<h2 style="
    margin-top:0;
    margin-bottom:24px;
    color:#2d6cdf;
">
New Trip Assigned
</h2>

<p>
Hello <strong>${booking.driver?.user?.fullName || "Driver"}</strong>,
</p>

<p>
A new NovaRide trip has been assigned to you. Please review the trip details below and be ready to pick up the customer at the scheduled time.
</p>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Trip Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Booking Reference</strong></td>
<td style="padding:10px 0;">${booking.bookingReference}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Customer</strong></td>
<td style="padding:10px 0;">${booking.customerName}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Customer Phone</strong></td>
<td style="padding:10px 0;">${booking.customerPhone}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup</strong></td>
<td style="padding:10px 0;">${booking.pickupAddress}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Destination</strong></td>
<td style="padding:10px 0;">${booking.destinationAddress}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup Time</strong></td>
<td style="padding:10px 0;">
  ${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Halifax"
  })}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Payment Option</strong></td>
<td style="padding:10px 0;">${booking.paymentOption}</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Vehicle Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Vehicle</strong></td>
<td style="padding:10px 0;">
${booking.vehicle?.make || ""} ${booking.vehicle?.model || ""}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Plate Number</strong></td>
<td style="padding:10px 0;">
${booking.vehicle?.plateNumber || ""}
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<p>
After completing the trip, please confirm completion using the button below.
</p>

<p style="margin:28px 0;">
<a
href="${completeUrl}"
style="
display:inline-block;
background:#2d6cdf;
color:#ffffff;
text-decoration:none;
padding:12px 24px;
border-radius:6px;
font-weight:600;
"
>
Complete Trip
</a>
</p>

<p style="margin-bottom:0;">
If the button above does not work, copy and paste the following link into your browser:
</p>

<p style="
word-break:break-all;
color:#2d6cdf;
font-size:14px;
">
${completeUrl}
</p>

<p style="margin-top:32px;">
Drive safely,<br>
<strong>NovaRide Team</strong>
</p>

</div>

</body>
</html>
`;

}

export function driverArrivedTemplate(booking: any) {

return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>Driver Has Arrived</title>
</head>

<body style="
    margin:0;
    padding:40px 20px;
    background:#f5f5f5;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
">

<div style="
    max-width:600px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e5e5;
    border-radius:8px;
    padding:40px;
">

<h2 style="
    margin-top:0;
    margin-bottom:24px;
    color:#2d6cdf;
">
Your Driver Has Arrived
</h2>

<p>
Hello <strong>${booking.customerName}</strong>,
</p>

<p>
Your NovaRide driver has arrived at the pickup location and is waiting for you. Please proceed to the pickup point and meet your driver.
</p>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Driver Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Driver</strong></td>
<td style="padding:10px 0;">
${booking.driver?.user?.fullName || "Assigned Driver"}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Vehicle</strong></td>
<td style="padding:10px 0;">
${
  booking.vehicle
    ? [booking.vehicle.make, booking.vehicle.model]
        .filter(Boolean)
        .join(" ")
    : "Not Assigned"
}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Plate Number</strong></td>
<td style="padding:10px 0;">
${booking.vehicle?.plateNumber || "N/A"}
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Trip Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Booking Reference</strong></td>
<td style="padding:10px 0;">
${booking.bookingReference}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup</strong></td>
<td style="padding:10px 0;">
${booking.pickupAddress}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Destination</strong></td>
<td style="padding:10px 0;">
${booking.destinationAddress}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup Time</strong></td>
<td style="padding:10px 0;">
${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "America/Halifax"
})}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Status</strong></td>
<td style="padding:10px 0;">
<span style="
    color:#2d6cdf;
    font-weight:600;
">
Driver Arrived
</span>
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<p style="margin-bottom:0;">
Please meet your driver as soon as possible to avoid unnecessary delays. If you cannot locate your driver, please contact the NovaRide support team.
</p>

<p style="margin-top:28px;">
Have a safe and enjoyable trip!<br>
<strong>NovaRide Team</strong>
</p>

</div>

</body>
</html>

`;

}


export function driverEnRouteTemplate(booking: any) {

return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>Driver En Route</title>
</head>

<body style="
    margin:0;
    padding:40px 20px;
    background:#f5f5f5;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
">

<div style="
    max-width:600px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e5e5;
    border-radius:8px;
    padding:40px;
">

<h2 style="
    margin-top:0;
    margin-bottom:24px;
    color:#2d6cdf;
">
Your Driver Is On the Way
</h2>

<p>
Hello <strong>${booking.customerName}</strong>,
</p>

<p>
Your NovaRide driver is on the way to your pickup location. Please be ready a few minutes before the scheduled pickup time.
</p>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Driver Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Driver</strong></td>
<td style="padding:10px 0;">
${booking.driver?.user?.fullName || "Assigned Driver"}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Vehicle</strong></td>
<td style="padding:10px 0;">
${
  booking.vehicle
    ? [booking.vehicle.make, booking.vehicle.model]
        .filter(Boolean)
        .join(" ")
    : "Not Assigned"
}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Plate Number</strong></td>
<td style="padding:10px 0;">
${booking.vehicle?.plateNumber || "N/A"}
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Trip Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Booking Reference</strong></td>
<td style="padding:10px 0;">
${booking.bookingReference}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup</strong></td>
<td style="padding:10px 0;">
${booking.pickupAddress}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Destination</strong></td>
<td style="padding:10px 0;">
${booking.destinationAddress}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup Time</strong></td>
<td style="padding:10px 0;">
${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "America/Halifax"
})}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Status</strong></td>
<td style="padding:10px 0;">
<span style="
    color:#2d6cdf;
    font-weight:600;
">
Driver En Route
</span>
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<p style="margin-bottom:0;">
Your driver is on the way. Please ensure you're ready at the pickup location to help your trip begin on time. If you have any questions, feel free to contact the NovaRide support team.
</p>

<p style="margin-top:28px;">
See you soon,<br>
<strong>NovaRide Team</strong>
</p>

</div>

</body>
</html>

`;

}


export function passengerPickedUpTemplate(booking: any) {

return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>Your Trip Has Started</title>
</head>

<body style="
    margin:0;
    padding:40px 20px;
    background:#f5f5f5;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
">

<div style="
    max-width:600px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e5e5;
    border-radius:8px;
    padding:40px;
">

<h2 style="
    margin-top:0;
    margin-bottom:24px;
    color:#2d6cdf;
">
Your Trip Has Started
</h2>

<p>
Hello <strong>${booking.customerName}</strong>,
</p>

<p>
Your driver has successfully picked you up and your NovaRide trip is now in progress. We hope you have a safe and comfortable journey.
</p>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Trip Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Booking Reference</strong></td>
<td style="padding:10px 0;">
${booking.bookingReference}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Driver</strong></td>
<td style="padding:10px 0;">
${booking.driver?.user?.fullName || "Assigned Driver"}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Vehicle</strong></td>
<td style="padding:10px 0;">
${
  booking.vehicle
    ? [booking.vehicle.make, booking.vehicle.model]
        .filter(Boolean)
        .join(" ")
    : "Not Assigned"
}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Plate Number</strong></td>
<td style="padding:10px 0;">
${booking.vehicle?.plateNumber || "N/A"}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup</strong></td>
<td style="padding:10px 0;">
${booking.pickupAddress}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Destination</strong></td>
<td style="padding:10px 0;">
${booking.destinationAddress}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Picked Up At</strong></td>
<td style="padding:10px 0;">
${new Date(booking.pickedUpAt).toLocaleString("en-CA", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "America/Halifax"
})}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Status</strong></td>
<td style="padding:10px 0;">
<span style="
    color:#2d6cdf;
    font-weight:600;
">
Trip In Progress
</span>
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<p style="margin-bottom:0;">
Sit back, relax, and enjoy your ride. If you need any assistance during your trip, please don't hesitate to contact the NovaRide support team.
</p>

<p style="margin-top:28px;">
Have a pleasant journey,<br>
<strong>NovaRide Team</strong>
</p>

</div>

</body>
</html>

`;

}

export function bookingCompletedTemplate(booking: any) {

return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>Trip Completed</title>
</head>

<body style="
    margin:0;
    padding:40px 20px;
    background:#f5f5f5;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
">

<div style="
    max-width:600px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e5e5;
    border-radius:8px;
    padding:40px;
">

<h2 style="
    margin-top:0;
    margin-bottom:24px;
    color:#2e7d32;
">
Trip Completed
</h2>

<p>
Hello <strong>${booking.customerName}</strong>,
</p>

<p>
Thank you for choosing NovaRide. Your trip has been completed successfully. We appreciate the opportunity to serve you and hope you had a safe and comfortable journey.
</p>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Trip Summary
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Booking Reference</strong></td>
<td style="padding:10px 0;">
${booking.bookingReference}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Driver</strong></td>
<td style="padding:10px 0;">
${booking.driver?.user?.fullName || "Assigned Driver"}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Vehicle</strong></td>
<td style="padding:10px 0;">
${
  booking.vehicle
    ? [booking.vehicle.make, booking.vehicle.model]
        .filter(Boolean)
        .join(" ")
    : "N/A"
}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Plate Number</strong></td>
<td style="padding:10px 0;">
${booking.vehicle?.plateNumber || "N/A"}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup</strong></td>
<td style="padding:10px 0;">
${booking.pickupAddress}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Destination</strong></td>
<td style="padding:10px 0;">
${booking.destinationAddress}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Completed At</strong></td>
<td style="padding:10px 0;">
${
  booking.completedAt
    ? new Date(booking.completedAt).toLocaleString("en-CA", {
        dateStyle: "full",
        timeStyle: "short",
        timeZone: "America/Halifax"
      })
    : "N/A"
}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Fare</strong></td>
<td style="padding:10px 0;">
${booking.estimatedFare} CAD
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Status</strong></td>
<td style="padding:10px 0;">
<span style="
    color:#2e7d32;
    font-weight:600;
">
Completed
</span>
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<p style="margin-bottom:0;">
We hope you enjoyed your ride. Thank you for choosing NovaRide, and we look forward to serving you again on your next journey.
</p>

<p style="margin-top:28px;">
Kind regards,<br>
<strong>NovaRide Team</strong>
</p>

</div>

</body>
</html>

`;

}

export function adminNewBookingTemplate(booking: any) {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>New Booking Received</title>
</head>

<body style="
    margin:0;
    padding:40px 20px;
    background:#f5f5f5;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
">

<div style="
    max-width:700px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e5e5;
    border-radius:8px;
    padding:40px;
">

<h2 style="
    margin-top:0;
    margin-bottom:24px;
    color:#2d6cdf;
">
New Booking Received
</h2>

<p>
A new NovaRide booking has been submitted and is awaiting approval. Please review the details below and assign a driver when ready.
</p>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Customer Information
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Name</strong></td>
<td style="padding:10px 0;">${booking.customerName}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Email</strong></td>
<td style="padding:10px 0;">${booking.customerEmail}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Phone</strong></td>
<td style="padding:10px 0;">${booking.customerPhone}</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Trip Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<tr>
<td style="padding:10px 0; color:#666;"><strong>Booking Reference</strong></td>
<td style="padding:10px 0;">${booking.bookingReference}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup</strong></td>
<td style="padding:10px 0;">${booking.pickupAddress}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Destination</strong></td>
<td style="padding:10px 0;">${booking.destinationAddress}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Pickup Time</strong></td>
<td style="padding:10px 0;">
${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "America/Halifax"
})}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Passengers</strong></td>
<td style="padding:10px 0;">${booking.passengers}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Luggage</strong></td>
<td style="padding:10px 0;">${booking.luggage ?? 0}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Flight Number</strong></td>
<td style="padding:10px 0;">${booking.flightNumber || "N/A"}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Payment Option</strong></td>
<td style="padding:10px 0;">${booking.paymentOption}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Notes</strong></td>
<td style="padding:10px 0;">${booking.notes || "N/A"}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Status</strong></td>
<td style="padding:10px 0;">
<span style="
    color:#b8860b;
    font-weight:600;
">
Pending Approval
</span>
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<p style="margin-bottom:0;">
Please sign in to the <strong>NovaRide Dispatcher Dashboard</strong> to review, approve, and assign a driver for this booking.
</p>

<p style="margin-top:28px;">
Regards,<br>
<strong>NovaRide System</strong>
</p>

</div>

</body>
</html>
`;
}