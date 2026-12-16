import Carousel from "@/components/Carousel";
import RecentEventCard from "@/components/RecentEventCard";
import type { EventoReciente } from "@/lib/types";

interface RecientesCarouselProps {
  eventos: EventoReciente[];
}

export default function RecientesCarousel({ eventos }: RecientesCarouselProps) {
  return (
    <Carousel
      id="carousel-recientes"
      items={eventos}
      getKey={(evento) => evento.id}
      renderItem={(evento) => <RecentEventCard evento={evento} />}
    />
  );
}
