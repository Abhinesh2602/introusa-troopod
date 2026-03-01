import { useEffect, useMemo, useState } from 'react';
import type { IndiaCaseStudy } from '@/pages/deck/types';

const perSlideDesktop = 2;

export function DeckCaseStudiesCarousel({ items }: { items: IndiaCaseStudy[] }) {
  const [index, setIndex] = useState(0);
  const slideCount = Math.ceil(items.length / perSlideDesktop);

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((prev) => (prev + 1) % slideCount), 4500);
    return () => window.clearInterval(timer);
  }, [slideCount]);

  const slides = useMemo(() => {
    const chunks: IndiaCaseStudy[][] = [];
    for (let i = 0; i < items.length; i += perSlideDesktop) chunks.push(items.slice(i, i + perSlideDesktop));
    return chunks;
  }, [items]);

  return (
    <div>
      <div className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Case Studies</p>
          <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">India Growth Stories in Motion</h2>
        </div>
        <div className="mt-4 flex justify-center gap-2 md:absolute md:right-0 md:top-0 md:mt-0">
          <button type="button" onClick={() => setIndex((prev) => (prev - 1 + slideCount) % slideCount)} className="rounded-full border border-border bg-card px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em]">Prev</button>
          <button type="button" onClick={() => setIndex((prev) => (prev + 1) % slideCount)} className="rounded-full border border-border bg-card px-3 py-2 text-xs font-semibold uppercase tracking-[0.1em]">Next</button>
        </div>
      </div>

      <div className="mt-6 overflow-hidden">
        <div className="flex transition-transform duration-700" style={{ transform: `translateX(-${index * 100}%)` }}>
          {slides.map((slide, slideIndex) => (
            <div key={slideIndex} className="w-full shrink-0">
              <div className="grid gap-4 md:grid-cols-2">
                {slide.map((study, cardIndex) => (
                  <article key={study.brand} className="rounded-2xl border border-border bg-card p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">TROOCASE STUDY {slideIndex * perSlideDesktop + cardIndex + 1}</p>
                    <h3 className="mt-2 text-xl font-bold leading-snug text-gradient">{study.title}</h3>
                    <p className="mt-3 text-xs uppercase tracking-[0.12em] text-muted-foreground">{study.brand} • {study.category}</p>

                    <div className="mt-4">
                      <div className={`mx-auto w-full overflow-hidden rounded-xl border border-border bg-background/70 ${study.videoAspect === 'landscape' ? 'max-w-full' : 'max-w-[260px]'}`}>
                        <video src={study.videoSrc} className={`h-auto w-full object-cover ${study.videoAspect === 'landscape' ? 'aspect-video' : 'aspect-[9/16]'}`} controls muted playsInline preload="metadata" />
                      </div>
                    </div>

                    <div className="mt-4 space-y-3 text-sm text-secondary-foreground">
                      <p><span className="font-semibold text-foreground">Challenge: </span>{study.challenge}</p>
                      <p><span className="font-semibold text-foreground">Solution: </span>{study.solution}</p>
                      <p className="font-semibold text-primary">Outcome: {study.outcome}</p>
                    </div>

                    <div className="mt-4 grid gap-2 [grid-template-columns:repeat(auto-fit,minmax(120px,1fr))]">
                      {study.metrics.map((metric) => (
                        <div key={`${study.brand}-${metric.label}`} className="rounded-lg border border-border bg-background/75 p-3 text-center">
                          <p className="text-lg font-extrabold text-primary">{metric.value}</p>
                          <p className="mt-1 text-xs text-muted-foreground">{metric.label}</p>
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {slides.map((_, dot) => (
          <button key={dot} type="button" onClick={() => setIndex(dot)} className={`h-2.5 w-2.5 rounded-full transition ${dot === index ? 'bg-primary' : 'bg-muted'}`} aria-label={`Go to slide ${dot + 1}`} />
        ))}
      </div>
    </div>
  );
}
