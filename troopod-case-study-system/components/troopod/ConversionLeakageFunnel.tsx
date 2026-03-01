import type { FunnelProps } from '@/types/case-study';

const stages: Array<{ key: keyof FunnelProps; title: string; width: string }> = [
  { key: 'trafficIssues', title: 'Traffic Issues', width: 'w-full' },
  { key: 'valuePropIssues', title: 'Value Prop Issues', width: 'w-11/12' },
  { key: 'trustGaps', title: 'Trust Gaps', width: 'w-9/12' },
  { key: 'frictionPoints', title: 'Friction Points', width: 'w-7/12' },
  { key: 'technicalDebt', title: 'Technical Debt', width: 'w-5/12' }
];

export function ConversionLeakageFunnel(props: FunnelProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Problem Framework</p>
      <h3 className="mt-2 font-heading text-2xl font-bold">The Gap Between Visiting and Buying</h3>
      <div className="mt-6 flex flex-col items-center gap-3">
        {stages.map((stage, index) => (
          <div key={stage.key} className={`${stage.width} rounded-xl border border-line bg-white/85 p-4`}>
            <p className="text-sm font-semibold text-text">
              {index + 1}. {stage.title}
            </p>
            <ul className="mt-2 space-y-1 text-sm text-muted">
              {props[stage.key].map((issue) => (
                <li key={issue}>• {issue}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
