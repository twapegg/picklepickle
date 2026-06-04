'use client';

import { useApp } from '@/context/AppContext';
import { useRouter } from 'next/navigation';

export default function RoleSwitch() {
  const { role, setRole } = useApp();
  const router = useRouter();

  function handleSwitch(next: 'player' | 'owner') {
    setRole(next);
    router.push(next === 'owner' ? '/owner' : '/');
  }

  return (
    <div className="flex items-center gap-0.5 bg-surface-subtle rounded-pill p-1 border border-border">
      <button
        onClick={() => handleSwitch('player')}
        className={`px-3 py-1 rounded-pill text-sm font-medium transition-all ${
          role === 'player'
            ? 'bg-accent text-white shadow-sm'
            : 'text-ink-secondary hover:text-ink-primary'
        }`}
      >
        Player
      </button>
      <button
        onClick={() => handleSwitch('owner')}
        className={`px-3 py-1 rounded-pill text-sm font-medium transition-all ${
          role === 'owner'
            ? 'bg-accent text-white shadow-sm'
            : 'text-ink-secondary hover:text-ink-primary'
        }`}
      >
        Owner
      </button>
    </div>
  );
}
