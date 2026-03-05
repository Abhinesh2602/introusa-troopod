import './deck.css';
import { deckData } from '@/pages/deck/data';
import { DeckLayout, DeckSection } from '@/pages/deck/components/Layout';
import { DeckHero } from '@/pages/deck/components/Hero';
import { DeckBackedByCarousel } from '@/pages/deck/components/BackedByCarousel';
import { DeckOfferings } from '@/pages/deck/components/Offerings';
import { DeckHowWeWork } from '@/pages/deck/components/HowWeWork';
import { DeckLiveDemoExperience } from '@/pages/deck/components/LiveDemoExperience';
import { DeckCaseStudiesCarousel } from '@/pages/deck/components/CaseStudiesCarousel';
import { DeckImageGallerySection } from '@/pages/deck/components/ImageGallerySection';
import { DeckAuditProcess } from '@/pages/deck/components/AuditProcess';
import { DeckCommercials } from '@/pages/deck/components/Commercials';
import { DeckFooter } from '@/pages/deck/components/Footer';
import { DeckPreDemoQuestions } from '@/pages/deck/components/PreDemoQuestions';
import { DeckUspSection } from '@/pages/deck/components/UspSection';
import TeamSection from '@/components/TeamSection';

const DeckPage = () => {
  return (
    <DeckLayout>
      <DeckSection className="px-0 py-0">
        <DeckHero hero={deckData.hero} />
      </DeckSection>

      <DeckSection>
        <DeckBackedByCarousel images={deckData.backedByImages} />
      </DeckSection>

      <DeckSection>
        <TeamSection maxMembers={3} className="!py-0" headingClassName="text-2xl md:text-3xl lg:text-3xl" />
      </DeckSection>

      <DeckSection>
        <DeckPreDemoQuestions />
      </DeckSection>

      <DeckSection>
        <DeckOfferings offerings={deckData.offerings} />
      </DeckSection>

      <DeckSection>
        <DeckHowWeWork steps={deckData.workSteps} />
      </DeckSection>

      <DeckSection>
        <DeckAuditProcess />
      </DeckSection>

      <DeckSection>
        <DeckCaseStudiesCarousel items={deckData.indiaCaseStudies} />
      </DeckSection>

      <DeckSection>
        <DeckImageGallerySection images={deckData.galleryImages} />
      </DeckSection>

      <DeckSection>
        <DeckLiveDemoExperience />
      </DeckSection>

      <DeckSection>
        <DeckUspSection />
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
