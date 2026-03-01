import type { InsightMetric } from '@/types/case-study';

type ImpactInsightsProps = {
  before: string[];
  after: string[];
  impactMetrics: InsightMetric[];
};

export function ImpactInsights({ before, after, impactMetrics }: ImpactInsightsProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Heatmap Impact Insights</p>
      <h3 className="mt-2 font-heading text-2xl font-bold">Before vs After Behavioral Lift</h3>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <article className="rounded-2xl border border-line bg-white/90 p-5">
          <h4 className="font-heading text-lg font-semibold">Before</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {before.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-line bg-white/90 p-5">
          <h4 className="font-heading text-lg font-semibold">After</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {after.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </article>
        <article className="rounded-2xl border border-line bg-text p-5 text-white">
          <h4 className="font-heading text-lg font-semibold">Impact Metrics</h4>
          <ul className="mt-3 space-y-3 text-sm">
            {impactMetrics.map((metric) => (
              <li key={metric.label} className="rounded-lg bg-white/10 p-2">
                <span className="text-white/70">{metric.label}:</span> <span className="font-semibold">{metric.value}</span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}
