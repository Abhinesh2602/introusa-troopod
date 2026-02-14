export function HeroSection() {
  return (
    <section className="slide-section relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px]" />
      <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[80px]" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="mb-8 inline-block">
          <span className="text-sm font-medium tracking-[0.3em] uppercase text-muted-foreground">
            Growth Proposal
          </span>
        </div>

        <h1 className="text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-8">
          <span className="text-foreground">Troopod</span>
          <span className="text-gradient mx-4 inline-block">x</span>
          <br />
          <span className="text-foreground">Silhouette</span>
          <br />
          <span className="text-gradient">Eyewear</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
          Transforming a premium heritage brand's digital presence into a measurable growth engine.
        </p>
      </div>
    </section>
  );
}
