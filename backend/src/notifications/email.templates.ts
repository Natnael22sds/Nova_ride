export function bookingCreatedTemplate(
  booking: any
) {

return `
<!DOCTYPE html>
<html>

<body>

<h2>NovaRide Booking Received 🚖</h2>

<p>Hello ${booking.customerName},</p>

<p>
Your booking request has been received successfully.
</p>

<h3>Booking Details</h3>

<p>
<strong>Reference:</strong>
${booking.bookingReference}
</p>

<p>
<strong>Pickup:</strong>
${booking.pickupAddress}
</p>

<p>
<strong>Destination:</strong>
${booking.destinationAddress}
</p>

<p>
<strong>Date:</strong>
${booking.pickupDateTime}
</p>

<p>
<strong>Status:</strong>
PENDING
</p>


<br/>

<p>
Thank you for choosing NovaRide.
</p>

</body>

</html>
`;

}



export function bookingApprovedTemplate(
 booking:any
){

return `
<!DOCTYPE html>
<html>

<body>

<h2>Booking Approved ✅</h2>

<p>Hello ${booking.customerName},</p>

<p>
Your NovaRide booking has been approved.
</p>


<h3>Ride Information</h3>

<p>
Reference:
${booking.bookingReference}
</p>

<p>
Pickup:
${booking.pickupAddress}
</p>

<p>
Destination:
${booking.destinationAddress}
</p>


<p>
Status:
APPROVED
</p>


<p>
Thank you for choosing NovaRide.
</p>


</body>

</html>
`;

}

export function driverAssignedTemplate(
  booking:any
){

return `

<!DOCTYPE html>
<html>

<body>

<h2>
Driver Assigned 🚖
</h2>


<p>
Hello ${booking.customerName},
</p>


<p>
Your NovaRide driver has been assigned.
</p>


<h3>
Driver Details
</h3>


<p>
<strong>Name:</strong>
${booking.driver.user.fullName}
</p>


<p>
<strong>Phone:</strong>
${booking.driver.phone}
</p>


<h3>
Vehicle Details
</h3>


<p>
<strong>Vehicle:</strong>
${booking.vehicle.make}
${booking.vehicle.model}
</p>


<p>
<strong>Plate:</strong>
${booking.vehicle.plateNumber}
</p>


<h3>
Trip Details
</h3>


<p>
<strong>Pickup:</strong>
${booking.pickupAddress}
</p>


<p>
<strong>Destination:</strong>
${booking.destinationAddress}
</p>


<p>
<strong>Reference:</strong>
${booking.bookingReference}
</p>


<br/>

<p>
Thank you for choosing NovaRide.
</p>


</body>

</html>

`;

}

export function paymentSuccessfulTemplate(
  booking:any,
  payment:any
){

return `

<!DOCTYPE html>
<html>

<body>

<h2>
Payment Successful ✅
</h2>


<p>
Hello ${booking.customerName},
</p>


<p>
Your NovaRide payment has been successfully completed.
</p>


<h3>
Payment Details
</h3>


<p>
<strong>Booking Reference:</strong>
${booking.bookingReference}
</p>


<p>
<strong>Amount:</strong>
${payment.amount} ${payment.currency}
</p>


<p>
<strong>Payment Method:</strong>
${payment.provider}
</p>


<p>
<strong>Status:</strong>
PAID
</p>


<br/>

<p>
Thank you for choosing NovaRide.
</p>


</body>

</html>

`;

}

export function paymentRefundedTemplate(
  booking:any,
  payment:any
){

return `

<!DOCTYPE html>
<html>

<body>

<h2>
Payment Refunded ↩️
</h2>


<p>
Hello ${booking.customerName},
</p>


<p>
Your NovaRide payment refund has been successfully processed.
</p>


<h3>
Refund Details
</h3>


<p>
<strong>Booking Reference:</strong>
${booking.bookingReference}
</p>


<p>
<strong>Refund Amount:</strong>
${payment.amount} ${payment.currency}
</p>


<p>
<strong>Payment Method:</strong>
${payment.provider}
</p>


<p>
<strong>Status:</strong>
REFUNDED
</p>


<br/>


<p>
Thank you for choosing NovaRide.
</p>


</body>

</html>

`;

}



