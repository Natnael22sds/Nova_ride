import sedanImg from "../../assets/Sedan.png";
import rav4Img from "../../assets/SUV.png";
import siennaImg from "../../assets/Van.png";
import highlanderImg from "../../assets/Highlander.png";

const vehicles = [
  {
    id: 1,
    name: "Sedan",
    capacity: "Up to 4 Passengers",
    description: "Comfortable rides for individuals and small groups.",
    image: sedanImg,
    features: [
      "Air Conditioning",
      "USB Charging",
      "Comfort Seating",
    ],
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: 2,
    name: "Toyota RAV4",
    capacity: "Up to 4 Passengers",
    description: "Spacious SUV ideal for airport transfers and family trips.",
    image: rav4Img,
    features: [
      "Extra Luggage Space",
      "All-Wheel Drive",
      "Comfort Ride",
    ],
    gradient: "from-orange-500 to-red-500",
  },
  {
    id: 3,
    name: "Toyota Sienna",
    capacity: "5–7 Passengers",
    description: "Perfect for families and group transportation.",
    image: siennaImg,
    features: [
      "Large Cargo Area",
      "Sliding Doors",
      "Group Friendly",
    ],
    gradient: "from-purple-500 to-pink-500",
  },
  {
    id: 4,
    name: "Toyota Highlander",
    capacity: "Up to 6 Passengers",
    description: "Premium SUV with luxury comfort and extra luggage room.",
    image: highlanderImg,
    features: [
      "Leather Interior",
      "Premium Comfort",
      "Large Luggage Capacity",
    ],
    gradient: "from-emerald-500 to-teal-500",
  },
];

const VehicleCards = () => {
  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900">
            Vehicles we have
          </h2>
          <p className="mt-2 sm:mt-3 text-sm sm:text-base text-gray-600">
            Comfortable, clean, and reliable transportation for every journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {vehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="bg-white rounded-2xl shadow-lg border overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="h-40 sm:h-44 bg-gray-100 flex items-center justify-center p-4">
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="h-full w-auto object-contain hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="p-4 sm:p-5">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-[10px] sm:text-xs font-semibold text-white bg-gradient-to-r ${vehicle.gradient}`}
                >
                  {vehicle.capacity}
                </span>

                <h3 className="text-base sm:text-lg font-bold text-gray-900 mt-3">
                  {vehicle.name}
                </h3>

                <p className="text-xs sm:text-sm text-gray-600 mt-2">
                  {vehicle.description}
                </p>

                <ul className="mt-4 space-y-2">
                  {vehicle.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-2 text-xs sm:text-sm text-gray-700"
                    >
                      <div className="w-5 h-5 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-[10px] sm:text-xs flex-shrink-0">
                        ✓
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VehicleCards;