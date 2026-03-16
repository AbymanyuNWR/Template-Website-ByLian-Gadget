'use client';

import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { useCallback, useState } from 'react';

const branches = [
  { id: 1, name: 'Pusat Tegal', position: { lat: -6.8676, lng: 109.1373 } },
  { id: 2, name: 'Cabang Jakarta', position: { lat: -6.2088, lng: 106.8456 } },
  { id: 3, name: 'Cabang Bandung', position: { lat: -6.9175, lng: 107.6191 } },
  { id: 4, name: 'Cabang Surabaya', position: { lat: -7.2575, lng: 112.7521 } }
];

/**
 * Branch Presence Map - ByLian Gadget
 * Helps users find their nearest pickup point across Java.
 */
export default function BranchMap() {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: "YOUR_GOOGLE_MAPS_KEY" // Placeholder logic
  });

  const [map, setMap] = useState(null);

  const containerStyle = { width: '100%', height: '500px', borderRadius: '24px' };

  return isLoaded ? (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37] to-transparent blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
      <div className="relative glass-panel overflow-hidden">
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={branches[0].position}
          zoom={7}
          options={{
            styles: [
              { "elementType": "geometry", "stylers": [{ "color": "#121214" }] },
              { "elementType": "labels.text.fill", "stylers": [{ "color": "#94A3B8" }] },
              { "featureType": "water", "elementType": "geometry", "stylers": [{ "color": "#0A0A0B" }] }
            ]
          }}
        >
          {branches.map(branch => (
            <Marker 
              key={branch.id} 
              position={branch.position} 
              title={branch.name}
              icon={{
                url: 'https://cdn-icons-png.flaticon.com/512/684/684908.png',
                scaledSize: { width: 32, height: 32 }
              }}
            />
          ))}
        </GoogleMap>
      </div>
    </div>
  ) : <div className="h-[500px] w-full bg-white/5 animate-pulse rounded-3xl" />;
}
