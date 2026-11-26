import { Mail, MessageCircle, Phone } from "lucide-react";
import { business } from "../components/Business";
import { ui } from "../components/ui";

const emailBody = [
  "Hello Nova Ride,",
  "",
  "I would like to request a custom booking.",
  "",
  "Pickup location:",
  "Destination:",
  "Preferred date and time:",
  "Number of passengers:",
  "Additional details:",
].join("\n");

const emailHref = `${business.emailHref}?subject=${encodeURIComponent(
  "Custom booking request"
)}&body=${encodeURIComponent(emailBody)}`;

const whatsappHref = `${business.whatsappHref.split("?")[0]}?text=${encodeURIComponent(
  "Hi Nova Ride, I'd like to ask about a custom booking."
)}`;

const secondary = `inline-flex items-center justify-center gap-2 rounded-md border border-neutral-300 px-4 py-2.5 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-50 ${ui.focus}`;

export default function CustomBookingCard() {
  return (
    <aside className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
      <h2 className="text-lg font-semibold text-neutral-900">Need something different?</h2>
      <p className="mt-1 max-w-xl text-sm leading-relaxed text-neutral-600">
        Groups of more than 7, tours, long-distance trips, or any special requirement. Contact us
        and we&rsquo;ll arrange it.
      </p>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <a href={business.phoneHref} className={`${ui.btnDark} gap-2`}>
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call {business.phone}
        </a>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={secondary}>
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
        <a href={emailHref} className={secondary}>
          <Mail className="h-4 w-4" aria-hidden="true" />
          Email us
        </a>
      </div>
    </aside>
  );
}