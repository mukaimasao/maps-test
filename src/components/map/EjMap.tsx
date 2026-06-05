"use client";

import { useEffect, useMemo } from "react";
import L, { type LatLngBoundsExpression } from "leaflet";
import {
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import CityMarker from "./CityMarker";
import NucleoBauruLayer from "./NucleoBauruLayer";
import { getResultBounds, groupNearbyEjs, isSameCity } from "@/lib/ejs";
import type { CityGroup, Ej } from "@/types/ej";

const spCenter: [number, number] = [-22.25, -48.6];
const spBounds: LatLngBoundsExpression = [
  [-25.4, -53.2],
  [-19.6, -44.0],
];

type EjMapProps = {
  cityGroups: CityGroup[];
  visibleGroups: CityGroup[];
  selectedCity: CityGroup | null;
  resultEjs: Ej[];
  hasQuery: boolean;
  onCitySelect: (city: CityGroup) => void;
  onSelectEj: (ej: Ej) => void;
};

function MapCamera({
  selectedCity,
  resultEjs,
  hasQuery,
}: Pick<EjMapProps, "selectedCity" | "resultEjs" | "hasQuery">) {
  const map = useMap();

  useEffect(() => {
    if (selectedCity) {
      map.setView([selectedCity.latitude, selectedCity.longitude], 12, { animate: true });
      return;
    }

    if (hasQuery) {
      const bounds = getResultBounds(resultEjs);

      if (bounds) {
        map.fitBounds(bounds, { animate: true, maxZoom: 13, padding: [80, 80] });
      }
    }
  }, [hasQuery, map, resultEjs, selectedCity]);

  return null;
}

export default function EjMap({
  cityGroups,
  visibleGroups,
  selectedCity,
  resultEjs,
  hasQuery,
  onCitySelect,
  onSelectEj,
}: EjMapProps) {
  const showEjMarkers = Boolean(selectedCity) || (hasQuery && resultEjs.length > 0);
  const ejLocationGroups = useMemo(
    () => (showEjMarkers ? groupNearbyEjs(resultEjs) : []),
    [resultEjs, showEjMarkers],
  );

  const cityIcons = useMemo(() => {
    const icons = new Map<string, L.DivIcon>();

    cityGroups.forEach((city) => {
      icons.set(
        city.cityKey,
        L.divIcon({
          className: "",
          html: `<div class="city-marker">${city.ejs.length}</div>`,
          iconSize: [40, 40],
          iconAnchor: [20, 20],
        }),
      );
    });

    return icons;
  }, [cityGroups]);

  const ejIcons = useMemo(() => {
    const icons = new Map<string, L.DivIcon>();

    ejLocationGroups.forEach((group) => {
      if (group.ejs.length === 1) {
        const [ej] = group.ejs;

        icons.set(
          group.id,
          L.divIcon({
            className: "",
            html: `<div class="ej-marker"><img src="${ej.logo_url || "/logos/placeholder.svg"}" alt="" /></div>`,
            iconSize: [48, 48],
            iconAnchor: [24, 24],
          }),
        );
        return;
      }

      icons.set(
        group.id,
        L.divIcon({
          className: "",
          html: `<div class="ej-cluster-marker"><strong>${group.ejs.length}</strong><span>EJs</span></div>`,
          iconSize: [54, 54],
          iconAnchor: [27, 27],
        }),
      );
    });

    return icons;
  }, [ejLocationGroups]);

  return (
    <MapContainer
      center={spCenter}
      zoom={7}
      minZoom={6}
      maxBounds={spBounds}
      maxBoundsViscosity={0.65}
      className="absolute inset-0 z-0"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapCamera selectedCity={selectedCity} resultEjs={resultEjs} hasQuery={hasQuery} />

      <NucleoBauruLayer />

      {visibleGroups.map((city) => (
        <Marker
          key={city.cityKey}
          position={[city.latitude, city.longitude]}
          icon={
            isSameCity(selectedCity, city)
              ? L.divIcon({
                  className: "",
                  html: `<div class="city-marker city-marker-active">${city.ejs.length}</div>`,
                  iconSize: [40, 40],
                  iconAnchor: [20, 20],
                })
              : cityIcons.get(city.cityKey)
          }
          eventHandlers={{
            click: () => onCitySelect(city),
          }}
        >
          <CityMarker city={city} />
        </Marker>
      ))}

      {ejLocationGroups.map((group) => (
        <Marker
          key={group.id}
          position={[group.latitude, group.longitude]}
          icon={ejIcons.get(group.id)}
          eventHandlers={
            group.ejs.length === 1
              ? {
                  click: () => onSelectEj(group.ejs[0]),
                }
              : undefined
          }
        >
          {group.ejs.length > 1 ? (
            <Popup>
              <div className="grid min-w-56 gap-2">
                <strong className="text-sm text-slate-950">
                  {group.ejs.length} EJs neste ponto
                </strong>
                {group.ejs.map((ej) => (
                  <button
                    key={ej.id}
                    type="button"
                    onClick={() => onSelectEj(ej)}
                    className="flex items-center gap-2 rounded-md border border-slate-200 bg-white p-2 text-left text-xs hover:border-teal-300"
                  >
                    <img
                      src={ej.logo_url || "/logos/placeholder.svg"}
                      alt=""
                      className="h-8 w-8 rounded object-cover"
                    />
                    <span>
                      <span className="block font-bold text-slate-950">{ej.nome}</span>
                      <span className="block text-slate-600">{ej.universidade}</span>
                    </span>
                  </button>
                ))}
              </div>
            </Popup>
          ) : null}
        </Marker>
      ))}
    </MapContainer>
  );
}
