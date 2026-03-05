import { useEffect, useMemo, useState } from 'react';

type ImageGallerySectionProps = {
  images: string[];
};

const ANIMATION_MS = 220;

export function DeckImageGallerySection({ images }: ImageGallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [perSlide, setPerSlide] = useState(() => {
    if (typeof window === 'undefined') return 1;
    if (window.innerWidth >= 1024) return 3;
    if (window.innerWidth >= 640) return 2;
    return 1;
  });

  useEffect(() => {
    if (activeIndex === null) return;
    const timer = window.setTimeout(() => setIsVisible(true), 10);
    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;

    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeModal();
    };

    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [activeIndex]);

  const closeModal = () => {
    setIsVisible(false);
    window.setTimeout(() => setActiveIndex(null), ANIMATION_MS);
  };

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setPerSlide(3);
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

  if (!images.length) return null;

  return (
    <div>
      <div className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Visual Breakdown</p>
          <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Before - After</h2>
        </div>
        <div className="mt-4 flex justify-center gap-2 md:absolute md:right-0 md:top-0 md:mt-0">
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev - 1 + slides.length) % slides.length)}
            className="rounded-full border border-border bg-card px-3 py-2 text-sm font-semibold"
            aria-label="Previous before after image"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % slides.length)}
            className="rounded-full border border-border bg-card px-3 py-2 text-sm font-semibold"
            aria-label="Next before after image"
          >
            →
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-hidden">
        <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((slide, slideIndex) => (
            <div key={slideIndex} className="w-full shrink-0">
              <div className="grid gap-4 lg:grid-cols-3 md:gap-6 sm:grid-cols-2">
                {slide.map((src, itemIndex) => {
                  const globalIndex = slideIndex * perSlide + itemIndex;
                  return (
                    <button
                      key={`${src}-${itemIndex}`}
                      type="button"
                      onClick={() => setActiveIndex(globalIndex)}
                      className="group relative block h-[280px] overflow-hidden rounded-2xl border border-border bg-card text-left transition-transform duration-300 hover:-translate-y-1 sm:h-[360px] lg:h-[420px]"
                      aria-label={`Open image ${globalIndex + 1} in full screen`}
                    >
                      <img
                        src={src}
                        alt={`Gallery preview ${globalIndex + 1}`}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                        loading="lazy"
                      />
                    </button>
                  );
                })}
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
            aria-label={`Go to before after slide ${dot + 1}`}
          />
        ))}
      </div>

      {activeIndex !== null && (
        <div
          className={`fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 transition-opacity duration-200 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeModal();
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          <button
            type="button"
            onClick={closeModal}
            className="absolute right-4 top-4 rounded-full border border-white/30 bg-black/50 px-3 py-1 text-xl leading-none text-white transition hover:bg-black/70 md:right-6 md:top-6"
            aria-label="Close image viewer"
          >
            ×
          </button>

          <img
            src={images[activeIndex]}
            alt={`Gallery image ${activeIndex + 1}`}
            className={`max-h-[90vh] max-w-[92vw] rounded-xl object-contain shadow-2xl transition-all duration-200 ${
              isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
            }`}
          />
        </div>
      )}
    </div>
  );
}