export function bookingCancelledTemplate(
  booking:any
){

return `

<!DOCTYPE html>
<html>

<body>

<h2>
Booking Cancelled ❌
</h2>


<p>
Hello ${booking.customerName},
</p>


<p>
Your NovaRide booking has been cancelled successfully.
</p>


<h3>
Booking Details
</h3>


<p>
<strong>Booking Reference:</strong>
${booking.bookingReference}
</p>


<p>
<strong>Pickup:</strong>
${booking.pickupAddress}
</p>


<p>
<strong>Destination:</strong>
${booking.destinationAddress}
</p>


<p>
<strong>Pickup Time:</strong>
${booking.pickupDateTime}
</p>


<p>
<strong>Status:</strong>
CANCELLED
</p>


<br/>


<p>
If you have any questions, please contact NovaRide support.
</p>


<p>
Thank you for choosing NovaRide.
</p>


</body>

</html>

`;

}

export function driverAssignedCustomerTemplate(
  booking:any
){

return `

<!DOCTYPE html>
<html>

<body>

<h2>
Driver Assigned 🚕
</h2>


<p>
Hello ${booking.customerName},
</p>


<p>
Your NovaRide driver has been assigned successfully.
</p>


<h3>
Trip Details
</h3>


<p>
<strong>Booking Reference:</strong>
${booking.bookingReference}
</p>


<p>
<strong>Driver:</strong>
${booking.driver?.user?.fullName || "Assigned Driver"}
</p>


<p>
<strong>Vehicle:</strong>
${
  booking.vehicle
    ? [booking.vehicle.make, booking.vehicle.model]
        .filter(Boolean)
        .join(" ")
    : ""
}
</p>

<p>
<strong>Plate Number:</strong>
${booking.vehicle?.plateNumber || "Not available"}
</p>


<p>
<strong>Pickup:</strong>
${booking.pickupAddress}
</p>


<p>
<strong>Destination:</strong>
${booking.destinationAddress}
</p>


<p>
<strong>Pickup Time:</strong>
${new Date(booking.pickupDateTime).toLocaleString("en-CA", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "America/Halifax"
})}
</p>


<p>
<strong>Status:</strong>
DRIVER ASSIGNED
</p>

<p>
Your driver will arrive at the scheduled pickup location on time. If you need to make any changes to your booking, please contact NovaRide support as soon as possible.
</p>

<br/>

<p>
Thank you for choosing NovaRide.
</p>


</body>

</html>

`;

}




export function driverAssignedDriverTemplate(
  booking:any
){

const completeUrl =
  `${process.env.FRONTEND_URL}/complete-trip/${booking.completeToken}`;


return `

<!DOCTYPE html>
<html>

<body>

<h2>
New Trip Assigned 🚕
</h2>


<p>
Hello ${booking.driver?.user?.fullName || "Driver"},
</p>


<p>
You have been assigned a new NovaRide trip.
</p>



<h3>
Trip Details
</h3>


<p>
<strong>Booking Reference:</strong>
${booking.bookingReference}
</p>


<p>
<strong>Customer:</strong>
${booking.customerName}
</p>


<p>
<strong>Customer Phone:</strong>
${booking.customerPhone}
</p>


<p>
<strong>Pickup:</strong>
${booking.pickupAddress}
</p>


<p>
<strong>Destination:</strong>
${booking.destinationAddress}
</p>


<p>
<strong>Pickup Time:</strong>
${booking.pickupDateTime}
</p>




<h3>
Vehicle Details
</h3>


<p>
<strong>
Vehicle:
</strong>

${booking.vehicle?.make || ""}
${booking.vehicle?.model || ""}

</p>


<p>
<strong>
Plate:
</strong>

${booking.vehicle?.plateNumber || ""}

</p>




<h3>
Payment Information
</h3>


<p>
<strong>
Payment Option:
</strong>

${booking.paymentOption}

</p>



<br/>


<p>
After completing the trip, please click the button below:
</p>



<a

href="${completeUrl}"

style="
background:#000;
color:#fff;
padding:12px 24px;
border-radius:8px;
text-decoration:none;
display:inline-block;
font-weight:bold;
"

>

Complete Trip

</a>



<br/><br/>


<p>
Thank you.
</p>


<p>
NovaRide Team 🚖
</p>


</body>

</html>

`;

}

