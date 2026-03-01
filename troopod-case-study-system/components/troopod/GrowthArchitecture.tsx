import type { GrowthPillar } from '@/types/case-study';

type GrowthArchitectureProps = {
  pillars: GrowthPillar[];
};

export function GrowthArchitecture({ pillars }: GrowthArchitectureProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Engineered Growth Architecture</p>
      <h3 className="mt-2 font-heading text-2xl font-bold">Cross-Functional Execution Stack</h3>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {pillars.map((pillar) => (
          <article key={pillar.title} className="rounded-2xl border border-line bg-white/90 p-5">
            <h4 className="font-heading text-lg font-semibold">{pillar.title}</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {pillar.points.map((point) => (
                <li key={point}>• {point}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
