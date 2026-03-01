import type { WorkStep } from '@/pages/deck/types';

export function DeckHowWeWork({ steps }: { steps: WorkStep[] }) {
  return (
    <div className="relative">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">How We Work</p>
        <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Operator-Led Execution Model</h2>
        <p className="mt-3 text-sm text-muted-foreground md:text-base">Structured growth workflow designed for faster experiments and measurable wins.</p>
      </div>
      <div className="pointer-events-none absolute left-0 right-0 top-[190px] hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />
      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((item, index) => (
          <article key={item.step} className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-card to-background/80 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-primary/60">
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-primary/15 blur-2xl" />
            <div className="relative flex items-center justify-between">
              <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-xl border border-primary/40 bg-primary/20 px-2 text-sm font-extrabold text-primary-foreground">{item.step}</span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary/80">Step {index + 1}</span>
            </div>
            <h3 className="relative mt-4 text-xl font-bold">{item.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
