import type { OfferingItem } from '@/pages/deck/types';

export function DeckOfferings({ offerings }: { offerings: OfferingItem[] }) {
  return (
    <div>
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Offerings</p>
        <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Solutions Engineered for Revenue Lift</h2>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {offerings.map((offering, index) => (
          <article key={offering.title} className="group rounded-2xl border border-border bg-background/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary/60">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">TROOSOLUTION {index + 1}</p>
            <h3 className="mt-2 text-xl font-bold leading-snug">{offering.title}</h3>
            <div className="mt-4 space-y-3 text-sm text-secondary-foreground">
              <p><span className="font-semibold text-foreground">Problem: </span>{offering.problem}</p>
              <p><span className="font-semibold text-foreground">What we do: </span>{offering.whatWeDo}</p>
            </div>
            <p className="mt-4 rounded-lg border border-primary/25 bg-primary/10 px-3 py-2 text-sm font-semibold text-primary">Impact: {offering.impact}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
