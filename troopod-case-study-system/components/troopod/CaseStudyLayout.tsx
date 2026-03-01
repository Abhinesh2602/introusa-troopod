import { cn } from '@/lib/utils';

type CaseStudyLayoutProps = {
  brand: string;
  intro: string;
  children: React.ReactNode;
};

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function CaseStudySection({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn('section-fade rounded-3xl border border-line/80 bg-panel/90 p-8 shadow-card md:p-12', className)}>
      {children}
    </section>
  );
}

export function CaseStudyLayout({ brand, intro, children }: CaseStudyLayoutProps) {
  return (
    <main className="bg-hero">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-10 md:gap-10 md:px-8 md:py-14">
        <header className="rounded-3xl border border-line/80 bg-panel/95 p-6 md:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Case Study System</p>
          <h1 className="mt-2 font-heading text-3xl font-bold leading-tight md:text-5xl">{brand}</h1>
          <p className="mt-3 max-w-3xl text-sm text-muted md:text-base">{intro}</p>
        </header>
        {children}
      </div>
    </main>
  );
}
