const steps = [
  {
    title: 'Step 1 - Access & Audit',
    description: 'Clarity, Shopify, GA & GTM data audit',
  },
  {
    title: 'Step 2 - Data Processing',
    description: 'Inputs analyzed inside TrooCRO Engine',
  },
  {
    title: 'Step 3 - Strategy & Approval',
    description: 'Implement suggestions & get client sign-off',
  },
  {
    title: 'Step 4 - A/B Experiment',
    description: 'Launch test & split traffic strategically',
  },
  {
    title: 'Step 5 - Analyze & Iterate',
    description: 'Log results -> scale or refine next cycle',
  },
];

export function DeckAuditProcess() {
  return (
    <div className="mx-auto max-w-6xl">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Framework</p>
        <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Audit Process</h2>
      </div>

      <div className="mt-8 block lg:hidden">
        <div className="space-y-4">
          {steps.map((step) => (
            <article
              key={step.title}
              className="rounded-2xl border border-primary/35 bg-white/95 p-4 text-slate-900 shadow-[0_10px_30px_rgba(124,58,237,0.12)] transition-transform duration-300 hover:-translate-y-1"
            >
              <h3 className="text-[16px] font-bold leading-[1.25] text-violet-600">{step.title}</h3>
              <p className="mt-1 text-[13px] leading-[1.35] text-slate-700">{step.description}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="relative mt-12 hidden h-[720px] lg:block">
        <div className="audit-orbit-ring pointer-events-none absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-violet-300/70" />

        <div className="audit-center-node absolute left-1/2 top-1/2 flex h-56 w-56 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-b from-violet-400 via-violet-500 to-violet-600 text-white shadow-[0_25px_60px_rgba(124,58,237,0.45)]">
          <span className="px-5 text-center text-[44px] font-extrabold leading-[0.95] tracking-tight">TrooCRO Engine</span>
        </div>

        <article className="audit-step-card absolute left-1/2 top-0 w-[340px] -translate-x-1/2 rounded-[34px] border border-slate-200 bg-white/95 px-7 py-5 text-slate-900 shadow-[0_10px_25px_rgba(0,0,0,0.08)]">
          <h3 className="text-[16px] font-bold leading-[1.25] text-violet-500">{steps[0].title}</h3>
          <p className="mt-2 text-[13px] leading-[1.35] text-slate-700">{steps[0].description}</p>
        </article>

        <article className="audit-step-card absolute right-0 top-[180px] w-[340px] rounded-[34px] border border-slate-200 bg-white/95 px-7 py-5 text-slate-900 shadow-[0_10px_25px_rgba(0,0,0,0.08)]">
          <h3 className="text-[16px] font-bold leading-[1.25] text-violet-500">{steps[1].title}</h3>
          <p className="mt-2 text-[13px] leading-[1.35] text-slate-700">{steps[1].description}</p>
        </article>

        <article className="audit-step-card absolute bottom-[124px] right-8 w-[340px] rounded-[34px] border border-slate-200 bg-white/95 px-7 py-5 text-slate-900 shadow-[0_10px_25px_rgba(0,0,0,0.08)]">
          <h3 className="text-[16px] font-bold leading-[1.25] text-violet-500">{steps[2].title}</h3>
          <p className="mt-2 text-[13px] leading-[1.35] text-slate-700">{steps[2].description}</p>
        </article>

        <article className="audit-step-card absolute bottom-[124px] left-8 w-[340px] rounded-[34px] border border-slate-200 bg-white/95 px-7 py-5 text-slate-900 shadow-[0_10px_25px_rgba(0,0,0,0.08)]">
          <h3 className="text-[16px] font-bold leading-[1.25] text-violet-500">{steps[3].title}</h3>
          <p className="mt-2 text-[13px] leading-[1.35] text-slate-700">{steps[3].description}</p>
        </article>

        <article className="audit-step-card absolute left-0 top-[180px] w-[340px] rounded-[34px] border border-violet-400 bg-white/95 px-7 py-5 text-slate-900 shadow-[0_15px_30px_rgba(124,58,237,0.2)]">
          <h3 className="text-[16px] font-bold leading-[1.25] text-violet-500">{steps[4].title}</h3>
          <p className="mt-2 text-[13px] leading-[1.35] text-slate-700">{steps[4].description}</p>
        </article>
      </div>
    </div>
  );
}
