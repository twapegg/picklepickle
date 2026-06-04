'use client';

import { Venue, Court, Slot, SlotStatus } from '@/types';
import { useApp } from '@/context/AppContext';
import { useState } from 'react';

function fmt12(time: string) {
  const [h, m] = time.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 || 12;
  return `${h12}${m ? ':' + String(m).padStart(2, '0') : ''} ${ampm}`;
}

function slotClasses(status: SlotStatus): string {
  if (status === 'open')
    return 'bg-accent-subtle border border-accent-subtle-border text-accent-text cursor-pointer active:scale-95 hover:bg-accent hover:text-white hover:border-accent';
  if (status === 'booked')
    return 'bg-surface-subtle text-ink-tertiary border border-border cursor-not-allowed';
  // closed
  return 'bg-surface-primary border border-border text-ink-tertiary cursor-pointer active:scale-95 hover:bg-surface-subtle';
}

function nextStatus(current: SlotStatus): SlotStatus {
  if (current === 'open') return 'closed';
  if (current === 'closed') return 'open';
  return 'booked';
}

export default function AvailabilityGrid({ venue }: { venue: Venue }) {
  const { updateSlotStatus, updateSlotPrice } = useApp();
  const [selectedCourt, setSelectedCourt] = useState<Court>(venue.courts[0]);
  const [editingSlot, setEditingSlot] = useState<string | null>(null);
  const [priceInput, setPriceInput] = useState('');

  function handleToggle(slot: Slot) {
    if (slot.status === 'booked') return;
    updateSlotStatus(venue.id, selectedCourt.id, slot.id, nextStatus(slot.status));
  }

  function handlePriceEdit(slot: Slot) {
    setEditingSlot(slot.id);
    setPriceInput(String(slot.price));
  }

  function handlePriceSave(slot: Slot) {
    const val = parseInt(priceInput, 10);
    if (!isNaN(val) && val >= 0) {
      updateSlotPrice(venue.id, selectedCourt.id, slot.id, val);
    }
    setEditingSlot(null);
  }

  return (
    <div>
      {/* Court selector */}
      {venue.courts.length > 1 && (
        <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
          {venue.courts.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCourt(c)}
              className={`h-9 px-4 rounded-pill text-sm font-medium whitespace-nowrap transition-all border ${
                selectedCourt.id === c.id
                  ? 'bg-accent text-white border-accent'
                  : 'bg-surface-primary text-ink-secondary border-border hover:bg-surface-subtle'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>
      )}

      {/* Legend */}
      <div className="flex flex-wrap gap-3 text-xs mb-4 text-ink-tertiary">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-accent-subtle border border-accent-subtle-border inline-block" />
          Open — tap to close
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-surface-primary border border-border inline-block" />
          Closed — tap to open
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-surface-subtle border border-border inline-block" />
          Booked
        </span>
      </div>

      {/* Slots grid — min 44px touch target per spec */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {selectedCourt.slots.map((slot) => (
          <div
            key={slot.id}
            onClick={() => handleToggle(slot)}
            className={`min-h-11 rounded-card p-3 transition-all ${slotClasses(slot.status)}`}
          >
            <div className="text-xs font-medium leading-none">
              {fmt12(slot.startTime)}–{fmt12(slot.endTime)}
            </div>

            {slot.status === 'booked' ? (
              <div className="text-xs mt-1.5 opacity-70">Booked</div>
            ) : editingSlot === slot.id ? (
              <div
                className="mt-1.5 flex items-center gap-1"
                onClick={(e) => e.stopPropagation()}
              >
                <span className="text-xs">₱</span>
                <input
                  autoFocus
                  type="number"
                  value={priceInput}
                  onChange={(e) => setPriceInput(e.target.value)}
                  onBlur={() => handlePriceSave(slot)}
                  onKeyDown={(e) => e.key === 'Enter' && handlePriceSave(slot)}
                  className="w-16 text-xs bg-white rounded px-1.5 py-0.5 text-ink-primary border border-border focus:outline-none"
                />
              </div>
            ) : (
              <div
                className="text-xs mt-1.5 opacity-80"
                onClick={(e) => {
                  if (slot.status === 'booked') return;
                  e.stopPropagation();
                  handlePriceEdit(slot);
                }}
              >
                {slot.price === 0 ? 'Free' : `₱${slot.price}`}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
