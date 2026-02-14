import { useInView } from "@/proposals/silhouette/hooks/useInView";

const phases = [
  {
    weeks: "Week 1-2",
    title: "Audit and Quick Wins",
    items: ["Page speed optimization", "Mobile UX refinement", "Baseline analytics and tracking"],
  },
  {
    weeks: "Week 3-6",
    title: "Landing Page Rollout",
    items: ["Campaign-specific pages", "Rapid A/B testing", "Messaging refinement"],
  },
  {
    weeks: "Week 4-8",
    title: "CRM Activation",
    items: ["Gated sign-ups", "Email and CRM integration", "Data capture workflows"],
  },
  {
    weeks: "Week 8-12",
    title: "Iterate and Scale",
    items: ["AI-driven experimentation", "Performance analysis", "Impact reporting"],
  },
];

export function TimelineSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="slide-section py-24 sm:py-32 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4 block">Deployment</span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight">
            90 Day <span className="text-gradient">Pilot Plan</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-lg mb-16">
            Fully managed by Troopod, with no internal development dependency required.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {phases.map((phase, i) => (
            <div
              key={phase.title}
              className={`rounded-xl border border-glow bg-card p-6 sm:p-8 transition-all duration-600 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${300 + i * 150}ms` }}
            >
              <span className="inline-block text-xs font-mono text-primary uppercase tracking-wider bg-primary/10 rounded-md px-2 py-1 mb-3">
                {phase.weeks}
              </span>
              <h3 className="text-xl font-semibold mb-3">{phase.title}</h3>
              <ul className="space-y-1.5">
                {phase.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-muted-foreground/50 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
