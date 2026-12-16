export interface NavItem {
  url: string;
  label: string;
  childs: { url: string; label: string }[] | null;
}

export interface SocialLink {
  name: string;
  url: string;
  iconSlug: string;
}

export interface LegalLink {
  label: string;
  url: string;
}

export interface Categoria {
  id: string;
  nombre: string;
  imagen: string;
}

export interface HeroSlide {
  id: string;
  titulo: string;
  imagen: string;
  href?: string;
}

export interface EventoDestacado {
  id: string;
  titulo: string;
  imagen: string;
}

export interface EventoReciente {
  id: string;
  titulo: string;
  fecha: string;
  descripcion: string;
  acceso: "Gratuito" | "Pago presencial";
  imagen: string;
}

export interface Lugar {
  id: string;
  nombre: string;
  ubicacion: string;
  imagen: string;
}
