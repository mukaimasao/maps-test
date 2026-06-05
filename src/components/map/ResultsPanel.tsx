"use client";

import { ListChecks, X } from "lucide-react";
import EjMiniCard from "./EjMiniCard";
import type { CityGroup, Ej } from "@/types/ej";

type ResultsPanelProps = {
  ejs: Ej[];
  hasQuery: boolean;
  noResults: boolean;
  selectedCity: CityGroup | null;
  onSelectEj: (ej: Ej) => void;
  onClear: () => void;
};

export default function ResultsPanel({
  ejs,
  hasQuery,
  noResults,
  selectedCity,
  onSelectEj,
  onClear,
}: ResultsPanelProps) {
  const isOpen = hasQuery || Boolean(selectedCity);

  if (!isOpen) {
    return null;
  }

  const title = noResults
    ? "Nenhuma EJ encontrada"
    : hasQuery
      ? `${ejs.length} resultado${ejs.length === 1 ? "" : "s"}`
      : `EJs em ${selectedCity?.cidade}`;

  return (
    <aside className="absolute inset-x-3 bottom-3 z-[500] max-h-[42vh] overflow-hidden rounded-lg border border-white/80 bg-white/95 shadow-2xl backdrop-blur md:inset-y-4 md:left-auto md:right-4 md:top-40 md:max-h-none md:w-[380px]">
      <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-teal-700">
            <ListChecks className="h-4 w-4" />
            Resultados
          </div>
          <h2 className="truncate text-base font-bold text-slate-950">{title}</h2>
        </div>
        <button
          type="button"
          onClick={onClear}
          aria-label="Fechar resultados"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="max-h-[calc(42vh-65px)] overflow-y-auto p-3 md:max-h-[calc(100vh-230px)]">
        {noResults ? (
          <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
            Nenhuma EJ encontrada para essa busca. Tente pesquisar por cidade, universidade,
            curso ou nome da EJ.
          </p>
        ) : (
          <div className="grid gap-2">
            {ejs.map((ej) => (
              <EjMiniCard key={ej.id} ej={ej} onClick={onSelectEj} />
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
