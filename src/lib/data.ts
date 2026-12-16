import type {
  Categoria,
  EventoDestacado,
  EventoReciente,
  HeroSlide,
  LegalLink,
  Lugar,
  NavItem,
  SocialLink,
} from "./types";

export const SOCIAL_LINKS: SocialLink[] = [
  { name: "Facebook", url: "#", iconSlug: "facebook" },
  { name: "Instagram", url: "#", iconSlug: "instagram" },
  { name: "YouTube", url: "#", iconSlug: "youtube" },
  { name: "Linkedin", url: "#", iconSlug: "linkedin" },
];

export const LEGAL_LINKS: LegalLink[] = [
  { label: "Política de cookies", url: "#" },
  { label: "Términos y condiciones", url: "#" },
  { label: "Política de privacidad", url: "#" },
  { label: "Derechos Arco", url: "#" },
  { label: "Código de ética", url: "#" },
];

export const CATEGORIAS: Categoria[] = [
  {
    id: "break-dance",
    nombre: "Break Dance",
    imagen: "/sources/images/categorias/break-dance.webp",
  },
  {
    id: "rap",
    nombre: "Rap",
    imagen: "/sources/images/categorias/rap.webp",
  },
  {
    id: "skateboarding",
    nombre: "Skateboarding",
    imagen: "/sources/images/categorias/skateboarding.webp",
  },
  {
    id: "batalla-de-gallos",
    nombre: "Batalla de Gallos",
    imagen: "/sources/images/categorias/batalla-de-gallos.webp",
  },
  {
    id: "bmx",
    nombre: "BMX",
    imagen: "/sources/images/categorias/bmx.webp",
  },
];

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "downhill-huasahuasi-2025",
    titulo: "Downhill Huasahuasi Edición 2025",
    imagen: "/sources/images/eventos/downhill-huasahuasi-2025.webp",
    href: "#recientes",
  },
  {
    id: "harry-styles-love-on-tour",
    titulo: "Harry Styles - Love On Tour Lima",
    imagen: "/sources/images/eventos/harry-styles-en-lima.webp",
    href: "#destacados",
  },
  {
    id: "korn-en-lima",
    titulo: "Korn en Lima",
    imagen: "/sources/images/eventos/korn-en-lima.webp",
    href: "#tendencias",
  },
];

export const NAVIGATION: NavItem[] = [
  { url: "#destacados", label: "Destacados", childs: null },
  {
    url: "#categorias",
    label: "Categorías",
    childs: CATEGORIAS.map((categoria) => ({
      url: `#${categoria.id}`,
      label: categoria.nombre,
    })),
  },
  { url: "#nosotros", label: "Nosotros", childs: null },
  { url: "#soporte", label: "Soporte", childs: null },
];

export const EVENTOS: EventoDestacado[] = [
  {
    id: "korn-en-lima",
    titulo: "Korn en Lima",
    imagen: "/sources/images/eventos/korn-en-lima.webp",
  },
  {
    id: "downhill-huasahuasi-2025",
    titulo: "Downhill Huasahuasi Edición 2025",
    imagen: "/sources/images/eventos/downhill-huasahuasi-2025.webp",
  },
  {
    id: "red-bull-batalla-de-gallos",
    titulo: "Red Bull Batalla de gallos",
    imagen: "/sources/images/eventos/red-bull-batalla-de-gallos.webp",
  },
  {
    id: "gorillaz-lima-2025",
    titulo: "Gorillaz - Concierto en Lima 2025",
    imagen: "/sources/images/eventos/gorillaz-lima-2025.webp",
  },
  {
    id: "harry-styles-en-lima",
    titulo: "Harry Styles en Lima",
    imagen: "/sources/images/eventos/harry-styles-en-lima.webp",
  },
  {
    id: "skate-halloween",
    titulo: "Skate Halloween",
    imagen: "/sources/images/eventos/skate-halloween.webp",
  },
];

export const EVENTOS_RECIENTES: EventoReciente[] = [
  {
    id: "downhill-huasahuasi-reciente",
    titulo: "Downhill Huasahuasi Edición 2025",
    fecha: "Domingo, 30 de noviembre de 2025",
    descripcion:
      "Perú será protagonista de uno de los eventos de Downhill más extremos en su historia, los mejores Riders de Perú se enfrentarán a...",
    acceso: "Gratuito",
    imagen: "/sources/images/eventos/recientes/downhill-huasahuasi-2025.webp",
  },
  {
    id: "gonzalo-genek-lima",
    titulo: "GONZALO GENEK EN LIMA - PARQUE DE LA EXPOSICIÓN",
    fecha: "Sábado, 22 de noviembre de 2025",
    descripcion:
      "¡No te pierdas el concierto de Gonzalo Genek en el Anfiteatro del Parque de la Exposición este 22 de noviembre! Vive en vivo la energía...",
    acceso: "Pago presencial",
    imagen: "/sources/images/eventos/recientes/gonzalo-genek-lima.webp",
  },
  {
    id: "yield-rock-dano",
    titulo: "Yield Rock",
    fecha: "Martes, 11 de noviembre de 2025",
    descripcion:
      'El próximo 16 de noviembre de 2025, Dano llegará a Lima con su "Nuevos Trapos LATAM Tour", presentando en vivo su más reciente...',
    acceso: "Pago presencial",
    imagen: "/sources/images/eventos/recientes/yield-rock-dano.webp",
  },
  {
    id: "go-skate-halloween-day-2025",
    titulo: "GO SKATE HALLOWEEN DAY 2025",
    fecha: "Viernes, 31 de octubre de 2025",
    descripcion:
      "¡El Go Skate Halloween Day está de regreso! Únete a la ruta del terror sobre ruedas, compite por premios en efectivo y muestra tu mejor...",
    acceso: "Gratuito",
    imagen: "/sources/images/eventos/recientes/skate-halloween.webp",
  },
];

export const LUGARES: Lugar[] = [
  {
    id: "arena-1",
    nombre: "Arena 1",
    ubicacion: "Costa Verde",
    imagen: "/sources/images/lugares/arena-1.webp",
  },
  {
    id: "brisas-del-titicaca",
    nombre: "Asociación Brisas del Titicaca",
    ubicacion: "Lima",
    imagen: "/sources/images/lugares/brisas-del-titicaca.webp",
  },
  {
    id: "estadio-monumental",
    nombre: "Estadio Monumental U Marathon",
    ubicacion: "Ate",
    imagen: "/sources/images/lugares/estadio-monumental.webp",
  },
  {
    id: "fundo-mamacona",
    nombre: "Fundo Mamacona",
    ubicacion: "Lurín",
    imagen: "/sources/images/lugares/fundo-mamacona.webp",
  },
];
