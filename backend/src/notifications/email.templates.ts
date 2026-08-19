export function bookingCreatedTemplate(booking: any) {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>Booking Received</title>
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
Booking Received
</h2>

<p>
Hello <strong>${booking.customerName}</strong>,
</p>

<p>
  Thank you for choosing NovaRide. We have successfully received your booking request and it is currently being reviewed. Once your booking is confirmed, we’ll send you another email with your final fare and the next steps for payment.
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
  <td style="padding:10px 20px 10px 0; color:#666;"><strong>Booking Reference</strong></td>
  <td style="padding:10px 0;">${booking.bookingReference}</td>
</tr>

<tr>
  <td style="padding:10px 20px 10px 0; color:#666;"><strong>Pickup</strong></td>
  <td style="padding:10px 0;">${booking.pickupAddress}</td>
</tr>

<tr>
  <td style="padding:10px 20px 10px 0; color:#666;"><strong>Destination</strong></td>
  <td style="padding:10px 0;">${booking.destinationAddress}</td>
</tr>

<tr>
  <td style="padding:10px 20px 10px 0; color:#666;"><strong>Flight Number</strong></td>
  <td style="padding:10px 0;">${booking.flightNumber || "N/A"}</td>
</tr>

<tr>
  <td style="padding:10px 20px 10px 0; color:#666;"><strong>Notes</strong></td>
  <td style="padding:10px 0;">${booking.notes || "N/A"}</td>
</tr>

<tr>
  <td style="padding:10px 20px 10px 0; color:#666;"><strong>Pickup Time</strong></td>
  <td style="padding:10px 0;">
    ${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "America/Halifax"
    })}
  </td>
</tr>

<tr>
  <td style="padding:10px 20px 10px 0; color:#666;"><strong>Status</strong></td>
  <td style="padding:10px 0;">
    <span style="
        color:#b8860b;
        font-weight:600;
    ">
    Pending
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
We'll notify you as soon as your booking is confirmed. If you need to make any changes or have questions, please contact the NovaRide support team.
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
<td style="
    padding:10px 0;
    color:#666;
">
<strong>Driver Tip</strong>
</td>
<td style="
    padding:10px 0;
    text-align:right;
