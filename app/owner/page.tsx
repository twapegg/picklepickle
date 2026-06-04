'use client';

import { useState } from 'react';
import { useApp } from '@/context/AppContext';
import AvailabilityGrid from '@/components/AvailabilityGrid';
import BookingsPanel from '@/components/BookingsPanel';
import Image from 'next/image';

type OwnerTab = 'availability' | 'bookings' | 'info';

export default function OwnerPage() {
  const { venues, bookings, updateVenueField } = useApp();

  const ownerVenues = venues.filter((v) => v.bookingMode !== 'external');
  const [selectedId, setSelectedId] = useState(ownerVenues[0]?.id ?? '');
  const venue = ownerVenues.find((v) => v.id === selectedId) ?? ownerVenues[0];

  const [activeTab, setActiveTab] = useState<OwnerTab>('availability');
  const [editingField, setEditingField] = useState<string | null>(null);
  const [fieldValue, setFieldValue] = useState('');

  if (!venue) return null;

  const pendingCount = bookings.filter(
    (b) => b.venueId === venue.id && b.status === 'pending'
  ).length;

  const totalOpen = venue.courts.reduce(
    (s, c) => s + c.slots.filter((sl) => sl.status === 'open').length,
    0
  );
  const totalBooked = venue.courts.reduce(
    (s, c) => s + c.slots.filter((sl) => sl.status === 'booked').length,
    0
  );

  function startEdit(field: 'name' | 'contact' | 'openHours' | 'description', current: string) {
    setEditingField(field);
    setFieldValue(current);
  }

  function saveEdit(field: 'name' | 'contact' | 'openHours' | 'description') {
    updateVenueField(venue.id, field, fieldValue);
    setEditingField(null);
  }

  const TABS: { key: OwnerTab; label: string; badge?: number }[] = [
    { key: 'availability', label: 'Availability' },
    { key: 'bookings', label: 'Bookings', badge: pendingCount },
    { key: 'info', label: 'Court Info' },
  ];

  return (
    <div className="max-w-2xl mx-auto px-4 md:px-6 py-6 pb-16">
      {/* Header row */}
      <div className="flex items-start justify-between gap-3 mb-5">
        <div>
          <h1 className="text-xl font-medium text-ink-primary">Owner Dashboard</h1>
          <p className="text-xs text-ink-tertiary mt-0.5">{venue.name}</p>
        </div>
        {ownerVenues.length > 1 && (
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="text-sm border border-border rounded-card px-3 py-2 bg-surface-primary text-ink-primary focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
          >
            {ownerVenues.map((v) => (
              <option key={v.id} value={v.id}>{v.name}</option>
            ))}
          </select>
        )}
      </div>

      {/* Quick stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="bg-accent-subtle border border-accent-subtle-border rounded-card p-4 text-center">
          <div className="text-2xl font-medium text-accent-text-dark">{totalOpen}</div>
          <div className="text-xs text-accent-text mt-0.5">Open</div>
        </div>
        <div className="bg-surface-primary border border-border rounded-card p-4 text-center">
          <div className="text-2xl font-medium text-ink-primary">{totalBooked}</div>
          <div className="text-xs text-ink-tertiary mt-0.5">Booked</div>
        </div>
        <div className="bg-surface-primary border border-border rounded-card p-4 text-center">
          <div className="text-2xl font-medium text-ink-primary">{venue.courtCount}</div>
          <div className="text-xs text-ink-tertiary mt-0.5">Courts</div>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 bg-surface-subtle rounded-card p-1 mb-5 border border-border">
        {TABS.map(({ key, label, badge }) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`flex-1 h-9 rounded-[10px] text-sm font-medium transition-all flex items-center justify-center gap-1.5 ${
              activeTab === key
                ? 'bg-surface-primary text-ink-primary shadow-sm border border-border'
                : 'text-ink-tertiary hover:text-ink-secondary'
            }`}
          >
            {label}
            {badge != null && badge > 0 && (
              <span className={`text-xs px-1.5 py-0.5 rounded-full leading-none font-medium ${
                activeTab === key
                  ? 'bg-accent text-white'
                  : 'bg-accent-subtle text-accent-text'
              }`}>
                {badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── Availability tab ───────────────────────────────────── */}
      {activeTab === 'availability' && (
        <div className="bg-surface-primary rounded-card border border-border p-4 shadow-sm">
          <h2 className="font-medium text-ink-primary mb-4">Today&apos;s Slots</h2>
          <AvailabilityGrid venue={venue} />
        </div>
      )}

      {/* ── Bookings tab ───────────────────────────────────────── */}
      {activeTab === 'bookings' && (
        <BookingsPanel venueId={venue.id} />
      )}

      {/* ── Court Info tab ─────────────────────────────────────── */}
      {activeTab === 'info' && (
        <div className="bg-surface-primary rounded-card border border-border p-4 shadow-sm">
          <h2 className="font-medium text-ink-primary mb-4">Court Info</h2>

          <div className="relative h-28 rounded-card overflow-hidden mb-5 bg-surface-subtle">
            <Image src={venue.photos[0]} alt={venue.name} fill className="object-cover" unoptimized />
          </div>

          {(
            [
              { field: 'name', label: 'Court name', value: venue.name },
              { field: 'openHours', label: 'Open hours', value: venue.openHours },
              { field: 'contact', label: 'Contact', value: venue.contact ?? '' },
              { field: 'description', label: 'Description', value: venue.description },
            ] as { field: 'name' | 'contact' | 'openHours' | 'description'; label: string; value: string }[]
          ).map(({ field, label, value }) => (
            <div key={field} className="mb-5 last:mb-0">
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-medium text-ink-tertiary uppercase tracking-wide">
                  {label}
                </label>
                {editingField !== field && (
                  <button
                    onClick={() => startEdit(field, value)}
                    className="text-xs text-accent font-medium hover:text-accent-hover"
                  >
                    Edit
                  </button>
                )}
              </div>
              {editingField === field ? (
                <div className="flex gap-2">
                  {field === 'description' ? (
                    <textarea
                      autoFocus
                      value={fieldValue}
                      onChange={(e) => setFieldValue(e.target.value)}
                      rows={3}
                      className="flex-1 border border-border rounded-card px-3 py-2 text-sm text-ink-primary bg-surface-primary focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent resize-none"
                    />
                  ) : (
                    <input
                      autoFocus
                      value={fieldValue}
                      onChange={(e) => setFieldValue(e.target.value)}
                      className="flex-1 border border-border rounded-card px-3 py-2 text-sm text-ink-primary bg-surface-primary focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
                    />
                  )}
                  <button
                    onClick={() => saveEdit(field)}
                    className="h-11 bg-accent text-white rounded-card px-4 text-sm font-medium hover:bg-accent-hover transition-colors shrink-0"
                  >
                    Save
                  </button>
                </div>
              ) : (
                <p className="text-sm text-ink-secondary">
                  {value || <span className="text-ink-tertiary">—</span>}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
