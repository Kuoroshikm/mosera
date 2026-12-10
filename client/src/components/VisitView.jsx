import { useState } from 'react';
import { CheckCircle2, Clock, MapPin, Ticket } from 'lucide-react';

export default function VisitView({ config }) {
  const { visit } = config;
  const [formState, setFormState] = useState({
    visitorName: '',
    visitorEmail: '',
    visitDate: '',
    timeSlot: visit.timeSlots[0],
    ticketTypeId: visit.ticketPrices[0].id,
    quantity: 2,
  });
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  const selectedTier =
    visit.ticketPrices.find((t) => t.id === formState.ticketTypeId) ||
    visit.ticketPrices[0];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSubmitting(true);

    try {
      const response = await fetch(config.api.endpoints.reservations, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formState,
          quantity: Number(formState.quantity),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setErrorMessage(data.error || 'Unable to complete reservation.');
      } else {
        setConfirmation(data.reservation);
      }
    } catch {
      setErrorMessage('Network error while contacting the museum ticketing desk.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
      <header className="p-6 sm:p-10 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] shadow-quest">
        <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
          Visitor Planning & Admission
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#F5E6D3]">
          Visit Us
        </h1>
        <p className="mt-2 text-base text-[#BFA98A] max-w-2xl">
          Plan your arrival with gallery hours, admission rates, transit directions, and timed entry reservations.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Opening Hours, Ticket Prices, Location & Directions */}
        <div className="lg:col-span-7 space-y-8">
          {/* 1. OPENING HOURS */}
          <section
            id="opening-hours"
            className="p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <Clock className="w-5 h-5 text-[#CA8A04]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#F5E6D3]">
                Opening Hours
              </h2>
            </div>

            <div className="divide-y divide-[#3D2517] border-t border-b border-[#3D2517]">
              {visit.openingHours.map((row) => (
                <div
                  key={row.days}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-medium text-[#F5E6D3]">{row.days}</p>
                    <p className="text-xs text-[#BFA98A]">{row.note}</p>
                  </div>
                  <p className="font-mono-tabular text-sm font-medium text-[#CA8A04]">
                    {row.hours}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 2. TICKET PRICES */}
          <section
            id="ticket-prices"
            className="p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <Ticket className="w-5 h-5 text-[#CA8A04]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#F5E6D3]">
                Ticket Prices
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {visit.ticketPrices.map((tier) => (
                <div
                  key={tier.id}
                  className="p-4 rounded-[4px] bg-[#3D2517] border border-[#5C3D2E] flex flex-col justify-between gap-2"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-[#F5E6D3]">
                      {tier.label}
                    </h3>
                    <span className="font-mono-tabular text-base font-semibold text-[#CA8A04]">
                      ${tier.price}
                    </span>
                  </div>
                  <p className="text-xs text-[#BFA98A] leading-relaxed">{tier.detail}</p>
                </div>
              ))}
            </div>
          </section>

          {/* 3. LOCATION & DIRECTIONS */}
          <section
            id="location-&-directions"
            className="p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] space-y-4"
          >
            <div className="flex items-center gap-2.5">
              <MapPin className="w-5 h-5 text-[#CA8A04]" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#F5E6D3]">
                Location & Directions
              </h2>
            </div>

            <dl className="divide-y divide-[#3D2517] border-t border-b border-[#3D2517] text-sm">
              <div className="py-3 space-y-1">
                <dt className="font-display text-xs uppercase tracking-wider text-[#CA8A04]">
                  Address
                </dt>
                <dd className="text-[#F5E6D3]">{visit.locationDirections.address}</dd>
              </div>
              <div className="py-3 space-y-1">
                <dt className="font-display text-xs uppercase tracking-wider text-[#CA8A04]">
                  Public Transit
                </dt>
                <dd className="text-[#BFA98A]">{visit.locationDirections.transit}</dd>
              </div>
              <div className="py-3 space-y-1">
                <dt className="font-display text-xs uppercase tracking-wider text-[#CA8A04]">
                  Parking
                </dt>
                <dd className="text-[#BFA98A]">{visit.locationDirections.parking}</dd>
              </div>
              <div className="py-3 space-y-1">
                <dt className="font-display text-xs uppercase tracking-wider text-[#CA8A04]">
                  Accessibility
                </dt>
                <dd className="text-[#BFA98A]">{visit.locationDirections.accessibility}</dd>
              </div>
            </dl>
          </section>
        </div>

        {/* Right Column: Interactive Ticket Reservation Form */}
        <section
          aria-labelledby="booking-heading"
          className="lg:col-span-5 p-6 sm:p-8 rounded-[4px] bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] shadow-quest-md space-y-6"
        >
          <div>
            <p className="font-display text-xs uppercase tracking-[0.12em] text-[#CA8A04]">
              Timed Admission
            </p>
            <h2
              id="booking-heading"
              className="mt-1 font-display text-2xl font-semibold text-[#F5E6D3]"
            >
              Reserve Gallery Pass
            </h2>
          </div>

          {confirmation ? (
            <div className="p-5 rounded-[4px] bg-[#22C55E]/10 border border-[#22C55E]/40 space-y-4">
              <div className="flex items-center gap-2 text-[#22C55E]">
                <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span className="font-display text-sm font-semibold uppercase tracking-wider">
                  Reservation Confirmed
                </span>
              </div>

              <dl className="divide-y divide-[#3D2517] text-sm">
                <div className="py-2 flex justify-between gap-2">
                  <dt className="text-[#BFA98A]">Reference</dt>
                  <dd className="font-mono-tabular font-semibold text-[#F5E6D3]">
                    {confirmation.reference}
                  </dd>
                </div>
                <div className="py-2 flex justify-between gap-2">
                  <dt className="text-[#BFA98A]">Guest</dt>
                  <dd className="text-[#F5E6D3]">{confirmation.visitorName}</dd>
                </div>
                <div className="py-2 flex justify-between gap-2">
                  <dt className="text-[#BFA98A]">Schedule</dt>
                  <dd className="font-mono-tabular text-[#F5E6D3]">
                    {confirmation.visitDate} · {confirmation.timeSlot}
                  </dd>
                </div>
                <div className="py-2 flex justify-between gap-2">
                  <dt className="text-[#BFA98A]">Passes</dt>
                  <dd className="font-mono-tabular text-[#F5E6D3]">
                    {confirmation.quantity} × {confirmation.ticketTier}
                  </dd>
                </div>
                <div className="py-2 flex justify-between gap-2">
                  <dt className="text-[#BFA98A]">Total Due at Desk</dt>
                  <dd className="font-mono-tabular font-semibold text-[#CA8A04]">
                    ${confirmation.totalAmount} {confirmation.currency}
                  </dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => setConfirmation(null)}
                className="w-full py-2.5 border border-[#CA8A04] text-[#CA8A04] rounded-[4px] font-display text-xs uppercase tracking-wider hover:bg-[#CA8A04]/10 transition-colors cursor-pointer"
              >
                Book Another Visit
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="visitorName"
                  className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="visitorName"
                  type="text"
                  required
                  value={formState.visitorName}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, visitorName: e.target.value }))
                  }
                  placeholder="Elena Rostova"
                  className="w-full h-10 px-3 rounded-[4px] bg-[#1A0F0A] border border-[#5C3D2E] text-sm text-[#F5E6D3] placeholder:text-[#BFA98A]/60 hover:border-[#CA8A04] focus:outline-none focus:border-2 focus:border-[#CA8A04]"
                />
              </div>

              <div>
                <label
                  htmlFor="visitorEmail"
                  className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                >
                  Email Address
                </label>
                <input
                  id="visitorEmail"
                  type="email"
                  required
                  value={formState.visitorEmail}
                  onChange={(e) =>
                    setFormState((s) => ({ ...s, visitorEmail: e.target.value }))
                  }
                  placeholder="elena@example.org"
                  className="w-full h-10 px-3 rounded-[4px] bg-[#1A0F0A] border border-[#5C3D2E] text-sm text-[#F5E6D3] placeholder:text-[#BFA98A]/60 hover:border-[#CA8A04] focus:outline-none focus:border-2 focus:border-[#CA8A04]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="visitDate"
                    className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="visitDate"
                    type="date"
                    required
                    value={formState.visitDate}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, visitDate: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-[4px] bg-[#1A0F0A] border border-[#5C3D2E] text-sm text-[#F5E6D3] hover:border-[#CA8A04] focus:outline-none focus:border-2 focus:border-[#CA8A04]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="timeSlot"
                    className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                  >
                    Entry Window
                  </label>
                  <select
                    id="timeSlot"
                    value={formState.timeSlot}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, timeSlot: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-[4px] bg-[#1A0F0A] border border-[#5C3D2E] text-sm text-[#F5E6D3] hover:border-[#CA8A04] focus:outline-none focus:border-2 focus:border-[#CA8A04]"
                  >
                    {visit.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="ticketTypeId"
                    className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                  >
                    Admission Tier
                  </label>
                  <select
                    id="ticketTypeId"
                    value={formState.ticketTypeId}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, ticketTypeId: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-[4px] bg-[#1A0F0A] border border-[#5C3D2E] text-sm text-[#F5E6D3] hover:border-[#CA8A04] focus:outline-none focus:border-2 focus:border-[#CA8A04]"
                  >
                    {visit.ticketPrices.map((tier) => (
                      <option key={tier.id} value={tier.id}>
                        {tier.label} (${tier.price})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="quantity"
                    className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                  >
                    Quantity
                  </label>
                  <input
                    id="quantity"
                    type="number"
                    min={1}
                    max={config.validation.maxTicketsPerBooking}
                    value={formState.quantity}
                    onChange={(e) =>
                      setFormState((s) => ({ ...s, quantity: e.target.value }))
                    }
                    className="w-full h-10 px-3 rounded-[4px] bg-[#1A0F0A] border border-[#5C3D2E] text-sm font-mono-tabular text-[#F5E6D3] hover:border-[#CA8A04] focus:outline-none focus:border-2 focus:border-[#CA8A04]"
                  />
                </div>
              </div>

              <div className="p-3.5 rounded-[4px] bg-[#3D2517] border border-[#5C3D2E] flex items-center justify-between text-sm">
                <span className="text-[#BFA98A]">Estimated Total</span>
                <span className="font-mono-tabular font-semibold text-[#CA8A04]">
                  ${selectedTier.price * (Number(formState.quantity) || 0)} {selectedTier.currency}
                </span>
              </div>

              {errorMessage ? (
                <p
                  role="alert"
                  className="p-3 rounded-[4px] bg-[#991B1B]/20 border border-[#991B1B] text-xs text-[#F5E6D3]"
                >
                  {errorMessage}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] font-display text-xs font-semibold uppercase tracking-wider shadow-quest-sm hover:bg-[#DAA520] disabled:opacity-35 disabled:cursor-not-allowed transition-all cursor-pointer"
              >
                {submitting ? 'Confirming Reservation...' : 'Confirm Timed Entry'}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
