import Image from 'next/image';
import type { BeforeAfterMetric } from '@/types/case-study';

type BeforeAfterTransformationProps = {
  beforeImage: string;
  afterImage: string;
  metrics: BeforeAfterMetric[];
  beforeAlt?: string;
  afterAlt?: string;
};

export function BeforeAfterTransformation({
  beforeImage,
  afterImage,
  metrics,
  beforeAlt = 'Before transformation',
  afterAlt = 'After transformation'
}: BeforeAfterTransformationProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Visual Transformation</p>
      <h3 className="mt-2 font-heading text-2xl font-bold">Before vs After Experience</h3>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-line bg-white p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">Before</p>
          <Image src={beforeImage} alt={beforeAlt} width={1200} height={800} className="h-auto w-full rounded-xl border border-line" />
        </div>
        <div className="rounded-2xl border border-line bg-white p-4">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-muted">After</p>
          <Image src={afterImage} alt={afterAlt} width={1200} height={800} className="h-auto w-full rounded-xl border border-line" />
        </div>
      </div>
      <div className="mt-4 grid gap-3 rounded-2xl border border-line bg-text p-4 md:grid-cols-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-xl bg-white/10 p-3 text-white">
            <p className="text-xs uppercase tracking-[0.12em] text-white/75">{metric.label}</p>
            <p className="mt-2 text-sm">
              {metric.before} <span className="text-white/60">→</span> <span className="font-semibold text-green-300">{metric.after}</span>
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
