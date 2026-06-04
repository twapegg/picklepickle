import { Booking } from '@/types';

// STD slots (7am-10pm): index 0=7AM, 1=8AM, 4=11AM, 7=2PM, 8=3PM, 9=4PM
// LONG slots (6am-midnight): index 0=6AM, 1=7AM, 5=11AM, 6=noon, 9=3PM, 11=5PM
// NH slots (6am-midnight, tiered): index 2=8AM, 7=1PM

export const SEED_BOOKINGS: Booking[] = [
  // ── A-Courts — Court 1 ───────────────────────────────────────────────────
  {
    id: 'bk-001',
    venueId: 'a-courts',
    courtId: 'a-courts-court-1',
    slotId: 'ac-c1-1',           // 8:00–9:00 AM
    courtName: 'Court 1',
    slotStartTime: '08:00',
    slotEndTime: '09:00',
    slotPrice: 400,
    playerName: 'Maria Santos',
    playerPhone: '0917 123 4567',
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2026-06-03T18:42:00',
  },
  {
    id: 'bk-002',
    venueId: 'a-courts',
    courtId: 'a-courts-court-1',
    slotId: 'ac-c1-4',           // 11:00 AM–12:00 PM
    courtName: 'Court 1',
    slotStartTime: '11:00',
    slotEndTime: '12:00',
    slotPrice: 400,
    playerName: 'Jose Reyes',
    playerPhone: '0918 234 5678',
    status: 'confirmed',
    paymentStatus: 'unpaid',
    createdAt: '2026-06-03T20:10:00',
  },
  {
    id: 'bk-003',
    venueId: 'a-courts',
    courtId: 'a-courts-court-1',
    slotId: 'ac-c1-8',           // 3:00–4:00 PM
    courtName: 'Court 1',
    slotStartTime: '15:00',
    slotEndTime: '16:00',
    slotPrice: 400,
    playerName: 'Ana Dela Cruz',
    playerPhone: '0919 345 6789',
    status: 'pending',
    paymentStatus: 'unpaid',
    createdAt: '2026-06-04T07:05:00',
  },
  // ── A-Courts — Court 2 ───────────────────────────────────────────────────
  {
    id: 'bk-004',
    venueId: 'a-courts',
    courtId: 'a-courts-court-2',
    slotId: 'ac-c2-0',           // 7:00–8:00 AM
    courtName: 'Court 2',
    slotStartTime: '07:00',
    slotEndTime: '08:00',
    slotPrice: 400,
    playerName: 'Rodel Macaraeg',
    playerPhone: '0920 456 7890',
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2026-06-03T09:30:00',
  },
  {
    id: 'bk-005',
    venueId: 'a-courts',
    courtId: 'a-courts-court-2',
    slotId: 'ac-c2-5',           // 12:00–1:00 PM
    courtName: 'Court 2',
    slotStartTime: '12:00',
    slotEndTime: '13:00',
    slotPrice: 400,
    playerName: 'Lovely Gomez',
    playerPhone: '0921 567 8901',
    status: 'pending',
    paymentStatus: 'unpaid',
    createdAt: '2026-06-04T06:55:00',
  },
  {
    id: 'bk-006',
    venueId: 'a-courts',
    courtId: 'a-courts-court-2',
    slotId: 'ac-c2-9',           // 4:00–5:00 PM
    courtName: 'Court 2',
    slotStartTime: '16:00',
    slotEndTime: '17:00',
    slotPrice: 400,
    playerName: 'Carlo Villanueva',
    playerPhone: '0922 678 9012',
    status: 'cancelled',
    paymentStatus: 'unpaid',
    createdAt: '2026-06-03T14:20:00',
  },
  // ── Pickle Hub ────────────────────────────────────────────────────────────
  {
    id: 'bk-009',
    venueId: 'pickle-hub',
    courtId: 'pickle-hub-court-1',
    slotId: 'phub-c1-1',         // 7:00–8:00 AM
    courtName: 'Court 1',
    slotStartTime: '07:00',
    slotEndTime: '08:00',
    slotPrice: 250,
    playerName: 'Sheila Bautista',
    playerPhone: '0925 901 2345',
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2026-06-03T10:15:00',
  },
  {
    id: 'bk-010',
    venueId: 'pickle-hub',
    courtId: 'pickle-hub-court-2',
    slotId: 'phub-c2-3',         // 9:00–10:00 AM
    courtName: 'Court 2',
    slotStartTime: '09:00',
    slotEndTime: '10:00',
    slotPrice: 250,
    playerName: 'Ernesto Lim',
    playerPhone: '0926 012 3456',
    status: 'pending',
    paymentStatus: 'unpaid',
    createdAt: '2026-06-04T08:00:00',
  },
  // ── The Pickle Spot ───────────────────────────────────────────────────────
  {
    id: 'bk-011',
    venueId: 'pickle-spot',
    courtId: 'pickle-spot-court-1',
    slotId: 'pspot-c1-1',        // 7:00–8:00 AM
    courtName: 'Court 1',
    slotStartTime: '07:00',
    slotEndTime: '08:00',
    slotPrice: 250,
    playerName: 'Ramon Flores',
    playerPhone: '0927 123 4568',
    status: 'confirmed',
    paymentStatus: 'unpaid',
    createdAt: '2026-06-03T11:20:00',
  },
  {
    id: 'bk-012',
    venueId: 'pickle-spot',
    courtId: 'pickle-spot-court-2',
    slotId: 'pspot-c2-3',        // 9:00–10:00 AM
    courtName: 'Court 2',
    slotStartTime: '09:00',
    slotEndTime: '10:00',
    slotPrice: 250,
    playerName: 'Maricel Ocampo',
    playerPhone: '0928 234 5679',
    status: 'pending',
    paymentStatus: 'unpaid',
    createdAt: '2026-06-04T09:10:00',
  },
  // ── Paddlegrounds ─────────────────────────────────────────────────────────
  {
    id: 'bk-013',
    venueId: 'paddlegrounds',
    courtId: 'paddlegrounds-court-1',
    slotId: 'pg-c1-1',           // 7:00–8:00 AM
    courtName: 'Court 1',
    slotStartTime: '07:00',
    slotEndTime: '08:00',
    slotPrice: 250,
    playerName: 'Josie Pascual',
    playerPhone: '0929 345 6780',
    status: 'confirmed',
    paymentStatus: 'paid',
    createdAt: '2026-06-03T19:00:00',
  },
];
