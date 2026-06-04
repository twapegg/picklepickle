// src/data/courts.ts
// Real pickleball venues around Dumaguete (+ Sibulan & Valencia).
// Sourced from Google Places, June 2026. Coordinates, phones, hours, ratings,
// photos, and booking links are VERIFIED from Places unless marked approximate.
//
// Photos are Google-hosted URLs that render directly in <img> with no API key.
// They can expire over time — if one 404s, re-fetch from the venue's placeId.
//
// courtCount is verified where a source stated it; otherwise it's an estimate
// (marked with a trailing comment) — refine as you confirm with each venue.
//
// bookingMode reflects how each venue actually takes bookings today:
//   instant  = has its own online booking (A-Courts site, NH via Setmore)
//   external = we only link out to their Facebook page (no slots managed here)
//   manual   = phone / Facebook Messenger booking; we model tappable slots

export type BookingMode = "external" | "manual" | "instant";

export interface Court {
  id: string;
  label: string;
  isIndoor: boolean | null;
}

export interface Venue {
  id: string;
  name: string;
  bookingMode: BookingMode;
  // location
  address: string;
  barangay: string | null;
  city: string;
  lat: number;
  lng: number;
  // contact
  phone: string | null; // local format, e.g. "0915 281 7420"
  facebook: string | null;
  website: string | null;
  // info
  hours: string; // human-readable summary
  open24: boolean;
  rating: number | null;
  ratingCount: number;
  priceRange: string | null; // null when not publicly listed
  features: string[];
  notes: string | null;
  // media + linking
  photo: string | null; // real Google-hosted photo, loads without a key
  placeId: string;
  mapsUrl: string;
  courts: Court[];
}

const makeCourts = (n: number, indoor: boolean | null = null): Court[] =>
  Array.from({ length: n }, (_, i) => ({
    id: `c${i + 1}`,
    label: `Court ${i + 1}`,
    isIndoor: indoor,
  }));

