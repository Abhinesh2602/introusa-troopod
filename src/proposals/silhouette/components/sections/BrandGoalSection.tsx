import { useInView } from "@/proposals/silhouette/hooks/useInView";
import { AnimatedCounter } from "@/proposals/silhouette/components/AnimatedCounter";

export function BrandGoalSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="slide-section py-24 sm:py-32 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div
          className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4 block">
            Brand Goal
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-8 leading-tight">
            From passive brochure
            <br />
            to <span className="text-gradient">active growth engine</span>
          </h2>
        </div>

        <div
          className={`grid sm:grid-cols-2 gap-8 mt-12 transition-all duration-700 delay-200 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="space-y-6 text-muted-foreground leading-relaxed">
            <p>
              Silhouette Eyewear is a heritage premium optics brand (founded 1964) with strong consumer demand and sustainability-driven values.
            </p>
            <p>
              The goal is to leverage the brand&apos;s strength and large site traffic into measurable online growth, routing more demand to optician partners and building a direct audience asset.
            </p>
            <p className="text-foreground font-medium">
              We will achieve this without disrupting the existing optician network.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <div className="rounded-2xl border border-glow bg-card p-8 text-center glow-purple-sm w-full max-w-xs">
              <div className="text-5xl sm:text-6xl font-bold text-gradient mb-2">
                <AnimatedCounter end={345} suffix="k" isInView={isInView} />
              </div>
              <div className="text-muted-foreground text-sm">visits / month</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
