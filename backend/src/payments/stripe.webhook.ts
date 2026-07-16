import { Request, Response } from "express";
import Stripe from "stripe";

import stripe from "./stripe.service";

import {
  handleStripePaymentSucceeded,
  handleStripePaymentFailed
} from "./payment.service";


const webhookSecret =
  process.env.STRIPE_WEBHOOK_SECRET!;



export async function stripeWebhookHandler(
  req: Request,
  res: Response
) {

  const signature =
    req.headers["stripe-signature"] as string;


  let event: Stripe.Event;


  try {

    event =
      stripe.webhooks.constructEvent(
        req.body,
        signature,
        webhookSecret
      );


  } catch(err:any){

    return res.status(400).send(
      `Webhook Error: ${err.message}`
    );

  }



  switch(event.type){


    case "checkout.session.completed":


      const session =
        event.data.object as Stripe.Checkout.Session;



      await handleStripePaymentSucceeded(
        session
      );



      console.log(
        `✅ Payment completed for booking ${session.metadata?.bookingId}`
      );


      break;




    case "checkout.session.async_payment_failed":


      const failedSession =
        event.data.object as Stripe.Checkout.Session;



      await handleStripePaymentFailed(
        failedSession
      );



      console.log(
        `❌ Payment failed for booking ${failedSession.metadata?.bookingId}`
      );


      break;



  }



  res.json({

    received:true

  });

}