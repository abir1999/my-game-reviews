import useEmblaCarousel from "embla-carousel-react";
import { useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./EmblaCarousel.css";

interface EmblaCarouselProps {
  images: string[];
  altPrefix?: string;
}

export default function EmblaCarousel({ images, altPrefix = "Screenshot" }: EmblaCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  return (
    <div className="embla">
      <div className="embla__viewport" ref={emblaRef}>
        <div className="embla__container">
          {images.map((src, index) => (
            <div className="embla__slide" key={index}>
              <img
                src={src}
                alt={`${altPrefix} ${index + 1}`}
                className="embla__slide__img"
              />
            </div>
          ))}
        </div>
      </div>

      <button className="embla__button embla__button--prev" onClick={scrollPrev}>
        <ChevronLeft />
      </button>
      <button className="embla__button embla__button--next" onClick={scrollNext}>
        <ChevronRight />
      </button>
    </div>
  );
}
