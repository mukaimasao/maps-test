"use client";

import { ExternalLink, Instagram, X } from "lucide-react";
import type { Ej } from "@/types/ej";

type EjDetailsCardProps = {
  ej: Ej;
  onClose: () => void;
};

export default function EjDetailsCard({ ej, onClose }: EjDetailsCardProps) {
  return (
    <div className="absolute inset-0 z-[700] flex items-end justify-center bg-slate-950/30 p-3 backdrop-blur-sm sm:items-center">
      <article className="w-full max-w-lg rounded-lg bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 p-5">
          <div className="flex min-w-0 items-center gap-4">
            <img
              src={ej.logo_url || "/logos/placeholder.svg"}
              alt={`Logo ${ej.nome}`}
              className="h-16 w-16 shrink-0 rounded-lg border border-slate-100 bg-slate-50 object-cover"
            />
            <div className="min-w-0">
              <h2 className="text-xl font-bold text-slate-950">{ej.nome}</h2>
              <p className="mt-1 text-sm font-semibold text-teal-700">{ej.cidade}, {ej.estado}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-4 p-5">
          <dl className="grid gap-3 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-bold text-slate-950">Universidade</dt>
              <dd className="mt-1 text-slate-600">{ej.universidade}</dd>
            </div>
            <div>
              <dt className="font-bold text-slate-950">Curso</dt>
              <dd className="mt-1 text-slate-600">{ej.curso}</dd>
            </div>
          </dl>

          {ej.descricao ? <p className="text-sm leading-6 text-slate-700">{ej.descricao}</p> : null}

          <div className="flex flex-wrap gap-2">
            {ej.instagram_url ? (
              <a
                href={ej.instagram_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-rose-600 px-4 py-2 text-sm font-bold text-white hover:bg-rose-700"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
            ) : null}
            {ej.site_url ? (
              <a
                href={ej.site_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-2 text-sm font-bold text-white hover:bg-slate-800"
              >
                <ExternalLink className="h-4 w-4" />
                Site
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </div>
  );
}
