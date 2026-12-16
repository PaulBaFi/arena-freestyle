import { useState } from "react";
import { Bookmark, Heart } from "lucide-react";
import type { EventoReciente } from "@/lib/types";

interface RecentEventCardProps {
  evento: EventoReciente;
  href?: string;
}

export default function RecentEventCard({
  evento,
  href = "#",
}: RecentEventCardProps) {
  const [inscrito, setInscrito] = useState(false);
  const [favorito, setFavorito] = useState(false);
  const [guardado, setGuardado] = useState(false);

  return (
    <article className="group flex h-full flex-col justify-between">
      <div>
        {/* Imagen panorámica + badge superior derecho */}
        <a
          href={href}
          className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl bg-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <img
            src={evento.imagen}
            alt={evento.titulo}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />

          <span className="absolute top-3 right-3 rounded-md bg-primary/95 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-xs">
            {evento.acceso}
          </span>
        </a>

        {/* Fecha, título y descripción */}
        <div className="mt-3.5">
          <time className="block text-xs sm:text-sm text-muted-ink">
            {evento.fecha}
          </time>

          <h3 className="mt-1.5 font-display text-base sm:text-lg font-bold leading-snug text-base-ink">
            <a href={href} className="hover:opacity-85 transition-opacity">
              {evento.titulo}
            </a>
          </h3>

          <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted-ink line-clamp-2">
            {evento.descripcion}
          </p>
        </div>
      </div>

      {/* Acciones inferiores: Inscribirme + Favorito + Guardar */}
      <div className="mt-4 flex items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => setInscrito((prev) => !prev)}
          aria-pressed={inscrito}
          className={`flex-1 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer ${
            inscrito
              ? "bg-primary text-white"
              : "border border-primary/50 bg-primary/25 text-white hover:bg-primary/40"
          }`}
        >
          {inscrito ? "¡Inscrito!" : "Inscribirme"}
        </button>

        <button
          type="button"
          onClick={() => setFavorito((prev) => !prev)}
          aria-label={favorito ? "Quitar de favoritos" : "Agregar a favoritos"}
          aria-pressed={favorito}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-surface-accent text-base-ink transition-colors hover:border-white/30 hover:bg-white/10 cursor-pointer"
        >
          <Heart
            className={`size-4 transition-colors ${
              favorito ? "fill-primary text-primary" : ""
            }`}
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={() => setGuardado((prev) => !prev)}
          aria-label={guardado ? "Quitar de guardados" : "Guardar evento"}
          aria-pressed={guardado}
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-surface-accent text-base-ink transition-colors hover:border-white/30 hover:bg-white/10 cursor-pointer"
        >
          <Bookmark
            className={`size-4 transition-colors ${
              guardado ? "fill-primary text-primary" : ""
            }`}
            aria-hidden="true"
          />
        </button>
      </div>
    </article>
  );
}
