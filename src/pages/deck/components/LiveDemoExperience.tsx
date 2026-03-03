const demoSteps = [
  {
    step: '01',
    label: 'STEP 1',
    title: 'Pre-Built Revamp',
    description:
      'Before the call, we run your store through our internal revamp engine and generate an upgraded version of your homepage and PDP.',
  },
  {
    step: '02',
    label: 'STEP 2',
    title: 'Live Walkthrough',
    description:
      'During the demo, we switch to a separate tab and walk you through your improved layout, better hierarchy, CRO modules, and UX fixes in real time. No mockups. No Figma. A working version.',
  },
  {
    step: '03',
    label: 'STEP 3',
    title: 'Decision with Clarity',
    description:
      'You do not imagine improvements. You see them live on your own store architecture before moving forward.',
  },
];

export function DeckLiveDemoExperience() {
  return (
    <div className="relative">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">LIVE DEMO EXPERIENCE</p>
        <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">We Don&apos;t Pitch. We Switch Tabs.</h2>
        <p className="mt-3 text-sm text-muted-foreground md:text-base">
          On the demo call, we don&apos;t walk you through slides.
          <br />
          We showcase your revamped website built and hosted on a live preview URL.
        </p>
      </div>

      <div className="pointer-events-none absolute left-0 right-0 top-[190px] hidden h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent lg:block" />

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {demoSteps.map((item) => (
          <article
            key={item.step}
            className="group relative overflow-hidden rounded-2xl border border-border bg-gradient-to-b from-card to-background/80 p-5 transition-all duration-300 hover:-translate-y-2 hover:border-primary/60"
          >
            <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-primary/15 blur-2xl" />
            <div className="relative flex items-center justify-between">
              <span className="inline-flex h-10 min-w-10 items-center justify-center rounded-xl border border-primary/40 bg-primary/20 px-2 text-sm font-extrabold text-primary-foreground">
                {item.step}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-primary/80">{item.label}</span>
            </div>
            <h3 className="relative mt-4 text-xl font-bold">{item.title}</h3>
            <p className="relative mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
