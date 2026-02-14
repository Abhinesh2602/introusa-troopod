import { useInView } from "@/proposals/silhouette/hooks/useInView";
import { AnimatedCounter } from "@/proposals/silhouette/components/AnimatedCounter";

const stats = [
  { value: 1.04, suffix: "M", label: "Visits (Nov-Jan)", decimals: 2 },
  { value: 73, suffix: "%", label: "Mobile Traffic", decimals: 0 },
  { value: 1.43, suffix: "", label: "Avg. Session (min)", decimals: 2, prefix: "" },
  { value: 20, suffix: "-30", label: "Click and Collect / mo", decimals: 0, prefix: "~" },
];

const benchmarkRows = [
  { label: "Silhouette", display: "1:43", pct: 37, estConv: "~0.01%" },
  { label: "Lindberg", display: "2:03", pct: 44, estConv: "~0.6-0.9%" },
  { label: "Luxottica", display: "4:38", pct: 100, estConv: "~1.0-1.6%" },
];

export function InsightSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="slide-section py-24 sm:py-32 px-6 bg-grid" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4 block">Insight</span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight">
            Scale without <span className="text-gradient">conversion</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-lg mb-12">
            The website attracts large traffic, but both engagement and conversion are low. Ads often land on generic pages, so the journey works like a billboard instead of a funnel.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`rounded-xl border border-glow bg-card p-6 text-center transition-all duration-500 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
              style={{ transitionDelay: `${300 + i * 100}ms` }}
            >
              <div className="text-3xl sm:text-4xl font-bold text-gradient mb-1">
                <AnimatedCounter
                  end={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix || ""}
                  isInView={isInView}
                  decimals={stat.decimals}
                />
              </div>
              <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className={`mt-12 rounded-xl border border-glow bg-card p-6 sm:p-8 transition-all duration-700 delay-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="text-sm text-muted-foreground mb-4 font-medium uppercase tracking-wider">Session Duration and Estimated Conversion</p>
          <div className="space-y-4">
            {benchmarkRows.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <span className="text-sm text-foreground w-28 shrink-0">{item.label}</span>
                <div className="flex-1 h-3 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-primary/60 transition-all duration-1000 ease-out"
                    style={{ width: isInView ? `${item.pct}%` : "0%" }}
                  />
                </div>
                <span className="text-sm font-mono text-muted-foreground w-12 text-right">{item.display}</span>
                <span className="text-xs text-primary/90 w-20 text-right">{item.estConv}</span>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-4">
            Conversion benchmarks are directional estimates for premium eyewear and depend on market, offer, and traffic mix.
          </p>
        </div>

        <p className={`mt-8 text-center text-muted-foreground italic transition-all duration-700 delay-1000 ${isInView ? "opacity-100" : "opacity-0"}`}>
          Current conversion is only ~0.01% from 345k monthly visitors, despite strong brand recall.
        </p>
      </div>
    </section>
  );
}
