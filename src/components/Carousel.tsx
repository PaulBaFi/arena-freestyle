import { useEffect, useRef, useState, type ReactNode } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, A11y } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { ArrowLeft, ArrowRight } from "lucide-react";

import "swiper/css";

interface CarouselProps<T> {
  id: string;
  items: T[];
  getKey: (item: T, index: number) => string;
  renderItem: (item: T, index: number) => ReactNode;
  children?: ReactNode;
  showControls?: boolean;
  slidesPerViewDesktop?: number;
}

export default function Carousel<T>({
  id,
  items,
  getKey,
  renderItem,
  children,
  showControls = true,
  slidesPerViewDesktop = 4,
}: CarouselProps<T>) {
  const swiperRef = useRef<SwiperType | null>(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  const syncNavigationState = (swiper: SwiperType) => {
    setIsBeginning(swiper.isBeginning);
    setIsEnd(swiper.isEnd);
  };

  useEffect(() => {
    const prevBtn = document.querySelector<HTMLButtonElement>(
      `[data-carousel-prev="${id}"]`,
    );
    const nextBtn = document.querySelector<HTMLButtonElement>(
      `[data-carousel-next="${id}"]`,
    );

    const handlePrev = () => swiperRef.current?.slidePrev();
    const handleNext = () => swiperRef.current?.slideNext();

    prevBtn?.addEventListener("click", handlePrev);
    nextBtn?.addEventListener("click", handleNext);

    return () => {
      prevBtn?.removeEventListener("click", handlePrev);
      nextBtn?.removeEventListener("click", handleNext);
    };
  }, [id]);

  const extraSlides = Array.isArray(children)
    ? children.flat().filter(Boolean)
    : children
      ? [children]
      : [];

  return (
    <div className="relative w-full">
      {showControls && (
        <div className="mb-4 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            disabled={isBeginning}
            aria-label="Anterior"
            className="inline-flex size-10 sm:size-11 items-center justify-center rounded-full border border-white/15 bg-surface-accent text-base-ink transition-all duration-200 hover:border-primary hover:bg-primary hover:text-white disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <ArrowLeft className="size-4 sm:size-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            disabled={isEnd}
            aria-label="Siguiente"
            className="inline-flex size-10 sm:size-11 items-center justify-center rounded-full border border-primary bg-primary text-white transition-all duration-200 hover:brightness-110 disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
          >
            <ArrowRight className="size-4 sm:size-5" aria-hidden="true" />
          </button>
        </div>
      )}

      <Swiper
        id={id}
        modules={[Navigation, A11y]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          syncNavigationState(swiper);
        }}
        onSlideChange={syncNavigationState}
        onResize={syncNavigationState}
        spaceBetween={20}
        slidesPerView={1.15}
        breakpoints={{
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: {
            slidesPerView: Math.min(3, slidesPerViewDesktop),
            spaceBetween: 24,
          },
          1280: { slidesPerView: slidesPerViewDesktop, spaceBetween: 24 },
        }}
        className="!overflow-visible md:!overflow-hidden"
      >
        {items.map((item, index) => (
          <SwiperSlide key={getKey(item, index)} className="!h-auto">
            {renderItem(item, index)}
          </SwiperSlide>
        ))}

        {extraSlides.map((child, index) => (
          <SwiperSlide key={`extra-${index}`} className="!h-auto">
            {child}
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}