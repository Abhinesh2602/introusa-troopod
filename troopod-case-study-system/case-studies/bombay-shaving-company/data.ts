import type { CaseStudyData } from '@/types/case-study';

export const bombayShavingCompanyCaseStudy: CaseStudyData = {
  brand: 'Bombay Shaving Company',
  slug: 'bombay-shaving-company',
  hero: {
    headline: 'Scaling Emerging Brands',
    subheadline: 'Turning high-intent traffic into predictable revenue with precision-engineered conversion systems.',
    credibilityLine: 'Through Data-Driven CRO, Design, and Performance Optimization'
  },
  problemStatement:
    'Bombay Shaving Company had strong paid traffic momentum, but weak landing-page clarity, trust cues, and checkout ergonomics suppressed conversion velocity and repeat purchase behavior.',
  funnel: {
    trafficIssues: ['Paid sessions landed on generic PDP paths', 'No campaign-to-page narrative continuity'],
    valuePropIssues: ['Benefits buried below the fold', 'Subscription economics not framed upfront'],
    trustGaps: ['Proof points lacked hierarchy', 'Review modules were visually diluted'],
    frictionPoints: ['Confusing variant selectors', 'Checkout inputs created drop-off'],
    technicalDebt: ['Asset bloat on hero blocks', 'Legacy scripts delayed interactivity']
  },
  growthPillars: [
    {
      title: 'Strategy & CRO',
      points: ['Audience-intent segmentation', 'Offer-stack testing matrix', 'Revenue per visitor optimization']
    },
    {
      title: 'UI/UX Design',
      points: ['Benefit-first hierarchy', 'Trust-led module composition', 'Checkout clarity refinements']
    },
    {
      title: 'Performance & Tech',
      points: ['Core Web Vitals cleanup', 'Script governance and deferral', 'Shopify theme hygiene']
    }
  ],
  metricsBefore: [
    { label: 'Conversion Rate', value: '1.7%' },
    { label: 'Checkout Completion', value: '46%' },
    { label: 'LCP', value: '4.8s' },
    { label: 'Revenue Per Visitor', value: '$1.82' }
  ],
  metricsAfter: [
    { label: 'Conversion Rate', value: '3.4%' },
    { label: 'Checkout Completion', value: '68%' },
    { label: 'LCP', value: '2.2s' },
    { label: 'Revenue Per Visitor', value: '$3.96' }
  ],
  solution: [
    'Reframed hero and PDP modules around outcome-based messaging.',
    'Introduced trust stack with review proof, guarantees, and delivery confidence cues.',
    'Simplified path-to-purchase through fewer fields and progressive checkout states.'
  ],
  keyWins: [
    '2.0x conversion lift in 10 weeks',
    '37% increase in add-to-cart rate',
    '28% lower bounce rate on paid landing funnels',
    '117% improvement in revenue per visitor'
  ],
  testimonial: {
    quote: 'The team engineered a conversion system, not just a redesign. Performance and revenue both moved at once.',
    name: 'Growth Lead',
    role: 'Bombay Shaving Company'
  },
  growthChartData: [
    { month: 'M1', revenueIndex: 100 },
    { month: 'M2', revenueIndex: 118 },
    { month: 'M3', revenueIndex: 139 },
    { month: 'M4', revenueIndex: 158 },
    { month: 'M5', revenueIndex: 181 },
    { month: 'M6', revenueIndex: 214 }
  ],
  beforeAfter: {
    beforeImage: '/assets/brands/bombay-shaving-company/before.png',
    afterImage: '/assets/brands/bombay-shaving-company/after.png',
    metrics: [
      { label: 'Conversion', before: '1.7%', after: '3.4%' },
      { label: 'Checkout Completion', before: '46%', after: '68%' },
      { label: 'LCP', before: '4.8s', after: '2.2s' }
    ]
  },
  transformationStats: [
    { label: 'Websites Revamped', value: '01', context: 'Bombay Shaving Company flagship experience' },
    { label: 'UX Improvements', value: '24', context: 'Module-level experience upgrades' },
    { label: 'Performance Optimizations', value: '17', context: 'Script, media, and load-path cleanup' },
    { label: 'Journey Mapped', value: '13', context: 'Cross-device behavior flows refined' },
    { label: 'Checkout Friction Removed', value: '11', context: 'Field and sequence simplifications' }
  ],
  impactInsights: {
    before: ['Users stalled at variant decisions', 'Heatmap dead zones above fold', 'Low scroll depth past trust section'],
    after: ['Clear first-action cues', 'Focused click clusters on CTAs', 'Stronger continuation to checkout'],
    impactMetrics: [
      { label: 'Scroll Depth', value: '+42%' },
      { label: 'Add-to-Cart Click Share', value: '+37%' },
      { label: 'Checkout Progression', value: '+22%' }
    ]
  },
  checklistItems: [
    { item: 'Header proposition clarity pass' },
    { item: 'Sticky CTA visibility tuning' },
    { item: 'Mobile thumb-zone interaction audit' },
    { item: 'Form microcopy confidence upgrades' },
    { item: 'Pixel event consistency validation' },
    { item: 'Image payload and cache policy cleanup' }
  ],
  intelligenceInfra: [
    { title: 'Clarity', description: 'Message hierarchy and offer framing optimized for intent cohorts.' },
    { title: 'Pixel Integration', description: 'Event architecture standardized across ad and analytics stacks.' },
    { title: 'Ads Debugging', description: 'Creative-to-landing mismatch loops fixed with fast QA workflows.' },
    { title: 'Shopify Hygiene', description: 'Theme, app, and script debt managed for stable performance.' }
  ],
  engagementModels: [
    {
      title: 'Trial',
      price: '$2,500 / 14 days',
      description: 'Rapid CRO sprint for one high-impact funnel.',
      features: ['Funnel teardown', 'Test hypothesis stack', 'Priority implementation map'],
      cta: 'Start Trial'
    },
    {
      title: 'Project Based',
      price: '$9,000 - $18,000',
      description: 'End-to-end website transformation with conversion systems.',
      features: ['CRO + design + performance', 'Implementation support', 'Weekly experiment reporting'],
      cta: 'Book Project',
      featured: true
    },
    {
      title: 'Retainer',
      price: '$6,000 / month',
      description: 'Continuous optimization for growth-stage D2C brands.',
      features: ['Rolling A/B program', 'Monthly roadmap', 'Operator-led prioritization'],
      cta: 'Start Retainer'
    }
  ],
  auditFlowCTA: {
    title: 'Audit to Trial in One Operator Sprint',
    subtitle: 'Move from diagnosis to execution with a clear CRO roadmap and immediate experiments.',
    steps: ['Audit', 'Identify', 'Trial'],
    primaryCta: 'Book Growth Audit',
    primaryHref: '#',
    secondaryCta: 'See Full Blueprint',
    secondaryHref: '#'
  }
};
