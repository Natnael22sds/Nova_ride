import { Link } from "react-router-dom";
import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import { ui } from "../components/ui";
import sedanImg from "../../assets/Sedan.png";
import rav4Img from "../../assets/SUV.png";
import siennaImg from "../../assets/Van.png";
import highlanderImg from "../../assets/Highlander.png";

const vehicles = [
  {
    name: "Sedan",
    capacity: "Up to 4 passengers",
    description: "Comfortable rides for individuals and small groups.",
    image: sedanImg,
    features: ["Air conditioning", "USB charging", "Comfort seating"],
  },
  {
    name: "Toyota RAV4",
    capacity: "Up to 4 passengers",
    description: "Spacious SUV ideal for airport transfers and family trips.",
    image: rav4Img,
    features: ["Extra luggage space", "All-wheel drive", "Comfortable ride"],
  },
  {
    name: "Toyota Sienna",
    capacity: "5 to 7 passengers",
    description: "Perfect for families and group transportation.",
    image: siennaImg,
    features: ["Large cargo area", "Sliding doors", "Room for groups"],
  },
  {
    name: "Toyota Highlander",
    capacity: "Up to 6 passengers",
    description: "Premium SUV with luxury comfort and extra luggage room.",
    image: highlanderImg,
    features: ["Leather interior", "Premium comfort", "Large luggage capacity"],
  },
];

export default function VehicleCards() {
  return (
    <div className="bg-neutral-100 py-16 sm:py-24">
      <div className={ui.container}>
        <SectionHeader
          title="Our fleet"
          intro="Clean, comfortable vehicles for every trip. The fare is the same whichever vehicle you choose."
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {vehicles.map((v) => (
            <li
              key={v.name}
              className="flex flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white"
            >
              <div className="flex h-44 items-center justify-center bg-neutral-50 p-4">
                <img src={v.image} alt={v.name} className="h-full w-auto object-contain" />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-semibold text-neutral-900">{v.name}</h3>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-neutral-600">
                  <Icon name="users" className="h-4 w-4" />
                  {v.capacity}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">{v.description}</p>

                <ul className="mt-4 space-y-2 text-sm text-neutral-700">
                  {v.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Icon name="check" className={`h-4 w-4 shrink-0 ${ui.goldDark}`} />
                      {f}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <Link
                    to={`/booking?vehicle=${encodeURIComponent(v.name)}`}
                    className={`${ui.btnDark} w-full`}
                  >
                    Book this vehicle
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}