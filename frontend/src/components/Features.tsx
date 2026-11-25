import Icon from "./Icon";
import type { IconName } from "./Icon";
import SectionHeader from "./SectionHeader";
import { business } from "../components/Business";
import { ui } from "../components/ui";

const features: { icon: IconName; title: string; text: string }[] = [
  {
    icon: "shield",
    title: "Licensed and insured",
    text: "Our drivers are fully licensed, insured, and background-checked.",
  },
  {
    icon: "droplet",
    title: "Clean vehicles",
    text: "Every vehicle is sanitized and cleaned before each trip.",
  },
  {
    icon: "checkCircle",
    title: "Inspected vehicles",
    text: "Vehicles go through regular safety inspections and maintenance.",
  },
  {
    icon: "dollar",
    title: "Fixed fares",
    text: "Fares are set in advance and include HST.",
  },
  {
    icon: "calendar",
    title: "Free cancellation",
    text: `Cancel up to ${business.freeCancellationHours} hour before pickup at no charge.`,
  },
  {
    icon: "clock",
    title: "Available 24/7",
    text: "Book a ride any time, day or night.",
  },
];

export default function Features() {
  return (
    <div className="bg-neutral-100 py-16 sm:py-24">
      <div className={ui.container}>
        <SectionHeader
          title="Why ride with Nova Ride"
          intro="What you can expect on every trip."
        />

        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.title} className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-black text-[#F0B010]">
                <Icon name={f.icon} />
              </span>
              <div>
                <h3 className="font-semibold text-neutral-900">{f.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-neutral-600">{f.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}