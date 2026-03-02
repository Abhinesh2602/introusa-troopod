import { useEffect, useState } from 'react';

type ImageGallerySectionProps = {
  images: string[];
};

const ANIMATION_MS = 220;

export function DeckImageGallerySection({ images }: ImageGallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);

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

  if (!images.length) return null;

  return (
    <div>
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Visual Breakdown</p>
        <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Before - After</h2>
      </div>

      <div className="mt-6 overflow-x-auto pb-2">
        <div className="flex w-max gap-4 pr-4 md:gap-6 md:pr-8">
          {images.map((src, index) => (
            <button
              key={`${src}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className="group relative block h-[280px] w-[68vw] shrink-0 overflow-hidden rounded-2xl border border-border bg-card text-left transition-transform duration-300 hover:-translate-y-1 sm:h-[360px] sm:w-[46vw] lg:h-[420px] lg:w-[31vw]"
              aria-label={`Open image ${index + 1} in full screen`}
            >
              <img
                src={src}
                alt={`Gallery preview ${index + 1}`}
                className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
                loading="lazy"
              />
            </button>
          ))}
        </div>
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
