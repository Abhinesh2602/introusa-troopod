import { useInView } from "@/proposals/silhouette/hooks/useInView";
import { AnimatedCounter } from "@/proposals/silhouette/components/AnimatedCounter";

const caseStudies = [
  { value: 142, suffix: "%", label: "Conversion lift in 3 weeks" },
  { value: 148, suffix: "%", label: "Lift with multi-million dollar impact" },
  { value: 1800, suffix: "%", label: "Average Year 1 ROI" },
];

export function ImpactSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="slide-section py-24 sm:py-32 px-6 bg-grid" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4 block">Potential Impact</span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-12 leading-tight">
            Modest lifts, <span className="text-gradient">exponential upside</span>
          </h2>
        </div>

        <div className={`grid sm:grid-cols-3 gap-6 mb-12 transition-all duration-700 delay-300 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <div className="rounded-xl border border-glow bg-card p-6 sm:p-8">
            <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wider font-medium">Current est. conversion (0.01%)</p>
            <div className="text-4xl sm:text-5xl font-bold text-gradient mb-1">
              <AnimatedCounter end={35} prefix="~" isInView={isInView} />
            </div>
            <p className="text-muted-foreground text-sm">orders / month</p>
            <div className="mt-4 pt-4 border-t border-glow">
              <span className="text-2xl font-bold text-foreground">$<AnimatedCounter end={3.5} isInView={isInView} decimals={1} />K</span>
              <span className="text-muted-foreground text-sm ml-2">at $100 AOV</span>
            </div>
          </div>

          <div className="rounded-xl border border-glow bg-card p-6 sm:p-8">
            <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wider font-medium">If conversion hits 1%</p>
            <div className="text-4xl sm:text-5xl font-bold text-gradient mb-1">
              <AnimatedCounter end={3450} prefix="~" isInView={isInView} />
            </div>
            <p className="text-muted-foreground text-sm">orders / month</p>
            <div className="mt-4 pt-4 border-t border-glow">
              <span className="text-2xl font-bold text-foreground">$<AnimatedCounter end={345} isInView={isInView} />K</span>
              <span className="text-muted-foreground text-sm ml-2">at $100 AOV</span>
            </div>
          </div>

          <div className="rounded-xl border border-glow bg-card p-6 sm:p-8 glow-purple-sm">
            <p className="text-sm text-muted-foreground mb-1 uppercase tracking-wider font-medium">If conversion hits 2%</p>
            <div className="text-4xl sm:text-5xl font-bold text-gradient mb-1">
              <AnimatedCounter end={6900} prefix="~" isInView={isInView} />
            </div>
            <p className="text-muted-foreground text-sm">orders / month</p>
            <div className="mt-4 pt-4 border-t border-glow">
              <span className="text-2xl font-bold text-foreground">$<AnimatedCounter end={690} isInView={isInView} />K</span>
              <span className="text-muted-foreground text-sm ml-2">at $100 AOV</span>
            </div>
          </div>
        </div>

        <div className={`transition-all duration-700 delay-500 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm text-muted-foreground mb-6 font-medium uppercase tracking-wider">Potential Results from Similar Engagements</p>
          <div className="grid grid-cols-3 gap-4">
            {caseStudies.map((s) => (
              <div key={s.label} className="rounded-xl border border-glow bg-card p-5 text-center">
                <div className="text-2xl sm:text-3xl font-bold text-gradient mb-1">
                  +<AnimatedCounter end={s.value} suffix={s.suffix} isInView={isInView} />
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
