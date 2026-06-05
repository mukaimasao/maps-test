import { mockEjs } from "@/data/mock-ejs";
import type { Ej } from "@/types/ej";
import { parseCsv } from "./csv";

const falseValues = new Set(["false", "falso", "nao", "não", "no", "0", "inativa"]);

function getCsvUrl() {
  return (
    process.env.EJS_SHEET_CSV_URL?.trim() ||
    process.env.NEXT_PUBLIC_EJS_SHEET_CSV_URL?.trim() ||
    ""
  );
}

function toBoolean(value: string) {
  return !falseValues.has(value.trim().toLowerCase());
}

function toCoordinate(value: string, maxAbs: number) {
  const trimmed = value.trim();

  if (!trimmed) {
    return null;
  }

  const hasMultipleDots = (trimmed.match(/\./g) ?? []).length > 1;
  const normalized = hasMultipleDots
    ? trimmed.replace(/\./g, "")
    : trimmed.replace(",", ".");

  let parsed = Number(normalized);

  if (!Number.isFinite(parsed)) {
    return null;
  }

  while (Math.abs(parsed) > maxAbs) {
    parsed /= 10;
  }

  return parsed;
}

function rowToEj(row: Record<string, string>): Ej | null {
  const latitude = toCoordinate(row.latitude ?? "", 90);
  const longitude = toCoordinate(row.longitude ?? "", 180);

  if (!row.id || !row.nome || !row.cidade || latitude === null || longitude === null) {
    return null;
  }

  const ej: Ej = {
    id: row.id,
    nome: row.nome,
    cidade: row.cidade,
    estado: row.estado || "SP",
    universidade: row.universidade || "",
    curso: row.curso || "",
    descricao: row.descricao || undefined,
    instagram_url: row.instagram_url || undefined,
    site_url: row.site_url || undefined,
    logo_url: row.logo_url || "/logos/placeholder.svg",
    latitude,
    longitude,
    ativa: toBoolean(row.ativa || "true"),
  };

  return ej.ativa ? ej : null;
}

export async function getEjs(): Promise<Ej[]> {
  const csvUrl = getCsvUrl();

  if (!csvUrl) {
    return mockEjs;
  }

  try {
    const response = await fetch(csvUrl, {
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      return mockEjs;
    }

    const csv = await response.text();
    const parsedRows = parseCsv(csv);
    const ejs = parsedRows.map(rowToEj).filter((ej): ej is Ej => Boolean(ej));

    return ejs.length > 0 ? ejs : mockEjs;
  } catch {
    return mockEjs;
  }
}
