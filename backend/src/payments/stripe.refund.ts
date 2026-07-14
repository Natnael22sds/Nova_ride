import stripe from "./stripe.service";


export async function refundStripePayment(
  transactionId: string
) {

  const refund =
    await stripe.refunds.create({

      payment_intent:
        transactionId

    });


  return refund;

}