export function driverArrivedTemplate(
  booking: any
){

return `

<!DOCTYPE html>
<html>

<body>

<h2>
Your Driver Has Arrived 🚕
</h2>


<p>
Hello ${booking.customerName},
</p>


<p>
Your NovaRide driver has arrived at the pickup location.
Please meet your driver at the pickup point.
</p>


<h3>
Driver Details
</h3>


<p>
<strong>Driver:</strong>
${booking.driver?.user?.fullName || "Assigned Driver"}
</p>


<p>
<strong>Vehicle:</strong>
${
  booking.vehicle
    ? [booking.vehicle.make, booking.vehicle.model]
        .filter(Boolean)
        .join(" ")
    : "Not Assigned"
}
</p>


<p>
<strong>Plate Number:</strong>
${booking.vehicle?.plateNumber || "N/A"}
</p>


<h3>
Trip Details
</h3>


<p>
<strong>Booking Reference:</strong>
${booking.bookingReference}
</p>


<p>
<strong>Pickup:</strong>
${booking.pickupAddress}
</p>


<p>
<strong>Destination:</strong>
${booking.destinationAddress}
</p>


<p>
<strong>Pickup Time:</strong>
${new Date(
  booking.pickupDateTime
).toLocaleString("en-CA", {
  dateStyle: "full",
  timeStyle: "short",
  timeZone: "America/Halifax"
})}
</p>


<p>
<strong>Status:</strong>
DRIVER ARRIVED
</p>


<br/>

<p>
We hope you enjoy your trip with NovaRide.
</p>


</body>

</html>

`;

}


export function driverEnRouteTemplate(
  booking: any
){

return `

<!DOCTYPE html>
<html>

<body>

<h2>
Your NovaRide Driver Is On The Way 🚕
</h2>


<p>
Hello ${booking.customerName},
</p>


<p>
Your NovaRide driver has started heading to your pickup location.
</p>


<h3>
Driver Details
</h3>


<p>
<strong>Driver:</strong>
${booking.driver?.user?.fullName || "Assigned Driver"}
</p>


<p>
<strong>Vehicle:</strong>
${
  booking.vehicle
    ? [
        booking.vehicle.make,
        booking.vehicle.model
      ]
      .filter(Boolean)
      .join(" ")
    : "Not Assigned"
}
</p>


<p>
<strong>Plate Number:</strong>
${booking.vehicle?.plateNumber || "N/A"}
</p>


<h3>
Trip Details
</h3>


<p>
<strong>Booking Reference:</strong>
${booking.bookingReference}
</p>


<p>
<strong>Pickup:</strong>
${booking.pickupAddress}
</p>


<p>
<strong>Destination:</strong>
${booking.destinationAddress}
</p>


<p>
<strong>Pickup Time:</strong>
${
  new Date(
    booking.pickupDateTime
  ).toLocaleString("en-CA", {
    dateStyle:"full",
    timeStyle:"short",
    timeZone:"America/Halifax"
  })
}
</p>


<p>
<strong>Status:</strong>
DRIVER EN ROUTE
</p>


<br/>


<p>
Your driver is on the way. Please be ready at your pickup location.
</p>


<p>
Thank you for choosing NovaRide.
</p>


</body>

</html>

`;

}


export function passengerPickedUpTemplate(
  booking:any
){

return `

<!DOCTYPE html>
<html>

<body>

<h2>
Your NovaRide Trip Has Started 🚕
</h2>


<p>
Hello ${booking.customerName},
</p>


<p>
Your driver has picked you up successfully.
Your trip is now in progress.
</p>


<h3>
Trip Details
</h3>


<p>
<strong>Booking Reference:</strong>
${booking.bookingReference}
</p>


<p>
<strong>Driver:</strong>
${booking.driver?.user?.fullName || "Assigned Driver"}
</p>


<p>
<strong>Vehicle:</strong>
${
  booking.vehicle
    ? [
        booking.vehicle.make,
        booking.vehicle.model
      ]
      .filter(Boolean)
      .join(" ")
    : "Not Assigned"
}
</p>


<p>
<strong>Plate Number:</strong>
${booking.vehicle?.plateNumber || "N/A"}
</p>


<p>
<strong>Pickup:</strong>
${booking.pickupAddress}
</p>


<p>
<strong>Destination:</strong>
${booking.destinationAddress}
</p>


<p>
<strong>Picked Up At:</strong>
${
  new Date(
    booking.pickedUpAt
  ).toLocaleString("en-CA", {

    dateStyle:"full",

    timeStyle:"short",

    timeZone:"America/Halifax"

  })
}
</p>


<p>
<strong>Status:</strong>
PASSENGER PICKED UP
</p>


<br/>


<p>
Thank you for choosing NovaRide. Enjoy your ride!
</p>


</body>

</html>

`;

}

