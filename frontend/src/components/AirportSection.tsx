import Icon from "./Icon";
import type { IconName } from "./Icon";
import SectionHeader from "./SectionHeader";
import FareLookup from "./FareLookup";
import { business } from "../components/Business";
import { ui } from "../components/ui";

const points: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "plane",
    title: "Flight tracking included",
    text: "We follow your flight and include waiting time, so your driver is there when you land.",
  },
  {
    icon: "shield",
    title: "Licensed, insured drivers",
    text: "Every driver is licensed, insured, and background-checked.",
  },
  {
    icon: "clock",
    title: "Available 24/7",
    text: "Book an early departure or a late arrival, any day of the week.",
  },
];

export default function AirportSection() {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className={`${ui.container} grid gap-12 lg:grid-cols-2 lg:items-start lg:gap-16`}>
        <div>
          <SectionHeader
            title="Airport transfers from Halifax Stanfield"
            intro={`Pickups and drop-offs at ${business.airport}, with the fare set before you book.`}
          />
          <ul className="mt-10 space-y-6">
            {points.map((p) => (
              <li key={p.title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-black text-[#F0B010]">
                  <Icon name={p.icon} />
                </span>
                <div>
                  <h3 className="font-semibold text-neutral-900">{p.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-600">{p.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <FareLookup />
      </div>
    </div>
  );
}