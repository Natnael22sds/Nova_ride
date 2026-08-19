import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import api from "../api/axios";

interface Booking {
  bookingReference: string;
  customerName: string;
  pickupAddress: string;
  destinationAddress: string;
  pickupDateTime: string;
  passengers: number;
  estimatedFare: number;
  paymentOption: string;
  bookingStatus: string;
}

export default function BookingSuccess() {
  const { id } = useParams();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchBooking() {
      try {
        const response = await api.get(`/bookings/${id}`);
        setBooking(response.data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchBooking();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading your booking...</p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Not Found</h2>
          <p className="text-gray-600">We couldn't find the booking you're looking for.</p>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
    const statusColors: Record<string, string> = {
      'confirmed': 'bg-green-100 text-green-800',
      'pending': 'bg-yellow-100 text-yellow-800',
      'cancelled': 'bg-red-100 text-red-800',
      'completed': 'bg-blue-100 text-blue-800'
    };
    return statusColors[status.toLowerCase()] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Success Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header with gradient */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 px-6 sm:px-8 py-8 sm:py-10">
            <div className="flex items-center space-x-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-full p-2">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-white">Booking Confirmed!</h1>
                <p className="text-green-100 mt-1">Thank you for choosing NovaRide</p>
              </div>
            </div>
          </div>

          {/* Booking Details */}
          <div className="p-6 sm:p-8">
            {/* Reference Number */}
            <div className="bg-gray-50 rounded-xl p-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <span className="text-sm font-medium text-gray-500">Booking Reference</span>
                <span className="text-lg font-bold text-gray-900 font-mono tracking-wider">
                  {booking.bookingReference}
                </span>
              </div>
            </div>

            {/* Route Information */}
            <div className="mb-6">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  <div className="w-0.5 h-12 bg-gray-300 mx-auto my-1"></div>
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                </div>
                <div className="flex-1 space-y-3">
                  <div>
                    <p className="text-sm font-medium text-gray-500">Pickup</p>
                    <p className="text-gray-900 font-medium">{booking.pickupAddress}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-500">Destination</p>
                    <p className="text-gray-900 font-medium">{booking.destinationAddress}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm font-medium text-gray-500 mb-1">Pickup Time</p>
                <p className="text-gray-900 font-medium">
                  {new Date(booking.pickupDateTime).toLocaleString()}
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm font-medium text-gray-500 mb-1">Passengers</p>
                <p className="text-gray-900 font-medium">{booking.passengers} {booking.passengers === 1 ? 'passenger' : 'passengers'}</p>
              </div>
            </div>

            {/* Fare and Payment */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-200">
                <p className="text-sm font-medium text-gray-600 mb-1">Estimated Fare</p>
                <p className="text-2xl font-bold text-green-600">${booking.estimatedFare} CAD</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <p className="text-sm font-medium text-gray-500 mb-1">Payment Method</p>
                <p className="text-gray-900 font-medium capitalize">{booking.paymentOption}</p>
              </div>
            </div>

            {/* Status */}
            <div className="mb-6">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                <span className="text-sm font-medium text-gray-500">Status</span>
                <span className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize ${getStatusColor(booking.bookingStatus)}`}>
                  {booking.bookingStatus}
                </span>
              </div>
            </div>

            {/* Email Notification */}
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <div className="flex items-start space-x-3">
                <svg className="w-5 h-5 text-blue-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
            <p className="text-sm text-gray-700">
              Once your booking is approved, you'll receive an email confirmation with your final fare price.
            </p>
                </div>
              </div>
            </div>
          </div>
        </div>

    {/* Footer Actions */}
<div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
  <Link
    to="/"
    className="px-6 py-3 bg-white text-gray-700 font-medium rounded-xl shadow-md hover:shadow-lg transition-shadow duration-200 flex items-center justify-center gap-2"
  >
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
      />
    </svg>
    Home
  </Link>
</div>
      </div>
    </div>
  );
}