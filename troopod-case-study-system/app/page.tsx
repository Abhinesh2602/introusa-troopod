import Link from 'next/link';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl flex-col items-center justify-center gap-5 px-6 text-center">
      <p className="font-heading text-4xl font-bold">Troopod Case Study System</p>
      <p className="max-w-2xl text-muted">
        Modular Next.js architecture for CRO storytelling and operator-led growth narratives.
      </p>
      <Link
        href="/case-studies/bombay-shaving-company"
        className="rounded-full bg-text px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
      >
        View Bombay Shaving Company Case Study
      </Link>
    </main>
  );
}
