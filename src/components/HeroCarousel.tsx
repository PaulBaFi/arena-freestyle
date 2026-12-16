import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, Keyboard } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { HeroSlide } from "@/lib/types";

import "swiper/css";

interface HeroCarouselProps {
  slides: HeroSlide[];
}

export default function HeroCarousel({ slides }: HeroCarouselProps) {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <div className="relative mx-auto w-full max-w-6xl">
      <Swiper
        modules={[A11y, Keyboard]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        loop={slides.length > 1}
        keyboard={{ enabled: true }}
        spaceBetween={16}
        slidesPerView={1}
        className="!overflow-visible rounded-lg"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <a
              href={slide.href ?? "#"}
              className="group relative block aspect-video sm:aspect-5/2 w-full overflow-hidden rounded-lg bg-surface-base/20 border border-muted-ink/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <img
                src={slide.imagen}
                alt={slide.titulo}
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                loading="eager"
                decoding="async"
              />
            </a>
          </SwiperSlide>
        ))}
      </Swiper>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Banner anterior"
            className="hidden sm:inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-all duration-200 hover:border-primary hover:bg-primary cursor-pointer absolute left-3 md:left-4 top-1/2 -translate-y-1/2 z-10"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Siguiente banner"
            className="hidden sm:inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-md transition-all duration-200 hover:border-primary hover:bg-primary cursor-pointer absolute right-3 md:right-4 top-1/2 -translate-y-1/2 z-10"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </>
      )}
    </div>
  );
}
