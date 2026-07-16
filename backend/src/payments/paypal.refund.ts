import paypal from "@paypal/checkout-server-sdk";
import paypalClient from "./paypal.service";


export async function refundPayPalPayment(
  captureId: string,
  amount: number
){


  if(!captureId){

    throw new Error(
      "PayPal capture ID missing"
    );

  }



  try {


    const request =
      new paypal.payments.CapturesRefundRequest(
        captureId
      );



    request.requestBody({


      amount: {

        currency_code:
          "CAD",

        value:
          amount.toFixed(2)

      },


      invoice_id:
        `REFUND-${Date.now()}`,


      note_to_payer:
        "Your NovaRide booking has been refunded."


    });





    const refund =
      await paypalClient.execute(
        request
      );





    const refundData =
      refund.result;





    if(
      refundData.status !== "COMPLETED" &&
      refundData.status !== "PENDING"
    ){

      throw new Error(
        `PayPal refund failed. Status: ${refundData.status}`
      );

    }




    return refundData;




  } catch(error:any){


    console.error(
      "PayPal refund error:",
      error
    );


    throw new Error(
      error.message ||
      "PayPal refund failed"
    );


  }


}