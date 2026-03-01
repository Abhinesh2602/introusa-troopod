import './deck.css';
import { deckData } from '@/pages/deck/data';
import { DeckLayout, DeckSection } from '@/pages/deck/components/Layout';
import { DeckHero } from '@/pages/deck/components/Hero';
import { DeckOfferings } from '@/pages/deck/components/Offerings';
import { DeckHowWeWork } from '@/pages/deck/components/HowWeWork';
import { DeckCaseStudiesCarousel } from '@/pages/deck/components/CaseStudiesCarousel';
import { DeckCommercials } from '@/pages/deck/components/Commercials';
import { DeckFooter } from '@/pages/deck/components/Footer';

const DeckPage = () => {
  return (
    <DeckLayout>
      <DeckSection className="px-0 py-0">
        <DeckHero hero={deckData.hero} />
      </DeckSection>

      <DeckSection>
        <DeckOfferings offerings={deckData.offerings} />
      </DeckSection>

      <DeckSection>
        <DeckHowWeWork steps={deckData.workSteps} />
      </DeckSection>

      <DeckSection>
        <DeckCaseStudiesCarousel items={deckData.indiaCaseStudies} />
      </DeckSection>

      <DeckSection>
        <DeckCommercials plans={deckData.commercials} />
      </DeckSection>

      <DeckSection>
        <DeckFooter data={deckData.closure} />
      </DeckSection>
    </DeckLayout>
  );
};

export default DeckPage;
