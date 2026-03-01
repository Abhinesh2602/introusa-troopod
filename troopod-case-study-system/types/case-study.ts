export type MetricItem = {
  label: string;
  value: string;
  context?: string;
};

export type FunnelProps = {
  trafficIssues: string[];
  valuePropIssues: string[];
  trustGaps: string[];
  frictionPoints: string[];
  technicalDebt: string[];
};

export type GrowthPillar = {
  title: string;
  points: string[];
};

export type BeforeAfterMetric = {
  label: string;
  before: string;
  after: string;
};

export type InsightMetric = {
  label: string;
  value: string;
};

export type ChecklistItem = {
  item: string;
};

export type IntelligenceCard = {
  title: string;
  description: string;
};

export type EngagementPlan = {
  title: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

export type ChartPoint = {
  month: string;
  revenueIndex: number;
};

export type CaseStudyData = {
  brand: string;
  slug: string;
  hero: {
    headline: string;
    subheadline: string;
    credibilityLine: string;
  };
  problemStatement: string;
  funnel: FunnelProps;
  growthPillars: GrowthPillar[];
  metricsBefore: MetricItem[];
  metricsAfter: MetricItem[];
  solution: string[];
  keyWins: string[];
  testimonial: {
    quote: string;
    name: string;
    role: string;
  };
  growthChartData: ChartPoint[];
  beforeAfter: {
    beforeImage: string;
    afterImage: string;
    metrics: BeforeAfterMetric[];
  };
  transformationStats: MetricItem[];
  impactInsights: {
    before: string[];
    after: string[];
    impactMetrics: InsightMetric[];
  };
  checklistItems: ChecklistItem[];
  intelligenceInfra: IntelligenceCard[];
  engagementModels: EngagementPlan[];
  auditFlowCTA: {
    title: string;
    subtitle: string;
    steps: string[];
    primaryCta: string;
    primaryHref: string;
    secondaryCta: string;
    secondaryHref: string;
  };
};
