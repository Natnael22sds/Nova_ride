import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";

import api from "../api/axios";

const bookingSchema = z.object({
  customerName: z.string().min(2, "Name must be at least 2 characters"),
  customerEmail: z.string().email("Invalid email address"),
  customerPhone: z.string().min(5, "Phone number is required"),
  pickupDateTime: z.string().min(1, "Pickup date and time is required"),
  passengers: z.coerce.number().min(1, "At least one passenger required"),
  luggage: z.coerce.number().min(0).optional(),
  flightNumber: z.string().optional(),
  notes: z.string().optional(),
  preferredVehicleType: z.enum(["SEDAN", "SUV", "HIGHLANDER", "VAN"]),
  paymentOption: z.enum(["PAY_IN_CAR", "CARD", "PAYPAL"]),
  pickupAddress: z.string().min(1, "Pickup address is required"),
  destinationAddress: z.string().min(1, "Destination address is required"),
});

type BookingForm = z.input<typeof bookingSchema>;
type BookingData = z.output<typeof bookingSchema>;

export default function Booking() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<BookingForm, any, BookingData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      paymentOption: "PAY_IN_CAR",
      preferredVehicleType: "SEDAN",
      pickupAddress: "",
      destinationAddress: "",
    },
  });

  // Watch payment option for styling
  const selectedPayment = watch("paymentOption");
  const pickupAddress = watch("pickupAddress");
  const destinationAddress = watch("destinationAddress");

  const [isLoading, setIsLoading] = useState(false);

  const submit = async (data: BookingData) => {
    try {
      setIsLoading(true);

      const payload = {
        ...data,
        pickupLatitude: null,
        pickupLongitude: null,
        destinationLatitude: null,
        destinationLongitude: null,
        pickupPlaceId: null,
        destinationPlaceId: null,
      };

      const response = await api.post("/bookings", payload);
      navigate(`/booking-success/${response.data.data.id}`);
    } catch (error: any) {
      console.error("Booking Error:", error);
      alert(error.response?.data?.message ?? "Booking failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl border border-gray-100/50 p-6 sm:p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-blue-50/80 backdrop-blur-sm border border-blue-200/50 rounded-full px-4 py-1.5 mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-blue-700">Book Your Ride</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
            Book Your NovaRide
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            Enter your route details and book your ride in minutes
          </p>
        </div>

        {/* Route Selection */}
        <div className="mb-8 p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-100">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
            Enter Your Route
          </h2>

          <div className="space-y-4">
            {/* Pickup Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Pickup Address *
              </label>
              <input
                type="text"
                placeholder="Enter pickup address"
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
                {...register("pickupAddress")}
              />
              {errors.pickupAddress && (
                <p className="text-sm text-red-500 mt-1">{errors.pickupAddress.message}</p>
              )}
            </div>

            {/* Destination Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Destination Address *
              </label>
              <input
                type="text"
                placeholder="Enter destination address"
                className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
                {...register("destinationAddress")}
              />
              {errors.destinationAddress && (
                <p className="text-sm text-red-500 mt-1">{errors.destinationAddress.message}</p>
              )}
            </div>
          </div>

          {/* Route Preview */}
          {pickupAddress && destinationAddress && (
            <div className="mt-5 rounded-xl border border-green-200 bg-green-50 p-4 animate-fade-in">
              <div className="space-y-2 text-sm">
                <div>
                  🟢 <span className="text-gray-600">From:</span>
                  <span className="ml-1 font-semibold">{pickupAddress}</span>
                </div>
                <div>
                  🔴 <span className="text-gray-600">To:</span>
                  <span className="ml-1 font-semibold">{destinationAddress}</span>
                </div>
              </div>
              <p className="mt-3 font-medium text-green-600">✓ Route ready for booking</p>
            </div>
          )}
        </div>

        {/* Booking Form */}
        <form onSubmit={handleSubmit(submit)} className="space-y-6">
          {/* Personal Information */}
          <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
              Personal Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Name */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name *
                </label>
                <input
                  placeholder="Enter your full name"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
                  {...register("customerName")}
                />
                {errors.customerName && (
                  <p className="text-sm text-red-500 mt-1">{errors.customerName.message}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email *
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
                  {...register("customerEmail")}
                />
                {errors.customerEmail && (
                  <p className="text-sm text-red-500 mt-1">{errors.customerEmail.message}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone *
                </label>
                <input
                  placeholder="Enter phone number"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
                  {...register("customerPhone")}
                />
                {errors.customerPhone && (
                  <p className="text-sm text-red-500 mt-1">{errors.customerPhone.message}</p>
                )}
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Pickup Date & Time *
                </label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
                  {...register("pickupDateTime")}
                />
                {errors.pickupDateTime && (
                  <p className="text-sm text-red-500 mt-1">{errors.pickupDateTime.message}</p>
                )}
              </div>

              {/* Passengers */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Passengers *
                </label>
                <input
                  type="number"
                  min="1"
                  placeholder="Number of passengers"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
                  {...register("passengers")}
                />
                {errors.passengers && (
                  <p className="text-sm text-red-500 mt-1">{errors.passengers.message}</p>
                )}
              </div>

              {/* Luggage */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Luggage
                </label>
                <input
                  type="number"
                  min="0"
                  placeholder="Number of luggage"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
                  {...register("luggage")}
                />
                {errors.luggage && (
                  <p className="text-sm text-red-500 mt-1">{errors.luggage.message}</p>
                )}
              </div>

              {/* Flight */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Flight Number
                </label>
                <input
                  placeholder="Example: AC123"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
                  {...register("flightNumber")}
                />
              </div>

              {/* Notes */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Notes
                </label>
                <textarea
                  placeholder="Special requests"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition min-h-[100px]"
                  {...register("notes")}
                />
              </div>

              {/* Vehicle */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred Vehicle
                </label>
                <select
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition"
                  {...register("preferredVehicleType")}
                >
                  <option value="SEDAN">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="HIGHLANDER">Highlander</option>
                  <option value="VAN">Van</option>
                </select>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="p-4 sm:p-6 bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-xl border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1 h-5 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
              Payment Method
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Pay in Car */}
              <label
                className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all ${
                  selectedPayment === "PAY_IN_CAR"
                    ? "border-blue-600 bg-blue-50 shadow-md"
                    : "border-gray-200 bg-white hover:border-blue-300"
                }`}
              >
                <input
                  type="radio"
                  value="PAY_IN_CAR"
                  {...register("paymentOption")}
                  className="absolute opacity-0"
                />
                <div className="flex flex-col items-center text-center">
                  <div className="text-3xl mb-2">💵</div>
                  <div className="font-semibold text-gray-800">Pay in Car</div>
                  <p className="text-xs text-gray-500 mt-1">Cash or card on arrival</p>
                  {selectedPayment === "PAY_IN_CAR" && (
                    <div className="mt-2 text-blue-600 text-xs font-medium">✓ Selected</div>
                  )}
                </div>
              </label>

              {/* Card */}
              <label
                className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all ${
                  selectedPayment === "CARD"
                    ? "border-blue-600 bg-blue-50 shadow-md"
                    : "border-gray-200 bg-white hover:border-blue-300"
                }`}
              >
                <input
                  type="radio"
                  value="CARD"
                  {...register("paymentOption")}
                  className="absolute opacity-0"
                />
                <div className="flex flex-col items-center text-center">
                  <div className="text-3xl mb-2">💳</div>
                  <div className="font-semibold text-gray-800">Card Payment</div>
                  <p className="text-xs text-gray-500 mt-1">Visa, Mastercard, Apple Pay</p>
                  {selectedPayment === "CARD" && (
                    <div className="mt-2 text-blue-600 text-xs font-medium">✓ Selected</div>
                  )}
                </div>
              </label>

              {/* PayPal */}
              <label
                className={`relative border-2 rounded-xl p-4 cursor-pointer transition-all ${
                  selectedPayment === "PAYPAL"
                    ? "border-blue-600 bg-blue-50 shadow-md"
                    : "border-gray-200 bg-white hover:border-blue-300"
                }`}
              >
                <input
                  type="radio"
                  value="PAYPAL"
                  {...register("paymentOption")}
                  className="absolute opacity-0"
                />
                <div className="flex flex-col items-center text-center">
                  <div className="text-3xl mb-2">🅿️</div>
                  <div className="font-semibold text-gray-800">PayPal</div>
                  <p className="text-xs text-gray-500 mt-1">Secure online payment</p>
                  {selectedPayment === "PAYPAL" && (
                    <div className="mt-2 text-blue-600 text-xs font-medium">✓ Selected</div>
                  )}
                </div>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={!pickupAddress || !destinationAddress || isLoading}
            className={`
              w-full px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all
              ${
                pickupAddress && destinationAddress && !isLoading
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]"
                  : "bg-gray-300 cursor-not-allowed"
              }
            `}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
                  <circle
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    className="opacity-25"
                  />
                  <path
                    fill="currentColor"
                    className="opacity-75"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Processing...
              </div>
            ) : (
              "Confirm Booking"
            )}
          </button>
        </form>
      </div>

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}