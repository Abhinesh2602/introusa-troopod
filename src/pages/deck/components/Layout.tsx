import { cn } from '@/lib/utils';

type LayoutProps = {
  children: React.ReactNode;
};

type SectionProps = {
  className?: string;
  children: React.ReactNode;
};

export function DeckSection({ className, children }: SectionProps) {
  return <section className={cn('w-full px-4 py-10 md:px-10 md:py-14', className)}>{children}</section>;
}

export function DeckLayout({ children }: LayoutProps) {
  return (
    <main className="deck-root min-h-screen w-full text-foreground">
      <div className="flex w-full flex-col">{children}</div>
    </main>
  );
}
