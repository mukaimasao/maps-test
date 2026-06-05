"use client";

import { Search, X } from "lucide-react";

type SearchBarProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="pointer-events-auto relative block max-w-3xl">
      <span className="sr-only">Pesquisar Empresa Junior</span>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Busque por cidade, universidade, curso ou nome da EJ"
        className="h-13 w-full rounded-lg border border-white/80 bg-white/95 pl-12 pr-12 text-base text-slate-950 shadow-xl outline-none backdrop-blur placeholder:text-slate-400 focus:border-teal-500 focus:ring-4 focus:ring-teal-500/15"
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Limpar busca"
          className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-800"
        >
          <X className="h-4 w-4" />
        </button>
      ) : null}
    </label>
  );
}
