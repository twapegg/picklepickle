'use client';

import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { Search, Zap, ClipboardList, Users, Map as MapIcon, LayoutList, TableProperties, MapPin } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import CourtCard from '@/components/CourtCard';

const Map = dynamic(() => import('@/components/Map'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-surface-subtle flex items-center justify-center text-ink-tertiary text-sm">
      Loading map…
    </div>
  ),
});

type ModeFilter = 'all' | 'instant' | 'manual' | 'external';
type AreaFilter = 'all' | 'Dumaguete City' | 'Sibulan' | 'Valencia';

const MODE_FILTERS: { key: ModeFilter; label: string; icon: React.ReactNode }[] = [
  { key: 'all', label: 'All', icon: null },
  { key: 'instant', label: 'Book Online', icon: <Zap size={12} /> },
  { key: 'manual', label: 'Request', icon: <ClipboardList size={12} /> },
  { key: 'external', label: 'Drop-in', icon: <Users size={12} /> },
];

const AREA_FILTERS: { key: AreaFilter; label: string }[] = [
  { key: 'all', label: 'All areas' },
  { key: 'Dumaguete City', label: 'Dumaguete' },
  { key: 'Sibulan', label: 'Sibulan' },
  { key: 'Valencia', label: 'Valencia' },
];

export default function HomePage() {
  const { venues } = useApp();
  const [search, setSearch] = useState('');
  const [modeFilter, setModeFilter] = useState<ModeFilter>('all');
  const [areaFilter, setAreaFilter] = useState<AreaFilter>('all');
  const [showMap, setShowMap] = useState(false);

  const filtered = useMemo(() => {
    return venues.filter((v) => {
      const matchSearch =
        !search ||
        v.name.toLowerCase().includes(search.toLowerCase()) ||
        v.address.toLowerCase().includes(search.toLowerCase());
      const matchMode = modeFilter === 'all' || v.bookingMode === modeFilter;
      const matchArea = areaFilter === 'all' || v.city === areaFilter;
      return matchSearch && matchMode && matchArea;
    });
  }, [venues, search, modeFilter, areaFilter]);

  // Count per area for badges
  const areaCounts = useMemo(() => {
    const base = modeFilter === 'all'
      ? venues
      : venues.filter((v) => v.bookingMode === modeFilter);
    return {
      all: base.length,
      'Dumaguete City': base.filter((v) => v.city === 'Dumaguete City').length,
      Sibulan: base.filter((v) => v.city === 'Sibulan').length,
      Valencia: base.filter((v) => v.city === 'Valencia').length,
    };
  }, [venues, modeFilter]);

  return (
    <div className="max-w-2xl mx-auto px-4 md:px-6 py-6">
      <div className="mb-5">
        <h1 className="text-2xl font-medium text-ink-primary">
          Pickleball courts near <span className="text-accent">Dumaguete</span>
        </h1>
        <p className="text-ink-secondary text-sm mt-1">
          {venues.length} courts · browse, pick a slot, and book in seconds
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-tertiary" />
        <input
          type="text"
          placeholder="Search by name or area…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-3 rounded-card border border-border bg-surface-primary text-sm text-ink-primary placeholder:text-ink-tertiary focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent shadow-sm"
        />
      </div>

      {/* Row 1 — Booking mode filter + map toggle */}
      <div className="flex items-center gap-2 mb-2 overflow-x-auto pb-1">
        {MODE_FILTERS.map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => setModeFilter(key)}
            className={`h-9 px-3.5 rounded-pill text-xs font-medium whitespace-nowrap transition-all border flex items-center gap-1.5 ${
              modeFilter === key
                ? 'bg-accent text-white border-accent'
                : 'bg-surface-primary text-ink-secondary border-border hover:border-accent-light hover:text-ink-primary'
            }`}
          >
            {icon}{label}
          </button>
        ))}
        <div className="ml-auto shrink-0">
          <button
            onClick={() => setShowMap((p) => !p)}
            className={`h-9 px-3.5 rounded-pill text-xs font-medium border transition-all flex items-center gap-1.5 ${
              showMap
                ? 'bg-accent text-white border-accent'
                : 'bg-surface-primary text-ink-secondary border-border hover:border-accent-light'
            }`}
          >
            {showMap ? <LayoutList size={13} /> : <MapIcon size={13} />}
            {showMap ? 'List' : 'Map'}
          </button>
        </div>
      </div>

      {/* Row 2 — Area filter */}
      <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1">
        <MapPin size={13} className="text-ink-tertiary shrink-0" />
        {AREA_FILTERS.map(({ key, label }) => {
          const count = areaCounts[key];
          return (
            <button
              key={key}
              onClick={() => setAreaFilter(key)}
              className={`h-8 px-3 rounded-pill text-xs font-medium whitespace-nowrap transition-all border flex items-center gap-1.5 ${
                areaFilter === key
                  ? 'bg-ink-primary text-white border-ink-primary'
                  : 'bg-surface-primary text-ink-secondary border-border hover:border-ink-secondary'
              }`}
            >
              {label}
              {key !== 'all' && count > 0 && (
                <span className={`text-xs px-1.5 py-0.5 rounded-full leading-none ${
                  areaFilter === key ? 'bg-white/20 text-white' : 'bg-surface-subtle text-ink-tertiary'
                }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Map */}
      {showMap && (
        <div className="h-64 rounded-card overflow-hidden mb-6 border border-border shadow-sm">
          <Map venues={filtered} />
        </div>
      )}

      {/* Results summary */}
      {(modeFilter !== 'all' || areaFilter !== 'all' || search) && (
        <p className="text-xs text-ink-tertiary mb-3">
          {filtered.length} court{filtered.length !== 1 ? 's' : ''} found
          {areaFilter !== 'all' ? ` in ${areaFilter}` : ''}
          {modeFilter !== 'all' ? ` · ${modeFilter === 'instant' ? 'online booking' : modeFilter === 'manual' ? 'request booking' : 'drop-in'}` : ''}
        </p>
      )}

      {/* Court grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-ink-tertiary flex flex-col items-center gap-3">
          <TableProperties size={36} className="opacity-40" />
          <p className="text-sm">No courts match your filters</p>
          <button
            onClick={() => { setModeFilter('all'); setAreaFilter('all'); setSearch(''); }}
            className="text-xs text-accent font-medium"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filtered.map((v, i) => (
            <CourtCard key={v.id} venue={v} priority={i < 2} />
          ))}
        </div>
      )}
    </div>
  );
}