export function bookingCompletedTemplate(
  booking:any
){

return `

<!DOCTYPE html>
<html>

<body>

<h2>
Your NovaRide Trip Is Complete ✅
</h2>


<p>
Hello ${booking.customerName},
</p>


<p>
Thank you for riding with NovaRide.
Your trip has been completed successfully.
</p>


<h3>
Trip Summary
</h3>


<p>
<strong>Booking Reference:</strong>
${booking.bookingReference}
</p>


<p>
<strong>Driver:</strong>
${booking.driver?.user?.fullName || "Assigned Driver"}
</p>


<p>
<strong>Vehicle:</strong>
${
  booking.vehicle
    ? [
        booking.vehicle.make,
        booking.vehicle.model
      ]
      .filter(Boolean)
      .join(" ")
    : "N/A"
}
</p>


<p>
<strong>Plate Number:</strong>
${booking.vehicle?.plateNumber || "N/A"}
</p>


<p>
<strong>Pickup:</strong>
${booking.pickupAddress}
</p>


<p>
<strong>Destination:</strong>
${booking.destinationAddress}
</p>


<strong>Completed At:</strong>
${
  booking.completedAt
    ? new Date(
        booking.completedAt
      ).toLocaleString("en-CA", {

        dateStyle:"full",

        timeStyle:"short",

        timeZone:"America/Halifax"

      })
    : "N/A"
}


<p>
<strong>Fare:</strong>
${booking.estimatedFare} CAD
</p>


<p>
<strong>Status:</strong>
COMPLETED
</p>


<br/>


<p>
We hope you enjoyed your ride.
We look forward to serving you again.
</p>


<p>
Thank you for choosing NovaRide.
</p>


</body>

</html>

`;

}

export function adminNewBookingTemplate(
  booking: any
){

return `

<!DOCTYPE html>
<html>

<body style="font-family:Arial,sans-serif;">

<h2>
🚖 New Booking Received
</h2>

<p>
A new booking has been submitted and is waiting for approval.
</p>

<hr/>

<h3>Customer</h3>

<p>
<strong>Name:</strong>
${booking.customerName}
</p>

<p>
<strong>Email:</strong>
${booking.customerEmail}
</p>

<p>
<strong>Phone:</strong>
${booking.customerPhone}
</p>

<hr/>

<h3>Trip</h3>

<p>
<strong>Booking Reference:</strong>
${booking.bookingReference}
</p>

<p>
<strong>Pickup:</strong>
${booking.pickupAddress}
</p>

<p>
<strong>Destination:</strong>
${booking.destinationAddress}
</p>

<p>
<strong>Pickup Time:</strong>
${new Date(
booking.pickupDateTime
).toLocaleString("en-CA",{

dateStyle:"full",

timeStyle:"short",

timeZone:"America/Halifax"

})}
</p>

<p>
<strong>Passengers:</strong>
${booking.passengers}
</p>

<p>
<strong>Luggage:</strong>
${booking.luggage ?? 0}
</p>

<p>
<strong>Flight Number:</strong>
${booking.flightNumber || "N/A"}
</p>

<p>
<strong>Payment:</strong>
${booking.paymentOption}
</p>

<p>
<strong>Estimated Fare:</strong>
$${booking.estimatedFare} CAD
</p>

<hr/>

<p>

Please log in to the NovaRide Dispatcher Dashboard
to approve and assign this booking.

</p>

</body>

</html>

`;

}