import type { CityGroup, Ej, EjLocationGroup } from "@/types/ej";
import { normalizeText } from "./text";

const searchableFields: Array<keyof Pick<Ej, "cidade" | "universidade" | "curso" | "nome">> = [
  "cidade",
  "universidade",
  "curso",
  "nome",
];

export function filterEjs(ejs: Ej[], query: string) {
  const normalizedQuery = normalizeText(query);

  if (!normalizedQuery) {
    return ejs;
  }

  return ejs.filter((ej) =>
    searchableFields.some((field) => normalizeText(ej[field]).includes(normalizedQuery)),
  );
}

export function groupEjsByCity(ejs: Ej[]): CityGroup[] {
  const groups = new Map<string, CityGroup>();

  ejs.forEach((ej) => {
    const cityKey = `${normalizeText(ej.cidade)}-${normalizeText(ej.estado)}`;
    const current = groups.get(cityKey);

    if (current) {
      current.ejs.push(ej);
      current.latitude =
        current.ejs.reduce((sum, item) => sum + item.latitude, 0) / current.ejs.length;
      current.longitude =
        current.ejs.reduce((sum, item) => sum + item.longitude, 0) / current.ejs.length;
      return;
    }

    groups.set(cityKey, {
      cityKey,
      cidade: ej.cidade,
      estado: ej.estado,
      latitude: ej.latitude,
      longitude: ej.longitude,
      ejs: [ej],
    });
  });

  return Array.from(groups.values()).sort((a, b) => a.cidade.localeCompare(b.cidade));
}

export function getResultBounds(ejs: Ej[]): [[number, number], [number, number]] | null {
  if (ejs.length === 0) {
    return null;
  }

  const latitudes = ejs.map((ej) => ej.latitude);
  const longitudes = ejs.map((ej) => ej.longitude);

  return [
    [Math.min(...latitudes), Math.min(...longitudes)],
    [Math.max(...latitudes), Math.max(...longitudes)],
  ];
}

export function isSameCity(a: CityGroup | null, b: CityGroup) {
  return a?.cityKey === b.cityKey;
}

function getDistanceInKm(a: Pick<Ej, "latitude" | "longitude">, b: Pick<Ej, "latitude" | "longitude">) {
  const earthRadiusKm = 6371;
  const latDistance = ((b.latitude - a.latitude) * Math.PI) / 180;
  const lngDistance = ((b.longitude - a.longitude) * Math.PI) / 180;
  const aLat = (a.latitude * Math.PI) / 180;
  const bLat = (b.latitude * Math.PI) / 180;

  const haversine =
    Math.sin(latDistance / 2) * Math.sin(latDistance / 2) +
    Math.cos(aLat) * Math.cos(bLat) * Math.sin(lngDistance / 2) * Math.sin(lngDistance / 2);

  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
}

export function groupNearbyEjs(ejs: Ej[], thresholdKm = 0.35): EjLocationGroup[] {
  const groups: EjLocationGroup[] = [];

  ejs.forEach((ej) => {
    const group = groups.find((candidate) => getDistanceInKm(candidate, ej) <= thresholdKm);

    if (!group) {
      groups.push({
        id: ej.id,
        latitude: ej.latitude,
        longitude: ej.longitude,
        ejs: [ej],
      });
      return;
    }

    group.ejs.push(ej);
    group.latitude = group.ejs.reduce((sum, item) => sum + item.latitude, 0) / group.ejs.length;
    group.longitude = group.ejs.reduce((sum, item) => sum + item.longitude, 0) / group.ejs.length;
    group.id = group.ejs.map((item) => item.id).join("-");
  });

  return groups;
}
