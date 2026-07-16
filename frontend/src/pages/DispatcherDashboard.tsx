import { useEffect, useState } from "react";

import {
  getDispatcherDashboard
} from "../api/dispatcher";

import DashboardStats
from "../components/dispatcher/DashboardStats";

import BookingTable
from "../components/dispatcher/BookingTable";


export default function DispatcherDashboard(){


  const [
    dashboard,
    setDashboard
  ] = useState<any>(null);



  async function loadDashboard(){

    try{


      const data =
        await getDispatcherDashboard();



      setDashboard(
        data
      );


    }catch(error){


      console.error(
        "Dashboard loading failed:",
        error
      );


    }

  }



  useEffect(()=>{


    loadDashboard();


  },[]);



  if(!dashboard){


    return (

      <div
        className="
        min-h-screen
        flex
        items-center
        justify-center
        text-xl
        font-semibold
        "
      >

        Loading Dispatcher Dashboard...

      </div>

    );


  }




  return (

    <div

      className="
      min-h-screen
      bg-gray-100
      p-8
      "

    >



      <h1

        className="
        text-4xl
        font-bold
        mb-8
        "

      >

        Dispatcher Dashboard

      </h1>




      <DashboardStats

        stats={
          dashboard.statistics
        }

      />





      <div

        className="
        mt-10
        space-y-10
        "

      >




        {/* Pending bookings */}

        <BookingTable

          title="Pending Bookings"

          bookings={
            dashboard.pendingBookings || []
          }

          reload={
            loadDashboard
          }

        />





        {/* Approved bookings */}

          <BookingTable

          title="Approved Bookings"

          bookings={
          dashboard.approvedBookings
          }

          drivers={
          dashboard.availableDrivers
          }

          vehicles={
          dashboard.availableVehicles
          }

          reload={
          loadDashboard
          }

          />






        {/* Assigned trips */}

        <BookingTable

          title="Assigned Trips"

          bookings={
            dashboard.assignedTrips || []
          }

          reload={
            loadDashboard
          }

        />




      </div>



    </div>

  );


}