import { CATEGORIAS, EVENTOS, EVENTOS_RECIENTES, LUGARES } from "./data";

export type SearchItemType = "Evento" | "Lugar" | "Categoría";

export interface SearchItem {
  id: string;
  titulo: string;
  subtitulo: string;
  tipo: SearchItemType;
  imagen: string;
  href: string;
  keywords?: string;
}

const recientesMap = new Map(
  EVENTOS_RECIENTES.map((e) => [e.titulo.toLowerCase(), e]),
);

const eventosUnificados: SearchItem[] = [
  ...EVENTOS_RECIENTES.map((evento) => ({
    id: `evento-${evento.id}`,
    titulo: evento.titulo,
    subtitulo: `${evento.fecha} · ${evento.acceso}`,
    tipo: "Evento" as const,
    imagen: evento.imagen,
    href: "#recientes",
    keywords: evento.descripcion,
  })),
  ...EVENTOS.filter(
    (evento) => !recientesMap.has(evento.titulo.toLowerCase()),
  ).map((evento) => ({
    id: `evento-${evento.id}`,
    titulo: evento.titulo,
    subtitulo: "Evento destacado",
    tipo: "Evento" as const,
    imagen: evento.imagen,
    href: "#destacados",
  })),
];

const lugaresItems: SearchItem[] = LUGARES.map((lugar) => ({
  id: `lugar-${lugar.id}`,
  titulo: lugar.nombre,
  subtitulo: lugar.ubicacion,
  tipo: "Lugar",
  imagen: lugar.imagen,
  href: "#lugares",
}));

const categoriasItems: SearchItem[] = CATEGORIAS.map((cat) => ({
  id: `categoria-${cat.id}`,
  titulo: cat.nombre,
  subtitulo: "Categoría",
  tipo: "Categoría",
  imagen: cat.imagen,
  href: `#${cat.id}`,
}));

export const SEARCH_INDEX: SearchItem[] = [
  ...eventosUnificados,
  ...lugaresItems,
  ...categoriasItems,
];
