import { Link } from "react-router-dom";
import SectionHeader from "./SectionHeader";
import { business } from "../components/Business";
import { ui } from "../components/ui";

const steps = [
  {
    title: "Book your ride",
    text: "Enter your pickup, destination, travel date, and passenger details.",
  },
  {
    title: "We assign your driver",
    text: "Our dispatcher assigns the best available driver and vehicle.",
  },
  {
    title: "Enjoy your trip",
    text: "Your professional driver arrives and takes you safely to your destination.",
  },
];

const policy = [
  {
    title: "Free cancellation",
    text: `Cancel up to ${business.freeCancellationHours} hour before pickup at no charge.`,
  },
  {
    title: "No-shows",
    text: "If you aren't at the pickup location within 15 minutes of the scheduled time, the booking counts as a no-show and isn't refunded.",
  },
  {
    title: "Refunds",
    text: "Refunds go back to your original payment method within 5 to 7 business days.",
  },
];

export default function HowItWorks() {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className={ui.container}>
        <SectionHeader title="How it works" intro="Three steps from booking to arrival." />

        <ol className="mt-12 grid gap-10 md:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.title} className="flex gap-4 md:block">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-black text-sm font-semibold text-[#F0B010]">
                {i + 1}
              </span>
              <div className="md:mt-5">
                <h3 className="text-lg font-semibold text-neutral-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10">
          <Link to="/booking" className={ui.btnDark}>
            Book your ride
          </Link>
        </div>

        <div className="mt-16 rounded-xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8">
          <h3 className="text-xl font-semibold text-neutral-900">Booking policy</h3>
          <dl className="mt-6 grid gap-6 md:grid-cols-3">
            {policy.map((item) => (
              <div key={item.title}>
                <dt className="font-semibold text-neutral-900">{item.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-neutral-600">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}