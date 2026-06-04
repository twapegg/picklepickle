'use client';

import Link from 'next/link';
import Image from 'next/image';
import RoleSwitch from './RoleSwitch';

export default function Header() {
  return (
    <header className="bg-surface-primary border-b border-border sticky top-0 z-50">
      <div className="max-w-2xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="PicklePickle" width={32} height={32} className="rounded-sm" priority />
          <span className="font-semibold text-xl text-ink-primary tracking-tight">PicklePickle</span>
          <span className="text-ink-tertiary text-xs font-normal hidden sm:inline">Dumaguete</span>
        </Link>
        <RoleSwitch />
      </div>
    </header>
  );
}