">
${formattedTip}
</td>
</tr>
`
      : "";

  return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Payment Receipt - NovaRide Premium Taxi & Limo Service</title>
<style>
  @media only screen and (max-width: 480px) {
    .container {
      padding: 20px !important;
    }
    .brand-name {
      font-size: 16px !important;
    }
    h2 {
      font-size: 22px !important;
    }
    table td {
      font-size: 14px !important;
    }
  }
</style>
</head>

<body style="
    margin:0;
    padding:20px 10px;
    background:#f5f5f5;
    font-family:Arial, Helvetica, sans-serif;
    color:#333;
    -webkit-text-size-adjust:100%;
    -ms-text-size-adjust:100%;
">

<div style="
    max-width:600px;
    margin:0 auto;
    background:#ffffff;
    border:1px solid #e5e5e5;
    border-radius:8px;
    padding:40px;
" class="container">

<!-- Header -->
<div style="
    text-align:center;
    margin-bottom:30px;
    border-bottom:2px solid #e8f5e9;
    padding-bottom:20px;
">

<h2 style="
    margin:0 0 8px 0;
    color:#2e7d32;
    font-size:26px;
    font-weight:700;
">
PAYMENT RECEIPT
</h2>

<div style="
    color:#555;
    font-size:13px;
    letter-spacing:1px;
    margin-bottom:5px;
">
NOVA RIDE PREMIUM TAXI & LIMO SERVICE
</div>

<p style="
    margin:5px 0 0 0;
    color:#666;
    font-size:14px;
">
Receipt #${booking.bookingReference}
</p>

</div>

<!-- Greeting -->
<p style="
    font-size:16px;
    margin-bottom:20px;
">
Hello <strong>${booking.customerName}</strong>,
</p>

<p style="
    line-height:1.6;
    color:#555;
">
We've successfully received your payment for your NovaRide booking.
Your transaction has been completed successfully.
</p>

<hr style="
    border:none;
    border-top:2px solid #e8f5e9;
    margin:28px 0;
">

<!-- Payment Details -->
<h3 style="
    margin:0 0 18px 0;
    font-size:19px;
    color:#333;
">
Payment Details
</h3>

<table style="
    width:100%;
    border-collapse:collapse;
">

<!-- Booking Reference -->
<tr>
<td style="
    padding:10px 0;
    color:#666;
    font-size:15px;
">
<strong>Booking Reference</strong>
</td>
<td style="
    padding:10px 0;
    text-align:right;
    font-size:15px;
">
${booking.bookingReference}
</td>
</tr>

<!-- Ride Fare -->
<tr>
<td style="
    padding:10px 0;
    color:#666;
    font-size:15px;
">
<strong>Ride Fare</strong>
</td>
<td style="
    padding:10px 0;
    text-align:right;
    font-size:15px;
">
${formattedRideFare}
</td>
</tr>

<!-- Driver Tip (conditional) -->
${tipRow}

<!-- Total -->
<tr>
<td style="
    padding:14px 0 10px 0;
    color:#333;
    border-top:2px solid #e8f5e9;
    font-size:16px;
">
<strong>Total Paid</strong>
</td>
<td style="
    padding:14px 0 10px 0;
    text-align:right;
    font-weight:700;
    font-size:18px;
    border-top:2px solid #e8f5e9;
    color:#2e7d32;
">
${formattedTotal}
</td>
</tr>

<!-- Payment Method -->
<tr>
<td style="
    padding:10px 0;
    color:#666;
    font-size:15px;
">
<strong>Payment Method</strong>
</td>
<td style="
    padding:10px 0;
    text-align:right;
    font-size:15px;
">
${paymentMethod}
</td>
</tr>

<!-- Status -->
<tr>
<td style="
    padding:10px 0;
    color:#666;
    font-size:15px;
">
<strong>Status</strong>
</td>
<td style="
    padding:10px 0;
    text-align:right;
    font-size:15px;
">
<span style="
    color:#2e7d32;
    font-weight:700;
">
✓ Paid
</span>
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:2px solid #e8f5e9;
    margin:28px 0;
">

<!-- Tip Thank You (conditional) -->
${
  tipAmount > 0
    ? `
<div style="
    background:#f1f8f4;
    border:1px solid #c8e6c9;
    border-left:4px solid #2e7d32;
    border-radius:8px;
    padding:18px;
    margin-bottom:28px;
">

<h3 style="
    margin:0 0 10px 0;
    color:#2e7d32;
    font-size:18px;
">
💝 Thank You for Your Tip!
</h3>

<p style="
    margin:0;
    line-height:1.6;
    color:#555;
">
We truly appreciate your generosity. Your
<strong>${formattedTip}</strong>
tip has been included with your payment.
</p>

</div>
`
    : ""
}

<!-- Cancellation & Refund Policy -->
<div style="
    background:#fff8e1;
    border:1px solid #f4d03f;
    border-left:4px solid #f39c12;
    border-radius:8px;
    padding:18px;
    margin-bottom:28px;
">

<h3 style="
    margin:0 0 12px 0;
    color:#8a6d3b;
    font-size:18px;
">
📋 Cancellation & Refund Policy
</h3>

<p style="
    margin:0 0 12px 0;
    line-height:1.6;
    color:#555;
">
If you need to cancel your booking, please contact our Customer Support
team as soon as possible. Refund requests are only eligible if your
booking is cancelled more than <strong>1 hour before your scheduled
pickup time</strong>.
</p>

<p style="
    margin:0 0 8px 0;
    line-height:1.6;
    color:#555;
">
<strong>Email:</strong>
<a
href="mailto:novaridecustomerservice@gmail.com"
style="
    color:#1565c0;
    text-decoration:none;
">
novaridecustomerservice@gmail.com
</a>
</p>

<p style="
    margin:0;
    line-height:1.6;
    color:#555;
">
<strong>Phone:</strong>
<a
href="tel:+19028802719"
style="
    color:#1565c0;
    text-decoration:none;
">
+1 (902) 880-2719
</a>
</p>

</div>

<p style="
    margin-bottom:28px;
    line-height:1.6;
    color:#555;
">
Please keep this email for your records. If you have any questions
regarding your payment or your booking, our Customer Support team
will be happy to assist you.
</p>

<!-- Footer -->
<hr style="
    border:none;
    border-top:2px solid #e8f5e9;
    margin:28px 0 24px 0;
">

<div style="
    text-align:center;
    color:#777;
    font-size:13px;
    line-height:1.8;
">

<p style="
    margin:0 0 12px 0;
    font-weight:700;
    font-size:16px;
    color:#2e7d32;
    letter-spacing:0.5px;
">
Nova Ride Premium Taxi & Limo Service
</p>

<!-- Address always shown now -->
<p style="
    margin:0 0 8px 0;
    color:#666;
    font-size:13px;
">
113 Beech Tree Run<br>
Beechville, NS B3T 2G5<br>
Canada
</p>

<p style="
    margin:12px 0 0 0;
    font-size:13px;
">
<a href="https://novaride.ca" style="color:#2e7d32; text-decoration:none; font-weight:600;">
novaride.ca
</a>
</p>

<p style="
    margin:8px 0 0 0;
    font-size:11px;
    color:#aaa;
">
This is a system-generated receipt. Please do not reply to this email.
</p>

</div>

</div>

</body>
</html>
`;
}

