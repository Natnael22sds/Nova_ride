import paypal from "@paypal/checkout-server-sdk";
import prisma from "../prisma/client";
import { sendPaymentSuccessfulNotification } from "../notifications/notification.service";


const environment =
  new paypal.core.SandboxEnvironment(
    process.env.PAYPAL_CLIENT_ID!,
    process.env.PAYPAL_CLIENT_SECRET!
  );



const paypalClient =
  new paypal.core.PayPalHttpClient(
    environment
  );





export async function createPayPalOrderService(
  bookingId: string
) {

  const booking =
    await prisma.booking.findUnique({

      where: {
        id: bookingId
      }

    });



  if (!booking) {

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



  if (
    booking.paymentOption !== "PAYPAL"
  ) {

    throw new Error(
      "This booking is not using PayPal."
    );

  }



  if (
    booking.paymentStatus === "PAID"
  ) {

    throw new Error(
      "This booking has already been paid."
    );

  }



  // Dispatcher approved fare check
  if (
    booking.approvedFare === null
  ) {

    throw new Error(
      "Booking fare has not been approved yet."
    );

  }



  const existingPayment =
    await prisma.payment.findUnique({

      where: {
        bookingId
      }

    });



  if (!existingPayment) {

    await prisma.payment.create({

      data: {

        bookingId,

        provider: "PAYPAL",

        amount:
          booking.approvedFare,

        currency: "CAD",

        status: "PENDING"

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

        reference_id:
          booking.bookingReference,


        custom_id:
          booking.id,


        description:
          `NovaRide Booking ${booking.bookingReference}`,



        amount: {

          currency_code: "CAD",


          value:
            booking.approvedFare.toFixed(2)

        }

      }

    ],



    application_context: {

      brand_name:
        "NovaRide",


      landing_page:
        "LOGIN",


      user_action:
        "PAY_NOW",


      shipping_preference:
        "NO_SHIPPING",



      return_url:
        `${process.env.FRONTEND_URL}/payment-success`,



      cancel_url:
        `${process.env.FRONTEND_URL}/payment-cancel`

    }

  });



  const order =
    await paypalClient.execute(
      request
    );



  return order.result;

}







export async function capturePayPalOrderService(
  orderId: string
) {


  // 1. Get PayPal order details

  const getRequest =
    new paypal.orders.OrdersGetRequest(
      orderId
    );


  const orderDetails =
    await paypalClient.execute(
      getRequest
    );


  const paypalOrder =
    orderDetails.result;



  const bookingId =
    paypalOrder
      .purchase_units?.[0]
      ?.custom_id;



  if(!bookingId){

    throw new Error(
      "Booking ID missing from PayPal order"
    );

  }



  // 2. Check existing payment before capture

  const existingPayment =
    await prisma.payment.findUnique({

      where:{
        bookingId
      }

    });



  if(!existingPayment){

    throw new Error(
      "Payment record not found"
    );

  }



  // Prevent duplicate capture attempts

  if(
    existingPayment.status === "PAID"
  ){

    return {

      message:
        "Payment already completed",

      payment:
        existingPayment

    };

  }




  // 3. Capture PayPal order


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



  const captureData =
    capture.result;



  console.log(
    "PayPal Capture:",
    JSON.stringify(
      captureData,
      null,
      2
    )
  );




  if(
    captureData.status !== "COMPLETED"
  ){

    throw new Error(
      `PayPal payment not completed. Status: ${captureData.status}`
    );

  }




  // 4. Extract transaction ID


  const captureObject =
    captureData
      .purchase_units?.[0]
      ?.payments
      ?.captures?.[0];



  const transactionId =
    captureObject?.id;



  if(!transactionId){

    throw new Error(
      "PayPal transaction ID not found"
    );

  }




  // 5. Update database safely


  const result =
    await prisma.$transaction(
      async(tx)=>{


        const payment =
          await tx.payment.findUnique({

            where:{
              bookingId
            },

            include:{
              booking:true
            }

          });



        if(!payment){

          throw new Error(
            "Payment record not found"
          );

        }




        // Double protection

        if(
          payment.status === "PAID"
        ){

          return payment;

        }




        const updatedPayment =
          await tx.payment.update({

            where:{
              bookingId
            },


            data:{

              status:
                "PAID",


              transactionId,


              paidAt:
                new Date()

            },


            include:{
              booking:true
            }

          });




        await tx.booking.update({

          where:{
            id:bookingId
          },


          data:{

            paymentStatus:
              "PAID"

          }

        });



        return updatedPayment;


      });



  // 6. Send payment confirmation email


  try {


    await sendPaymentSuccessfulNotification(
      result.booking,
      result
    );


  } catch(error){


    console.error(
      "Payment confirmation email failed:",
      error
    );


  }




  return {

    capture:
      captureData,


    payment:
      result

  };


}





export default paypalClient;