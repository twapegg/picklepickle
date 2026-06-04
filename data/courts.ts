import { Venue, Slot } from '@/types';

// ─── Slot helpers ────────────────────────────────────────────────────────────

type TimeRange = { start: string; end: string; price: number };

function buildSlots(
  prefix: string,
  ranges: TimeRange[],
  booked: number[] = [],
  closed: number[] = []
): Slot[] {
  return ranges.map((t, i) => ({
    id: `${prefix}-${i}`,
    startTime: t.start,
    endTime: t.end,
    price: t.price,
    status: booked.includes(i) ? 'booked' : closed.includes(i) ? 'closed' : 'open',
  }));
}

const T = (s: string, e: string, p: number): TimeRange => ({ start: s, end: e, price: p });

// 7 AM – 10 PM (15 slots)
const STD = (p: number): TimeRange[] => [
  T('07:00','08:00',p), T('08:00','09:00',p), T('09:00','10:00',p),
  T('10:00','11:00',p), T('11:00','12:00',p), T('12:00','13:00',p),
  T('13:00','14:00',p), T('14:00','15:00',p), T('15:00','16:00',p),
  T('16:00','17:00',p), T('17:00','18:00',p), T('18:00','19:00',p),
  T('19:00','20:00',p), T('20:00','21:00',p), T('21:00','22:00',p),
];

// 6 AM – midnight (18 slots)
const LONG = (p: number): TimeRange[] => [
  T('06:00','07:00',p), T('07:00','08:00',p), T('08:00','09:00',p),
  T('09:00','10:00',p), T('10:00','11:00',p), T('11:00','12:00',p),
  T('12:00','13:00',p), T('13:00','14:00',p), T('14:00','15:00',p),
  T('15:00','16:00',p), T('16:00','17:00',p), T('17:00','18:00',p),
  T('18:00','19:00',p), T('19:00','20:00',p), T('20:00','21:00',p),
  T('21:00','22:00',p), T('22:00','23:00',p), T('23:00','00:00',p),
];

// HomecourT tiered: ₱350 day · ₱400 night
const HC_RATES: TimeRange[] = [
  T('07:00','08:00',350), T('08:00','09:00',350), T('09:00','10:00',350),
  T('10:00','11:00',350), T('11:00','12:00',350), T('12:00','13:00',350),
  T('13:00','14:00',350), T('14:00','15:00',350), T('15:00','16:00',350),
  T('16:00','17:00',350), T('17:00','18:00',350),
  T('18:00','19:00',400), T('19:00','20:00',400), T('20:00','21:00',400),
  T('21:00','22:00',400),
];

// ─── Venues ──────────────────────────────────────────────────────────────────

