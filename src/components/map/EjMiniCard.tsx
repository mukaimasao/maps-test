"use client";

import type { Ej } from "@/types/ej";

type EjMiniCardProps = {
  ej: Ej;
  onClick: (ej: Ej) => void;
};

export default function EjMiniCard({ ej, onClick }: EjMiniCardProps) {
  return (
    <button
      type="button"
      onClick={() => onClick(ej)}
      className="flex w-full items-center gap-3 rounded-lg border border-slate-200 bg-white p-3 text-left shadow-sm transition hover:border-teal-300 hover:shadow-md"
    >
      <img
        src={ej.logo_url || "/logos/placeholder.svg"}
        alt={`Logo ${ej.nome}`}
        className="h-12 w-12 shrink-0 rounded-md border border-slate-100 bg-slate-50 object-cover"
      />
      <span className="min-w-0">
        <span className="block truncate text-sm font-bold text-slate-950">{ej.nome}</span>
        <span className="mt-0.5 block truncate text-xs text-slate-600">{ej.universidade}</span>
        <span className="mt-1 block text-xs font-semibold text-teal-700">
          {ej.cidade} • {ej.curso}
        </span>
      </span>
    </button>
  );
}
