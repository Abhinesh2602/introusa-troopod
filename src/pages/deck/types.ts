export type HeroData = {
  headline: string;
  subheadline: string;
  credibilityLine: string;
  kicker: string;
  brands: Array<{
    name: string;
    logo: string;
  }>;
};

export type OfferingItem = {
  title: string;
  problem: string;
  whatWeDo: string;
  impact: string;
};

export type WorkStep = {
  step: string;
  title: string;
  description: string;
};

export type CaseStudyMetric = {
  value: string;
  label: string;
  trend?: 'up' | 'down' | 'neutral';
};

export type IndiaCaseStudy = {
  brand: string;
  category: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  videoSrc: string;
  videoAspect?: 'portrait' | 'landscape';
  metrics: CaseStudyMetric[];
};

export type CommercialPlan = {
  title: string;
  pricing: string;
  description: string;
  points: string[];
  highlighted?: boolean;
};

export type ClosureData = {
  headline: string;
  subheadline: string;
};

export type CaseStudyData = {
  hero: HeroData;
  backedByImages: string[];
  offerings: OfferingItem[];
  workSteps: WorkStep[];
  indiaCaseStudies: IndiaCaseStudy[];
  galleryImages: string[];
  commercials: CommercialPlan[];
  closure: ClosureData;
};
