import type { IntelligenceCard } from '@/types/case-study';

type IntelligenceInfraProps = {
  systems: IntelligenceCard[];
};

export function IntelligenceInfra({ systems }: IntelligenceInfraProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Intelligence Infrastructure</p>
      <h3 className="mt-2 font-heading text-2xl font-bold">Operational Growth Foundation</h3>
      <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {systems.map((system) => (
          <article key={system.title} className="rounded-xl border border-line bg-white/90 p-4">
            <h4 className="font-heading text-base font-semibold">{system.title}</h4>
            <p className="mt-2 text-sm text-muted">{system.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
