import {
  useEffect,
  useState
} from "react";

import {
  getDrivers,
  updateDriverStatus
} from "../../api/driver";

import type {
  Driver
} from "../../types/driver";

import AddDriverModal from "../../components/dashboard/AddDriverModal";

export default function DriversPage() {

  const [drivers, setDrivers] =
    useState<Driver[]>([]);

  const [showAddModal, setShowAddModal] =
    useState(false);

  async function load() {

    const data =
      await getDrivers();

    setDrivers(data);

  }

  useEffect(() => {

    load();

  }, []);

  return (

    <div className="p-6">

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Drivers
        </h1>

        <button
          onClick={() => setShowAddModal(true)}
          className="
          bg-black
          text-white
          px-5
          py-2
          rounded-lg
          "
        >
          + Add Driver
        </button>

      </div>

      <table className="w-full bg-white shadow rounded-xl">

        <thead>

          <tr className="border-b">

            <th className="p-3">
              Name
            </th>

            <th>
              Phone
            </th>

            <th>
              License
            </th>

            <th>
              Status
            </th>

            <th>
              Vehicle
            </th>

          </tr>

        </thead>

        <tbody>

          {drivers.map(driver => (

            <tr
              key={driver.id}
              className="border-b"
            >

              <td className="p-3">

                {driver.user.fullName}

                <br />

                <span className="text-gray-500">

                  {driver.user.email}

                </span>

              </td>

              <td>
                {driver.phone}
              </td>

              <td>
                {driver.licenseNumber}
              </td>

              <td>

                <select

                  value={driver.status}

                  onChange={async (e) => {

                    await updateDriverStatus(
                      driver.id,
                      e.target.value
                    );

                    load();

                  }}

                >

                  <option>
                    AVAILABLE
                  </option>

                  <option>
                    ON_TRIP
                  </option>

                  <option>
                    BUSY
                  </option>

                  <option>
                    OFF_DUTY
                  </option>

                </select>

              </td>

              <td>

                {

                  driver.vehicle

                    ? `${driver.vehicle.make} ${driver.vehicle.model}`

                    : "No vehicle"

                }

              </td>

            </tr>

          ))}

        </tbody>

      </table>

      {showAddModal && (

        <AddDriverModal

          close={() => setShowAddModal(false)}

          reload={() => {

            load();

            setShowAddModal(false);

          }}

        />

      )}

    </div>

  );

}