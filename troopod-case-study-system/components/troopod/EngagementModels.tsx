import type { EngagementPlan } from '@/types/case-study';

type EngagementModelsProps = {
  plans: EngagementPlan[];
};

export function EngagementModels({ plans }: EngagementModelsProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Engagement Model</p>
      <h3 className="mt-2 font-heading text-2xl font-bold">Operator-Led Pricing Pathways</h3>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.title}
            className={`rounded-2xl border p-5 ${plan.featured ? 'border-text bg-text text-white' : 'border-line bg-white/95 text-text'}`}
          >
            <p className={`text-xs uppercase tracking-[0.12em] ${plan.featured ? 'text-white/70' : 'text-muted'}`}>{plan.title}</p>
            <p className="mt-3 font-heading text-3xl font-bold">{plan.price}</p>
            <p className={`mt-2 text-sm ${plan.featured ? 'text-white/85' : 'text-muted'}`}>{plan.description}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {plan.features.map((feature) => (
                <li key={feature}>• {feature}</li>
              ))}
            </ul>
            <button
              type="button"
              className={`mt-5 w-full rounded-full px-4 py-2 text-sm font-semibold ${
                plan.featured ? 'bg-white text-text' : 'bg-text text-white'
              }`}
            >
              {plan.cta}
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
