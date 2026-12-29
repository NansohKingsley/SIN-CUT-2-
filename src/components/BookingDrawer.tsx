import { Check, MessageCircle, Trash2, X } from 'lucide-react';
import { type FormEvent, useEffect, useState } from 'react';
import {
  type BarbershopService,
  formatNaira,
  type Hairstyle,
  LANGTANG_AREAS,
  type SavedBooking,
  TIME_SLOTS,
  WHATSAPP_DISPLAY,
} from '../data/hairstyles';
import { StyleImage } from './StyleImage';

interface BookingDrawerProps {
  open: boolean;
  initialTab: 'book' | 'saved';
  initialNote?: string;
  hairstyles: Hairstyle[];
  services: BarbershopService[];
  selectedCutId: string;
  selectedServiceId: string;
  savedBookings: SavedBooking[];
  onClose: () => void;
  onCreateBooking: (booking: SavedBooking) => void;
  onCancelBooking: (id: string) => void;
}

function getNextWorkingDayIso() {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  if (date.getDay() === 0) {
    date.setDate(date.getDate() + 1);
  }
  return date.toISOString().split('T')[0];
}

function isSundayIso(iso: string): boolean {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return false;
  return new Date(y, m - 1, d).getDay() === 0;
}

function buildWhatsAppBookingUrl(booking: SavedBooking): string {
  const text = [
    `Hello Selbol (Sin Cut), I just booked a home visit:`,
    `• Cut: ${booking.hairstyleName}`,
    `• Service: ${booking.serviceName}`,
    `• Area: ${booking.areaName}`,
    `• Address: ${booking.address}`,
    `• Date & Time: ${booking.date} at ${booking.time}`,
    `• Total: ${formatNaira(booking.totalPrice)}`,
    `• Name: ${booking.clientName} (${booking.phone})`,
    booking.notes ? `• Notes: ${booking.notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');
  return `https://wa.me/2349160070559?text=${encodeURIComponent(text)}`;
}

export function BookingDrawer({
  open,
  initialTab,
  initialNote = '',
  hairstyles,
  services,
  selectedCutId,
  selectedServiceId,
  savedBookings,
  onClose,
  onCreateBooking,
  onCancelBooking,
}: BookingDrawerProps) {
  const [tab, setTab] = useState<'book' | 'saved'>(initialTab);
  const [cutId, setCutId] = useState(selectedCutId);
  const [serviceId, setServiceId] = useState(selectedServiceId);
  const [areaId, setAreaId] = useState(LANGTANG_AREAS[0].id);
  const [date, setDate] = useState(getNextWorkingDayIso);
  const [time, setTime] = useState(TIME_SLOTS[2]);
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<SavedBooking | null>(null);

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      setCutId(selectedCutId);
      setServiceId(selectedServiceId);
      setNotes(initialNote);
      setError('');
      setConfirmed(null);
    }
  }, [open, initialTab, initialNote, selectedCutId, selectedServiceId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const chosenCut = hairstyles.find((h) => h.id === cutId) || hairstyles[0];
  const chosenService = services.find((s) => s.id === serviceId) || services[0];
  const chosenArea = LANGTANG_AREAS.find((a) => a.id === areaId) || LANGTANG_AREAS[0];
  const liveTotal = chosenService.price + chosenArea.fee;
  const selectedIsSunday = isSundayIso(date);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (isSundayIso(date)) {
      setError('We are closed on Sundays. Please pick a day from Monday to Saturday.');
      return;
    }
    if (!clientName.trim()) {
      setError('Please enter your name so Selbol can confirm your home visit.');
      return;
    }
    if (!phone.trim() || phone.trim().length < 7) {
      setError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!address.trim() || address.trim().length < 4) {
      setError('Please enter your compound or street address in Langtang North.');
      return;
    }
    setError('');

    const booking: SavedBooking = {
      id: `sc-${Date.now()}`,
      createdAt: new Date().toISOString(),
      hairstyleId: chosenCut.id,
      hairstyleName: chosenCut.name,
      hairstyleImage: chosenCut.image,
      serviceId: chosenService.id,
      serviceName: chosenService.name,
      areaId: chosenArea.id,
      areaName: chosenArea.name,
      areaFee: chosenArea.fee,
      date,
      time,
      clientName: clientName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      notes: notes.trim(),
      totalPrice: liveTotal,
      durationMin: chosenService.durationMin,
    };

    onCreateBooking(booking);
    setConfirmed(booking);
    setClientName('');
    setPhone('');
    setAddress('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Home service appointment booking"
    >
      <button
        type="button"
        aria-label="Close booking panel"
        onClick={onClose}
        className="absolute inset-0 cursor-pointer bg-black/70 backdrop-blur-[3px]"
      />

      <div className="relative z-10 flex h-[92svh] w-full max-w-[520px] self-end flex-col rounded-t-[22px] border-t border-[#C98E1F]/30 bg-[#14110D] text-[#F6F2EA] shadow-2xl sm:h-full sm:self-auto sm:rounded-none sm:border-l sm:border-t-0">
        {/* Mobile grab handle */}
        <div className="flex justify-center pt-2.5 sm:hidden" aria-hidden="true">
          <span className="h-1 w-10 rounded-full bg-[#F6F2EA]/25" />
        </div>
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F6F2EA]/12 px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <h2 className="font-editorial text-[24px] font-medium italic leading-none text-[#F6F2EA] sm:text-[28px]">
              Book Your Time Slot
            </h2>
            <p className="mt-1 text-[13px] text-[#DFA330]">
              Langtang North · Home service only · Mon–Sat
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#F6F2EA]/18 text-[#F6F2EA] transition-colors hover:border-[#C98E1F] hover:text-[#DFA330]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="px-5 pt-3.5 sm:px-6 sm:pt-4">
          <div className="grid grid-cols-2 gap-1 rounded-lg border border-[#F6F2EA]/10 bg-[#1C1812] p-1">
            <button
              type="button"
              onClick={() => {
                setTab('book');
                setConfirmed(null);
              }}
              className={`cursor-pointer rounded-md py-2.5 text-[13px] font-semibold transition-colors ${
                tab === 'book'
                  ? 'bg-[#C98E1F] text-[#120F09]'
                  : 'text-[#F6F2EA]/68 hover:text-[#F6F2EA]'
              }`}
            >
              New home visit
            </button>
            <button
              type="button"
              onClick={() => setTab('saved')}
              className={`cursor-pointer rounded-md py-2.5 text-[13px] font-semibold tabular-nums transition-colors ${
                tab === 'saved'
                  ? 'bg-[#C98E1F] text-[#120F09]'
                  : 'text-[#F6F2EA]/68 hover:text-[#F6F2EA]'
              }`}
            >
              My bookings ({savedBookings.length})
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6 sm:py-6">
          {tab === 'book' && confirmed ? (
            <div className="flex flex-col items-start gap-5 pt-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#C98E1F] text-[#120F09]">
                <Check className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-editorial text-[30px] font-medium italic leading-tight">
                  Slot saved, {confirmed.clientName}.
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#F6F2EA]/74">
                  Send this booking directly to Selbol on WhatsApp ({WHATSAPP_DISPLAY}) to confirm arrival time in{' '}
                  <strong className="font-medium text-[#F6F2EA]">
                    {confirmed.areaName}
                  </strong>
                  .
                </p>
              </div>

              <div className="flex w-full items-center gap-4 border-y border-[#F6F2EA]/12 py-4">
                <div className="h-20 w-16 shrink-0 overflow-hidden rounded-[8px]">
                  <StyleImage
                    src={confirmed.hairstyleImage}
                    alt={confirmed.hairstyleName}
                    fallbackTitle={confirmed.hairstyleName}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1 text-[13px]">
                  <p className="font-medium text-[#F6F2EA]">{confirmed.serviceName}</p>
                  <p className="mt-0.5 text-[#F6F2EA]/65">
                    {confirmed.date} at {confirmed.time} · {confirmed.areaName}
                  </p>
                  <p className="mt-1 font-semibold text-[#DFA330] tabular-nums">
                    {formatNaira(confirmed.totalPrice)} total
                  </p>
                </div>
              </div>

              <div className="flex w-full flex-wrap gap-3">
                <a
                  href={buildWhatsAppBookingUrl(confirmed)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[6px] bg-[#C98E1F] px-5 py-2.5 text-[13px] font-semibold text-[#120F09] hover:bg-[#DFA330]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send via WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setTab('saved')}
                  className="cursor-pointer rounded-[6px] border border-[#F6F2EA]/25 px-5 py-2.5 text-[13px] font-medium text-[#F6F2EA]"
                >
                  My bookings
                </button>
              </div>
            </div>
          ) : tab === 'book' ? (
            <form id="booking-form" onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[12px] font-medium text-[#F6F2EA]/68">
                  Hairstyle reference
                </label>
                <div className="no-scrollbar mt-2 flex gap-2.5 overflow-x-auto pb-1">
                  {hairstyles.map((cut) => {
                    const active = cut.id === cutId;
                    return (
                      <button
                        key={cut.id}
                        type="button"
                        onClick={() => setCutId(cut.id)}
                        className={`flex w-[76px] shrink-0 cursor-pointer flex-col gap-1 text-left transition-opacity ${
                          active ? 'opacity-100' : 'opacity-60 hover:opacity-100'
                        }`}
                      >
                        <div
                          className={`aspect-[3/4] w-full overflow-hidden rounded-[8px] ${
                            active
                              ? 'ring-2 ring-[#C98E1F] ring-offset-2 ring-offset-[#14110D]'
                              : 'ring-1 ring-[#F6F2EA]/12'
                          }`}
                        >
                          <StyleImage
                            src={cut.image}
                            alt={cut.name}
                            fallbackTitle={cut.shortLabel}
                            fallbackBg="#1D1913"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <span className="truncate text-[11px] font-medium text-[#F6F2EA]">
                          {cut.shortLabel}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-service"
                  className="block text-[12px] font-medium text-[#F6F2EA]/68"
                >
                  Service (hair or beard grooming)
                </label>
                <select
                  id="booking-service"
                  value={serviceId}
                  onChange={(e) => setServiceId(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-lg border border-[#F6F2EA]/16 bg-[#1E1A14] px-3 text-[16px] text-[#F6F2EA] focus:border-[#C98E1F] focus:outline-none sm:h-11 sm:text-[14px]"
                >
                  {services.map((service) => (
                    <option key={service.id} value={service.id}>
                      {service.name} — {formatNaira(service.price)} ({service.durationMin} min)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="booking-area"
                  className="block text-[12px] font-medium text-[#F6F2EA]/68"
                >
                  Your area in Langtang North (updates total clearly)
                </label>
                <select
                  id="booking-area"
                  value={areaId}
                  onChange={(e) => setAreaId(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-lg border border-[#F6F2EA]/16 bg-[#1E1A14] px-3 text-[16px] text-[#F6F2EA] focus:border-[#C98E1F] focus:outline-none sm:h-11 sm:text-[14px]"
                >
                  {LANGTANG_AREAS.map((area) => (
                    <option key={area.id} value={area.id}>
                      {area.name} — {area.fee === 0 ? 'No travel fee' : `+${formatNaira(area.fee)} travel`} ({area.eta})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-[12px] font-medium text-[#F6F2EA]/68"
                  >
                    Visit date (Monday – Saturday only)
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    value={date}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (isSundayIso(e.target.value)) {
                        setError('Closed on Sundays — please choose Monday to Saturday.');
                      } else {
                        setError('');
                      }
                    }}
                    className={`mt-1.5 h-12 w-full rounded-lg border bg-[#1E1A14] px-3 text-[16px] text-[#F6F2EA] tabular-nums focus:outline-none sm:h-11 sm:text-[14px] ${
                      selectedIsSunday
                        ? 'border-[#E06D53]'
                        : 'border-[#F6F2EA]/16 focus:border-[#C98E1F]'
                    }`}
                  />
                  {selectedIsSunday && (
                    <p className="mt-1 text-[12px] font-medium text-[#E06D53]">
                      Sundays are off-duty. Please pick Monday to Saturday.
                    </p>
                  )}
                </div>

                <div>
                  <span className="block text-[12px] font-medium text-[#F6F2EA]/68">
                    Preferred arrival time
                  </span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2 sm:grid-cols-4">
                    {TIME_SLOTS.map((slot) => {
                      const active = slot === time;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTime(slot)}
                          className={`cursor-pointer rounded-lg border py-2 text-[13px] font-medium tabular-nums transition-colors ${
                            active
                              ? 'border-[#C98E1F] bg-[#C98E1F] text-[#120F09] font-semibold'
                              : 'border-[#F6F2EA]/14 bg-[#1E1A14] text-[#F6F2EA] hover:border-[#C98E1F]/65'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-[12px] font-medium text-[#F6F2EA]/68"
                  >
                    Full name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Nanbol Lohfa"
                    className="mt-1.5 h-12 w-full rounded-lg border border-[#F6F2EA]/16 bg-[#1E1A14] px-3 text-[16px] text-[#F6F2EA] placeholder:text-[#F6F2EA]/35 focus:border-[#C98E1F] focus:outline-none sm:h-11 sm:text-[14px]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[12px] font-medium text-[#F6F2EA]/68"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0916 007 0559"
                    className="mt-1.5 h-12 w-full rounded-lg border border-[#F6F2EA]/16 bg-[#1E1A14] px-3 text-[16px] text-[#F6F2EA] placeholder:text-[#F6F2EA]/35 tabular-nums focus:border-[#C98E1F] focus:outline-none sm:h-11 sm:text-[14px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-address"
                  className="block text-[12px] font-medium text-[#F6F2EA]/68"
                >
                  House / compound description
                </label>
                <input
                  id="booking-address"
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House number, street, compound or nearby landmark"
                  className="mt-1.5 h-12 w-full rounded-lg border border-[#F6F2EA]/16 bg-[#1E1A14] px-3 text-[16px] text-[#F6F2EA] placeholder:text-[#F6F2EA]/35 focus:border-[#C98E1F] focus:outline-none sm:h-11 sm:text-[14px]"
                />
              </div>

              <div>
                <label
                  htmlFor="booking-notes"
                  className="block text-[12px] font-medium text-[#F6F2EA]/68"
                >
                  Beard or cut notes (optional)
                </label>
                <textarea
                  id="booking-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Include full beard trim, sharp cheek carving..."
                  className="mt-1.5 w-full rounded-lg border border-[#F6F2EA]/16 bg-[#1E1A14] px-3 py-2.5 text-[16px] text-[#F6F2EA] placeholder:text-[#F6F2EA]/35 focus:border-[#C98E1F] focus:outline-none sm:text-[14px]"
                />
              </div>

              {error && (
                <p role="alert" className="text-[13px] font-medium text-[#E06D53]">
                  {error}
                </p>
              )}
            </form>
          ) : (
            <div className="space-y-4">
              {savedBookings.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#F6F2EA]/20 p-8 text-center">
                  <p className="font-editorial text-[24px] font-medium italic text-[#F6F2EA]">
                    No home visits yet
                  </p>
                  <p className="mt-1 text-[13px] text-[#F6F2EA]/65">
                    Pick a hairstyle or beard service to book Selbol Nanbol within Langtang North.
                  </p>
                  <button
                    type="button"
                    onClick={() => setTab('book')}
                    className="mt-5 cursor-pointer rounded-[6px] bg-[#C98E1F] px-5 py-2.5 text-[13px] font-semibold text-[#120F09]"
                  >
                    Book Your Time Slot
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#F6F2EA]/12 border-y border-[#F6F2EA]/12">
                  {savedBookings.map((booking) => (
                    <li key={booking.id} className="flex gap-4 py-4">
                      <div className="h-20 w-16 shrink-0 overflow-hidden rounded-[8px]">
                        <StyleImage
                          src={booking.hairstyleImage}
                          alt={booking.hairstyleName}
                          fallbackTitle={booking.hairstyleName}
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[14px] font-semibold text-[#F6F2EA]">
                              {booking.hairstyleName}
                            </p>
                            <p className="text-[12px] text-[#F6F2EA]/65">
                              {booking.serviceName}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onCancelBooking(booking.id)}
                            aria-label={`Remove booking for ${booking.hairstyleName}`}
                            className="cursor-pointer rounded-full p-1.5 text-[#F6F2EA]/45 transition-colors hover:bg-[#F6F2EA]/10 hover:text-[#E06D53]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-2 flex flex-wrap items-center gap-2 text-[12px] text-[#F6F2EA]/72 tabular-nums">
                          <span>{booking.date}</span>
                          <span aria-hidden="true">·</span>
                          <span>{booking.time}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#DFA330]">
                            {formatNaira(booking.totalPrice)}
                          </span>
                        </div>
                        {booking.areaName && (
                          <p className="mt-1 truncate text-[12px] text-[#F6F2EA]/62">
                            {booking.areaName} — {booking.address}
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Footer Live Price Breakdown */}
        {tab === 'book' && !confirmed && (
          <div className="border-t border-[#C98E1F]/22 bg-[#0E0C09] px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-6 sm:pb-4">
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="truncate text-[11px] text-[#F6F2EA]/68 tabular-nums">
                  {chosenArea.name} · {formatNaira(chosenService.price)}
                  {chosenArea.fee > 0 ? ` + ${formatNaira(chosenArea.fee)}` : ' (base)'}
                </p>
                <p className="text-[19px] font-semibold text-[#DFA330] tabular-nums">
                  {formatNaira(liveTotal)}
                </p>
              </div>
              <button
                type="submit"
                form="booking-form"
                className="cursor-pointer rounded-[10px] bg-[#C98E1F] px-6 py-3.5 text-[13px] font-semibold text-[#120F09] whitespace-nowrap transition-colors duration-150 hover:bg-[#DFA330] sm:rounded-[6px] sm:py-3"
              >
                Confirm Slot
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
