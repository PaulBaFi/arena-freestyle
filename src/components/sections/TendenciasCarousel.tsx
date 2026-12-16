import Carousel from "@/components/Carousel";
import EventCard from "@/components/EventCard";
import type { EventoReciente } from "@/lib/types";

interface TendenciasCarouselProps {
  eventos: EventoReciente[];
}

export default function TendenciasCarousel({
  eventos,
}: TendenciasCarouselProps) {
  return (
    <Carousel
      id="carousel-tendencias"
      items={eventos}
      getKey={(evento) => evento.id}
      renderItem={(evento) => (
        <EventCard
          titulo={evento.titulo}
          imagen={evento.imagen}
          fecha={evento.fecha}
        />
      )}
    />
  );
}
