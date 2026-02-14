import { HeroSection } from "@/proposals/silhouette/components/sections/HeroSection";
import { BrandGoalSection } from "@/proposals/silhouette/components/sections/BrandGoalSection";
import { InsightSection } from "@/proposals/silhouette/components/sections/InsightSection";
import { ProblemSection } from "@/proposals/silhouette/components/sections/ProblemSection";
import { SolutionSection } from "@/proposals/silhouette/components/sections/SolutionSection";
import { TimelineSection } from "@/proposals/silhouette/components/sections/TimelineSection";
import { ImpactSection } from "@/proposals/silhouette/components/sections/ImpactSection";
import { WhyTroopodSection } from "@/proposals/silhouette/components/sections/WhyTroopodSection";
import { ConclusionSection } from "@/proposals/silhouette/components/sections/ConclusionSection";
import "@/proposals/silhouette/styles.css";

const SilhouetteProposalPage = () => {
  return (
    <main className="proposal-silhouette min-h-screen bg-background overflow-x-hidden">
      <HeroSection />
      <BrandGoalSection />
      <InsightSection />
      <ProblemSection />
      <SolutionSection />
      <TimelineSection />
      <ImpactSection />
      <WhyTroopodSection />
      <ConclusionSection />
    </main>
  );
};

export default SilhouetteProposalPage;
