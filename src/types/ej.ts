export type Ej = {
  id: string;
  nome: string;
  cidade: string;
  estado: string;
  universidade: string;
  curso: string;
  descricao?: string;
  instagram_url?: string;
  site_url?: string;
  logo_url?: string;
  latitude: number;
  longitude: number;
  ativa: boolean;
};

export type CityGroup = {
  cityKey: string;
  cidade: string;
  estado: string;
  latitude: number;
  longitude: number;
  ejs: Ej[];
};

export type EjLocationGroup = {
  id: string;
  latitude: number;
  longitude: number;
  ejs: Ej[];
};
