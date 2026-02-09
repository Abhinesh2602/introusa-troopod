import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import TeamSection from "@/components/TeamSection";
import ProblemSection from "@/components/ProblemSection";
import OptionsSection from "@/components/OptionsSection";
import AboutSection from "@/components/AboutSection";
import SolutionsSection from "@/components/SolutionsSection";
import CTASection from "@/components/CTASection";


const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-16">
        <HeroSection />
        <div className="w-full h-px bg-border" />
        <TeamSection />
        <div className="w-full h-px bg-border" />
        <ProblemSection />
        <div className="w-full h-px bg-border" />
        <OptionsSection />
        <div className="w-full h-px bg-border" />
        <AboutSection />
        <div className="w-full h-px bg-border" />
        <SolutionsSection />
        <div className="w-full h-px bg-border" />
        <CTASection />
      </main>
    </div>
  );
};

export default Index;
