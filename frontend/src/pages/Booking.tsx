import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { X, MapPin, Users, Calendar, Plane, Shield } from "lucide-react";
import FlatRatesDropdown from "../components/FlatRatesDropdown";

import api from "../api/axios";
import CustomBookingCard from "../components/CustomBookingCard";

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
  paymentOption: z.enum(["PAY_IN_CAR", "CARD"]),
  pickupAddress: z.string().min(1, "Pickup address is required"),
  destinationAddress: z.string().min(1, "Destination address is required"),
});

type BookingForm = z.input<typeof bookingSchema>;
type BookingData = z.output<typeof bookingSchema>;

export default function Booking() {
  const navigate = useNavigate();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<BookingData | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    getValues,
    trigger,
  } = useForm<BookingForm, any, BookingData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      paymentOption: "PAY_IN_CAR",
      preferredVehicleType: "SEDAN",
      pickupAddress: "",
      destinationAddress: "",
      passengers: 1,
      luggage: 0,
    },
  });

  // Watch values for display
  const pickupAddress = watch("pickupAddress");
  const destinationAddress = watch("destinationAddress");

  // Handle next button click - show payment modal
  const handleNextClick = async () => {
    // Trigger validation for all fields
    const isValid = await trigger();
    
    if (!isValid) {
      return;
    }

    // Get all form values
    const formValues = getValues();
    
    // Check if required fields are filled
    if (!formValues.pickupAddress || !formValues.destinationAddress) {
      return;
    }

    // Store the current form data and show modal
    setFormData(formValues as BookingData);
    setShowPaymentModal(true);
  };

  // Handle payment selection and final booking
  const handlePaymentSelect = (paymentMethod: "PAY_IN_CAR" | "CARD") => {
    if (formData) {
      // Ensure passengers and luggage are numbers before submitting
      const submitData = {
        ...formData,
        passengers: Number(formData.passengers),
        luggage: formData.luggage ? Number(formData.luggage) : 0,
        paymentOption: paymentMethod,
      };
      submitBooking(submitData);
    }
  };

  const submitBooking = async (data: BookingData) => {
    try {
      setIsLoading(true);
      setShowPaymentModal(false);

      // Ensure all number fields are properly converted
      const payload = {
        ...data,
        passengers: Number(data.passengers),
        luggage: data.luggage ? Number(data.luggage) : 0,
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

  // This function is kept for the form's onSubmit handler but is not used directly
  // since we're using the Next button flow instead
  const handleFormSubmit = () => {
    // Form submission is handled by the Next button flow
    // This function exists to satisfy the form's onSubmit prop
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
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
        <FlatRatesDropdown />
        <CustomBookingCard />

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
        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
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
            </div>
          </div>

          {/* Next Button */}
          <button
            type="button"
            onClick={handleNextClick}
            disabled={!pickupAddress || !destinationAddress || isLoading}
            className={`
              w-full px-8 py-4 rounded-xl text-white font-semibold text-lg transition-all
              flex items-center justify-center gap-2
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
              <>
                Continue to Payment
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Payment Modal */}
      {showPaymentModal && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setShowPaymentModal(false);
            }
          }}
        >
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full p-6 sm:p-8 relative overflow-hidden">
            {/* Close Button */}
            <button
              onClick={() => setShowPaymentModal(false)}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors z-10"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>

            {/* Modal Header */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Choose Payment Method</h2>
              <p className="text-sm text-gray-500 mt-1">Select how you'd like to pay for your ride</p>
            </div>

            {/* Trip Summary */}
            {formData && (
              <div className="mb-6 p-4 bg-gray-50 rounded-xl border border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <Shield className="w-4 h-4 text-blue-500" />
                  <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Trip Summary</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">
                      <span className="font-medium">From:</span> {formData.pickupAddress}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">
                      <span className="font-medium">To:</span> {formData.destinationAddress}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Users className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">
                      <span className="font-medium">Passengers:</span> {Number(formData.passengers)}
                      {formData.luggage && Number(formData.luggage) > 0 && ` • Luggage: ${Number(formData.luggage)}`}
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Calendar className="w-4 h-4 text-purple-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600">
                      <span className="font-medium">Pickup:</span> {formatDate(formData.pickupDateTime)}
                    </span>
                  </div>
                  {formData.flightNumber && (
                    <div className="flex items-start gap-2">
                      <Plane className="w-4 h-4 text-indigo-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">
                        <span className="font-medium">Flight:</span> {formData.flightNumber}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Payment Options */}
            <div className="space-y-3">
              {/* Pay in Car */}
              <button
                onClick={() => handlePaymentSelect("PAY_IN_CAR")}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl hover:border-blue-500 hover:bg-blue-50/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl">💵</div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-gray-800">Pay in Car</div>
                    <div className="text-xs text-gray-500">Cash or card on arrival</div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </button>

              {/* Card Payment */}
              <button
                onClick={() => handlePaymentSelect("CARD")}
                className="w-full p-4 border-2 border-gray-200 rounded-2xl hover:border-blue-500 hover:bg-blue-50/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl">💳</div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-gray-800">Card Payment</div>
                    <div className="text-xs text-gray-500">Visa, Mastercard, Apple Pay</div>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </button>
            </div>

            {/* Cancel Button */}
            <button
              onClick={() => setShowPaymentModal(false)}
              className="w-full mt-4 py-3 text-gray-500 hover:text-gray-700 font-medium text-sm transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 flex flex-col items-center shadow-2xl">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-700 font-medium">Processing your booking...</p>
            <p className="text-sm text-gray-400">Please wait</p>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }

        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }

        .animate-spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </div>
  );
}