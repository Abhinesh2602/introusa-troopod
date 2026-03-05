const uspItems = [
  {
    title: 'Faster Design and Development Execution',
    description:
      'Troopod Agents accelerate design and development cycles, helping you launch high impact updates and landing pages in days, not weeks.',
  },
  {
    title: 'Data-Backed CRO with Structured Testing',
    description:
      'We deliver CRO recommendations grounded in real behavior data, then execute A/B tests and implementation end to end for measurable outcomes.',
  },
  {
    title: 'Retainer Plans with Better Value',
    description:
      'Our pricing is designed to outperform traditional agency and freelancer setups with predictable retainers, faster turnaround, and stronger execution ownership.',
  },
];

export function DeckUspSection() {
  return (
    <div>
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Why Troopod</p>
        <h2 className="mt-2 text-2xl font-extrabold md:text-3xl">Why We Are Better Than Other Options</h2>
      </div>

      <div className="mt-8 grid gap-5 lg:grid-cols-3">
        {uspItems.map((item, idx) => (
          <article
            key={item.title}
            className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-card to-background/80 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-primary/60"
          >
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-primary/15 blur-2xl" />
            <div className="relative flex items-center justify-between">
              <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-xl border border-primary/40 bg-primary/20 px-2 text-sm font-extrabold text-primary-foreground">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary/80">USP {idx + 1}</span>
            </div>
            <h3 className="relative mt-4 text-xl font-bold">{item.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
