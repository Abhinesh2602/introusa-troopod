type HeroSectionProps = {
  headline: string;
  subheadline: string;
  credibilityLine: string;
};

export function HeroSection({ headline, subheadline, credibilityLine }: HeroSectionProps) {
  return (
    <div className="rounded-3xl border border-line/80 bg-text px-6 py-10 text-white md:px-10">
      <p className="text-xs uppercase tracking-[0.2em] text-white/75">Scaling Narrative</p>
      <h2 className="mt-3 font-heading text-4xl font-bold leading-tight md:text-6xl">{headline}</h2>
      <p className="mt-4 max-w-3xl text-base text-white/90 md:text-lg">{subheadline}</p>
      <p className="mt-5 border-l-2 border-accent pl-3 text-sm text-white/80 md:text-base">{credibilityLine}</p>
    </div>
  );
}
