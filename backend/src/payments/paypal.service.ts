import paypal from "@paypal/checkout-server-sdk";
import paypalClient from "./paypal.service";
import prisma from "../prisma/client";


const environment =
  new paypal.core.SandboxEnvironment(
    process.env.PAYPAL_CLIENT_ID!,
    process.env.PAYPAL_CLIENT_SECRET!
  );


const client =
  new paypal.core.PayPalHttpClient(
    environment
  );


export async function capturePayPalOrderService(
  orderId: string
) {

  // 1. Get order details first
  const getRequest =
    new paypal.orders.OrdersGetRequest(orderId);


  const orderDetails =
    await paypalClient.execute(
      getRequest
    );


  const bookingId =
    orderDetails.result
      .purchase_units[0]
      .custom_id;


  if(!bookingId){
    throw new Error(
      "Booking ID missing from PayPal order"
    );
  }


  // 2. Capture payment
  const captureRequest =
    new paypal.orders.OrdersCaptureRequest(
      orderId
    );


  captureRequest.requestBody(
    {} as any
  );


  const capture =
    await paypalClient.execute(
      captureRequest
    );


  return {
    capture: capture.result,
    bookingId
  };

}

export async function createPayPalOrderService(
  bookingId:string
){

  const booking =
    await prisma.booking.findUnique({

      where:{
        id:bookingId
      }

    });


  if(!booking){

    throw new Error(
      "Booking not found"
    );

  }

  if (
  booking.bookingStatus !== "APPROVED"
    ) {
      throw new Error(
        "Booking must be approved before payment"
      );
    }


  if(
    booking.paymentOption !== "ONLINE"
  ){

    throw new Error(
      "Only online bookings can use PayPal"
    );

  }

  const existingPayment =
  await prisma.payment.findUnique({
    where:{
      bookingId
    }
  });


  if(!existingPayment){

    await prisma.payment.create({

      data:{

        bookingId,

        provider:"PAYPAL",

        amount:
          booking.estimatedFare,

        currency:"CAD",

        status:"PENDING"

      }

    });

}


  const request =
  new paypal.orders.OrdersCreateRequest();

request.prefer(
  "return=representation"
);

request.requestBody({
  intent: "CAPTURE",

  purchase_units: [
    {
      amount: {
        currency_code: "CAD",
        value: booking.estimatedFare.toFixed(2)
      },

      custom_id: booking.id
    }
  ],

application_context: {
  return_url:
    "http://localhost:5000/api/v1/payments/paypal/success",
  cancel_url: "http://localhost:5000/api/v1/payments/paypal/cancel",
}
});

  const order =
    await paypalClient.execute(
      request
    );


  return order.result;

}

export default client;