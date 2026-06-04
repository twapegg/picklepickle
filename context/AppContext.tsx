'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { Venue, SlotStatus, Booking, BookingStatus, PaymentStatus } from '@/types';
import { VENUES } from '@/data/courts';
import { SEED_BOOKINGS } from '@/data/bookings';

type Role = 'player' | 'owner';

interface AppContextValue {
  role: Role;
  setRole: (r: Role) => void;
  // Venues / slots
  venues: Venue[];
  updateSlotStatus: (venueId: string, courtId: string, slotId: string, status: SlotStatus) => void;
  updateSlotPrice: (venueId: string, courtId: string, slotId: string, price: number) => void;
  updateVenueField: (venueId: string, field: 'name' | 'contact' | 'openHours' | 'description', value: string) => void;
  // Bookings
  bookings: Booking[];
  addBooking: (b: Omit<Booking, 'id' | 'createdAt' | 'status' | 'paymentStatus'>) => void;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  updatePaymentStatus: (bookingId: string, paymentStatus: PaymentStatus) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>('player');
  const [venues, setVenues] = useState<Venue[]>(VENUES);
  const [bookings, setBookings] = useState<Booking[]>(SEED_BOOKINGS);

  const updateSlotStatus = useCallback(
    (venueId: string, courtId: string, slotId: string, status: SlotStatus) => {
      setVenues((prev) =>
        prev.map((v) =>
          v.id !== venueId ? v : {
            ...v,
            courts: v.courts.map((c) =>
              c.id !== courtId ? c : {
                ...c,
                slots: c.slots.map((s) => s.id !== slotId ? s : { ...s, status }),
              }
            ),
          }
        )
      );
    },
    []
  );

  const updateSlotPrice = useCallback(
    (venueId: string, courtId: string, slotId: string, price: number) => {
      setVenues((prev) =>
        prev.map((v) =>
          v.id !== venueId ? v : {
            ...v,
            courts: v.courts.map((c) =>
              c.id !== courtId ? c : {
                ...c,
                slots: c.slots.map((s) => s.id !== slotId ? s : { ...s, price }),
              }
            ),
          }
        )
      );
    },
    []
  );

  const updateVenueField = useCallback(
    (venueId: string, field: 'name' | 'contact' | 'openHours' | 'description', value: string) => {
      setVenues((prev) =>
        prev.map((v) => (v.id !== venueId ? v : { ...v, [field]: value }))
      );
    },
    []
  );

  const addBooking = useCallback(
    (b: Omit<Booking, 'id' | 'createdAt' | 'status' | 'paymentStatus'>) => {
      const newBooking: Booking = {
        ...b,
        id: `bk-${Date.now()}`,
        status: 'pending',
        paymentStatus: 'unpaid',
        createdAt: new Date().toISOString(),
      };
      setBookings((prev) => [newBooking, ...prev]);
      // Mark the slot as booked in the venue state
      updateSlotStatus(b.venueId, b.courtId, b.slotId, 'booked');
    },
    [updateSlotStatus]
  );

  const updateBookingStatus = useCallback(
    (bookingId: string, status: BookingStatus) => {
      setBookings((prev) =>
        prev.map((b) => (b.id !== bookingId ? b : { ...b, status }))
      );
    },
    []
  );

  const updatePaymentStatus = useCallback(
    (bookingId: string, paymentStatus: PaymentStatus) => {
      setBookings((prev) =>
        prev.map((b) => (b.id !== bookingId ? b : { ...b, paymentStatus }))
      );
    },
    []
  );

  return (
    <AppContext.Provider
      value={{
        role, setRole,
        venues, updateSlotStatus, updateSlotPrice, updateVenueField,
        bookings, addBooking, updateBookingStatus, updatePaymentStatus,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