export function paymentRefundedTemplate(
  booking: any,
  payment: any
) {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>Payment Refunded</title>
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
    color:#1565c0;
">
Payment Refunded
</h2>

<p>
Hello <strong>${booking.customerName}</strong>,
</p>

<p>
Your payment refund has been successfully processed. The refunded amount has been issued to your original payment method.
</p>

<p>
Depending on your payment provider or financial institution, it may take a few business days before the refund appears in your account.
</p>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<h3 style="margin-bottom:18px;">
Refund Details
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
<td style="padding:10px 0; color:#666;"><strong>Refund Amount</strong></td>
<td style="padding:10px 0;">
${payment.amount} ${payment.currency}
</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Payment Method</strong></td>
<td style="padding:10px 0;">${payment.provider}</td>
</tr>

<tr>
<td style="padding:10px 0; color:#666;"><strong>Status</strong></td>
<td style="padding:10px 0;">
<span style="
    color:#1565c0;
    font-weight:600;
">
Refunded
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
If you have any questions regarding your refund or need further assistance, please contact the NovaRide support team.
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



export function bookingCancelledTemplate(booking: any) {
  return `
<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<title>Booking Cancelled</title>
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
    color:#d32f2f;
">
Booking Cancelled
</h2>

<p>
Hello <strong>${booking.customerName}</strong>,
</p>

<p>
Your NovaRide booking has been cancelled. Below are the details of the cancelled booking.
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
    color:#d32f2f;
    font-weight:600;
">
Cancelled
</span>
</td>
</tr>

</table>

<hr style="
    border:none;
    border-top:1px solid #e5e5e5;
    margin:28px 0;
">

<div style="
    background:#f8f9fa;
    border:1px solid #e5e5e5;
    border-left:4px solid #d32f2f;
    border-radius:8px;
    padding:18px;
    margin-bottom:28px;
">

<h3 style="
    margin:0 0 12px 0;
    color:#d32f2f;
    font-size:18px;
">
Need Assistance?
</h3>

<p style="margin:0 0 12px 0; line-height:1.6;">
If you have any questions about your cancelled booking or believe this cancellation was made in error, our Customer Support team is here to help.
</p>

<p style="margin:0 0 8px 0; line-height:1.6;">
<strong>Email:</strong>
<a href="mailto:novaridecustomerservice@gmail.com" style="color:#1565c0; text-decoration:none;">
novaridecustomerservice@gmail.com
</a>
</p>

<p style="margin:0; line-height:1.6;">
<strong>Phone:</strong>
<a href="tel:+19028802719" style="color:#1565c0; text-decoration:none;">
+1 (902) 880-2719
</a>
</p>

</div>

<p style="margin-bottom:0; line-height:1.6;">
Thank you for choosing NovaRide. We hope to have the opportunity to serve you again in the future.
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
<td style="padding:10px 0; color:#666;"><strong>Estimated Fare</strong></td>
<td style="padding:10px 0;">${booking.estimatedFare} CAD</td>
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