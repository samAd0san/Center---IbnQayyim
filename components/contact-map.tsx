"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { contact, site } from "@/lib/site";

// Custom green pin (avoids Leaflet's broken default marker asset paths).
const pin = L.divIcon({
  className: "",
  html: `<svg width="36" height="36" viewBox="0 0 24 24" fill="#0f5f56" stroke="#ffffff" stroke-width="1.4">
    <path d="M12 21s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/>
    <circle cx="12" cy="9" r="2.6" fill="#e0c25a" stroke="none"/>
  </svg>`,
  iconSize: [36, 36],
  iconAnchor: [18, 36],
  popupAnchor: [0, -34],
});

export default function ContactMap() {
  const { lat, lng } = contact.coords;
  return (
    <MapContainer
      center={[lat, lng]}
      zoom={15}
      scrollWheelZoom={false}
      style={{ height: "100%", width: "100%" }}
      className="z-0"
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
      />
      <Marker position={[lat, lng]} icon={pin}>
        <Popup>
          <strong>{site.shortName}</strong>
          <br />
          {contact.address.full}
        </Popup>
      </Marker>
    </MapContainer>
  );
}
