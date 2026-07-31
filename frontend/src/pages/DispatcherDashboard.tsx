import { useEffect, useState } from "react";
import { getDispatcherDashboard } from "../api/dispatcher";
import DashboardStats from "../components/dispatcher/DashboardStats";
import BookingTable from "../components/dispatcher/BookingTable";
import RefundHistory from "../components/dispatcher/RefundHistory";
import AddDriverModal from "../components/dispatcher/AddDriverModal";
import AddVehicleModal from "../components/dispatcher/AddVehicleModal";

export default function DispatcherDashboard() {
  const [dashboard, setDashboard] = useState<any>(null);
  const [showDriverModal, setShowDriverModal] = useState(false);
  const [showVehicleModal, setShowVehicleModal] = useState(false);

  async function loadDashboard() {
    try {
      const data = await getDispatcherDashboard();
      setDashboard(data);
    } catch (error) {
      console.error("Dashboard loading failed:", error);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  if (!dashboard) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-blue-50/30">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-600 font-medium">Loading Dispatcher Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50/30 p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
            Dispatcher Dashboard
          </h1>
          <p className="text-sm text-gray-500 mt-1">Manage bookings</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {/* <button
            onClick={() => setShowDriverModal(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl font-medium shadow-lg shadow-blue-600/20 hover:shadow-xl hover:shadow-blue-600/30 hover:scale-[1.02] transition-all duration-200 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            <span className="hidden sm:inline">Add Driver</span>    Add driver button
            <span className="sm:hidden">Driver</span>
          </button> */}

          {/* <button
            onClick={() => setShowVehicleModal(true)}
            className="flex items-center gap-2 bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 sm:px-5 py-2.5 sm:py-3 rounded-xl font-medium shadow-lg shadow-green-600/20 hover:shadow-xl hover:shadow-green-600/30 hover:scale-[1.02] transition-all duration-200 active:scale-95"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <span className="hidden sm:inline">Add Vehicle</span>     Add vehicle button
            <span className="sm:hidden">Vehicle</span>
          </button> */}
        </div>
      </div>

      {/* Stats */}
      <div className="mb-6 sm:mb-8">
        <DashboardStats stats={dashboard.statistics} />
      </div>

      {/* Tables */}
      <div className="space-y-6 sm:space-y-8 lg:space-y-10">
        <BookingTable
          title="Pending Bookings"
          bookings={dashboard.pendingBookings || []}
          reload={loadDashboard}
        />

        <BookingTable
          title="Approved Bookings"
          bookings={dashboard.approvedBookings || []}
          drivers={dashboard.availableDrivers || []}
          vehicles={dashboard.availableVehicles || []}
          reload={loadDashboard}
        />

        <RefundHistory />

        {/* <BookingTable
          title="Assigned Trips"
          bookings={dashboard.assignedTrips || []}   Assign trips interface
          reload={loadDashboard}
        /> */}
      </div>

      {/* Modals */}
      {showDriverModal && (
        <AddDriverModal
          close={() => setShowDriverModal(false)}
          reload={loadDashboard}
        />
      )}

      {showVehicleModal && (
        <AddVehicleModal
          close={() => setShowVehicleModal(false)}
          reload={loadDashboard}
        />
      )}
    </div>
  );
}