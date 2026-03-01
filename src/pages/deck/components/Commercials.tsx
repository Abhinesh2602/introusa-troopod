import type { CommercialPlan } from '@/pages/deck/types';

export function DeckCommercials({ plans }: { plans: CommercialPlan[] }) {
  return (
    <div>
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Commercials</p>
        <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Trial • Retainer • One-Time Project</h2>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <article key={plan.title} className={`rounded-2xl border p-5 transition ${plan.highlighted ? 'border-primary bg-primary/10' : 'border-border bg-card'}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-primary">{plan.title}</p>
            <p className="mt-3 text-3xl font-extrabold">{plan.pricing}</p>
            <p className="mt-2 text-sm text-secondary-foreground">{plan.description}</p>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {plan.points.map((point) => <li key={point}>• {point}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
