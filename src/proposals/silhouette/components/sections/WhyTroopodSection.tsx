import { useInView } from "@/proposals/silhouette/hooks/useInView";

const usps = [
  {
    title: "Operator-Led Execution",
    detail: "Strategy, UX, landing pages, analytics, and experimentation run by one accountable team.",
  },
  {
    title: "Fast Delivery Cycles",
    detail: "Production-quality campaign pages and funnel updates shipped in days, not quarters.",
  },
  {
    title: "Retail-Safe Growth Model",
    detail: "Designed to grow first-party demand while keeping the optician channel central to conversion.",
  },
  {
    title: "Transparent Performance Tracking",
    detail: "Clear KPI dashboard with weekly readouts on engagement, lead quality, and conversion lift.",
  },
];

export function WhyTroopodSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="slide-section py-24 sm:py-32 px-6 bg-grid" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4 block">Why Troopod</span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight">
            The right <span className="text-gradient">growth partner</span> for this rollout
          </h2>
          <p className="text-muted-foreground max-w-3xl text-lg mb-12">
            We bring brand sensitivity, conversion rigor, and execution speed needed to move from traffic to measurable business outcomes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {usps.map((item, i) => (
            <div
              key={item.title}
              className={`rounded-xl border border-glow bg-card p-6 sm:p-8 transition-all duration-600 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${200 + i * 120}ms` }}
            >
              <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className={`mt-12 flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-400 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <a
            href="https://troopod.io"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors text-center"
          >
            Know More About Troopod
          </a>
          <a
            href="https://introusa.troopod.io/case-studies"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-lg border border-glow text-foreground font-semibold hover:bg-secondary transition-colors text-center"
          >
            View Case Studies
          </a>
        </div>
      </div>
    </section>
  );
}
