import { useEffect, useMemo, useState } from 'react';

type BackedByCarouselProps = {
  images: string[];
};

export function DeckBackedByCarousel({ images }: BackedByCarouselProps) {
  const [index, setIndex] = useState(0);
  const [perSlide, setPerSlide] = useState(() => {
    if (typeof window === 'undefined') return 1;
    if (window.innerWidth >= 1024) return 4;
    if (window.innerWidth >= 640) return 2;
    return 1;
  });
  if (!images.length) return null;

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setPerSlide(4);
      else if (window.innerWidth >= 640) setPerSlide(2);
      else setPerSlide(1);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const slides = useMemo(() => {
    const chunks: string[][] = [];
    for (let i = 0; i < images.length; i += perSlide) chunks.push(images.slice(i, i + perSlide));
    return chunks;
  }, [images, perSlide]);

  useEffect(() => {
    setIndex((prev) => Math.min(prev, Math.max(slides.length - 1, 0)));
  }, [slides.length]);

  return (
    <div>
      <div className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-extrabold md:text-3xl">We are backed by</h2>
        </div>
        <div className="mt-4 flex justify-center gap-2 md:absolute md:right-0 md:top-0 md:mt-0">
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev - 1 + slides.length) % slides.length)}
            className="rounded-full border border-border bg-card px-3 py-2 text-sm font-semibold"
            aria-label="Previous backed by slide"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
            className="rounded-full border border-border bg-card px-3 py-2 text-sm font-semibold"
            aria-label="Next backed by slide"
          >
            →
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-hidden">
        <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((slide, slideIndex) => (
            <div key={slideIndex} className="w-full shrink-0">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-5">
                {slide.map((src, itemIndex) => (
                  <article
                    key={`${src}-${itemIndex}`}
                    className="overflow-hidden rounded-2xl border border-border bg-card/70 shadow-[0_16px_35px_-18px_rgba(0,0,0,0.6)]"
                  >
                    <img
                      src={src}
                      alt={`Backed by leader ${slideIndex * perSlide + itemIndex + 1}`}
                      className="aspect-[362/453] h-auto w-full object-cover"
                      loading="lazy"
                    />
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {slides.map((_, dot) => (
          <button
            key={dot}
            type="button"
            onClick={() => setIndex(dot)}
            className={`h-2.5 w-2.5 rounded-full transition ${dot === index ? 'bg-primary' : 'bg-muted'}`}
            aria-label={`Go to backed by slide ${dot + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
