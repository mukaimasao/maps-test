"use client";

import { Popup } from "react-leaflet";
import type { CityGroup } from "@/types/ej";

type CityMarkerProps = {
  city: CityGroup;
};

export default function CityMarker({ city }: CityMarkerProps) {
  return (
    <Popup>
      <div className="min-w-40">
        <strong className="block text-sm text-slate-950">
          {city.cidade}, {city.estado}
        </strong>
        <span className="text-xs text-slate-600">
          {city.ejs.length} {city.ejs.length === 1 ? "Empresa Junior" : "Empresas Juniores"}
        </span>
      </div>
    </Popup>
  );
}
