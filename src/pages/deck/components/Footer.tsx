import type { ClosureData } from '@/pages/deck/types';

export function DeckFooter({ data }: { data: ClosureData }) {
  return (
    <footer className="overflow-hidden rounded-2xl border border-border bg-background p-6 md:p-8">
      <div>
        <img src="/deck/assets/branding/troopod-logo.png" alt="Troopod" className="h-9 w-auto md:h-11" />
        <h2 className="mt-5 max-w-2xl text-2xl font-extrabold leading-tight md:text-4xl">{data.headline}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">{data.subheadline}</p>
      </div>
      <div className="mt-6 border-t border-border pt-4 text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
        Troopod • AI-native website growth partner • India D2C CRO
      </div>
    </footer>
  );
}
