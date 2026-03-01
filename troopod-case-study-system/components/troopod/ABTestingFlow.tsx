type ABTestingFlowProps = {
  steps?: [string, string, string, string];
};

export function ABTestingFlow({ steps = ['Hypothesis', 'Control', 'Variant', 'Data Analysis'] }: ABTestingFlowProps) {
  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Data-Led Decision Loop</p>
      <h3 className="mt-2 font-heading text-2xl font-bold">A/B Testing Flow</h3>
      <div className="mt-6 grid gap-3 md:grid-cols-4">
        {steps.map((step, index) => (
          <div key={step} className="relative rounded-xl border border-line bg-white/90 p-4">
            <span className="text-xs font-semibold text-accent">Step {index + 1}</span>
            <p className="mt-1 text-sm font-semibold text-text">{step}</p>
            {index < steps.length - 1 ? <span className="absolute -right-2 top-1/2 hidden -translate-y-1/2 text-accent md:inline">→</span> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
