export type BookingMode = 'external' | 'manual' | 'instant';
export type SlotStatus = 'open' | 'booked' | 'closed';
export type BookingStatus = 'pending' | 'confirmed' | 'cancelled';
export type PaymentStatus = 'unpaid' | 'paid';

export interface Slot {
  id: string;
  startTime: string; // "06:00"
  endTime: string;   // "07:00"
  status: SlotStatus;
  price: number;     // PHP
}

export interface Court {
  id: string;
  name: string;
  slots: Slot[];
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  city: string;
  lat: number;
  lng: number;
  bookingMode: BookingMode;
  courts: Court[];
  photos: string[];
  description: string;
  contact?: string;
  externalUrl?: string;
  amenities: string[];
  openHours: string;
  courtCount: number;
}

export interface Booking {
  id: string;
  venueId: string;
  courtId: string;
  slotId: string;
  // Denormalised for display (mirrors a DB join)
  courtName: string;
  slotStartTime: string;
  slotEndTime: string;
  slotPrice: number;
  playerName: string;
  playerPhone: string;
  status: BookingStatus;
  paymentStatus: PaymentStatus;
  createdAt: string; // ISO string
}