export const VENUES: Venue[] = [
  {
    id: "a-courts",
    name: "A-Courts, Pickleball",
    bookingMode: "instant",
    address:
      "Gregorio Del Pilar Extension, Bantayan, Dumaguete City, 6200 Negros Oriental",
    barangay: "Bantayan",
    city: "Dumaguete City",
    lat: 9.3304563,
    lng: 123.3027494,
    phone: null,
    facebook: null,
    website: "https://a-courts.com/",
    hours: "Daily 7:00 AM – 10:00 PM",
    open24: false,
    rating: 4.9,
    ratingCount: 12,
    priceRange: null, // premium / A-level per reviews
    features: [
      "Indoor",
      "Fully air-conditioned",
      "Near-soundproof",
      "Lounge area",
      "Vending machines",
      "Clean restroom with shower",
    ],
    notes:
      "Top-rated court in town. Premium indoor experience — the showcase venue for the full booking flow.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZNo-ZsCnm85IchcqDngP7WH3fLeE1p0Ikhbx25rFAglQSUf9-7KnXq1rYPhI7DvOsoJzzEe8d7odR-ySoNH62rTjUxsz59WW7Qqv0J-DweYyPkzHwh_kbz95xk1FrbsWK7TDd5cvVk2fXFnDuvdOZ-eew=s4800-w800-h600",
    placeId: "ChIJj3PzYhVvqzMR5V81vD6PQpo",
    mapsUrl: "https://maps.google.com/?cid=11115604329912164325",
    courts: makeCourts(2, true), // estimate
  },
  {
    id: "dr-pickle",
    name: "Dr. Pickle Pickleball Court",
    bookingMode: "manual",
    address: "8883+6V4, Dumaguete City, Negros Oriental",
    barangay: null,
    city: "Dumaguete City",
    lat: 9.3272802,
    lng: 123.2827525,
    phone: "0977 620 4499",
    facebook: null,
    website: null,
    hours: "Call to confirm",
    open24: false,
    rating: 4.8,
    ratingCount: 9,
    priceRange: null,
    features: [
      "Surrounded by greenery",
      "Great for drills & rec play",
      "Clean & well-maintained",
    ],
    notes:
      "Highly rated, relaxed nature setting. Good for both casual and competitive play.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZOZ49qI1F8h4Ees5yIWAsEEx35TRi-QyP6G1i_5OwtlLITbyFAN9GWB-gxTHiNnGovFdNvxeVmGstGK16PIA0XoY7C92htXP_EjqfN1ySjjWTUppg2_1egjtidndGV3vpTnl3B1afivIH1sA2Nucz_ULw=s4800-w800-h600",
    placeId: "ChIJa7TkAABvqzMRABXCOe1mfC4",
    mapsUrl: "https://maps.google.com/?cid=3349665391919109376",
    courts: makeCourts(2), // estimate
  },
  {
    id: "pickle-park-cafe",
    name: "The Pickle Park and Café",
    bookingMode: "manual",
    address: "Hibbard Ave, Dumaguete City, 6200 Negros Oriental",
    barangay: "Hibbard Ave",
    city: "Dumaguete City",
    lat: 9.3186588,
    lng: 123.3064875,
    phone: "0995 484 6825",
    facebook: null,
    website: null,
    hours: "Daily 6:00 AM – 12:00 AM",
    open24: false,
    rating: 4.3,
    ratingCount: 4,
    priceRange: null,
    features: [
      "4 silica-sand courts",
      "Anti-slip surface",
      "Coffee shop on site",
      "Spectator seating",
    ],
    notes:
      "Four sand courts plus a café. Court 1 is the pick; court 4 is uncovered.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZMTijNzUekQ2JXvMs3aLiVkew7pNhVcElb4T44LmPWA6lRsnZwB90mZhZ-IYjCggS_GKzQ4WtvRBN29ujvN1mCpnvJsWId-CU4Y8Azb0tcL1yxf0sTAXsP3LyYO3slq0piZ1ZoS2MGNzqMnlx0PqnB8XQ=s4800-w800-h600",
    placeId: "ChIJXRrL68JvqzMRvS7swH91fxM",
    mapsUrl: "https://maps.google.com/?cid=1404970800320884413",
    courts: makeCourts(4),
  },
  {
    id: "pickle-spot",
    name: "The Pickle Spot - Dumaguete",
    bookingMode: "manual",
    address:
      "Antonio Co's compound, Negros South Road, Banilad, Dumaguete City, 6200 Negros Oriental",
    barangay: "Banilad",
    city: "Dumaguete City",
    lat: 9.2893161,
    lng: 123.2967613,
    phone: "0920 640 9191",
    facebook: "https://www.facebook.com/ThePickleSpot",
    website: null,
    hours: "Daily 6:00 AM – 12:00 AM",
    open24: false,
    rating: 4.7,
    ratingCount: 3,
    priceRange: "₱250/hr",
    features: [
      "3 outdoor courts",
      "Indoor courts (expanding)",
      "Free water",
      "Private setting",
    ],
    notes:
      "Affordable rates and free water. Indoor courts still being finished.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZNHCCOP1PCtFSkhgkqHEuYN3QyACUPy4mB8nr3Mgpc3N8V6g2EuuhWlVZzmc9SuUTApmSzlRH8gOPXcgmplLYc6B6FVScYCwp-XxvEmTjJMV5rgzx50tp0qTElMT5TTHVm_qlqKm5R0pUfpIqTX3CrP=s4800-w765-h600",
    placeId: "ChIJbbpt4v9vqzMR7XpaHKlyqWk",
    mapsUrl: "https://maps.google.com/?cid=7613742715697265389",
    courts: makeCourts(4),
  },
  {
    id: "pickle-pro",
    name: "Pickle Pro Courts & Cafe",
    bookingMode: "manual",
    address: "Purok Caimito, Dumaguete City, 6200 Negros Oriental",
    barangay: "Purok Caimito",
    city: "Dumaguete City",
    lat: 9.3008027,
    lng: 123.2603441,
    phone: null,
    facebook: null,
    website: null,
    hours: "Daily 6:00 AM – 12:00 AM",
    open24: false,
    rating: 5.0,
    ratingCount: 1,
    priceRange: null,
    features: [
      "Café on site",
      "Secluded / no distractions",
      "Updated, well-maintained courts",
    ],
    notes: "Clean modern courts in a quiet setting. Café for players waiting.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZNfXQWibPvavaZgiEAQzAVq2TsxwkONIqync-lAgsFeiNow15eizVDz0rdgGETn09kne6fudZ0KP4TL0Ez0eCiSTLbVElwQyjnzfYzK8G11fnXTzuQHzcyGIaen-bY97Fcwk6mwCDBepO69JE1KS9uz4A=s4800-w800-h600",
    placeId: "ChIJs6PAv-hvqzMReHL0GWBl7Hc",
    mapsUrl: "https://maps.google.com/?cid=8641393248443855480",
    courts: makeCourts(2), // estimate
  },
  {
    id: "paddlegrounds",
    name: "Paddlegrounds Pickleball",
    bookingMode: "manual",
    address:
      "Ferrolino Gardens, Brgy. Motong, Dumaguete City, 6200 Negros Oriental",
    barangay: "Motong",
    city: "Dumaguete City",
    lat: 9.3205357,
    lng: 123.2853146,
    phone: "0968 711 1831",
    facebook:
      "https://www.facebook.com/people/Paddlegrounds-Pickleball/61589526423968/",
    website: null,
    hours: "Daily 6:00 AM – 10:00 PM",
    open24: false,
    rating: 5.0,
    ratingCount: 2,
    priceRange: null,
    features: [
      "Food & drinks (bar/snacks)",
      "Spacious & clean",
      "Family-friendly",
      "Welcoming owner",
    ],
    notes:
      "Roomy, social venue with food and a friendly host. Good for groups.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZOFWN7gJh28B0ssfXJ66OlVwQI5Fw1vgO0Wi_zciR9HeXTMFRt2eDHza0MrDfD897TuJcIy9rqQt2lJgteiLBVvJnm9QLcic2PdNVzdtiS343LglUkUzCel3Biqr0FcYYPFWUlG5AXyJI2YB0rpmfmmsA=s4800-w800-h600",
    placeId: "ChIJxeGT5D1vqzMRxQJHAso7fd4",
    mapsUrl: "https://maps.google.com/?cid=16032035987316474565",
    courts: makeCourts(2), // estimate
  },
  {
    id: "pickle-hub",
    name: "The Pickle Hub",
    bookingMode: "manual",
    address: "77R6+MPJ, Dumaguete City, Negros Oriental",
    barangay: null,
    city: "Dumaguete City",
    lat: 9.2917118,
    lng: 123.2617699,
    phone: "0915 281 7420",
    facebook: null,
    website: null,
    hours: "Daily 6:00 AM – 12:00 AM",
    open24: false,
    rating: 4.6,
    ratingCount: 5,
    priceRange: null,
    features: ["Established hub", "Accommodating staff"],
    notes: "Popular spot. Sidelines run a little tight to the walls.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZNhmdQ8ct61QAe2kGIhTMJhhryHrTwGkZyzQwLEPT2RSALkiBx879X-snpxfZjSV4_baGAvf2SM4qlXCEhMVbFhJAny_CgzA5egSs665neT3cNtGhIRLXW_XOX9ZFonLVU8QcFF4Y_YQhur6Isj_xPY=s4800-w800-h600",
    placeId: "ChIJK3-jQQBpqzMRF5_ktzbT5X4",
    mapsUrl: "https://maps.google.com/?cid=9143946850412568343",
    courts: makeCourts(4),
  },
  {
    id: "homecourt",
    name: "HomecourT Pickleball",
    bookingMode: "manual",
    address: "88F5+262, Dumaguete City, Negros Oriental",
    barangay: null,
    city: "Dumaguete City",
    lat: 9.3225028,
    lng: 123.3080162,
    phone: null,
    facebook: null,
    website: null,
    hours: "Call to confirm",
    open24: false,
    rating: 5.0,
    ratingCount: 2,
    priceRange: "₱350/hr day, ₱400/hr night",
    features: ["Premium anti-slip floors"],
    notes: "Pricier, but the nicest anti-slip surface in town.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZOgjSrtYhdGUxliVVxaKkHLaRL__owreyBIziWSQOUDKWuqKRl7GI51Avi5GEin3mmqDaxwTAJPjZ3kluPqTP1_12sdJrQRaSWDOak3X3mJQBodf5V99d5jq8Y39w1Hi2Kl-MgStHGyc2ek54bPUbSJrg=s4800-w800-h600",
    placeId: "ChIJyaUNOwBvqzMRqGP7GY9OcB8",
    mapsUrl: "https://maps.google.com/?cid=2265396989090554792",
    courts: makeCourts(2), // estimate
  },
  {
    id: "uys",
    name: "UY's Pickleball Court",
    bookingMode: "manual",
    address:
      "Mananquil Subdivision, Lower Batinguel, Dumaguete City, Negros Oriental",
    barangay: "Lower Batinguel",
    city: "Dumaguete City",
    lat: 9.3081007,
    lng: 123.2906333,
    phone: "0906 714 7944",
    facebook: null,
    website: null,
    hours: "Daily 7:00 AM – 10:00 PM",
    open24: false,
    rating: 5.0,
    ratingCount: 3,
    priceRange: null,
    features: [],
    notes: "Neighborhood court in Mananquil Subdivision.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZNknjibgw5u6krxhHZNDZvYGXzlB6tRUFZsJkAqUXwGsezlK6XrprGNpjFgs7JIjB5L6otHCXheh_WAbwZNPmF9mR40eDUlKBFyJ7HVZQxYlJREwo7d6Cw6k6262-CNvpZE-fp7bfse7wqyw3rWWfy7=s4800-w800-h600",
    placeId: "ChIJBQlDYQBvqzMRTOqDFAxJFGk",
    mapsUrl: "https://maps.google.com/?cid=7571757189749271116",
    courts: makeCourts(1), // estimate
  },
  {
    id: "zero-zero-two",
    name: "Zero Zero Two Pickleball Court",
    bookingMode: "manual",
    address: "77JC+VCF, Dumaguete City, Negros Oriental",
    barangay: null,
    city: "Dumaguete City",
    lat: 9.2827138,
    lng: 123.2717977,
    phone: "0921 489 8130",
    facebook: "https://www.facebook.com/61576891852308/",
    website: null,
    hours: "Mon–Fri 6:00 AM – 12:00 AM · Sat–Sun 5:30 AM – 12:30 AM",
    open24: false,
    rating: 5.0,
    ratingCount: 3,
    priceRange: null,
    features: ["Open late"],
    notes: "Late hours, especially on weekends.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZO-Opfja7DqjX-9sv2ehe-FUSV-5FWx7JVgZO8FT_M-4hi7litqxm2lKpDAV3X6D9BPdeuw1aEYR4JxNHddj6UcfBh0p8FF_Z8x-WJbb9Wf20gg8-iO2wZqTB4A7SFB58xOAWjUCZlyYE36ygmuhlPI=s4800-w800-h600",
    placeId: "ChIJ63VyfgBpqzMRFU1WbJmOlac",
    mapsUrl: "https://maps.google.com/?cid=12075714765462588693",
    courts: makeCourts(2), // estimate
  },
  {
    id: "smash-point",
    name: "Smash Point Pickleball",
    bookingMode: "manual",
    address: "77QP+G7Q, Bajumpandan, Dumaguete City, Negros Oriental",
    barangay: "Bajumpandan",
    city: "Dumaguete City",
    lat: 9.2888264,
    lng: 123.2857359,
    phone: null,
    facebook: null,
    website: null,
    hours: "Call to confirm",
    open24: false,
    rating: 4.5,
    ratingCount: 4,
    priceRange: null,
    features: [
      "Ample car & motorcycle parking",
      "Leafy natural setting",
      "Standard-sized courts",
    ],
    notes:
      "Nice ambiance, but a little hard to find — access via Bajumpandan road.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZPDteHNqL-FYDQ5DGVNd6Ky2hc3IP4V9GIAE6C97fTP_rMOTjkijyMqI5birq3ZSNyTQPVAHd_3gGtSKB4xHGBD9uMcyxEFSWpCAd326mLsdH8N_LM3trl6fdmcGwmVZggAlaWcy-cmo2Sw3ZvNMWAb=s4800-w800-h600",
    placeId: "ChIJJYtpCgBpqzMRU0kbdUspo_M",
    mapsUrl: "https://maps.google.com/?cid=17555921176484333907",
    courts: makeCourts(2), // estimate
  },
  {
    id: "side-out-1102",
    name: "11-0-2 Side-Out Pickleball",
    bookingMode: "manual",
    address: "77PV+XR9, Lamberto Macias Road, Dumaguete City, Negros Oriental",
    barangay: "Lamberto Macias Road",
    city: "Dumaguete City",
    lat: 9.2873266,
    lng: 123.294633,
    phone: null,
    facebook: null,
    website: null,
    hours: "Call to confirm",
    open24: false,
    rating: 5.0,
    ratingCount: 1,
    priceRange: null,
    features: [],
    notes: "On Lamberto Macias Road.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZOcsA4izeIcswuOXmHlzO1VORsYQu1TCZsDs4kFXda9ZxACc44ap9WuP7rKD-_1Es3dJIwlw4Gfrit44YXQqQMRqisNw7nwiXlgNZYCMig7u97UbZvnGr_pSDBuqxWWnhWAR4NXQ9D1xbMZh9Zgt0HP=s4800-w800-h600",
    placeId: "ChIJraCHEgBpqzMRr0BuIJzTQpE",
    mapsUrl: "https://maps.google.com/?cid=10467161151474909359",
    courts: makeCourts(2), // estimate
  },
  {
    id: "jvs-pick-a-ball",
    name: "JV's Pick A Ball",
    bookingMode: "manual",
    address: "879J+PX3, Boni Catarata, Dumaguete City, Negros Oriental",
    barangay: "Boni Catarata",
    city: "Dumaguete City",
    lat: 9.3192526,
    lng: 123.2824303,
    phone: "0955 271 5920",
    facebook: null,
    website: null,
    hours: "Open 24 hours",
    open24: true,
    rating: 5.0,
    ratingCount: 1,
    priceRange: null,
    features: ["Open 24 hours"],
    notes: "Round-the-clock play.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZMF1ovLdpfgFRMqGpSREsFx9D9NlolwV98e0IJVnwgmy9acbnedG8YUuZWSYKdycOhgT0GpYW_NH_jfvPnRckkMcoLlyJNfhYYk-VXBL8dl17S9Y6CExwNHE3PW9OfAOXYzHEwEcKE31V9zqyPVJWAy=s4800-w800-h600",
    placeId: "ChIJFbQ2PQBvqzMRgWCfmg5pwDo",
    mapsUrl: "https://maps.google.com/?cid=4233499161172861057",
    courts: makeCourts(1), // estimate
  },
  {
    id: "ace-covered",
    name: "ACE Covered Pickleball Court",
    bookingMode: "manual",
    address: "87XF+4J6, Sibulan, Negros Oriental",
    barangay: "Sibulan",
    city: "Sibulan",
    lat: 9.3427382,
    lng: 123.2718057,
    phone: null,
    facebook: null,
    website: null,
    hours: "Open 24 hours",
    open24: true,
    rating: 5.0,
    ratingCount: 1,
    priceRange: null,
    features: [
      "2 covered courts",
      "Ample parking",
      "Open 24 hours",
      "Friendly owner",
    ],
    notes: "Two covered courts just north in Sibulan. Great vibe.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZPcLAkXdv-Q5ArZV0WL2FdmEgAqwWaE3XzIGOcBniNaFmWkpoR2JpvN5zg7_yV8ooZRw4ny5wf2fEVAOMp1oRaW6gRoUWo6bohVcTYBT5l0JKnvHVlsAvOVWv-_J72RFde_Hx3ZPA8NPAuyKQ094SUYzA=s4800-w800-h600",
    placeId: "ChIJnyESUABvqzMRQOukyy5rk-A",
    mapsUrl: "https://maps.google.com/?cid=16182395734801574720",
    courts: makeCourts(2, true),
  },
  {
    id: "grand-line",
    name: "The Grand Line Pickleball Court",
    bookingMode: "manual",
    address: "97J5+FFW Ajong, Sibulan, Negros Oriental",
    barangay: "Ajong",
    city: "Sibulan",
    lat: 9.3812376,
    lng: 123.2586877,
    phone: null,
    facebook: null,
    website: null,
    hours: "Daily 7:00 AM – 11:00 PM",
    open24: false,
    rating: 5.0,
    ratingCount: 1,
    priceRange: null,
    features: [],
    notes: "In Ajong, Sibulan.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZO6cSIb7Yu3uDQ492NcjybatkyTCxAQ4pWacNbhSXZexgtQuxD6YLScGQ6sE_BZ0G3X2V0POpWudMtwrfua1NzpH6X9lvs2RLPSZ4oFmzofw9tpx-IWMhSX6F_saR8eeLT8uxVDKK3mwGtoWaJE_ksp=s4800-w800-h600",
    placeId: "ChIJi7h2UwB7qzMRcZwaLOoXrXc",
    mapsUrl: "https://maps.google.com/?cid=8623575156014095473",
    courts: makeCourts(2), // estimate
  },
  {
    id: "hbox-sibulan",
    name: "Hbox Pickleball Sibulan",
    bookingMode: "manual",
    address: "Poblacion 587 Divinagracia St, Sibulan, 6201 Negros Oriental",
    barangay: "Poblacion",
    city: "Sibulan",
    lat: 9.3583589,
    lng: 123.2788509,
    phone: null, // Places listed "+93 27 769 7337" — malformed; confirm before use
    facebook: null,
    website: null,
    hours: "Call to confirm",
    open24: false,
    rating: 4.5,
    ratingCount: 4,
    priceRange: null,
    features: [],
    notes:
      "Poblacion, Sibulan. Phone number on Google looks malformed — verify.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZOGwlC25GkncsdfNcP-G9K9M633_1eZcaxgA-KRatHND-aZ6HpWtwmLXinqvkZDA5zd37RkFsWqiEdK7nbigTHzB6dKp_ZiYZXtolVh6qAUE7rT-HIhijScWMK4pHKV6U6ROTe7VX_iWM80ycaJdwUIzw=s4800-w800-h600",
    placeId: "ChIJ5zQag5pvqzMRQHoqUBnHkEY",
    mapsUrl: "https://maps.google.com/?cid=5084782890834360896",
    courts: makeCourts(2), // estimate
  },
  {
    id: "j2r",
    name: "J2R Pickleball",
    bookingMode: "manual",
    address: "976G+628, Diversion Road, Sibulan, Negros Oriental",
    barangay: "Diversion Road",
    city: "Sibulan",
    lat: 9.3605291,
    lng: 123.275079,
    phone: "0952 458 4045",
    facebook: "https://www.facebook.com/share/1CrvqVeoFp/",
    website: null,
    hours: "Call to confirm",
    open24: false,
    rating: 5.0,
    ratingCount: 1,
    priceRange: null,
    features: [],
    notes: "On the Diversion Road, Sibulan.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZO-NlMRHhmNXjd5P70vqanZmg76IGv7G64HbpIzXhXWIBJfwshgHrGS05kLKDE3lL8IeQ3LbJPOjCWhKaznzehY1B78dcskqQapTMiX2NUK70y4_z3t4ebAr_IW2dzvKlgtJyQLkuwECn3TJLuu9D3D-Q=s4800-w800-h600",
    placeId: "ChIJD9IEfABvqzMRnN9L-FpOKI4",
    mapsUrl: "https://maps.google.com/?cid=10243523505073938332",
    courts: makeCourts(2), // estimate
  },
  {
    id: "marey-courts",
    name: "MAREY Courts - Pickleball",
    bookingMode: "external",
    address: "Vergaño Avenue, Tubtubon, Sibulan, 6201 Negros Oriental",
    barangay: "Tubtubon",
    city: "Sibulan",
    lat: 9.3433811,
    lng: 123.2855247,
    phone: null,
    facebook: "https://www.facebook.com/mareycourts",
    website: "https://www.facebook.com/mareycourts",
    hours: "Daily 10:00 AM – 2:00 AM",
    open24: false,
    rating: 5.0,
    ratingCount: 1,
    priceRange: null,
    features: ["Open until 2 AM"],
    notes: "Link-only example — booking happens on their Facebook page.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZO_NHFcwAskhnT7hR1qnaPMAbh0oQLD9TTYXBtbxRRu1TM8hP3hvuqyHxatNaDC0iS6Y-iSMnn3e-YAc66ZxqBD0aV6C7dT7NJL0iOwsoE26krRxm0cpN4Qf0i02EdZEcBiUHEEg6sAdUNadGgkitrxPQ=s4800-w800-h600",
    placeId: "ChIJ8Y74ynFvqzMRL0G2464VKAw",
    mapsUrl: "https://maps.google.com/?cid=875973968412426543",
    courts: makeCourts(2), // estimate
  },
  {
    id: "pickleball-valencia",
    name: "Pickleball Valencia",
    bookingMode: "manual",
    address: "Valencia, Negros Oriental",
    barangay: null,
    city: "Valencia",
    lat: 9.2798426,
    lng: 123.2473884,
    phone: null,
    facebook: null,
    website: null,
    hours: "Daily 6:00 AM – 12:00 AM",
    open24: false,
    rating: 5.0,
    ratingCount: 11,
    priceRange: null,
    features: [
      "Well-loved community court",
      "Clean & well-maintained",
      "Friendly staff",
    ],
    notes:
      "Most-reviewed court in the area. Up in the cooler Valencia highlands.",
    photo:
      "https://lh3.googleusercontent.com/place-photos/AJRVUZMye_4jx1A4GzbY1jp9s0JHl22Dfn1KnluKDGufvupN_rhD2Yv_lQBgJGGMzJARtvC8zEeaIix46CWQKk2-7AOmSh-GEojS3kcw8XuFat2QgPffLjUVmi75CT5oNxPTDel858jj0NAufGGqSWaY7_9L-Q=s4800-w800-h600",
    placeId: "ChIJ0zMXZQBnqzMRpWFCbegNLRc",
    mapsUrl: "https://maps.google.com/?cid=1670006328740962725",
    courts: makeCourts(2), // estimate
  },
  {
    id: "nh-pickleball",
    name: "NH Pickleball",
    bookingMode: "instant",
    address:
      "Natasha Homes and Park, Lamberto Macias Road, Dumaguete City, 6200 Negros Oriental",
    barangay: "Lamberto Macias Road",
    city: "Dumaguete City",
    lat: 9.2869, // approximate — on Lamberto Macias Rd near Side-Out
    lng: 123.2952,
    phone: "0936 075 4024",
    facebook: null,
    website: "https://nhpickleball.setmore.com/",
    hours: "Open 24/7",
    open24: true,
    rating: null,
    ratingCount: 0,
    priceRange: "₱250/hr day · ₱300/hr night · ₱350/hr after midnight",
    features: ["Open 24/7", "Online booking via Setmore", "Time-based pricing"],
    notes:
      "Already takes real online bookings (Setmore) — second showcase venue for the instant flow.",
    photo: null, // no Places photo; use a placeholder until one is sourced
    placeId: "",
    mapsUrl: "https://nhpickleball.setmore.com/",
    courts: makeCourts(1), // estimate
  },
];

export default VENUES;
