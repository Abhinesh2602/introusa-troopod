import Link from 'next/link';

type AuditFlowCTAProps = {
  title: string;
  subtitle: string;
  steps: string[];
  primaryCta: string;
  primaryHref: string;
  secondaryCta: string;
  secondaryHref: string;
};

export function AuditFlowCTA({
  title,
  subtitle,
  steps,
  primaryCta,
  primaryHref,
  secondaryCta,
  secondaryHref
}: AuditFlowCTAProps) {
  return (
    <div className="rounded-3xl border border-line bg-text p-7 text-white md:p-10">
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/75">Final CTA</p>
      <h3 className="mt-2 font-heading text-3xl font-bold">{title}</h3>
      <p className="mt-3 max-w-2xl text-white/85">{subtitle}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {steps.map((step, index) => (
          <span key={step} className="rounded-full bg-white/10 px-3 py-1 text-sm">
            {step}
            {index < steps.length - 1 ? ' →' : ''}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={primaryHref} className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-text">
          {primaryCta}
        </Link>
        <Link href={secondaryHref} className="rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white">
          {secondaryCta}
        </Link>
      </div>
    </div>
  );
}
