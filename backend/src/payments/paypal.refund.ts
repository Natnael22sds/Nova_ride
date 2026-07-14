import paypal from "@paypal/checkout-server-sdk";
import paypalClient from "./paypal.service";

export async function refundPayPalPayment(
  captureId: string,
  amount: number
) {

  const request =
    new paypal.payments.CapturesRefundRequest(
      captureId
    );

  request.requestBody({

    amount: {
      currency_code: "CAD",
      value: amount.toFixed(2)
    },

    invoice_id: `REFUND-${Date.now()}`,

    note_to_payer:
      "NovaRide booking refund"

  });

  const refund =
    await paypalClient.execute(
      request
    );

  return refund.result;

}