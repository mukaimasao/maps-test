import { NextResponse } from "next/server";
import { nucleoBauruIntermediateRegions } from "@/data/nucleo-bauru";
import { normalizeText } from "@/lib/text";

export const revalidate = 86400;

type IbgeMunicipality = {
  id: number;
  nome: string;
  "regiao-imediata": {
    "regiao-intermediaria": {
      nome: string;
    };
  };
};

type MunicipalityFeature = {
  type: "Feature";
  properties: {
    codarea: string;
    name?: string;
    region?: string;
  };
  geometry: unknown;
};

type FeatureCollection = {
  type: "FeatureCollection";
  features: MunicipalityFeature[];
};

const municipalitiesUrl =
  "https://servicodados.ibge.gov.br/api/v1/localidades/estados/35/municipios";

const boundariesUrl =
  "https://servicodados.ibge.gov.br/api/v3/malhas/estados/35?formato=application/vnd.geo+json&qualidade=minima&intrarregiao=municipio";

export async function GET() {
  const regionKeys = new Set(nucleoBauruIntermediateRegions.map(normalizeText));

  const [municipalitiesResponse, boundariesResponse] = await Promise.all([
    fetch(municipalitiesUrl, { next: { revalidate } }),
    fetch(boundariesUrl, { next: { revalidate } }),
  ]);

  if (!municipalitiesResponse.ok || !boundariesResponse.ok) {
    return NextResponse.json({ type: "FeatureCollection", features: [] }, { status: 502 });
  }

  const municipalities = (await municipalitiesResponse.json()) as IbgeMunicipality[];
  const boundaries = (await boundariesResponse.json()) as FeatureCollection;

  const selectedMunicipalities = new Map<string, { name: string; region: string }>();

  municipalities.forEach((municipality) => {
    const regionName = municipality["regiao-imediata"]["regiao-intermediaria"].nome;

    if (!regionKeys.has(normalizeText(regionName))) {
      return;
    }

    selectedMunicipalities.set(String(municipality.id), {
      name: municipality.nome,
      region: regionName,
    });
  });

  const features = boundaries.features
    .filter((feature) => selectedMunicipalities.has(feature.properties.codarea))
    .map((feature) => {
      const municipality = selectedMunicipalities.get(feature.properties.codarea);

      return {
        ...feature,
        properties: {
          ...feature.properties,
          name: municipality?.name,
          region: municipality?.region,
        },
      };
    });

  return NextResponse.json({
    type: "FeatureCollection",
    features,
  });
}
