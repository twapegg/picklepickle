'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Zap, ClipboardList, Users, LayoutGrid } from 'lucide-react';
import { Venue } from '@/types';

const MODE_BADGE: Record<string, { label: string; icon: React.ReactNode; cls: string }> = {
  instant: {
    label: 'Book Online',
    icon: <Zap size={11} className="shrink-0" />,
    cls: 'bg-accent-subtle text-accent-text border border-accent-subtle-border',
  },
  manual: {
    label: 'Request',
    icon: <ClipboardList size={11} className="shrink-0" />,
    cls: 'bg-surface-subtle text-ink-secondary border border-border',
  },
  external: {
    label: 'Drop-in',
    icon: <Users size={11} className="shrink-0" />,
    cls: 'bg-surface-subtle text-ink-tertiary border border-border',
  },
};

function openSlotsCount(venue: Venue) {
  return venue.courts.reduce(
    (sum, c) => sum + c.slots.filter((s) => s.status === 'open').length,
    0
  );
}

function lowestOpenPrice(venue: Venue): number | null {
  const prices = venue.courts
    .flatMap((c) => c.slots)
    .filter((s) => s.status === 'open')
    .map((s) => s.price);
  return prices.length ? Math.min(...prices) : null;
}

export default function CourtCard({ venue, priority }: { venue: Venue; priority?: boolean }) {
  const badge = MODE_BADGE[venue.bookingMode];
  const openSlots = openSlotsCount(venue);
  const minPrice = lowestOpenPrice(venue);

  return (
    <Link
      href={`/courts/${venue.id}`}
      className="group block bg-surface-primary rounded-card border border-border overflow-hidden hover:shadow-md transition-shadow"
    >
      {/* Photo — 3:2 aspect ratio */}
      <div className="relative w-full overflow-hidden" style={{ aspectRatio: '3/2' }}>
        <Image
          src={venue.photos[0]}
          alt={venue.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          unoptimized
          priority={priority}
        />
        <span className={`absolute top-2.5 right-2.5 text-xs font-medium px-2 py-0.5 rounded-pill backdrop-blur-sm flex items-center gap-1 ${badge.cls}`}>
          {badge.icon}
          {badge.label}
        </span>
      </div>

      <div className="p-4">
        <h3 className="font-medium text-ink-primary text-base leading-snug">{venue.name}</h3>
        <p className="text-sm text-ink-secondary mt-0.5">{venue.address}</p>

        <div className="flex items-center justify-between mt-3 gap-2">
          <div className="flex items-center gap-1.5 text-xs text-ink-tertiary min-w-0">
            <LayoutGrid size={12} className="shrink-0" />
            <span>{venue.courtCount} court{venue.courtCount !== 1 ? 's' : ''}</span>
          </div>

          {venue.bookingMode !== 'external' && (
            <div className="shrink-0">
              {openSlots > 0 ? (
                <span className="text-xs font-medium bg-accent-subtle text-accent-text border border-accent-subtle-border px-2 py-0.5 rounded-pill">
                  {openSlots} open
                </span>
              ) : (
                <span className="text-xs text-ink-tertiary">Fully booked</span>
              )}
            </div>
          )}
        </div>

        {minPrice !== null && (
          <p className="text-sm font-medium text-ink-primary mt-2">
            {minPrice === 0 ? 'Free' : `from ₱${minPrice}/hr`}
          </p>
        )}
      </div>
    </Link>
  );
}
