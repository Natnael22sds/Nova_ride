import { useState } from "react";
import type { DispatcherBooking } from "../../types/dispatcher";
import AssignBookingModal from "./AssignBookingModal";
import RefundPaymentModal from "./RefundPaymentModal";
import { useNotification } from "../../context/NotificationContext";
import {
  approveBooking,
  markDriverEnRoute,
  markDriverArrived,
  markPassengerPickedUp,
  completeBooking,
  cancelBooking
} from "../../api/booking";

interface Props {
  title: string;
  bookings: DispatcherBooking[];
  drivers?: any[];
  vehicles?: any[];
  reload: () => void;
}

export default function BookingTable({
  title,
  bookings,
  drivers = [],
  vehicles = [],
  reload
}: Props) {  
  const [approveBookingData, setApproveBookingData] = useState<DispatcherBooking | null>(null);
  const [approvedFare, setApprovedFare] = useState("");
  const { showSuccess, showError } = useNotification();
  const [selectedBooking, setSelectedBooking] = useState<DispatcherBooking | null>(null);
  const [refundBooking, setRefundBooking] = useState<DispatcherBooking | null>(null);
  const [cancelBookingData, setCancelBookingData] =
  useState<DispatcherBooking | null>(null);

const [cancellationReason, setCancellationReason] = useState("");
async function handleApprove() {
  if (!approveBookingData) return;

  const fare = Number(approvedFare);

  if (!fare || fare <= 0) {
    showError("Please enter a valid approved fare");
    return;
  }

  try {
    await approveBooking(
      approveBookingData.id,
      fare
    );

    showSuccess("Booking approved successfully");

    setApproveBookingData(null);
    setApprovedFare("");

    reload();

  } catch (error: any) {
    console.error(error);
    showError(
      error.response?.data?.message || "Approval failed"
    );
  }
}


  async function updateTripStatus(
    action: Function,
    bookingId: string,
    message: string
  ) {
    try {
      await action(bookingId);
      showSuccess(message);
      reload();
    } catch (error: any) {
      console.error(error);
      showError(error.response?.data?.message || "Action failed");
    }
  }

  async function handleComplete(bookingId: string) {
  const confirmed = window.confirm("Mark this booking as completed?");
  if (!confirmed) return;

  try {
    await completeBooking(bookingId);
    showSuccess("Booking completed successfully");
    reload();
  } catch (error: any) {
    console.error(error);
    showError(error.response?.data?.message || "Failed to complete booking");
  }
}

async function handleCancel() {
  if (!cancelBookingData) return;

  const reason = cancellationReason.trim();

  if (!reason) {
    showError("Please enter a cancellation reason");
    return;
  }

  try {
    await cancelBooking(cancelBookingData.id, reason);

    showSuccess("Booking cancelled successfully");

    setCancelBookingData(null);
    setCancellationReason("");

    reload();
  } catch (error: any) {
    console.error(error);

    showError(
      error.response?.data?.message || "Cancellation failed"
    );
  }
}

  function bookingStatusBadge(status: string) {
    const statusConfig: Record<string, { bg: string; text: string; dot: string }> = {
      PENDING: { bg: "bg-yellow-50", text: "text-yellow-700", dot: "bg-yellow-400" },
      APPROVED: { bg: "bg-blue-50", text: "text-blue-700", dot: "bg-blue-400" },
      DRIVER_ASSIGNED: { bg: "bg-indigo-50", text: "text-indigo-700", dot: "bg-indigo-400" },
      DRIVER_EN_ROUTE: { bg: "bg-orange-50", text: "text-orange-700", dot: "bg-orange-400" },
      DRIVER_ARRIVED: { bg: "bg-cyan-50", text: "text-cyan-700", dot: "bg-cyan-400" },
      PASSENGER_PICKED_UP: { bg: "bg-purple-50", text: "text-purple-700", dot: "bg-purple-400" },
      COMPLETED: { bg: "bg-green-50", text: "text-green-700", dot: "bg-green-400" },
      CANCELLED: { bg: "bg-red-50", text: "text-red-700", dot: "bg-red-400" }
    };

    const config = statusConfig[status] || { bg: "bg-gray-50", text: "text-gray-700", dot: "bg-gray-400" };

    return (
      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text} whitespace-nowrap`}>
        <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`}></span>
        {status.replace(/_/g, ' ')}
      </span>
    );
  }

  function paymentMethodBadge(method: string) {
    const configs: Record<string, { bg: string; text: string; icon: string }> = {
      PAYPAL: { bg: "bg-purple-50", text: "text-purple-700", icon: "💳" },
      STRIPE: { bg: "bg-blue-50", text: "text-blue-700", icon: "💳" },
      CARD: { bg: "bg-blue-50", text: "text-blue-700", icon: "💳" }
    };

    const config = configs[method] || { bg: "bg-yellow-50", text: "text-yellow-700", icon: "💵" };

    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text} whitespace-nowrap`}>
        {config.icon} {method === "PAYPAL" ? "PayPal" : method === "CARD" || method === "STRIPE" ? "Card" : "Pay In Car"}
      </span>
    );
  }

  function paymentStatusBadge(status: string) {
    if (status === "PAID") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
          Paid
        </span>
      );
    }
    if (status === "REFUNDED") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-50 text-red-700 whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
          Refunded
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-50 text-gray-600 whitespace-nowrap">
        <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
        Pending
      </span>
    );
  }

  function renderActions(booking: DispatcherBooking) {
    if (title === "Pending Bookings") {
      return (
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => {
              setApproveBookingData(booking);
              setApprovedFare("");
            }}
            className="group relative px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg text-xs font-medium shadow-sm shadow-green-500/20 hover:shadow-md hover:shadow-green-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-200 whitespace-nowrap overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Approve
            </span>
          </button>
          <button
           onClick={() => {
              setCancelBookingData(booking);
              setCancellationReason("");
            }}
            className="group relative px-3 py-1.5 bg-gradient-to-r from-red-500 to-rose-600 text-white rounded-lg text-xs font-medium shadow-sm shadow-red-500/20 hover:shadow-md hover:shadow-red-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-200 whitespace-nowrap overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
              Cancel
            </span>
          </button>
        </div>
      );
    }

if (title === "Approved Bookings") {
  return (
    <div className="flex flex-wrap gap-1.5">
      {/* <button
        onClick={() => setSelectedBooking(booking)}
        className="relative px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap"
      >
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Assign
        </span>
      </button> */}
<button
  onClick={() => handleComplete(booking.id)}
  className="relative px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap"
>
  <span className="flex items-center gap-1">
    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 13l4 4L19 7"
      />
    </svg>
    Completed
  </span>
</button>

      <button
        onClick={() => {
          setCancelBookingData(booking);
          setCancellationReason("");
        }}
        className="relative px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap"
      >
        <span className="flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
          Cancel
        </span>
      </button>

      {(booking.payment?.status || booking.paymentStatus) === "PAID" &&
        booking.paymentOption !== "PAY_IN_CAR" && (
          <button
            onClick={() => setRefundBooking(booking)}
            className="relative px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-xs font-medium transition-all duration-200 whitespace-nowrap"
          >
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
  
              </svg>
              Refund
            </span>
          </button>
        )}
    </div>
  );
}

    

    if (title === "Assigned Trips") {
      return (
        <div className="flex flex-wrap gap-1.5">
          {booking.bookingStatus === "DRIVER_ASSIGNED" && (
            <button
              onClick={() =>
                updateTripStatus(
                  markDriverEnRoute,
                  booking.id,
                  "Driver is now en route 🚗"
                )
              }
              className="group relative px-3 py-1.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-lg text-xs font-medium shadow-sm shadow-orange-500/20 hover:shadow-md hover:shadow-orange-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-200 whitespace-nowrap overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                En Route
              </span>
            </button>
          )}

          {booking.bookingStatus === "DRIVER_EN_ROUTE" && (
            <button
              onClick={() =>
                updateTripStatus(
                  markDriverArrived,
                  booking.id,
                  "Driver arrived 📍"
                )
              }
              className="group relative px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-sky-600 text-white rounded-lg text-xs font-medium shadow-sm shadow-cyan-500/20 hover:shadow-md hover:shadow-cyan-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-200 whitespace-nowrap overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Arrived
              </span>
            </button>
          )}

          {booking.bookingStatus === "DRIVER_ARRIVED" && (
            <button
              onClick={() =>
                updateTripStatus(
                  markPassengerPickedUp,
                  booking.id,
                  "Passenger picked up 👤"
                )
              }
              className="group relative px-3 py-1.5 bg-gradient-to-r from-purple-500 to-violet-600 text-white rounded-lg text-xs font-medium shadow-sm shadow-purple-500/20 hover:shadow-md hover:shadow-purple-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-200 whitespace-nowrap overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Picked Up
              </span>
            </button>
          )}

          {booking.bookingStatus === "PASSENGER_PICKED_UP" && (
            <button
              onClick={() =>
                updateTripStatus(
                  completeBooking,
                  booking.id,
                  "Trip completed successfully ✅"
                )
              }
              className="group relative px-3 py-1.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg text-xs font-medium shadow-sm shadow-green-500/20 hover:shadow-md hover:shadow-green-500/30 hover:scale-[1.02] active:scale-95 transition-all duration-200 whitespace-nowrap overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Complete
              </span>
            </button>
          )}
        </div>
      );
    }

    return <span className="text-gray-400 text-sm">—</span>;
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100/50 overflow-hidden">
      {/* Header */}
      <div className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-100 bg-gradient-to-r from-gray-50/50 to-white">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <svg className="w-4 h-4 sm:w-5 sm:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                {title}
              </h2>
              <p className="text-xs text-gray-500">
                {bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'} found
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-full">
              {new Date().toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      {bookings.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 sm:py-16 px-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gray-100 flex items-center justify-center mb-4">
            <svg className="w-8 h-8 sm:w-10 sm:h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
            </svg>
          </div>
          <p className="text-gray-500 text-sm sm:text-base font-medium">
            No {title.toLowerCase()} found
          </p>
          <p className="text-gray-400 text-xs sm:text-sm mt-1">
            All bookings will appear here
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto overflow-y-visible">
          <div className="inline-block min-w-full align-middle">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50/80 border-b border-gray-100">
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Booking
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Customer
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Route
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    approvedFare
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Flight number
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Notes
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    luggages
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Booking Time
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Passengers
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Status
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Payment
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Pmt Status
                  </th>
                  <th className="px-3 sm:px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider whitespace-nowrap">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {bookings.map((booking) => (
                  <tr
                    key={booking.id}
                    className="hover:bg-gray-50/50 transition-colors duration-150 group"
                  >
                    <td className="px-3 sm:px-4 py-3">
                      <span className="text-xs sm:text-sm font-mono font-medium text-gray-900 whitespace-nowrap">
                        {booking.bookingReference}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      <div className="font-medium text-sm text-gray-900 whitespace-nowrap">
                        {booking.customerName}
                      </div>
                      <div className="text-xs text-gray-500 whitespace-nowrap">
                        {booking.customerEmail}
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      <div className="text-xs text-gray-600 whitespace-nowrap">
                        <div>{booking.pickupAddress}</div>
                        <div className="text-gray-300 text-center text-[10px]">↓</div>
                        <div>{booking.destinationAddress}</div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      <span className="text-sm font-semibold text-green-600 whitespace-nowrap">
                        ${booking.approvedFare}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      <span className="text-sm font-semibold text-blue-500 whitespace-nowrap">
                        {booking.flightNumber}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      <span className="text-sm font-semibold text-blue-500 whitespace-nowrap">
                        {booking.notes}
                      </span>
                    </td>
                                        <td className="px-3 sm:px-4 py-3">
                      <span className="text-sm font-semibold text-blue-500 whitespace-nowrap">
                        {booking.luggage}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      <span className="text-xs text-gray-700 whitespace-nowrap">
                        {new Date(booking.pickupDateTime).toLocaleString("en-CA", {
                          dateStyle: "medium",
                          timeStyle: "short"
                        })}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      <span className="text-xs text-gray-700 whitespace-nowrap">
                        👤 {booking.passengers || 1}
                        {booking.passengers === 1 ? " Passenger" : " Passengers"}
                      </span>
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      {bookingStatusBadge(booking.bookingStatus)}
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      {paymentMethodBadge(booking.paymentOption)}
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      {paymentStatusBadge(
                        booking.payment?.status || booking.paymentStatus
                      )}
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      {renderActions(booking)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {approveBookingData && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

    <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-xl">

      <h3 className="text-lg font-bold text-gray-900 mb-4">
        Approve Booking
      </h3>

      <p className="text-sm text-gray-600 mb-2">
        Customer:
        <strong>
          {" "}
          {approveBookingData.customerName}
        </strong>
      </p>

      <p className="text-sm text-gray-600 mb-4">
        Estimated Fare:
        <strong>
          {" "}
          ${approveBookingData.estimatedFare}
        </strong>
      </p>


      <label className="block text-sm font-medium mb-2">
        Approved Fare
      </label>

      <input
        type="number"
        value={approvedFare}
        onChange={(e) => setApprovedFare(e.target.value)}
        className="w-full border rounded-lg px-3 py-2 mb-4"
        placeholder="Enter final fare"
      />


      <div className="flex justify-end gap-2">

        <button
          onClick={() => {
            setApproveBookingData(null);
            setApprovedFare("");
          }}
          className="px-4 py-2 rounded-lg bg-gray-200"
        >
          Cancel
        </button>


        <button
          onClick={handleApprove}
          className="px-4 py-2 rounded-lg bg-green-600 text-white"
        >
          Approve
        </button>

      </div>

    </div>

  </div>
)}

{cancelBookingData && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4">

    <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-xl">

      <h3 className="text-lg font-bold text-gray-900 mb-4">
        Cancel Booking
      </h3>

      <p className="text-sm text-gray-600 mb-2">
        Customer:
        <strong>
          {" "}
          {cancelBookingData.customerName}
        </strong>
      </p>

      <p className="text-sm text-gray-600 mb-4">
        Booking:
        <strong>
          {" "}
          {cancelBookingData.bookingReference}
        </strong>
      </p>

      <label className="block text-sm font-medium text-gray-700 mb-2">
        Cancellation Reason
      </label>

      <textarea
        value={cancellationReason}
        onChange={(e) => setCancellationReason(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 mb-4 resize-none focus:outline-none focus:ring-2 focus:ring-red-500"
        rows={4}
        placeholder="Enter the reason for cancelling this booking..."
      />

      <div className="flex justify-end gap-2">

        <button
          onClick={() => {
            setCancelBookingData(null);
            setCancellationReason("");
          }}
          className="px-4 py-2 rounded-lg bg-gray-200 text-gray-700 hover:bg-gray-300"
        >
          Back
        </button>

        <button
          onClick={handleCancel}
          className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
        >
          Confirm Cancellation
        </button>

      </div>

    </div>

  </div>
)}

      {selectedBooking && (
        <AssignBookingModal
          booking={selectedBooking}
          drivers={drivers}
          vehicles={vehicles}
          close={() => setSelectedBooking(null)}
          reload={reload}
        />
      )}

      {refundBooking && (
        <RefundPaymentModal
          booking={refundBooking}
          close={() => setRefundBooking(null)}
          reload={reload}
        />
      )}
    </div>
  );
}