'use client';

import { useState, useMemo } from 'react';
import dynamic from 'next/dynamic';
import { Search, Zap, ClipboardList, Users, Map as MapIcon, LayoutList, TableProperties } from 'lucide-react';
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

type FilterMode = 'all' | 'instant' | 'manual' | 'external';

const FILTERS: { key: FilterMode; label: string; icon: React.ReactNode }[] = [
  { key: 'all', label: 'All Courts', icon: null },
  { key: 'instant', label: 'Book Online', icon: <Zap size={12} /> },
  { key: 'manual', label: 'Request', icon: <ClipboardList size={12} /> },
  { key: 'external', label: 'Drop-in', icon: <Users size={12} /> },
];

export default function HomePage() {
  const { venues } = useApp();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<FilterMode>('all');
  const [showMap, setShowMap] = useState(false);

  const filtered = useMemo(() => {
    return venues.filter((v) => {
      const matchSearch =
        !search ||
        v.name.toLowerCase().includes(search.toLowerCase()) ||
        v.address.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === 'all' || v.bookingMode === filter;
      return matchSearch && matchFilter;
    });
  }, [venues, search, filter]);

  return (
    <div className="max-w-2xl mx-auto px-4 md:px-6 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-medium text-ink-primary">
          Pickleball courts in{' '}
          <span className="text-accent">Dumaguete</span>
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

      {/* Filter chips + map toggle */}
      <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-1">
        {FILTERS.map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`h-9 px-3.5 rounded-pill text-xs font-medium whitespace-nowrap transition-all border flex items-center gap-1.5 ${
              filter === key
                ? 'bg-accent text-white border-accent'
                : 'bg-surface-primary text-ink-secondary border-border hover:border-accent-light hover:text-ink-primary'
            }`}
          >
            {icon}
            {label}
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

      {/* Map */}
      {showMap && (
        <div className="h-64 rounded-card overflow-hidden mb-6 border border-border shadow-sm">
          <Map venues={filtered} />
        </div>
      )}

      {/* Court grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-ink-tertiary flex flex-col items-center gap-3">
          <TableProperties size={36} className="text-ink-tertiary opacity-40" />
          <p className="text-sm">No courts match your search</p>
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
