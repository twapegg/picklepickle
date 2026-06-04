'use client';

import { use, useState } from 'react';
import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronLeft, Clock, Phone, ExternalLink, ArrowRight, TableProperties } from 'lucide-react';
import { Court, Slot } from '@/types';

const Map = dynamic(() => import('@/components/Map'), { ssr: false });

function fmt12(time: string) {
  const [h, m] = time.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}${m ? ':' + String(m).padStart(2, '0') : ''} ${ampm}`;
}

export default function CourtDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { venues } = useApp();
  const router = useRouter();
  const venue = venues.find((v) => v.id === id);

  const [photoIdx, setPhotoIdx] = useState(0);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(venue?.courts[0] ?? null);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);

  if (!venue) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center text-ink-tertiary flex flex-col items-center gap-3">
        <TableProperties size={36} className="opacity-40" />
        <p className="text-sm">Court not found.</p>
        <Link href="/" className="text-accent text-sm flex items-center gap-1"><ChevronLeft size={14} />Back to courts</Link>
      </div>
    );
  }

  const openSlots = selectedCourt?.slots.filter((s) => s.status === 'open') ?? [];
  const lowestPrice = venue.courts
    .flatMap((c) => c.slots)
    .filter((s) => s.status === 'open')
    .reduce<number | null>((min, s) => (min === null || s.price < min ? s.price : min), null);

  function handleReserve() {
    if (!selectedSlot || !selectedCourt) return;
    router.push(`/reserve?venueId=${venue!.id}&courtId=${selectedCourt.id}&slotId=${selectedSlot.id}`);
  }

  return (
    <div className="max-w-2xl mx-auto pb-32">
      {/* Photo carousel */}
      <div className="relative bg-surface-subtle overflow-hidden" style={{ aspectRatio: '16/9', maxHeight: '320px' }}>
        <Image
          src={venue.photos[photoIdx]}
          alt={venue.name}
          fill
          className="object-cover"
          unoptimized
          priority
        />
        {/* Dot nav */}
        {venue.photos.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
            {venue.photos.map((_, i) => (
              <button
                key={i}
                onClick={() => setPhotoIdx(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${i === photoIdx ? 'bg-white w-4' : 'bg-white/50'}`}
              />
            ))}
          </div>
        )}
        {/* Back button */}
        <Link
          href="/"
          className="absolute top-3 left-3 bg-black/40 text-white rounded-pill w-9 h-9 flex items-center justify-center text-base backdrop-blur-sm"
        >
          <ChevronLeft size={18} />
        </Link>
      </div>

      <div className="px-4 md:px-6 pt-5">
        {/* Name + price */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-xl font-medium text-ink-primary leading-snug">{venue.name}</h1>
            <p className="text-sm text-ink-secondary mt-0.5">{venue.address}, {venue.city}</p>
          </div>
          {lowestPrice !== null && (
            <div className="text-right shrink-0">
              {/* Prices are text-ink-primary per spec — never accent-colored */}
              <span className="text-lg font-medium text-ink-primary">
                {lowestPrice === 0 ? 'Free' : `₱${lowestPrice}`}
              </span>
              {lowestPrice > 0 && <span className="text-ink-tertiary text-xs">/hr</span>}
            </div>
          )}
        </div>

        {/* Amenity chips */}
        {venue.amenities.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-3">
            {venue.amenities.map((a) => (
              <span
                key={a}
                className="text-xs bg-surface-subtle text-ink-secondary border border-border px-2.5 py-0.5 rounded-pill"
              >
                {a}
              </span>
            ))}
          </div>
        )}

        {/* Hours + contact */}
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-sm text-ink-secondary">
            <Clock size={15} className="shrink-0 text-ink-tertiary" />
            <span>{venue.openHours}</span>
          </div>
          {venue.contact && (
            <div className="flex items-center gap-2 text-sm">
              <Phone size={15} className="shrink-0 text-ink-tertiary" />
              <a href={`tel:${venue.contact}`} className="text-accent font-medium">
                {venue.contact}
              </a>
            </div>
          )}
        </div>

        {/* Description */}
        <p className="mt-4 text-sm text-ink-secondary leading-relaxed">{venue.description}</p>

        {/* Mini map */}
        <div className="mt-5 h-36 rounded-card overflow-hidden border border-border">
          <Map venues={[venue]} />
        </div>

        {/* External-mode CTA */}
        {venue.bookingMode === 'external' && (
          <div className="mt-6 bg-surface-subtle rounded-card p-5 text-center border border-border">
            <p className="text-sm text-ink-secondary mb-4">
              This court is community-run. Join their Facebook group to coordinate sessions.
            </p>
            <a
              href={venue.externalUrl ?? '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-accent text-white rounded-pill px-6 py-3 text-sm font-medium hover:bg-accent-hover transition-colors"
            >
              Open Facebook Page <ExternalLink size={13} />
            </a>
          </div>
        )}

        {/* Booking section */}
        {venue.bookingMode !== 'external' && venue.courts.length > 0 && (
          <div className="mt-6">
            <h2 className="font-medium text-ink-primary mb-3">Available Slots — Today</h2>

            {/* Court selector */}
            {venue.courts.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 mb-4">
                {venue.courts.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => { setSelectedCourt(c); setSelectedSlot(null); }}
                    className={`h-9 px-4 rounded-pill text-sm font-medium whitespace-nowrap transition-all border ${
                      selectedCourt?.id === c.id
                        ? 'bg-accent text-white border-accent'
                        : 'bg-surface-primary text-ink-secondary border-border hover:bg-surface-subtle'
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>
            )}

            {/* Slot grid */}
            {openSlots.length === 0 ? (
              <p className="text-sm text-ink-tertiary py-4 text-center">
                No open slots today for this court.
              </p>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {selectedCourt?.slots.map((slot) => {
                  const isOpen = slot.status === 'open';
                  const isSelected = selectedSlot?.id === slot.id;
                  return (
                    <button
                      key={slot.id}
                      disabled={!isOpen}
                      onClick={() => setSelectedSlot(isSelected ? null : slot)}
                      className={`min-h-11 rounded-card p-3 text-left transition-all border ${
                        !isOpen
                          ? 'bg-surface-subtle border-transparent text-ink-tertiary cursor-not-allowed'
                          : isSelected
                          ? 'bg-accent border-accent text-white shadow-sm'
                          : 'bg-surface-primary border-border text-ink-primary hover:border-accent-light shadow-sm'
                      }`}
                    >
                      <div className="text-xs font-medium">{fmt12(slot.startTime)}</div>
                      <div className="text-xs mt-0.5 opacity-80">
                        {slot.status === 'booked'
                          ? 'Booked'
                          : slot.price === 0
                          ? 'Free'
                          : `₱${slot.price}`}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Sticky reserve bar */}
      {venue.bookingMode !== 'external' && (
        <div className="fixed bottom-0 left-0 right-0 bg-surface-primary border-t border-border px-4 py-4">
          <div className="max-w-2xl mx-auto">
            {selectedSlot ? (
              <div className="flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink-primary truncate">
                    {fmt12(selectedSlot.startTime)} – {fmt12(selectedSlot.endTime)}
                  </p>
                  <p className="text-xs text-ink-secondary">
                    {selectedSlot.price === 0 ? 'Free' : `₱${selectedSlot.price}`} · {venue.name}
                  </p>
                </div>
                <button
                  onClick={handleReserve}
                  className="h-11 bg-accent text-white rounded-pill px-6 font-medium text-sm hover:bg-accent-hover active:scale-95 transition-all shrink-0"
                >
                  Reserve <ArrowRight size={14} />
                </button>
              </div>
            ) : (
              <button
                disabled
                className="w-full h-11 bg-surface-subtle text-ink-tertiary rounded-pill text-sm font-medium border border-border cursor-not-allowed"
              >
                Select a slot to reserve
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
