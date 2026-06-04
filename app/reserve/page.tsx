'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useApp } from '@/context/AppContext';
import Link from 'next/link';
import { ChevronLeft, PartyPopper, ArrowRight } from 'lucide-react';

function fmt12(time: string) {
  const [h, m] = time.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}${m ? ':' + String(m).padStart(2, '0') : ''} ${ampm}`;
}

function ReserveForm() {
  const params = useSearchParams();
  const { venues, addBooking } = useApp();

  const venueId = params.get('venueId') ?? '';
  const courtId = params.get('courtId') ?? '';
  const slotId = params.get('slotId') ?? '';

  const venue = venues.find((v) => v.id === venueId);
  const court = venue?.courts.find((c) => c.id === courtId);
  const slot = court?.slots.find((s) => s.id === slotId);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!venue || !court || !slot) {
    return (
      <div className="text-center py-16 text-ink-tertiary">
        <p className="text-sm">Invalid reservation link.</p>
        <Link href="/" className="text-accent text-sm mt-2 flex items-center gap-1 justify-center"><ChevronLeft size={14} />Home</Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-sm mx-auto px-4 py-16 text-center">
        <div className="mb-4 flex justify-center"><PartyPopper size={52} className="text-accent" /></div>
        <h1 className="text-2xl font-medium text-ink-primary mb-2">You&apos;re booked!</h1>
        <p className="text-ink-secondary text-sm mb-6">
          Slot reserved at <strong className="text-ink-primary">{venue.name}</strong>. The owner will confirm via call or message.
        </p>

        {/* Confirmation summary */}
        <div className="bg-accent-subtle border border-accent-subtle-border rounded-card p-4 text-left mb-5 text-sm space-y-2.5">
          {[
            { label: 'Court', value: court.name },
            { label: 'Time', value: `${fmt12(slot.startTime)} – ${fmt12(slot.endTime)}` },
            { label: 'Rate', value: slot.price === 0 ? 'Free' : `₱${slot.price}` },
            { label: 'Name', value: name },
          ].map(({ label, value }) => (
            <div key={label} className="flex justify-between">
              <span className="text-ink-tertiary">{label}</span>
              <span className="font-medium text-ink-primary">{value}</span>
            </div>
          ))}
        </div>

        {/* DEMO STUB: fake GCash button */}
        {slot.price > 0 && (
          <div className="mb-3">
            <p className="text-xs text-ink-tertiary mb-2">Pay to secure your slot</p>
            <button
              onClick={() => alert('GCash payment coming soon! The owner will send a payment link.')}
              className="w-full h-11 bg-blue-600 text-white rounded-pill text-sm font-medium hover:bg-blue-700 transition-colors"
            >
              Pay ₱{slot.price} with GCash
            </button>
          </div>
        )}

        <Link
          href="/"
          className="block w-full h-11 flex items-center justify-center border border-border text-ink-secondary rounded-pill text-sm font-medium hover:bg-surface-subtle transition-colors"
        >
          Back to Courts
        </Link>
      </div>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    addBooking({
      venueId,
      courtId,
      slotId,
      courtName: court!.name,
      slotStartTime: slot!.startTime,
      slotEndTime: slot!.endTime,
      slotPrice: slot!.price,
      playerName: name.trim(),
      playerPhone: phone.trim(),
    });
    setSubmitted(true);
  }

  return (
    <div className="max-w-sm mx-auto px-4 py-8">
      <Link href={`/courts/${venueId}`} className="text-accent text-sm mb-6 flex items-center gap-1">
        <ChevronLeft size={14} />Back to {venue.name}
      </Link>

      <h1 className="text-xl font-medium text-ink-primary mb-1">Reserve a Slot</h1>
      <p className="text-sm text-ink-secondary mb-6">The owner will confirm your booking.</p>

      {/* Booking summary */}
      <div className="bg-surface-primary rounded-card border border-border p-4 mb-6 text-sm space-y-2.5 shadow-sm">
        {[
          { label: 'Venue', value: venue.name, wide: true },
          { label: 'Court', value: court.name },
          { label: 'Time', value: `${fmt12(slot.startTime)} – ${fmt12(slot.endTime)}` },
        ].map(({ label, value, wide }) => (
          <div key={label} className="flex justify-between gap-4">
            <span className="text-ink-tertiary shrink-0">{label}</span>
            <span className={`font-medium text-ink-primary ${wide ? 'text-right' : ''}`}>{value}</span>
          </div>
        ))}
        <div className="flex justify-between border-t border-border pt-2.5">
          <span className="text-ink-tertiary">Rate</span>
          {/* Price stays text-ink-primary per spec */}
          <span className="font-medium text-ink-primary text-base">
            {slot.price === 0 ? 'Free' : `₱${slot.price}`}
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-ink-primary block mb-1.5">Your name</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Maria Santos"
            className="w-full border border-border rounded-card px-4 py-3 text-sm text-ink-primary placeholder:text-ink-tertiary bg-surface-primary focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
          />
        </div>
        <div>
          <label className="text-sm font-medium text-ink-primary block mb-1.5">Phone number</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 0917 123 4567"
            className="w-full border border-border rounded-card px-4 py-3 text-sm text-ink-primary placeholder:text-ink-tertiary bg-surface-primary focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
          />
        </div>
        <button
          type="submit"
          className="w-full h-11 bg-accent text-white rounded-pill text-sm font-medium mt-2 hover:bg-accent-hover active:scale-95 transition-all"
        >
          Confirm Reservation <ArrowRight size={14} className="inline" />
        </button>
      </form>
    </div>
  );
}

export default function ReservePage() {
  return (
    <Suspense fallback={<div className="text-center py-16 text-ink-tertiary text-sm">Loading…</div>}>
      <ReserveForm />
    </Suspense>
  );
}
