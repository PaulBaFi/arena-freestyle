import { ArrowUpRight } from "lucide-react";

interface EventCardProps {
  titulo: string;
  imagen: string;
  fecha?: string;
  href?: string;
  ctaLabel?: string;
}

export default function EventCard({
  titulo,
  imagen,
  fecha,
  href = "#",
  ctaLabel = "INSCRIBIRME",
}: EventCardProps) {
  return (
    <article className="group h-full">
      <a
        href={href}
        className="relative block aspect-video w-full overflow-hidden rounded-xl bg-surface-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <img
          src={imagen}
          alt={titulo}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />

        <div
          className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/60"
          aria-hidden="true"
        />

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-4">
          <span className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-black/25 px-5 py-3 font-display text-xs sm:text-sm tracking-wider text-white uppercase backdrop-blur-xs opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0">
            {ctaLabel}
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </a>

      <div className="mt-3 text-center">
        <h3 className="font-display text-base sm:text-lg tracking-wide text-base-ink">
          <a href={href} className="hover:opacity-85 transition-opacity">
            {titulo}
          </a>
        </h3>
        {fecha && (
          <p className="mt-0.5 text-xs sm:text-sm text-muted-ink">{fecha}</p>
        )}
      </div>
    </article>
  );
}