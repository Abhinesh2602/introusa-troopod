import type { MetricItem } from '@/types/case-study';

type TransformationStatsProps = {
  stats: MetricItem[];
};

export function TransformationStats({ stats }: TransformationStatsProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Transformation Summary</p>
      <h3 className="mt-2 font-heading text-2xl font-bold">Website Transformation Metrics Timeline</h3>
      <div className="mt-6 overflow-x-auto pb-2">
        <div className="grid min-w-[780px] grid-cols-5 gap-3">
          {stats.map((stat) => (
            <article key={stat.label} className="rounded-xl border border-line bg-white/95 p-4">
              <p className="text-xs uppercase tracking-[0.12em] text-muted">{stat.label}</p>
              <p className="mt-2 font-heading text-2xl font-bold text-text">{stat.value}</p>
              {stat.context ? <p className="mt-1 text-xs text-muted">{stat.context}</p> : null}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
