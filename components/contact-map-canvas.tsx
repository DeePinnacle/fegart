"use client";

import { useState } from "react";
import {
  CircleMarker,
  MapContainer,
  TileLayer,
  Tooltip,
} from "react-leaflet";
import { contactDetails } from "@/config/contact";
import styles from "./contact-map.module.css";

const tileSources = {
  openStreetMap: {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    url: "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
  },
  esri: {
    attribution:
      "Tiles &copy; Esri — Sources: Esri, TomTom, Garmin, FAO, NOAA, USGS, &copy; OpenStreetMap contributors, and the GIS User Community",
    url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
  },
} as const;

export default function ContactMapCanvas() {
  const [tileSource, setTileSource] =
    useState<keyof typeof tileSources>("openStreetMap");
  const [tilesUnavailable, setTilesUnavailable] = useState(false);
  const source = tileSources[tileSource];

  return (
    <div className={styles.map}>
      <MapContainer
        aria-label="Interactive map centered on Kojo Motors, Mabushi, Abuja, Nigeria"
        center={contactDetails.mapCoordinates}
        className={`h-[24rem] w-full sm:h-[30rem] lg:h-[35rem] ${styles.leafletMap}`}
        scrollWheelZoom={false}
        zoom={17}
      >
        <TileLayer
          key={tileSource}
          attribution={source.attribution}
          eventHandlers={{
            tileerror: () => {
              if (tileSource === "openStreetMap") {
                setTileSource("esri");
              } else {
                setTilesUnavailable(true);
              }
            },
          }}
          url={source.url}
        />
        <CircleMarker
          center={contactDetails.mapCoordinates}
          pathOptions={{
            color: "#f8f3ed",
            fillColor: "#b80f2d",
            fillOpacity: 1,
            weight: 3,
          }}
          radius={9}
        >
          <Tooltip className={styles.tooltip} direction="top" offset={[0, -8]} permanent>
            Kojo Motors
          </Tooltip>
        </CircleMarker>
      </MapContainer>
      {tilesUnavailable && (
        <p className={styles.error} role="status">
          Map tiles could not be loaded. Check your connection or open the map
          in OpenStreetMap.
        </p>
      )}
    </div>
  );
}
