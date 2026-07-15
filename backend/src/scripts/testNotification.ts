import "dotenv/config";

import {
  sendBookingCreatedNotification
} from "../notifications/notification.service";


async function main(){

const booking = {

 customerName:
 "Michael Scott",

 customerEmail:
 "test@example.com",

 bookingReference:
 "NR-20260714-123456",

 pickupAddress:
 "Halifax Airport",

 destinationAddress:
 "Downtown Halifax",

 pickupDateTime:
 "2026-07-20 15:00"

};


await sendBookingCreatedNotification(
 booking
);


console.log(
 "Notification sent successfully"
);

}


main();