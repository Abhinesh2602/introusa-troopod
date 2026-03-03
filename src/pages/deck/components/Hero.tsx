import type { HeroData } from '@/pages/deck/types';

const repeated = (brands: HeroData['brands']) => [...brands, ...brands, ...brands];

export function DeckHero({ hero }: { hero: HeroData }) {
  const items = repeated(hero.brands);

  return (
    <div className="w-full overflow-hidden border-y border-border bg-background/25">
      <div className="mx-auto flex min-h-[78vh] max-w-7xl items-center px-4 py-12 text-center md:px-10 md:py-16">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5">
          <img src="/deck/assets/branding/troopod-logo.png" alt="Troopod" className="h-10 w-auto md:h-14" />
          <p className="text-sm font-medium text-primary/90 md:text-base">Backed by leaders at Shopify, Amazon, Walmart</p>
          <p className="text-gradient text-base font-semibold md:text-xl">{hero.kicker}</p>
          <h1 className="text-4xl font-extrabold leading-tight md:text-6xl">{hero.headline}</h1>
          <p className="text-base text-secondary-foreground md:text-xl">{hero.subheadline}</p>
          <p className="rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs uppercase tracking-[0.16em] text-primary md:text-sm">
            {hero.credibilityLine}
          </p>
        </div>
      </div>

      <div className="marquee-mask border-t border-border bg-background/55 py-5">
        <div className="deck-logo-scroll flex w-max items-center gap-5 pr-5">
          {items.map((brand, index) => (
            <div
              key={`${brand.name}-${index}`}
              className="flex h-14 min-w-[170px] items-center justify-center rounded-xl border border-white/20 bg-white/95 px-4 shadow-[0_10px_30px_-16px_rgba(255,255,255,0.45)] transition hover:scale-[1.02]"
            >
              <img
                src={brand.logo}
                alt={brand.name}
                className={`w-auto object-contain ${
                  brand.name === 'Kreo' ? 'max-h-[104px]' : brand.name === 'Sanfe' ? 'max-h-[61px]' : 'max-h-9'
                }`}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
