import type { RouteFare } from "../types/routeFare";

interface Props {

  route: RouteFare;

  selected: boolean;

  onSelect: () => void;

}

export default function RouteCard({

  route,

  selected,

  onSelect

}: Props) {

  return (

    <div

      onClick={onSelect}

      className={`
        cursor-pointer
        rounded-xl
        border-2
        p-6
        transition

        ${
          selected
            ? "border-blue-600 bg-blue-50"
            : "border-gray-200 hover:border-gray-400"
        }
      `}

    >

      <h3 className="text-xl font-semibold">

        {route.pickupAddress}

      </h3>

      <div className="text-center text-2xl my-4">

        ↓

      </div>

      <h3 className="text-xl font-semibold">

        {route.destinationAddress}

      </h3>

      <p className="mt-5 text-2xl font-bold text-green-600">

        ${route.fare} CAD

      </p>

    </div>

  );

}