interface Props{

    stats:any;

}

export default function DashboardStats({

    // stats

}:Props){

    return(

        <div
        className="
        grid
        grid-cols-3
        gap-6
        mb-10
        "
        >

            {/* <div className="bg-white rounded-xl p-6 shadow">

                <h3>Pending Bookings</h3>

                <p className="text-4xl font-bold">

                    {stats.pendingBookings}

                </p>

            </div> */}

            {/* <div className="bg-white rounded-xl p-6 shadow">

                <h3>Completed Trips</h3>

                <p className="text-4xl font-bold">

                    {stats.completedTrips}

                </p>

            </div> */}

            {/* <div className="bg-white rounded-xl p-6 shadow">

                <h3>Drivers</h3>

                <p className="text-xl font-bold">

                    {stats.availableDrivers}

                    Available

                </p>

                <p>

                    {stats.busyDrivers}

                    Busy

                </p>

            </div> */}

            {/* <div className="bg-white rounded-xl p-6 shadow">

                <h3>Vehicles</h3>

                <p className="text-xl font-bold">

                    {stats.availableVehicles}

                    Available

                </p>

                <p>

                    {stats.busyVehicles}

                    Busy

                </p>

            </div> */}

        </div>

    );

}