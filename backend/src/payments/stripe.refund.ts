import stripe from "./stripe.service";


export async function refundStripePayment(
  transactionId: string
){

  if(!transactionId){

    throw new Error(
      "Stripe transaction ID missing"
    );

  }



  try {


    const refund =
      await stripe.refunds.create({

        payment_intent:
          transactionId

      });



    return refund;



  } catch(error:any){


    console.error(
      "Stripe refund error:",
      error
    );


    throw new Error(
      error.message ||
      "Stripe refund failed"
    );


  }


}