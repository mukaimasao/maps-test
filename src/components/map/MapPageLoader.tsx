"use client";

import dynamic from "next/dynamic";
import type { Ej } from "@/types/ej";

const MapPage = dynamic(() => import("./MapPage"), {
  ssr: false,
  loading: () => (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-6 text-slate-700">
      Carregando mapa...
    </main>
  ),
});

type MapPageLoaderProps = {
  ejs: Ej[];
};

export default function MapPageLoader({ ejs }: MapPageLoaderProps) {
  return <MapPage ejs={ejs} />;
}
