'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { Booking, BookingStatus } from '@/types';
import { Check, ClipboardList } from 'lucide-react';

function fmt12(time: string) {
  const [h, m] = time.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}${m ? ':' + String(m).padStart(2, '0') : ''} ${ampm}`;
}

function fmtDate(iso: string) {
  const d = new Date(iso);
  const now = new Date();
  const diffDays = Math.floor((now.getTime() - d.getTime()) / 86400000);
  if (diffDays === 0) return 'Today';
  if (diffDays === 1) return 'Yesterday';
  return d.toLocaleDateString('en-PH', { month: 'short', day: 'numeric' });
}

const STATUS_BADGE: Record<BookingStatus, string> = {
  pending: 'bg-accent-subtle text-accent-text border border-accent-subtle-border',
  confirmed: 'bg-green-50 text-green-700 border border-green-200',
  cancelled: 'bg-surface-subtle text-ink-tertiary border border-border',
};

const STATUS_LABEL: Record<BookingStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
};

type FilterTab = 'all' | BookingStatus;

const TABS: { key: FilterTab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'pending', label: 'Pending' },
  { key: 'confirmed', label: 'Confirmed' },
  { key: 'cancelled', label: 'Cancelled' },
];

function BookingCard({ booking }: { booking: Booking }) {
  const { updateBookingStatus, updatePaymentStatus } = useApp();
  const isPending = booking.status === 'pending';
  const isConfirmed = booking.status === 'confirmed';
  const isCancelled = booking.status === 'cancelled';
  const isPaid = booking.paymentStatus === 'paid';

  return (
    <div className={`bg-surface-primary rounded-card border p-4 transition-opacity ${isCancelled ? 'opacity-60 border-border' : 'border-border'}`}>
      {/* Top row: name + status */}
      <div className="flex items-start justify-between gap-2 mb-2">
        <div className="min-w-0">
          <p className="font-medium text-ink-primary text-sm truncate">{booking.playerName}</p>
          <a
            href={`tel:${booking.playerPhone}`}
            className="text-xs text-accent"
          >
            {booking.playerPhone}
          </a>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-pill ${STATUS_BADGE[booking.status]}`}>
            {STATUS_LABEL[booking.status]}
          </span>
        </div>
      </div>

      {/* Slot details */}
      <div className="flex items-center gap-3 text-xs text-ink-secondary mb-3 flex-wrap">
        <span className="font-medium text-ink-primary">{booking.courtName}</span>
        <span>·</span>
        <span>{fmt12(booking.slotStartTime)} – {fmt12(booking.slotEndTime)}</span>
        <span>·</span>
        <span className="font-medium text-ink-primary">
          {booking.slotPrice === 0 ? 'Free' : `₱${booking.slotPrice}`}
        </span>
        <span className="ml-auto text-ink-tertiary">{fmtDate(booking.createdAt)}</span>
      </div>

      {/* Payment status */}
      {!isCancelled && (
        <div className="flex items-center justify-between gap-2 pt-3 border-t border-border">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-pill ${
            isPaid
              ? 'bg-green-50 text-green-700 border border-green-200'
              : 'bg-accent-subtle text-accent-text border border-accent-subtle-border'
          }`}>
            {isPaid ? <><Check size={11} className="inline" /> Paid</> : 'Payment Pending'}
          </span>

          <div className="flex items-center gap-2">
            {/* DEMO STUB: payment */}
            {!isPaid && (
              <button
                onClick={() => updatePaymentStatus(booking.id, 'paid')}
                className="h-8 px-3 rounded-pill text-xs font-medium bg-surface-subtle text-ink-secondary border border-border hover:bg-surface-subtle hover:border-accent-light transition-colors"
              >
                Mark Paid
              </button>
            )}
            {isPending && (
              <button
                onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                className="h-8 px-3 rounded-pill text-xs font-medium bg-accent text-white hover:bg-accent-hover transition-colors"
              >
                Confirm
              </button>
            )}
            {!isCancelled && (
              <button
                onClick={() => updateBookingStatus(booking.id, 'cancelled')}
                className="h-8 px-3 rounded-pill text-xs font-medium text-red-600 border border-red-100 hover:bg-red-50 transition-colors"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default function BookingsPanel({ venueId }: { venueId: string }) {
  const { bookings } = useApp();
  const [tab, setTab] = useState<FilterTab>('all');

  const venueBookings = bookings.filter((b) => b.venueId === venueId);

  const counts: Record<FilterTab, number> = {
    all: venueBookings.length,
    pending: venueBookings.filter((b) => b.status === 'pending').length,
    confirmed: venueBookings.filter((b) => b.status === 'confirmed').length,
    cancelled: venueBookings.filter((b) => b.status === 'cancelled').length,
  };

  const visible = tab === 'all' ? venueBookings : venueBookings.filter((b) => b.status === tab);

  // Revenue summary
  const totalRevenue = venueBookings
    .filter((b) => b.status !== 'cancelled' && b.paymentStatus === 'paid')
    .reduce((s, b) => s + b.slotPrice, 0);
  const totalOwed = venueBookings
    .filter((b) => b.status === 'confirmed' && b.paymentStatus === 'unpaid')
    .reduce((s, b) => s + b.slotPrice, 0);

  return (
    <div>
      {/* Revenue cards */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-surface-primary rounded-card border border-border p-4">
          <p className="text-xs text-ink-tertiary mb-1">Collected today</p>
          <p className="text-xl font-medium text-ink-primary">
            {totalRevenue === 0 ? '—' : `₱${totalRevenue.toLocaleString()}`}
          </p>
        </div>
        <div className="bg-accent-subtle border border-accent-subtle-border rounded-card p-4">
          <p className="text-xs text-accent-text mb-1">Payment pending</p>
          <p className="text-xl font-medium text-accent-text-dark">
            {totalOwed === 0 ? '—' : `₱${totalOwed.toLocaleString()}`}
          </p>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1.5 mb-4 overflow-x-auto pb-1">
        {TABS.map(({ key, label }) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={`h-8 px-3 rounded-pill text-xs font-medium whitespace-nowrap border transition-all flex items-center gap-1.5 ${
              tab === key
                ? 'bg-accent text-white border-accent'
                : 'bg-surface-primary text-ink-secondary border-border hover:border-accent-light'
            }`}
          >
            {label}
            {counts[key] > 0 && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full leading-none ${
                tab === key ? 'bg-white/20 text-white' : 'bg-surface-subtle text-ink-tertiary'
              }`}>
                {counts[key]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Booking list */}
      {visible.length === 0 ? (
        <div className="text-center py-12 text-ink-tertiary">
          <ClipboardList size={36} className="opacity-40 mb-2" />
          <p className="text-sm">No {tab === 'all' ? '' : tab} bookings yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {visible.map((b) => (
            <BookingCard key={b.id} booking={b} />
          ))}
        </div>
      )}
    </div>
  );
}
