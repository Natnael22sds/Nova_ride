import { Link } from "react-router-dom";
import { business, navLinks } from "../components/Business";
import { ui } from "../components/ui";

const services = [
  "Airport transfers",
  "City tours",
  "Corporate rides",
  "Group bookings",
  "Long-distance trips",
];

const linkClass = `rounded text-white/70 transition-colors hover:text-white ${ui.focus}`;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-black text-white">
      <div className={`${ui.container} py-14 sm:py-16`}>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to="/" aria-label="Nova Ride home" className={`inline-block rounded ${ui.focus}`}>
              <img src="/logo.png" alt="Nova Ride Premium Taxi and Limo" className="h-14 w-auto" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
              Airport transfers, taxi, limousine, and long-distance rides across Halifax and
              Nova Scotia.
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="font-semibold">Explore</h3>
            <ul className="mt-4 space-y-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.id}>
                  <a href={`/#${l.id}`} className={linkClass}>
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-semibold">Services</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/70">
              {services.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold">Contact</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a href={business.phoneHref} className={linkClass}>
                  {business.phone}
                </a>
              </li>
              <li>
                <a href={business.emailHref} className={`${linkClass} break-all`}>
                  {business.email}
                </a>
              </li>
              <li>
                <a
                  href={business.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Message us on WhatsApp
                </a>
              </li>
              <li className="text-white/70">Halifax, Nova Scotia</li>
              <li className="text-white/70">Available 24/7</li>
            </ul>
          </div>
        </div>

        <p className="mt-12 max-w-3xl text-sm leading-relaxed text-white/50">
          Serving Halifax, Dartmouth, Bedford, Sackville, and communities across Nova Scotia,
          including {business.airport}.
        </p>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {business.legalName}. All rights reserved.
          </p>
          <ul className="flex gap-6">
            <li>
              <Link to="/privacy" className={linkClass}>
                Privacy policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className={linkClass}>
                Terms of service
              </Link>
            </li>
            <li>
              <Link to="/cookies" className={linkClass}>
                Cookies
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}