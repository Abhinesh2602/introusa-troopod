type BackedByCarouselProps = {
  images: string[];
};

const tripled = (images: string[]) => [...images, ...images, ...images];

export function DeckBackedByCarousel({ images }: BackedByCarouselProps) {
  if (!images.length) return null;
  const items = tripled(images);

  return (
    <div>
      <div className="mx-auto max-w-4xl text-center">
        <h2 className="text-2xl font-extrabold md:text-3xl">We are backed by</h2>
      </div>

      <div className="marquee-mask mt-6 overflow-hidden">
        <div className="deck-backed-scroll flex w-max items-stretch gap-4 pr-4 md:gap-5 md:pr-5">
          {items.map((src, index) => (
            <article
              key={`${src}-${index}`}
              className="w-[210px] shrink-0 overflow-hidden rounded-2xl border border-border bg-card/70 shadow-[0_16px_35px_-18px_rgba(0,0,0,0.6)] md:w-[260px]"
            >
              <img
                src={src}
                alt={`Backed by leader ${index + 1}`}
                className="aspect-[362/453] h-auto w-full object-cover"
                loading="lazy"
              />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