export const VENUES: Venue[] = [
  // ── A-Courts (instant, showcase) ─────────────────────────────────────────
  {
    id: 'a-courts',
    name: 'A-Courts, Pickleball',
    address: 'Gregorio Del Pilar Extension, Bantayan',
    city: 'Dumaguete City',
    lat: 9.3304563,
    lng: 123.3027494,
    bookingMode: 'instant',
    courtCount: 2,
    openHours: 'Daily 7:00 AM – 10:00 PM',
    description: 'Top-rated court in town. Premium indoor experience — fully air-conditioned, near-soundproof courts with a lounge, vending machines, and clean restrooms with showers. Rated 4.9 ★ by players.',
    contact: null,
    externalUrl: 'https://a-courts.com/',
    amenities: ['Indoor', 'Air-conditioned', 'Near-soundproof', 'Lounge area', 'Vending machines', 'Shower room'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZNo-ZsCnm85IchcqDngP7WH3fLeE1p0Ikhbx25rFAglQSUf9-7KnXq1rYPhI7DvOsoJzzEe8d7odR-ySoNH62rTjUxsz59WW7Qqv0J-DweYyPkzHwh_kbz95xk1FrbsWK7TDd5cvVk2fXFnDuvdOZ-eew=s4800-w800-h600'],
    courts: [
      { id: 'a-courts-court-1', name: 'Court 1', slots: buildSlots('ac-c1', STD(400), [1, 4, 8]) },
      { id: 'a-courts-court-2', name: 'Court 2', slots: buildSlots('ac-c2', STD(400), [0, 5, 9]) },
    ],
  },

  // ── Dr. Pickle ────────────────────────────────────────────────────────────
  {
    id: 'dr-pickle',
    name: 'Dr. Pickle Pickleball Court',
    address: '8883+6V4',
    city: 'Dumaguete City',
    lat: 9.3272802,
    lng: 123.2827525,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Call to confirm',
    description: 'Highly rated court (4.8 ★) in a relaxed nature setting surrounded by greenery. Great for both drills and recreational play. Clean and well-maintained.',
    contact: '0977 620 4499',
    amenities: ['Nature setting', 'Great for drills', 'Well-maintained'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZOZ49qI1F8h4Ees5yIWAsEEx35TRi-QyP6G1i_5OwtlLITbyFAN9GWB-gxTHiNnGovFdNvxeVmGstGK16PIA0XoY7C92htXP_EjqfN1ySjjWTUppg2_1egjtidndGV3vpTnl3B1afivIH1sA2Nucz_ULw=s4800-w800-h600'],
    courts: [
      { id: 'dr-pickle-court-1', name: 'Court 1', slots: buildSlots('dp-c1', STD(250), [2, 6], [13, 14]) },
      { id: 'dr-pickle-court-2', name: 'Court 2', slots: buildSlots('dp-c2', STD(250), [3, 9], [13, 14]) },
    ],
  },

  // ── The Pickle Park and Café ───────────────────────────────────────────────
  {
    id: 'pickle-park-cafe',
    name: 'The Pickle Park and Café',
    address: 'Hibbard Ave',
    city: 'Dumaguete City',
    lat: 9.3186588,
    lng: 123.3064875,
    bookingMode: 'manual',
    courtCount: 4,
    openHours: 'Daily 6:00 AM – 12:00 AM',
    description: 'Four silica-sand anti-slip courts plus a café on site. Court 1 is the fan favourite; Court 4 is uncovered. Great atmosphere with spectator seating.',
    contact: '0995 484 6825',
    amenities: ['4 Sand courts', 'Anti-slip surface', 'Café on site', 'Spectator seating'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZMTijNzUekQ2JXvMs3aLiVkew7pNhVcElb4T44LmPWA6lRsnZwB90mZhZ-IYjCggS_GKzQ4WtvRBN29ujvN1mCpnvJsWId-CU4Y8Azb0tcL1yxf0sTAXsP3LyYO3slq0piZ1ZoS2MGNzqMnlx0PqnB8XQ=s4800-w800-h600'],
    courts: [
      { id: 'pickle-park-cafe-court-1', name: 'Court 1', slots: buildSlots('ppc-c1', LONG(200), [1, 5, 11]) },
      { id: 'pickle-park-cafe-court-2', name: 'Court 2', slots: buildSlots('ppc-c2', LONG(200), [3, 8], [15, 16, 17]) },
      { id: 'pickle-park-cafe-court-3', name: 'Court 3', slots: buildSlots('ppc-c3', LONG(200), [4, 10]) },
      { id: 'pickle-park-cafe-court-4', name: 'Court 4 (Uncovered)', slots: buildSlots('ppc-c4', LONG(150), [2, 7], [14, 15, 16, 17]) },
    ],
  },

  // ── The Pickle Spot ───────────────────────────────────────────────────────
  {
    id: 'pickle-spot',
    name: 'The Pickle Spot',
    address: "Antonio Co's Compound, Negros South Road, Banilad",
    city: 'Dumaguete City',
    lat: 9.2893161,
    lng: 123.2967613,
    bookingMode: 'manual',
    courtCount: 4,
    openHours: 'Daily 6:00 AM – 12:00 AM',
    description: 'Affordable rates at ₱250/hr with free water. Three outdoor courts and indoor courts still being finished. Highly rated at 4.7 ★ in a private setting.',
    contact: '0920 640 9191',
    externalUrl: 'https://www.facebook.com/ThePickleSpot',
    amenities: ['3 Outdoor courts', 'Indoor (expanding)', 'Free water', '₱250/hr', 'Private setting'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZNHCCOP1PCtFSkhgkqHEuYN3QyACUPy4mB8nr3Mgpc3N8V6g2EuuhWlVZzmc9SuUTApmSzlRH8gOPXcgmplLYc6B6FVScYCwp-XxvEmTjJMV5rgzx50tp0qTElMT5TTHVm_qlqKm5R0pUfpIqTX3CrP=s4800-w765-h600'],
    courts: [
      { id: 'pickle-spot-court-1', name: 'Court 1', slots: buildSlots('pspot-c1', LONG(250), [1, 6, 12]) },
      { id: 'pickle-spot-court-2', name: 'Court 2', slots: buildSlots('pspot-c2', LONG(250), [3, 9]) },
      { id: 'pickle-spot-court-3', name: 'Court 3', slots: buildSlots('pspot-c3', LONG(250), [4, 11]) },
      { id: 'pickle-spot-court-4', name: 'Court 4 (Indoor — coming soon)', slots: buildSlots('pspot-c4', LONG(250), [], [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17]) },
    ],
  },

  // ── Pickle Pro Courts & Cafe ──────────────────────────────────────────────
  {
    id: 'pickle-pro',
    name: 'Pickle Pro Courts & Cafe',
    address: 'Purok Caimito',
    city: 'Dumaguete City',
    lat: 9.3008027,
    lng: 123.2603441,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Daily 6:00 AM – 12:00 AM',
    description: 'Clean modern courts in a quiet, secluded setting — no distractions. Café on site for players waiting their turn. Rated 5.0 ★.',
    amenities: ['Café on site', 'Secluded', 'Well-maintained courts'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZNfXQWibPvavaZgiEAQzAVq2TsxwkONIqync-lAgsFeiNow15eizVDz0rdgGETn09kne6fudZ0KP4TL0Ez0eCiSTLbVElwQyjnzfYzK8G11fnXTzuQHzcyGIaen-bY97Fcwk6mwCDBepO69JE1KS9uz4A=s4800-w800-h600'],
    courts: [
      { id: 'pickle-pro-court-1', name: 'Court 1', slots: buildSlots('ppro-c1', LONG(250), [2, 8]) },
      { id: 'pickle-pro-court-2', name: 'Court 2', slots: buildSlots('ppro-c2', LONG(250), [5, 13]) },
    ],
  },

  // ── Paddlegrounds ─────────────────────────────────────────────────────────
  {
    id: 'paddlegrounds',
    name: 'Paddlegrounds Pickleball',
    address: 'Ferrolino Gardens, Brgy. Motong',
    city: 'Dumaguete City',
    lat: 9.3205357,
    lng: 123.2853146,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Daily 6:00 AM – 10:00 PM',
    description: 'Roomy, social venue with food, drinks, and a friendly welcoming host. Great for groups and families. Rated 5.0 ★.',
    contact: '0968 711 1831',
    externalUrl: 'https://www.facebook.com/people/Paddlegrounds-Pickleball/61589526423968/',
    amenities: ['Food & drinks', 'Spacious', 'Family-friendly', 'Welcoming owner'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZOFWN7gJh28B0ssfXJ66OlVwQI5Fw1vgO0Wi_zciR9HeXTMFRt2eDHza0MrDfD897TuJcIy9rqQt2lJgteiLBVvJnm9QLcic2PdNVzdtiS343LglUkUzCel3Biqr0FcYYPFWUlG5AXyJI2YB0rpmfmmsA=s4800-w800-h600'],
    courts: [
      { id: 'paddlegrounds-court-1', name: 'Court 1', slots: buildSlots('pg-c1', LONG(250), [1, 7]) },
      { id: 'paddlegrounds-court-2', name: 'Court 2', slots: buildSlots('pg-c2', LONG(250), [4, 10]) },
    ],
  },

  // ── The Pickle Hub ────────────────────────────────────────────────────────
  {
    id: 'pickle-hub',
    name: 'The Pickle Hub',
    address: '77R6+MPJ',
    city: 'Dumaguete City',
    lat: 9.2917118,
    lng: 123.2617699,
    bookingMode: 'manual',
    courtCount: 4,
    openHours: 'Daily 6:00 AM – 12:00 AM',
    description: 'Popular established hub with accommodating staff and 4 courts. Rated 4.6 ★ — sidelines run a little tight to the walls but overall a great spot.',
    contact: '0915 281 7420',
    amenities: ['4 Courts', 'Established hub', 'Accommodating staff'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZNhmdQ8ct61QAe2kGIhTMJhhryHrTwGkZyzQwLEPT2RSALkiBx879X-snpxfZjSV4_baGAvf2SM4qlXCEhMVbFhJAny_CgzA5egSs665neT3cNtGhIRLXW_XOX9ZFonLVU8QcFF4Y_YQhur6Isj_xPY=s4800-w800-h600'],
    courts: [
      { id: 'pickle-hub-court-1', name: 'Court 1', slots: buildSlots('phub-c1', LONG(250), [1, 6]) },
      { id: 'pickle-hub-court-2', name: 'Court 2', slots: buildSlots('phub-c2', LONG(250), [3, 9]) },
      { id: 'pickle-hub-court-3', name: 'Court 3', slots: buildSlots('phub-c3', LONG(250), [5, 12]) },
      { id: 'pickle-hub-court-4', name: 'Court 4', slots: buildSlots('phub-c4', LONG(250), [2, 8]) },
    ],
  },

  // ── HomecourT ─────────────────────────────────────────────────────────────
  {
    id: 'homecourt',
    name: 'HomecourT Pickleball',
    address: '88F5+262',
    city: 'Dumaguete City',
    lat: 9.3225028,
    lng: 123.3080162,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Call to confirm',
    description: 'Pricier, but the finest anti-slip floors in town. ₱350/hr during the day, ₱400/hr at night. Rated 5.0 ★ by players who prioritise court quality.',
    amenities: ['Premium anti-slip floors', 'Day / night pricing'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZOgjSrtYhdGUxliVVxaKkHLaRL__owreyBIziWSQOUDKWuqKRl7GI51Avi5GEin3mmqDaxwTAJPjZ3kluPqTP1_12sdJrQRaSWDOak3X3mJQBodf5V99d5jq8Y39w1Hi2Kl-MgStHGyc2ek54bPUbSJrg=s4800-w800-h600'],
    courts: [
      { id: 'homecourt-court-1', name: 'Court 1', slots: buildSlots('hc-c1', HC_RATES, [2, 8]) },
      { id: 'homecourt-court-2', name: 'Court 2', slots: buildSlots('hc-c2', HC_RATES, [5, 11]) },
    ],
  },

  // ── UY's ─────────────────────────────────────────────────────────────────
  {
    id: 'uys',
    name: "UY's Pickleball Court",
    address: 'Mananquil Subdivision, Lower Batinguel',
    city: 'Dumaguete City',
    lat: 9.3081007,
    lng: 123.2906333,
    bookingMode: 'manual',
    courtCount: 1,
    openHours: 'Daily 7:00 AM – 10:00 PM',
    description: 'Friendly neighbourhood court in Mananquil Subdivision, Lower Batinguel. Quiet, easy-going, and rated 5.0 ★ by local players.',
    contact: '0906 714 7944',
    amenities: ['Quiet neighbourhood', 'Community vibe'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZNknjibgw5u6krxhHZNDZvYGXzlB6tRUFZsJkAqUXwGsezlK6XrprGNpjFgs7JIjB5L6otHCXheh_WAbwZNPmF9mR40eDUlKBFyJ7HVZQxYlJREwo7d6Cw6k6262-CNvpZE-fp7bfse7wqyw3rWWfy7=s4800-w800-h600'],
    courts: [
      { id: 'uys-court-1', name: 'Main Court', slots: buildSlots('uys-c1', STD(200), [3, 8], [13, 14]) },
    ],
  },

  // ── Smash Point ───────────────────────────────────────────────────────────
  {
    id: 'smash-point',
    name: 'Smash Point Pickleball',
    address: '77QP+G7Q, Bajumpandan',
    city: 'Dumaguete City',
    lat: 9.2888264,
    lng: 123.2857359,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Call to confirm',
    description: 'Nice ambiance with ample car and motorcycle parking in a leafy natural setting. Access via Bajumpandan road — a little off the beaten path but worth it. Rated 4.5 ★.',
    amenities: ['Ample parking', 'Leafy setting', 'Standard-sized courts'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZPDteHNqL-FYDQ5DGVNd6Ky2hc3IP4V9GIAE6C97fTP_rMOTjkijyMqI5birq3ZSNyTQPVAHd_3gGtSKB4xHGBD9uMcyxEFSWpCAd326mLsdH8N_LM3trl6fdmcGwmVZggAlaWcy-cmo2Sw3ZvNMWAb=s4800-w800-h600'],
    courts: [
      { id: 'smash-point-court-1', name: 'Court 1', slots: buildSlots('smash-c1', STD(200), [1, 7]) },
      { id: 'smash-point-court-2', name: 'Court 2', slots: buildSlots('smash-c2', STD(200), [4, 10]) },
    ],
  },

  // ── ACE Covered (Sibulan) ─────────────────────────────────────────────────
  {
    id: 'ace-covered',
    name: 'ACE Covered Pickleball Court',
    address: '87XF+4J6',
    city: 'Sibulan',
    lat: 9.3427382,
    lng: 123.2718057,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Open 24 hours',
    description: 'Two covered courts just north in Sibulan with ample parking, open round the clock, and a friendly owner. Great vibe. Rated 5.0 ★.',
    amenities: ['2 Covered courts', 'Ample parking', 'Open 24 hours', 'Friendly owner'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZPcLAkXdv-Q5ArZV0WL2FdmEgAqwWaE3XzIGOcBniNaFmWkpoR2JpvN5zg7_yV8ooZRw4ny5wf2fEVAOMp1oRaW6gRoUWo6bohVcTYBT5l0JKnvHVlsAvOVWv-_J72RFde_Hx3ZPA8NPAuyKQ094SUYzA=s4800-w800-h600'],
    courts: [
      { id: 'ace-covered-court-1', name: 'Covered Court 1', slots: buildSlots('ace-c1', LONG(200), [1, 6]) },
      { id: 'ace-covered-court-2', name: 'Covered Court 2', slots: buildSlots('ace-c2', LONG(200), [4, 10]) },
    ],
  },

  // ── The Grand Line (Sibulan) ──────────────────────────────────────────────
  {
    id: 'grand-line',
    name: 'The Grand Line Pickleball Court',
    address: '97J5+FFW Ajong',
    city: 'Sibulan',
    lat: 9.3812376,
    lng: 123.2586877,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Daily 7:00 AM – 11:00 PM',
    description: 'Located in Ajong, Sibulan. Rated 5.0 ★. A solid option for players north of Dumaguete looking for a late-evening game.',
    amenities: ['Open until 11 PM'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZO6cSIb7Yu3uDQ492NcjybatkyTCxAQ4pWacNbhSXZexgtQuxD6YLScGQ6sE_BZ0G3X2V0POpWudMtwrfua1NzpH6X9lvs2RLPSZ4oFmzofw9tpx-IWMhSX6F_saR8eeLT8uxVDKK3mwGtoWaJE_ksp=s4800-w800-h600'],
    courts: [
      { id: 'grand-line-court-1', name: 'Court 1', slots: buildSlots('gl-c1', STD(200), [2, 7]) },
      { id: 'grand-line-court-2', name: 'Court 2', slots: buildSlots('gl-c2', STD(200), [5, 11]) },
    ],
  },

  // ── Hbox Pickleball (Sibulan) ─────────────────────────────────────────────
  {
    id: 'hbox-sibulan',
    name: 'Hbox Pickleball Sibulan',
    address: 'Poblacion 587 Divinagracia St',
    city: 'Sibulan',
    lat: 9.3583589,
    lng: 123.2788509,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Call to confirm',
    description: 'In Poblacion, Sibulan. Rated 4.5 ★. Call ahead to confirm availability before heading over.',
    amenities: ['Sibulan Poblacion'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZOGwlC25GkncsdfNcP-G9K9M633_1eZcaxgA-KRatHND-aZ6HpWtwmLXinqvkZDA5zd37RkFsWqiEdK7nbigTHzB6dKp_ZiYZXtolVh6qAUE7rT-HIhijScWMK4pHKV6U6ROTe7VX_iWM80ycaJdwUIzw=s4800-w800-h600'],
    courts: [
      { id: 'hbox-sibulan-court-1', name: 'Court 1', slots: buildSlots('hbox-c1', STD(200), [1, 8]) },
      { id: 'hbox-sibulan-court-2', name: 'Court 2', slots: buildSlots('hbox-c2', STD(200), [4, 10]) },
    ],
  },

  // ── J2R Pickleball (Sibulan) ──────────────────────────────────────────────
  {
    id: 'j2r',
    name: 'J2R Pickleball',
    address: '976G+628, Diversion Road',
    city: 'Sibulan',
    lat: 9.3605291,
    lng: 123.275079,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Call to confirm',
    description: 'On the Diversion Road, Sibulan. Rated 5.0 ★. Reach out via Facebook or call to check availability.',
    contact: '0952 458 4045',
    externalUrl: 'https://www.facebook.com/share/1CrvqVeoFp/',
    amenities: ['Diversion Road'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZO-NlMRHhmNXjd5P70vqanZmg76IGv7G64HbpIzXhXWIBJfwshgHrGS05kLKDE3lL8IeQ3LbJPOjCWhKaznzehY1B78dcskqQapTMiX2NUK70y4_z3t4ebAr_IW2dzvKlgtJyQLkuwECn3TJLuu9D3D-Q=s4800-w800-h600'],
    courts: [
      { id: 'j2r-court-1', name: 'Court 1', slots: buildSlots('j2r-c1', STD(200), [3, 9]) },
      { id: 'j2r-court-2', name: 'Court 2', slots: buildSlots('j2r-c2', STD(200), [6, 12]) },
    ],
  },

  // ── MAREY Courts (external, Sibulan) ─────────────────────────────────────
  {
    id: 'marey-courts',
    name: 'MAREY Courts – Pickleball',
    address: 'Vergaño Avenue, Tubtubon',
    city: 'Sibulan',
    lat: 9.3433811,
    lng: 123.2855247,
    bookingMode: 'external',
    courtCount: 2,
    openHours: 'Daily 10:00 AM – 2:00 AM',
    description: 'Open until 2 AM — one of the latest courts in the area. Booking managed through their Facebook page. Rated 5.0 ★.',
    externalUrl: 'https://www.facebook.com/mareycourts',
    amenities: ['Open until 2 AM', 'Facebook booking'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZO_NHFcwAskhnT7hR1qnaPMAbh0oQLD9TTYXBtbxRRu1TM8hP3hvuqyHxatNaDC0iS6Y-iSMnn3e-YAc66ZxqBD0aV6C7dT7NJL0iOwsoE26krRxm0cpN4Qf0i02EdZEcBiUHEEg6sAdUNadGgkitrxPQ=s4800-w800-h600'],
    courts: [],
  },

  // ── Pickleball Valencia ───────────────────────────────────────────────────
  {
    id: 'pickleball-valencia',
    name: 'Pickleball Valencia',
    address: 'Valencia',
    city: 'Valencia',
    lat: 9.2798426,
    lng: 123.2473884,
    bookingMode: 'manual',
    courtCount: 2,
    openHours: 'Daily 6:00 AM – 12:00 AM',
    description: 'The most-reviewed court in the area (11 reviews, 5.0 ★). Up in the cooler Valencia highlands — clean, well-maintained, with friendly staff. Worth the drive.',
    amenities: ['Highland location', 'Well-maintained', 'Friendly staff'],
    photos: ['https://lh3.googleusercontent.com/place-photos/AJRVUZMye_4jx1A4GzbY1jp9s0JHl22Dfn1KnluKDGufvupN_rhD2Yv_lQBgJGGMzJARtvC8zEeaIix46CWQKk2-7AOmSh-GEojS3kcw8XuFat2QgPffLjUVmi75CT5oNxPTDel858jj0NAufGGqSWaY7_9L-Q=s4800-w800-h600'],
    courts: [
      { id: 'pickleball-valencia-court-1', name: 'Court 1', slots: buildSlots('pv-c1', LONG(200), [2, 7]) },
      { id: 'pickleball-valencia-court-2', name: 'Court 2', slots: buildSlots('pv-c2', LONG(200), [5, 12]) },
    ],
  },
];

export function getVenueById(id: string): Venue | undefined {
  return VENUES.find((v) => v.id === id);
}
