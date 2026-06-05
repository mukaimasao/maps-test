"use client";

import { useMemo, useState } from "react";
import { Building2, MapPin } from "lucide-react";
import EjMap from "./EjMap";
import SearchBar from "./SearchBar";
import ResultsPanel from "./ResultsPanel";
import EjDetailsCard from "./EjDetailsCard";
import { filterEjs, groupEjsByCity } from "@/lib/ejs";
import type { CityGroup, Ej } from "@/types/ej";

type MapPageProps = {
  ejs: Ej[];
};

export default function MapPage({ ejs }: MapPageProps) {
  const [query, setQuery] = useState("");
  const [selectedCity, setSelectedCity] = useState<CityGroup | null>(null);
  const [selectedEj, setSelectedEj] = useState<Ej | null>(null);

  const cityGroups = useMemo(() => groupEjsByCity(ejs), [ejs]);
  const filteredEjs = useMemo(() => filterEjs(ejs, query), [ejs, query]);
  const hasQuery = query.trim().length > 0;
  const visibleGroups = useMemo(
    () => groupEjsByCity(hasQuery ? filteredEjs : ejs),
    [ejs, filteredEjs, hasQuery],
  );

  const panelEjs = hasQuery ? filteredEjs : selectedCity?.ejs ?? [];
  const noResults = hasQuery && filteredEjs.length === 0;

  function handleQueryChange(nextQuery: string) {
    setQuery(nextQuery);
    setSelectedCity(null);
    setSelectedEj(null);
  }

  function handleCitySelect(city: CityGroup) {
    setQuery("");
    setSelectedCity(city);
    setSelectedEj(null);
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-100">
      <EjMap
        cityGroups={cityGroups}
        visibleGroups={visibleGroups}
        selectedCity={selectedCity}
        resultEjs={panelEjs}
        hasQuery={hasQuery}
        onCitySelect={handleCitySelect}
        onSelectEj={setSelectedEj}
      />

      <div className="pointer-events-none absolute inset-x-0 top-0 z-[500] px-4 pt-4 sm:px-6">
        <div className="pointer-events-auto mx-auto flex max-w-6xl flex-col gap-3">
          <div className="flex flex-col gap-3 rounded-lg border border-white/80 bg-white/95 p-3 shadow-xl backdrop-blur md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-teal-700">
                <MapPin className="h-4 w-4" />
                Estado de Sao Paulo
              </div>
              <h1 className="mt-1 text-lg font-bold text-slate-950 sm:text-2xl">
                Mapa de Empresas Juniores
              </h1>
            </div>
            <div className="flex shrink-0 items-center gap-2 rounded-md bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-700">
              <Building2 className="h-4 w-4 text-teal-700" />
              {ejs.length} EJs em {cityGroups.length} cidades
            </div>
          </div>

          <SearchBar value={query} onChange={handleQueryChange} />
        </div>
      </div>

      <ResultsPanel
        ejs={panelEjs}
        hasQuery={hasQuery}
        noResults={noResults}
        selectedCity={selectedCity}
        onSelectEj={setSelectedEj}
        onClear={() => {
          setQuery("");
          setSelectedCity(null);
          setSelectedEj(null);
        }}
      />

      {selectedEj ? <EjDetailsCard ej={selectedEj} onClose={() => setSelectedEj(null)} /> : null}
    </main>
  );
}
