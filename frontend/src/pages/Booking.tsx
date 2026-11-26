import { useEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import {
  Banknote,
  Calendar,
  CreditCard,
  Loader2,
  MapPin,
  Plane,
  Users,
  X,
} from "lucide-react";
import FarePicker from "../components/FarePicker";
import type { FareSelection } from "../components/FarePicker";
import CustomBookingCard from "../components/CustomBookingCard";
import api from "../api/axios";
import { fareFor, findFare } from "../components/Fares";
import { business } from "../components/Business";
import { ui } from "../components/ui";

const bookingSchema = z.object({
  customerName: z.string().min(2, "Enter your full name"),
  customerEmail: z.string().email("Enter a valid email address"),
  customerPhone: z.string().min(7, "Enter a phone number we can reach you on"),
  pickupDateTime: z
    .string()
    .min(1, "Choose a pickup date and time")
    .refine((v) => new Date(v).getTime() > Date.now(), "Choose a future date and time"),
  passengers: z.coerce
    .number()
    .min(1, "At least one passenger is required")
    .max(7, "For groups of more than 7, please call us"),
  luggage: z.coerce.number().min(0).optional(),
  flightNumber: z.string().optional(),
  notes: z.string().optional(),
  paymentOption: z.enum(["PAY_IN_CAR", "CARD"]),
  pickupAddress: z.string().min(1, "Enter a pickup address"),
  destinationAddress: z.string().min(1, "Enter a destination address"),
});

type BookingForm = z.input<typeof bookingSchema>;
type BookingData = z.output<typeof bookingSchema>;

const inputClass =
  "w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-base text-neutral-900 placeholder:text-neutral-400 focus:border-black focus:outline-none focus:ring-2 focus:ring-[#F0B010]";

const aria = (id: string, error?: string) => ({
  id,
  "aria-invalid": error ? true : undefined,
  "aria-describedby": error ? `${id}-error` : undefined,
});

function Field({
  id,
  label,
  error,
  hint,
  className = "",
  children,
}: {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-neutral-800">
        {label}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-xs text-neutral-500">{hint}</p>}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

function SummaryRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-2.5">
      <span className="mt-0.5 shrink-0 text-[#9A6B00]">{icon}</span>
      <span className="text-neutral-600">
        <span className="font-medium text-neutral-900">{label}:</span> {children}
      </span>
    </div>
  );
}

// Reads ?direction=&destination= sent from the home page fare lookup.
function usePrefill() {
  const [params] = useSearchParams();
  return useMemo(() => {
    const direction = params.get("direction");
    const community = params.get("destination") ?? "";
    const option = community ? findFare(community) : undefined;

    const fare: FareSelection | null =
      option && (direction === "fromAirport" || direction === "toAirport")
        ? { community, direction, amount: fareFor(option, direction) }
        : null;

    return {
      fare,
      pickup: fare ? (fare.direction === "fromAirport" ? business.airport : fare.community) : "",
      destination: fare ? (fare.direction === "toAirport" ? business.airport : fare.community) : "",
    };
  }, [params]);
}

function formatDate(value: string) {
  if (!value) return "";
  return new Date(value).toLocaleString("en-CA", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Booking() {
  const navigate = useNavigate();
  const prefill = usePrefill();
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<BookingData | null>(null);
  const [submitError, setSubmitError] = useState("");
  const [fare, setFare] = useState<FareSelection | null>(prefill.fare);
  const lastCommunity = useRef<string | null>(prefill.fare?.community ?? null);

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    watch,
    setError,
    setFocus,
    formState: { errors },
  } = useForm<BookingForm, any, BookingData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      paymentOption: "PAY_IN_CAR",
      pickupAddress: prefill.pickup,
      destinationAddress: prefill.destination,
      passengers: 1,
      luggage: 0,
    },
  });

  const minDateTime = new Date(Date.now() - new Date().getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 16);

  const pickupValue = watch("pickupAddress");
  const destinationValue = watch("destinationAddress");
  const communityHint = "Add your street address after the community name.";
  const pickupHint =
    fare && fare.direction === "toAirport" && pickupValue === fare.community ? communityHint : undefined;
  const destinationHint =
    fare && fare.direction === "fromAirport" && destinationValue === fare.community
      ? communityHint
      : undefined;

  useEffect(() => {
    if (!showPaymentModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowPaymentModal(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [showPaymentModal]);

  // Choosing a fare fills in the airport side and the community side of the trip.
  const onFareChange = (next: FareSelection | null) => {
    setFare(next);
    if (!next) return;

    const airportField = next.direction === "fromAirport" ? "pickupAddress" : "destinationAddress";
    const otherField = next.direction === "fromAirport" ? "destinationAddress" : "pickupAddress";
    const other = getValues(otherField);

    setValue(airportField, business.airport, { shouldValidate: true });
    // Only replace the other field if it is empty or still holds what we filled in before.
    if (!other || other === business.airport || other === lastCommunity.current) {
      setValue(otherField, next.community, { shouldValidate: true });
    }
    lastCommunity.current = next.community;
  };

  const onValid = (data: BookingData) => {
    if (fare) {
      const otherField = fare.direction === "fromAirport" ? "destinationAddress" : "pickupAddress";
      if (data[otherField].trim().toLowerCase() === fare.community.trim().toLowerCase()) {
        setError(otherField, { type: "manual", message: "Add your street address after the community name." });
        setFocus(otherField);
        return;
      }
    }
    setSubmitError("");
    setFormData(data);
    setShowPaymentModal(true);
  };

  const confirmBooking = async (paymentOption: "PAY_IN_CAR" | "CARD") => {
    if (!formData) return;
    setIsLoading(true);
    setShowPaymentModal(false);
    setSubmitError("");

    try {
      const fareNote = fare
        ? `Fixed fare $${fare.amount} (${fare.community}, ${
            fare.direction === "fromAirport" ? "from" : "to"
          } the airport, HST included).`
        : "";
      const notes = [formData.notes?.trim(), fareNote].filter(Boolean).join(" ");

      const payload = {
        ...formData,
        passengers: Number(formData.passengers),
        luggage: formData.luggage ? Number(formData.luggage) : 0,
        notes: notes || undefined,
        preferredVehicleType: "SEDAN", // the server expects this field; the dispatcher assigns the real vehicle
        paymentOption,
        pickupPlaceId: null,
        destinationPlaceId: null,
      };

      const response = await api.post("/bookings", payload);
      navigate(`/booking-success/${response.data.data.id}`);
    } catch (error: any) {
      console.error("Booking Error:", error);
      setSubmitError(
        error.response?.data?.message ?? "We couldn't complete your booking. Check your details and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen bg-neutral-100 ${ui.font}`}>
      <header className="bg-black text-white">
        <div className={`${ui.container} flex h-16 items-center justify-between`}>
          <Link to="/" aria-label="Nova Ride home" className={`rounded ${ui.focus}`}>
            <img src="/logo.png" alt="Nova Ride Premium Taxi and Limo" className="h-12 w-auto" />
          </Link>
          <a
            href={business.phoneHref}
            className={`rounded px-2 py-1 text-sm font-medium text-white/80 hover:text-white ${ui.focus}`}
          >
            Call {business.phone}
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          Book your ride
        </h1>
        <p className="mt-3 text-neutral-600">
          Fixed fares include HST. Cancel up to {business.freeCancellationHours} hour before
          pickup at no charge.
        </p>

        <div className="mt-8">
          <FarePicker initial={prefill.fare} onChange={onFareChange} />
        </div>

        <form onSubmit={handleSubmit(onValid)} noValidate className="mt-8 space-y-6">
          <section className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-neutral-900">Your trip</h2>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <Field
                id="pickupAddress"
                label="Pickup address"
                hint={pickupHint}
                error={errors.pickupAddress?.message}
                className="md:col-span-2"
              >
                <input
                  type="text"
                  placeholder="Street address, hotel, or airport"
                  className={inputClass}
                  {...aria("pickupAddress", errors.pickupAddress?.message)}
                  {...register("pickupAddress")}
                />
              </Field>

              <Field
                id="destinationAddress"
                label="Destination address"
                hint={destinationHint}
                error={errors.destinationAddress?.message}
                className="md:col-span-2"
              >
                <input
                  type="text"
                  placeholder="Street address, hotel, or airport"
                  className={inputClass}
                  {...aria("destinationAddress", errors.destinationAddress?.message)}
                  {...register("destinationAddress")}
                />
              </Field>

              <Field id="pickupDateTime" label="Pickup date and time" error={errors.pickupDateTime?.message}>
                <input
                  type="datetime-local"
                  min={minDateTime}
                  className={inputClass}
                  {...aria("pickupDateTime", errors.pickupDateTime?.message)}
                  {...register("pickupDateTime")}
                />
              </Field>

              <Field
                id="flightNumber"
                label="Flight number (optional)"
                hint="We use it to track your flight."
              >
                <input
                  placeholder="AC123"
                  className={inputClass}
                  {...aria("flightNumber")}
                  {...register("flightNumber")}
                />
              </Field>

              <Field id="passengers" label="Passengers" error={errors.passengers?.message}>
                <input
                  type="number"
                  min="1"
                  max="7"
                  inputMode="numeric"
                  className={inputClass}
                  {...aria("passengers", errors.passengers?.message)}
                  {...register("passengers")}
                />
              </Field>

              <Field id="luggage" label="Bags (optional)" error={errors.luggage?.message}>
                <input
                  type="number"
                  min="0"
                  inputMode="numeric"
                  className={inputClass}
                  {...aria("luggage", errors.luggage?.message)}
                  {...register("luggage")}
                />
              </Field>
            </div>
          </section>

          <section className="rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
            <h2 className="text-lg font-semibold text-neutral-900">Your details</h2>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <Field id="customerName" label="Full name" error={errors.customerName?.message}>
                <input
                  autoComplete="name"
                  className={inputClass}
                  {...aria("customerName", errors.customerName?.message)}
                  {...register("customerName")}
                />
              </Field>

              <Field id="customerPhone" label="Phone" error={errors.customerPhone?.message}>
                <input
                  type="tel"
                  autoComplete="tel"
                  className={inputClass}
                  {...aria("customerPhone", errors.customerPhone?.message)}
                  {...register("customerPhone")}
                />
              </Field>

              <Field
                id="customerEmail"
                label="Email"
                error={errors.customerEmail?.message}
                className="md:col-span-2"
              >
                <input
                  type="email"
                  autoComplete="email"
                  className={inputClass}
                  {...aria("customerEmail", errors.customerEmail?.message)}
                  {...register("customerEmail")}
                />
              </Field>

              <Field id="notes" label="Notes for your driver (optional)" className="md:col-span-2">
                <textarea
                  placeholder="Child seat, extra stop, or anything else we should know"
                  className={`${inputClass} min-h-[96px]`}
                  {...aria("notes")}
                  {...register("notes")}
                />
              </Field>
            </div>
          </section>

          {submitError && (
            <p role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              {submitError}
            </p>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`${ui.btnPrimary} w-full py-4 text-base disabled:opacity-60`}
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
                Processing
              </>
            ) : (
              "Continue to payment"
            )}
          </button>
        </form>

        <div className="mt-6">
          <CustomBookingCard />
        </div>

        <section className="mt-6 rounded-xl border border-neutral-200 bg-white p-5 sm:p-6">
          <h2 className="text-lg font-semibold text-neutral-900">Booking policy</h2>
          <dl className="mt-4 grid gap-5 text-sm md:grid-cols-3">
            <div>
              <dt className="font-semibold text-neutral-900">Free cancellation</dt>
              <dd className="mt-1 text-neutral-600">
                Cancel up to {business.freeCancellationHours} hour before pickup at no charge.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-neutral-900">No-shows</dt>
              <dd className="mt-1 text-neutral-600">
                If you aren&rsquo;t at the pickup location within 15 minutes of the scheduled time,
                the booking counts as a no-show and isn&rsquo;t refunded.
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-neutral-900">Refunds</dt>
              <dd className="mt-1 text-neutral-600">
                Refunds go back to your original payment method within 5 to 7 business days.
              </dd>
            </div>
          </dl>
        </section>
      </main>

      {showPaymentModal && formData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowPaymentModal(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="payment-title"
            className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setShowPaymentModal(false)}
              aria-label="Close"
              className={`absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full text-neutral-600 hover:bg-neutral-100 ${ui.focus}`}
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <h2 id="payment-title" className="text-2xl font-semibold tracking-tight text-neutral-900">
              Choose how to pay
            </h2>

            <div className="mt-5 space-y-2.5 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm">
              <SummaryRow icon={<MapPin className="h-4 w-4" aria-hidden="true" />} label="From">
                {formData.pickupAddress}
              </SummaryRow>
              <SummaryRow icon={<MapPin className="h-4 w-4" aria-hidden="true" />} label="To">
                {formData.destinationAddress}
              </SummaryRow>
              <SummaryRow icon={<Users className="h-4 w-4" aria-hidden="true" />} label="Passengers">
                {Number(formData.passengers)}
                {Number(formData.luggage ?? 0) > 0 && `, ${Number(formData.luggage)} bags`}
              </SummaryRow>
              <SummaryRow icon={<Calendar className="h-4 w-4" aria-hidden="true" />} label="Pickup">
                {formatDate(formData.pickupDateTime)}
              </SummaryRow>
              {formData.flightNumber && (
                <SummaryRow icon={<Plane className="h-4 w-4" aria-hidden="true" />} label="Flight">
                  {formData.flightNumber}
                </SummaryRow>
              )}
              {fare && (
                <p className="border-t border-neutral-200 pt-2.5 font-semibold text-neutral-900">
                  Fixed fare ${fare.amount}, HST included
                </p>
              )}
            </div>

            <div className="mt-5 space-y-3">
              <button
                type="button"
                onClick={() => confirmBooking("PAY_IN_CAR")}
                className={`flex w-full items-center gap-4 rounded-xl border border-neutral-300 p-4 text-left hover:border-black ${ui.focus}`}
              >
                <Banknote className="h-6 w-6 shrink-0 text-neutral-700" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-neutral-900">Pay in car</span>
                  <span className="block text-sm text-neutral-600">Cash or card on arrival</span>
                </span>
              </button>

              <button
                type="button"
                onClick={() => confirmBooking("CARD")}
                className={`flex w-full items-center gap-4 rounded-xl border border-neutral-300 p-4 text-left hover:border-black ${ui.focus}`}
              >
                <CreditCard className="h-6 w-6 shrink-0 text-neutral-700" aria-hidden="true" />
                <span>
                  <span className="block font-semibold text-neutral-900">Pay by card</span>
                  <span className="block text-sm text-neutral-600">Visa, Mastercard, Apple Pay</span>
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowPaymentModal(false)}
              className={`mt-4 w-full rounded-md py-3 text-sm font-medium text-neutral-600 hover:text-neutral-900 ${ui.focus}`}
            >
              Go back
            </button>
          </div>
        </div>
      )}

      {isLoading && (
        <div
          role="status"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60"
        >
          <div className="flex flex-col items-center rounded-2xl bg-white p-8 shadow-2xl">
            <Loader2 className="h-10 w-10 animate-spin text-black" aria-hidden="true" />
            <p className="mt-4 font-medium text-neutral-900">Processing your booking</p>
            <p className="text-sm text-neutral-500">This takes a few seconds.</p>
          </div>
        </div>
      )}
    </div>
  );
}