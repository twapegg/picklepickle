'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import Link from 'next/link';
import { Venue } from '@/types';

// Fix default marker icons in Next.js/webpack
const icon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

export default function Map({ venues }: { venues: Venue[] }) {
  return (
    <MapContainer
      center={[9.3078, 123.308]}
      zoom={14}
      className="w-full h-full"
      style={{ background: '#e8f4e8' }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {venues.map((v) => (
        <Marker key={v.id} position={[v.lat, v.lng]} icon={icon}>
          <Popup>
            <div className="text-sm">
              <p className="font-bold">{v.name}</p>
              <p className="text-gray-500 text-xs">{v.address}</p>
              <Link
                href={`/courts/${v.id}`}
                className="text-green-600 text-xs font-medium mt-1 block"
              >
                View details →
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
