import { Venue, Slot } from '@/types';

function makeSlots(
  courtId: string,
  timeRanges: { start: string; end: string; price: number }[],
  bookedIndexes: number[] = [],
  closedIndexes: number[] = []
): Slot[] {
  return timeRanges.map((t, i) => ({
    id: `${courtId}-${i}`,
    startTime: t.start,
    endTime: t.end,
    price: t.price,
    status: bookedIndexes.includes(i)
      ? 'booked'
      : closedIndexes.includes(i)
      ? 'closed'
      : 'open',
  }));
}

// Daytime slots ₱250, evening ₱300
const nhSlots = (courtId: string) =>
  makeSlots(
    courtId,
    [
      { start: '06:00', end: '07:00', price: 250 },
      { start: '07:00', end: '08:00', price: 250 },
      { start: '08:00', end: '09:00', price: 250 },
      { start: '09:00', end: '10:00', price: 250 },
      { start: '10:00', end: '11:00', price: 250 },
      { start: '11:00', end: '12:00', price: 250 },
      { start: '12:00', end: '13:00', price: 250 },
      { start: '13:00', end: '14:00', price: 250 },
      { start: '14:00', end: '15:00', price: 250 },
      { start: '15:00', end: '16:00', price: 250 },
      { start: '16:00', end: '17:00', price: 250 },
      { start: '17:00', end: '18:00', price: 300 },
      { start: '18:00', end: '19:00', price: 300 },
      { start: '19:00', end: '20:00', price: 300 },
      { start: '20:00', end: '21:00', price: 300 },
      { start: '21:00', end: '22:00', price: 300 },
      { start: '22:00', end: '23:00', price: 300 },
      { start: '23:00', end: '00:00', price: 300 },
    ],
    [2, 3, 7],
    [15, 16, 17]
  );

const standardSlots = (courtId: string, price: number, booked: number[] = [], closed: number[] = []) =>
  makeSlots(
    courtId,
    [
      { start: '06:00', end: '07:00', price },
      { start: '07:00', end: '08:00', price },
      { start: '08:00', end: '09:00', price },
      { start: '09:00', end: '10:00', price },
      { start: '10:00', end: '11:00', price },
      { start: '11:00', end: '12:00', price },
      { start: '12:00', end: '13:00', price },
      { start: '13:00', end: '14:00', price },
      { start: '14:00', end: '15:00', price },
      { start: '15:00', end: '16:00', price },
      { start: '16:00', end: '17:00', price },
      { start: '17:00', end: '18:00', price },
      { start: '18:00', end: '19:00', price },
      { start: '19:00', end: '20:00', price },
      { start: '20:00', end: '21:00', price },
      { start: '21:00', end: '22:00', price },
    ],
    booked,
    closed
  );

// Evening-only slots (Negros Oriental PB Club: 4pm-10pm)
const eveningSlots = (courtId: string, price: number, booked: number[] = []) =>
  makeSlots(
    courtId,
    [
      { start: '16:00', end: '17:00', price },
      { start: '17:00', end: '18:00', price },
      { start: '18:00', end: '19:00', price },
      { start: '19:00', end: '20:00', price },
      { start: '20:00', end: '21:00', price },
      { start: '21:00', end: '22:00', price },
    ],
    booked,
    []
  );

