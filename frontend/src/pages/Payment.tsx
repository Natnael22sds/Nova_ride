import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const API_URL =
  import.meta.env.VITE_API_URL;

export default function Payment() {

  const { bookingId } =
    useParams<{ bookingId: string }>();

  const [booking, setBooking] =
    useState<any>(null);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [tipAmount, setTipAmount] =
    useState(0);

  const [customTip, setCustomTip] =
    useState("");

  const [selectedTip, setSelectedTip] =
    useState<string>("0");


  useEffect(() => {

    async function loadBooking() {

      try {

        if (!bookingId) {
          throw new Error(
            "Booking ID is missing."
          );
        }


        /*
         * IMPORTANT:
         * This endpoint needs to be publicly
         * accessible because the customer does
         * not have an account.
         *
         * We will create this endpoint on the
         * backend next.
         */

        const response =
          await fetch(
            `${API_URL}/api/v1/payments/checkout/${bookingId}`
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message ||
            "Unable to load booking."
          );

        }


        setBooking(
          data.data
        );


      } catch (err: any) {

        setError(
          err.message ||
          "Unable to load payment."
        );

      } finally {

        setLoading(false);

      }

    }


    loadBooking();

  }, [bookingId]);


  function selectTip(
    percentage: number
  ) {

    const fare =
      Number(booking?.approvedFare || 0);

    const tip =
      Math.round(
        fare * percentage / 100 * 100
      ) / 100;


    setTipAmount(tip);

    setSelectedTip(
      `${percentage}%`
    );

    setCustomTip("");

  }


  function selectNoTip() {

    setTipAmount(0);

    setSelectedTip("0");

    setCustomTip("");

  }


  function handleCustomTip(
    value: string
  ) {

    setCustomTip(value);

    setSelectedTip("custom");


    const amount =
      Number(value);


    if (
      Number.isFinite(amount) &&
      amount >= 0
    ) {

      setTipAmount(
        Math.round(amount * 100) / 100
      );

    } else {

      setTipAmount(0);

    }

  }


  async function continueToPayment() {

    try {

      setError("");


      if (!bookingId) {

        throw new Error(
          "Booking ID is missing."
        );

      }


      const response =
        await fetch(
          `${API_URL}/api/v1/payments/stripe/checkout/${bookingId}`,
          {

            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({

              bookingId,

              tipAmount

            })

          }
        );


      const data =
        await response.json();


      if (!response.ok) {

        throw new Error(
          data.message ||
          "Unable to start payment."
        );

      }


      if (
        data.data?.paymentUrl
      ) {

        window.location.href =
          data.data.paymentUrl;

        return;

      }


      throw new Error(
        "Stripe payment link was not returned."
      );


    } catch (err: any) {

      setError(
        err.message ||
        "Unable to start payment."
      );

    }

  }


  if (loading) {

    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        }}
      >
        Loading payment...
      </div>
    );

  }


  if (error && !booking) {

    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "24px"
        }}
      >

        <div
          style={{
            maxWidth: "500px",
            textAlign: "center"
          }}
        >

          <h2>
            Payment Unavailable
          </h2>

          <p>
            {error}
          </p>

        </div>

      </div>
    );

  }


  const fare =
    Number(
      booking?.approvedFare || 0
    );


  const total =
    Math.round(
      (fare + tipAmount) * 100
    ) / 100;


  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
        padding: "40px 20px",
        fontFamily:
          "Arial, Helvetica, sans-serif"
      }}
    >

      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "#ffffff",
          borderRadius: "16px",
          padding: "36px",
          boxShadow:
            "0 4px 24px rgba(0,0,0,0.08)"
        }}
      >

        <div
          style={{
            textAlign: "center",
            marginBottom: "30px"
          }}
        >

          <h1
            style={{
              margin: "0 0 8px",
              color: "#003087"
            }}
          >
            NovaRide
          </h1>

          <p
            style={{
              margin: 0,
              color: "#64748b"
            }}
          >
            Secure Payment
          </p>

        </div>


        <div
          style={{
            background: "#f8fafc",
            borderRadius: "12px",
            padding: "20px",
            marginBottom: "28px"
          }}
        >

          <p
            style={{
              margin: "0 0 6px",
              fontSize: "12px",
              color: "#94a3b8",
              textTransform: "uppercase"
            }}
          >
            Booking Reference
          </p>

          <strong>
            #{booking.bookingReference}
          </strong>

        </div>


        <h2
          style={{
            fontSize: "20px",
            marginBottom: "8px"
          }}
        >
          Add a tip for your driver
        </h2>

        <p
          style={{
            color: "#64748b",
            marginBottom: "22px"
          }}
        >
          Tipping is completely optional.
        </p>


        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(4, 1fr)",
            gap: "10px",
            marginBottom: "18px"
          }}
        >

          <button
            onClick={selectNoTip}
            style={{
              padding: "14px 8px",
              borderRadius: "8px",
              border:
                selectedTip === "0"
                  ? "2px solid #003087"
                  : "1px solid #dbe2ea",
              background:
                selectedTip === "0"
                  ? "#f0f7ff"
                  : "#ffffff",
              cursor: "pointer"
            }}
          >
            No Tip
          </button>


          <button
            onClick={() =>
              selectTip(10)
            }
            style={{
              padding: "14px 8px",
              borderRadius: "8px",
              border:
                selectedTip === "10%"
                  ? "2px solid #003087"
                  : "1px solid #dbe2ea",
              background:
                selectedTip === "10%"
                  ? "#f0f7ff"
                  : "#ffffff",
              cursor: "pointer"
            }}
          >
            10%
          </button>


          <button
            onClick={() =>
              selectTip(15)
            }
            style={{
              padding: "14px 8px",
              borderRadius: "8px",
              border:
                selectedTip === "15%"
                  ? "2px solid #003087"
                  : "1px solid #dbe2ea",
              background:
                selectedTip === "15%"
                  ? "#f0f7ff"
                  : "#ffffff",
              cursor: "pointer"
            }}
          >
            15%
          </button>


          <button
            onClick={() =>
              selectTip(20)
            }
            style={{
              padding: "14px 8px",
              borderRadius: "8px",
              border:
                selectedTip === "20%"
                  ? "2px solid #003087"
                  : "1px solid #dbe2ea",
              background:
                selectedTip === "20%"
                  ? "#f0f7ff"
                  : "#ffffff",
              cursor: "pointer"
            }}
          >
            20%
          </button>

        </div>


        <div
          style={{
            marginBottom: "28px"
          }}
        >

          <label
            style={{
              display: "block",
              fontSize: "14px",
              fontWeight: 600,
              marginBottom: "8px"
            }}
          >
            Custom Tip
          </label>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              border:
                selectedTip === "custom"
                  ? "2px solid #003087"
                  : "1px solid #dbe2ea",
              borderRadius: "8px",
              padding: "0 14px"
            }}
          >

            <span>
              CA$
            </span>

            <input
              type="number"
              min="0"
              step="0.01"
              value={customTip}
              onChange={(e) =>
                handleCustomTip(
                  e.target.value
                )
              }
              placeholder="0.00"
              style={{
                width: "100%",
                border: "none",
                outline: "none",
                padding: "14px 8px",
                fontSize: "16px"
              }}
            />

          </div>

        </div>


        <div
          style={{
            borderTop:
              "1px solid #e5e7eb",
            paddingTop: "20px",
            marginBottom: "24px"
          }}
        >

          <div
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              marginBottom: "10px"
            }}
          >
            <span>
              Ride Fare
            </span>

            <strong>
              CA${fare.toFixed(2)}
            </strong>

          </div>


          <div
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              marginBottom: "14px"
            }}
          >
            <span>
              Driver Tip
            </span>

            <strong>
              CA${tipAmount.toFixed(2)}
            </strong>

          </div>


          <div
            style={{
              borderTop:
                "1px solid #e5e7eb",
              paddingTop: "14px",
              display: "flex",
              justifyContent:
                "space-between",
              fontSize: "18px"
            }}
          >

            <strong>
              Total
            </strong>

            <strong
              style={{
                color: "#003087"
              }}
            >
              CA${total.toFixed(2)}
            </strong>

          </div>

        </div>


        {error && (
          <p
            style={{
              color: "#dc2626",
              background: "#fef2f2",
              padding: "12px",
              borderRadius: "8px"
            }}
          >
            {error}
          </p>
        )}


        <button
          onClick={continueToPayment}
          style={{
            width: "100%",
            padding: "16px",
            border: "none",
            borderRadius: "8px",
            background: "#003087",
            color: "#ffffff",
            fontSize: "16px",
            fontWeight: 600,
            cursor: "pointer"
          }}
        >
          Continue to Payment →
        </button>


        <p
          style={{
            textAlign: "center",
            color: "#94a3b8",
            fontSize: "12px",
            marginTop: "18px",
            lineHeight: 1.5
          }}
        >
          You will be securely redirected to Stripe
          to complete your payment.
        </p>

      </div>

    </div>

  );

}