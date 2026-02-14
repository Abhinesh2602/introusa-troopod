import { useInView } from "@/proposals/silhouette/hooks/useInView";

export function ConclusionSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="slide-section py-24 sm:py-32 px-6" ref={ref}>
      <div className="max-w-4xl mx-auto text-center">
        <div className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <h2 className="text-3xl sm:text-5xl font-bold mb-8 leading-tight">
            What&apos;s missing?
            <br />
            <span className="text-gradient">A clear conversion funnel.</span>
          </h2>

          <p className="text-muted-foreground text-base sm:text-lg mb-6">You already have:</p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {["Traffic", "Brand Equity", "Consumer Demand"].map((item) => (
              <span key={item} className="px-4 py-2 rounded-full border border-glow bg-card text-sm font-medium flex items-center gap-2">
                <span className="text-primary">+</span> {item}
              </span>
            ))}
          </div>

          <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-6 leading-relaxed">
            This proposal converts Silhouette&apos;s website from a digital brochure into a measurable growth engine within a controlled, low-risk 90 day pilot.
          </p>
          <p className="text-sm text-primary/90">
            Next step: align on pilot scope, KPI baseline, and launch timeline.
          </p>
        </div>

        <div className={`mt-24 pt-12 border-t border-glow transition-all duration-700 delay-500 ${isInView ? "opacity-100" : "opacity-0"}`}>
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Troopod</span> | Growth, Engineered.
          </p>
        </div>
      </div>
    </section>
  );
}