export const VENUES: Venue[] = [
  {
    id: 'turning-point',
    name: 'Turning Point Pickleball',
    address: 'Lower Batinguel',
    city: 'Dumaguete City',
    lat: 9.3118,
    lng: 123.3032,
    bookingMode: 'instant',
    courtCount: 2,
    openHours: 'Daily 6:00 AM – 10:00 PM',
    description:
      'Dumaguete\'s premier pickleball facility with online booking and GCash payment. Well-lit courts with ample parking.',
    contact: '0917 123 4567',
    amenities: ['Parking', 'Lighting', 'GCash Accepted', 'Online Booking'],
    photos: [
      'https://picsum.photos/seed/tp1/800/500',
      'https://picsum.photos/seed/tp2/800/500',
      'https://picsum.photos/seed/tp3/800/500',
    ],
    courts: [
      {
        id: 'tp-court-1',
        name: 'Court 1',
        slots: standardSlots('tp-c1', 300, [1, 4, 8], []),
      },
      {
        id: 'tp-court-2',
        name: 'Court 2',
        slots: standardSlots('tp-c2', 300, [0, 5, 9, 13], []),
      },
    ],
  },
  {
    id: 'nh-pickleball',
    name: 'NH Pickleball',
    address: 'Natasha Homes and Park, Lamberto Macias Road',
    city: 'Dumaguete City',
    lat: 9.3185,
    lng: 123.3108,
    bookingMode: 'manual',
    courtCount: 1,
    openHours: 'Open 24/7',
    description:
      'Open 24/7 with competitive rates. Daytime rates from ₱250/hr, evening from ₱300/hr. Perfect for early birds and night owls.',
    contact: '0918 234 5678',
    amenities: ['Open 24/7', 'Night Play', 'Parking'],
    photos: [
      'https://picsum.photos/seed/nh1/800/500',
      'https://picsum.photos/seed/nh2/800/500',
    ],
    courts: [
      {
        id: 'nh-court-1',
        name: 'Main Court',
        slots: nhSlots('nh-c1'),
      },
    ],
  },
  {
    id: 'rally-alley',
    name: 'Rally Alley Pickleball Courts',
    address: '111 San Jose Ext, Taclobo',
    city: 'Dumaguete City',
    lat: 9.3025,
    lng: 123.3155,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Daily 6:00 AM – 10:00 PM',
    description:
      'Two outdoor courts in Taclobo with ample parking. Currently managed via Facebook — book a slot and the owner confirms.',
    contact: '0919 345 6789',
    amenities: ['Parking', '2 Courts', 'Facebook Booking'],
    photos: [
      'https://picsum.photos/seed/ra1/800/500',
      'https://picsum.photos/seed/ra2/800/500',
    ],
    courts: [
      {
        id: 'ra-court-1',
        name: 'Court A',
        slots: standardSlots('ra-c1', 200, [2, 6, 10], [14, 15]),
      },
      {
        id: 'ra-court-2',
        name: 'Court B',
        slots: standardSlots('ra-c2', 200, [3, 7], [13, 14, 15]),
      },
    ],
  },
  {
    id: 'pickle-hub',
    name: 'The Pickle Hub',
    address: 'Dumaguete City',
    city: 'Dumaguete City',
    lat: 9.3055,
    lng: 123.3018,
    bookingMode: 'manual',
    courtCount: 4,
    openHours: 'Daily 6:00 AM – 10:00 PM',
    description:
      'Four-court facility — the biggest pickleball complex in Dumaguete. Great for group sessions and tournaments.',
    contact: '0915 281 7420',
    amenities: ['4 Courts', 'Restrooms', 'Coaching Available'],
    photos: [
      'https://picsum.photos/seed/ph1/800/500',
      'https://picsum.photos/seed/ph2/800/500',
      'https://picsum.photos/seed/ph3/800/500',
    ],
    courts: [
      {
        id: 'ph-court-1',
        name: 'Court 1',
        slots: standardSlots('ph-c1', 250, [1, 5], []),
      },
      {
        id: 'ph-court-2',
        name: 'Court 2',
        slots: standardSlots('ph-c2', 250, [3, 8, 12], []),
      },
      {
        id: 'ph-court-3',
        name: 'Court 3',
        slots: standardSlots('ph-c3', 250, [0, 4], [14, 15]),
      },
      {
        id: 'ph-court-4',
        name: 'Court 4',
        slots: standardSlots('ph-c4', 250, [6, 10], []),
      },
    ],
  },
  {
    id: 'uys-pickleball',
    name: "UY's Pickleball Court",
    address: 'Mananquil Subdivision, Lower Batinguel',
    city: 'Dumaguete City',
    lat: 9.3102,
    lng: 123.298,
    bookingMode: 'manual',
    courtCount: 1,
    openHours: 'Daily 6:00 AM – 9:00 PM',
    description:
      'Cozy single court in a quiet subdivision. Great for small group sessions. Contact owner directly to confirm your booking.',
    contact: '0906 714 7944',
    amenities: ['Quiet Location', 'Friendly Community'],
    photos: [
      'https://picsum.photos/seed/uy1/800/500',
      'https://picsum.photos/seed/uy2/800/500',
    ],
    courts: [
      {
        id: 'uy-court-1',
        name: 'Main Court',
        slots: standardSlots('uy-c1', 200, [2, 7, 11], [14, 15]),
      },
    ],
  },
  {
    id: 'mk-pickleball',
    name: 'MK Pickleball Court',
    address: 'Dumaguete City',
    city: 'Dumaguete City',
    lat: 9.299,
    lng: 123.308,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Daily 6:00 AM – 10:00 PM',
    description:
      'Two indoor hard courts with portable nets — free to play! Drop in anytime. Perfect for beginners and casual games.',
    amenities: ['Indoor Courts', 'Hard Surface', 'Portable Nets', 'Free Play'],
    photos: [
      'https://picsum.photos/seed/mk1/800/500',
      'https://picsum.photos/seed/mk2/800/500',
    ],
    courts: [
      {
        id: 'mk-court-1',
        name: 'Indoor Court 1',
        slots: standardSlots('mk-c1', 0, [4, 9], []),
      },
      {
        id: 'mk-court-2',
        name: 'Indoor Court 2',
        slots: standardSlots('mk-c2', 0, [5, 10, 13], []),
      },
    ],
  },
  {
    id: 'negros-oriental-pb',
    name: 'Negros Oriental Pickleball Club',
    address: 'Incredobol Sports, E.J. Blanco Ext.',
    city: 'Dumaguete City',
    lat: 9.3152,
    lng: 123.3182,
    bookingMode: 'manual',
    courtCount: 4,
    openHours: 'Daily 4:00 PM – 10:00 PM',
    description:
      'Four courts (3 indoor, 1 outdoor) at Incredobol Sports. Afternoon and evening sessions. Affordable rates from ₱20–₱100.',
    contact: '0920 456 7890',
    amenities: ['3 Indoor Courts', '1 Outdoor Court', 'Sports Complex', 'Affordable'],
    photos: [
      'https://picsum.photos/seed/no1/800/500',
      'https://picsum.photos/seed/no2/800/500',
    ],
    courts: [
      {
        id: 'no-court-1',
        name: 'Indoor Court 1',
        slots: eveningSlots('no-c1', 50, [1, 4]),
      },
      {
        id: 'no-court-2',
        name: 'Indoor Court 2',
        slots: eveningSlots('no-c2', 50, [2]),
      },
      {
        id: 'no-court-3',
        name: 'Indoor Court 3',
        slots: eveningSlots('no-c3', 50, [3, 5]),
      },
      {
        id: 'no-court-4',
        name: 'Outdoor Court',
        slots: eveningSlots('no-c4', 20, [0]),
      },
    ],
  },
  {
    id: 'dumaguete-pb-club',
    name: 'Dumaguete Pickleball Club',
    address: 'Pantawan 2, Rizal Boulevard',
    city: 'Dumaguete City',
    lat: 9.3082,
    lng: 123.3205,
    bookingMode: 'external',
    courtCount: 2,
    openHours: 'Mon / Wed / Fri 5:30 PM – 9:00 PM',
    description:
      'Community club on Rizal Boulevard with 2 pavement courts. Free play — just show up on MWF evenings. Connect via their Facebook page.',
    externalUrl: 'https://facebook.com',
    amenities: ['Free Play', 'Community', 'Seaside Location'],
    photos: [
      'https://picsum.photos/seed/dpc1/800/500',
      'https://picsum.photos/seed/dpc2/800/500',
    ],
    courts: [],
  },
];

export function getVenueById(id: string): Venue | undefined {
  return VENUES.find((v) => v.id === id);
}
