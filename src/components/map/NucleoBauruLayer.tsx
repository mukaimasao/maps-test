"use client";

import { useEffect, useState } from "react";
import { GeoJSON, Tooltip } from "react-leaflet";
import type { Path, PathOptions } from "leaflet";

type BoundaryFeature = {
  type: "Feature";
  properties: {
    codarea: string;
    name?: string;
    region?: string;
  };
  geometry: unknown;
};

type BoundaryCollection = {
  type: "FeatureCollection";
  features: BoundaryFeature[];
};

const boundaryStyle: PathOptions = {
  color: "#0f766e",
  fillColor: "#14b8a6",
  fillOpacity: 0.08,
  opacity: 0.3,
  weight: 1,
};

const highlightStyle: PathOptions = {
  color: "#0f766e",
  fillColor: "#14b8a6",
  fillOpacity: 0.16,
  opacity: 0.55,
  weight: 2,
};

export default function NucleoBauruLayer() {
  const [boundaries, setBoundaries] = useState<BoundaryCollection | null>(null);

  useEffect(() => {
    let isMounted = true;

    fetch("/api/nucleo-bauru-boundaries")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: BoundaryCollection | null) => {
        if (isMounted) {
          setBoundaries(data);
        }
      })
      .catch(() => {
        if (isMounted) {
          setBoundaries(null);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  if (!boundaries || boundaries.features.length === 0) {
    return null;
  }

  return (
    <GeoJSON
      key={boundaries.features.length}
      data={boundaries as never}
      style={() => boundaryStyle}
      onEachFeature={(feature, layer) => {
        const pathLayer = layer as Path;

        layer.on({
          mouseout: () => {
            pathLayer.setStyle(boundaryStyle);
          },
          mouseover: () => {
            pathLayer.setStyle(highlightStyle);
          },
        });

        layer.bindTooltip(
          `${feature.properties.name ?? "Municipio"} - Nucleo Bauru (${feature.properties.region ?? "Oeste Paulista"})`,
          { sticky: true },
        );
      }}
    >
      <Tooltip sticky>Area de atuacao do Nucleo Bauru</Tooltip>
    </GeoJSON>
  );
}
