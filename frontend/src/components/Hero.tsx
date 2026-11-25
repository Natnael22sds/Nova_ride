import { Link } from "react-router-dom";
import { business } from "../components/Business";
import { ui } from "../components/ui";

const assurances = [
  "Licensed and insured",
  "Background-checked drivers",
  "Flight tracking included",
  "Fixed fares, HST included",
  `Free cancellation up to ${business.freeCancellationHours} hour before pickup`,
];

function Check() {
  return (
    <svg
      className="mt-0.5 h-4 w-4 shrink-0 text-[#F0B010]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-black text-white">
      {/* Save your Halifax Stanfield photo as public/hero.png */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/hero.png')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/85 to-black/30"
      />

      <div className={`${ui.container} py-20 sm:py-28 lg:py-36`}>
        <div className="max-w-2xl">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Reliable Halifax airport transfers, at fixed fares
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            Taxi, limousine, and long-distance rides across Nova Scotia, with
            pickups and drop-offs at {business.airport}. Available 24/7.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link to="/booking" className={ui.btnPrimary}>
              Book your ride
            </Link>
            <a href={business.phoneHref} className={ui.btnOutline}>
              Call {business.phone}
            </a>
            <a
              href="#airport"
              className={`rounded-md px-2 py-2 text-sm font-medium text-white/80 underline underline-offset-4 hover:text-white ${ui.focus}`}
            >
              Check your fare
            </a>
          </div>

          <ul className="mt-10 grid gap-x-8 gap-y-3 text-sm text-white/80 sm:grid-cols-2">
            {assurances.map((text) => (
              <li key={text} className="flex items-start gap-2">
                <Check />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}