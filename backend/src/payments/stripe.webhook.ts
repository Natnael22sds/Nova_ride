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

  } catch (err: any) {

    return res.status(400).send(
      `Webhook Error: ${err.message}`
    );

  }

switch (event.type) {

  case "payment_intent.succeeded":

    const paymentIntent =
      event.data.object as Stripe.PaymentIntent;


    await handleStripePaymentSucceeded(
      paymentIntent
    );


    console.log(
      `✅ Payment confirmed for booking ${paymentIntent.metadata?.bookingId}`
    );


    break;


  case "payment_intent.payment_failed":

    const failedPaymentIntent =
      event.data.object as Stripe.PaymentIntent;


    await handleStripePaymentFailed(
      failedPaymentIntent
    );


    console.log(
      `❌ Payment failed for booking ${failedPaymentIntent.metadata?.bookingId}`
    );


    break;

}
  res.json({
    received: true
  });

}