import Link from 'next/link';

export default function CaseStudiesPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="font-heading text-4xl font-bold">Case Studies</h1>
      <p className="mt-3 text-muted">Reusable modular pages built from `/case-studies/brand-name/data.ts`.</p>
      <div className="mt-8">
        <Link
          href="/case-studies/bombay-shaving-company"
          className="inline-block rounded-full bg-text px-5 py-2 text-sm font-semibold text-white"
        >
          Bombay Shaving Company
        </Link>
      </div>
    </main>
  );
}
