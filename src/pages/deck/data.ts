import type { CaseStudyData } from '@/pages/deck/types';
import kreoLogo from '@/assets/founderslander/logos/kreo.png';
import naturalsSalonLogo from '@/assets/founderslander/logos/naturals-salon.avif';
import wiselifeLogo from '@/assets/founderslander/logos/wiselife-new.avif';

export const deckData: CaseStudyData = {
  hero: {
    kicker: 'AI-native website growth partner',
    headline: 'Engineered for marketing teams that move fast',
    subheadline: 'Turn paid traffic into profitable revenue with data-led CRO, rapid design execution, and performance optimization.',
    credibilityLine: 'Through Data-Driven CRO, Design and Performance Optimization',
    brands: [
      { name: 'Bombay Shaving Co', logo: '/deck/assets/brand-logos/bombay-shaving-company.png' },
      { name: 'NXTFACE', logo: '/deck/assets/brand-logos/nxtface.png' },
      { name: 'Damensch', logo: '/deck/assets/brand-logos/damensch.png' },
      { name: 'HomeLane', logo: '/deck/assets/brand-logos/homelane.png' },
      { name: 'Conscious Chemist', logo: '/deck/assets/brand-logos/conscious-chemist.png' },
      { name: 'Happi Planet', logo: '/deck/assets/brand-logos/happi-planet.png' },
      { name: 'Bulbul Fashion', logo: '/deck/assets/brand-logos/bulbul-fashion.avif' },
      { name: 'Kreo', logo: kreoLogo },
      { name: 'Naturals Salon', logo: naturalsSalonLogo },
      { name: 'Wiselife', logo: wiselifeLogo }
    ]
  },
  backedByImages: [
    'https://i.postimg.cc/R0Cwxrs1/Sean-Simon-Co-Founder-Blurbs-362-x-453-px-3.jpg',
    'https://i.postimg.cc/zBYT11Hm/Sean-Simon-Co-Founder-Blurbs-362-x-453-px-12.jpg',
    'https://i.postimg.cc/13dQ61sw/Kunal-Shah-10.png',
    'https://i.postimg.cc/XJ1ZyLq3/Sean-Simon-Co-Founder-Blurbs-4.jpg',
    'https://i.postimg.cc/CMNk9XFv/Sean-Simon-Co-Founder-Blurbs-362-x-453-px-13.jpg',
    'https://i.postimg.cc/J0hBBqw2/Sean-Simon-Co-Founder-Blurbs-362-x-453-px-18.jpg',
    'https://i.postimg.cc/rsqXc8NX/Kunal-Shah-13.png',
    'https://i.postimg.cc/3wDHFfx6/Kunal-Shah-11.png',
    'https://i.postimg.cc/3N9MxPty/Kunal-Shah-12.png',
    'https://i.postimg.cc/fLcn63Xf/Kunal-Shah-14.png',
    'https://i.postimg.cc/k43P1NV5/Kunal-Shah-9.png'
  ],
  offerings: [
    {
      title: 'Conversion Rate Optimization (CRO)',
      problem: 'Paid traffic lands on pages that are not optimized for conversion, causing revenue leakage across the funnel.',
      whatWeDo: 'Audit user behavior, identify high-impact friction points, and run continuous CRO experiments across PDP, cart, and checkout.',
      impact: 'Higher visitor-to-cart and cart-to-purchase conversion with measurable ROI from existing traffic'
    },
    {
      title: 'Rapid Website & Feature Development',
      problem: 'Campaign momentum breaks when landing pages take weeks to launch.',
      whatWeDo: 'Ship CRO-ready landing pages, modules, and growth features in high-frequency release cycles.',
      impact: 'New campaign-ready page live within 24 hours'
    },
    {
      title: 'Performance Optimization & End-to-End Website Management',
      problem: 'Slow pages, technical debt, and fragmented ownership delay execution and reduce conversion performance.',
      whatWeDo: 'Continuously optimize Core Web Vitals, manage design-dev releases, and handle day-to-day website execution as an accountable external growth pod.',
      impact: 'Faster website performance and in-house execution speed without in-house team overhead'
    },
    {
      title: 'Ad-to-Landing Personalization at Scale',
      problem: 'Generic landing pages fail to match ad intent and lower ROI.',
      whatWeDo: 'Map ad clusters to intent-specific landing experiences with message and offer alignment.',
      impact: 'Higher relevance and stronger visitor-to-cart conversion'
    }
  ],
  workSteps: [
    {
      step: '01',
      title: 'Audit the Funnel',
      description: 'Track behavior, identify conversion leakage, and map drop-off points across PDP and checkout.'
    },
    {
      step: '02',
      title: 'Prioritize Levers',
      description: 'Convert observations into a ranked execution roadmap based on revenue impact and rollout speed.'
    },
    {
      step: '03',
      title: 'Ship Fast',
      description: 'Launch experiments and design-dev changes in tight sprints with QA and analytics instrumentation.'
    },
    {
      step: '04',
      title: 'Scale Winners',
      description: 'Double down on validated improvements and replicate modules across brand pages and campaigns.'
    }
  ],
  indiaCaseStudies: [
    {
      brand: 'Bombay Shaving Company',
      category: 'Personal Care',
      title: 'How a Colgate portfolio brand achieved 1.5X conversion in 30 days',
      challenge: 'Rich ad traffic was landing on static PDPs with weak experience continuity.',
      solution: 'Launched immersive video-led product storytelling and parallax detail modules.',
      outcome: 'Shopping flow felt native to ad discovery behavior and improved purchase confidence.',
      videoSrc: '/deck/videos/bombay-shaving-company-showcase.mp4',
      metrics: [
        { value: '1.5X', label: 'Conversion Rate', trend: 'up' },
        { value: '50%', label: 'Add-to-Cart Lift', trend: 'up' },
        { value: '27%', label: 'Session Time Lift', trend: 'up' }
      ]
    },
    {
      brand: 'Gataca',
      category: 'Wellness',
      title: 'How Gataca increased AOV by 225% with conversion-focused ecommerce execution',
      challenge: 'Traffic quality was strong but basket size and checkout economics were weak.',
      solution: 'Rebuilt conversion architecture with bundles, cross-sell intelligence, and checkout optimization.',
      outcome: 'Average order value and transaction quality improved consistently.',
      videoSrc: '/deck/videos/gataca-showcase.mp4',
      metrics: [
        { value: '225%', label: 'AOV Growth', trend: 'up' },
        { value: '20%', label: 'Sales Growth', trend: 'up' }
      ]
    },
    {
      brand: 'NXTFACE',
      category: 'Skincare',
      title: 'How a $50M company launched CRO-ready landing pages in 1 day',
      challenge: 'Campaign launch speed was blocked by slow design-dev execution cycles.',
      solution: 'Built rapid deployment system for intent-matched, CRO-ready launch pages.',
      outcome: 'Campaign ops moved faster with better conversion readiness from day one.',
      videoSrc: '/deck/videos/nxtface-showcase.mp4',
      metrics: [
        { value: '1 Day', label: 'Page Launch Time', trend: 'neutral' },
        { value: '2x', label: 'Execution Velocity', trend: 'up' }
      ]
    },
    {
      brand: 'Formial Labs',
      category: 'Prescription Skincare',
      title: 'How Formial Labs increased revenue by 17% in 30 days',
      challenge: 'Subscription-first product narrative lacked trust and checkout confidence.',
      solution: 'Rebuilt PDP with subscription-first positioning, testimonials, and trust stack.',
      outcome: 'Higher subscription intent and stronger revenue conversion from paid traffic.',
      videoSrc: '/deck/videos/formial-labs-showcase.mov',
      videoAspect: 'landscape',
      metrics: [
        { value: '17%', label: 'Revenue Lift', trend: 'up' },
        { value: '10%', label: 'Conversion Lift', trend: 'up' },
        { value: '20%', label: 'Bounce Drop', trend: 'down' }
      ]
    },
    {
      brand: 'Damensch',
      category: 'Apparel',
      title: 'How Damensch increased conversions by 179% with Troopod modules',
      challenge: 'High traffic sessions were not translating into add-to-cart and purchase intent.',
      solution: 'Deployed feed, proof, and cart optimization stack for commerce acceleration.',
      outcome: 'Sharper catalog journeys and checkout confidence improved conversion efficiency.',
      videoSrc: '/deck/videos/damensch-showcase.mp4',
      metrics: [
        { value: '179%', label: 'Conversion Lift', trend: 'up' },
        { value: '80%', label: 'ATC Lift', trend: 'up' }
      ]
    },
    {
      brand: 'HomeLane',
      category: 'Interiors',
      title: 'How HomeLane increased visitor-to-lead conversion by 13.5%',
      challenge: 'Discovery traffic was browsing but not converting into qualified leads.',
      solution: 'Refined discovery journey, visual engagement modules, and lead intent flow.',
      outcome: 'More users progressed from browsing to consultation intent.',
      videoSrc: '/deck/videos/homelane-showcase.mp4',
      metrics: [
        { value: '13.5%', label: 'Lead Conversion Lift', trend: 'up' },
        { value: '27%', label: 'Session Time Lift', trend: 'up' }
      ]
    },
    {
      brand: 'Happi Planet',
      category: 'Home Care',
      title: 'How Happi Planet shipped a high impact product page in hours',
      challenge: 'Campaign traffic needed a dedicated landing experience, but development timelines were too slow.',
      solution: 'Built and launched a campaign-first product page with mobile-first UX, stronger hierarchy, and optimized frontend performance.',
      outcome: 'Landing page went live the same day and improved campaign engagement quality.',
      videoSrc: '/videos/case-study-4-showcase.mov',
      metrics: [
        { value: '30%', label: 'Bounce Rate Drop', trend: 'down' },
        { value: '63%', label: 'Session Time Lift', trend: 'up' }
      ]
    },
    {
      brand: 'Bulbul Fashion',
      category: 'Apparel',
      title: 'How Bulbul Fashion reduced bounce by 20% through CRO-led UX optimization',
      challenge: 'Healthy traffic was dropping early due to weak visual hierarchy and unclear product journeys.',
      solution: 'Ran behavior audit and rebuilt key UX layers with better structure, faster loading, and stronger CTA flow.',
      outcome: 'Users explored more products and dropped less due to a clearer conversion-focused experience.',
      videoSrc: '/videos/Bulbul.mp4',
      videoAspect: 'landscape',
      metrics: [
        { value: '20%', label: 'Bounce Rate Drop', trend: 'down' },
        { value: '25%', label: 'Time on Site Lift', trend: 'up' }
      ]
    },
    {
      brand: 'Nabhisutra',
      category: 'Ayurvedic Wellness',
      title: 'How Nabhisutra accelerated website execution through centralized ownership',
      challenge: 'Multiple vendors created delays, inconsistent execution, and limited optimization velocity.',
      solution: 'Centralized website management, sale-period rollouts, and rapid landing page refinements with dedicated execution support.',
      outcome: 'Website operations became faster, cleaner, and consistently conversion-ready.',
      videoSrc: '/videos/Nabhisutra.mp4',
      metrics: [
        { value: '3X', label: 'Execution Speed', trend: 'up' }
      ]
    },
    {
      brand: 'Conscious Chemist',
      category: 'Skincare',
      title: 'How Conscious Chemist improved bundle page performance and engagement',
      challenge: 'The BYOB flow had logic friction and performance bottlenecks that hurt conversion intent.',
      solution: 'Rebuilt bundle architecture, optimized dynamic pricing and variant handling, and refined UX for faster, clearer bundle creation.',
      outcome: 'Bundle experience became smoother with lower bounce and better engagement quality.',
      videoSrc: '/videos/conscious chemist.mp4',
      videoAspect: 'landscape',
      metrics: [
        { value: '27%', label: 'Bounce Rate Drop', trend: 'down' }
      ]
    }
  ],
  galleryImages: [
    '/deck/assets/branding/beforeafter1.jpeg',
    '/deck/assets/branding/beforeafter2.jpeg',
    '/deck/assets/branding/beforeafter3.jpeg'
  ],
  commercials: [
    {
      title: 'Trial',
      pricing: '₹32,000 / month + GST (3 months)',
      description: 'Structured starter engagement to stabilize core funnel performance before scale.',
      points: [
        '1 performance optimization cycle per month',
        'CRO website management and execution support',
        '1 A/B test per month with reporting'
      ]
    },
    {
      title: 'Retainer',
      pricing: '₹25,000 / month + GST (6 or 12 months)',
      description: 'Long-term optimization program for compounding conversion and performance gains.',
      points: [
        'Complete website performance optimization every 1.5 months',
        'Ongoing CRO + website management',
        '2-3 A/B tests per month'
      ],
      highlighted: true
    },
    {
      title: 'One-Time Project',
      pricing: '₹1,00,000 one-time',
      description: 'Complete Shopify website revamp from strategy to launch, fully done-for-you.',
      points: [
        'End-to-end design to development implementation',
        'Analytics and essential app integrations',
        'Checkout setup, QA, and final deployment'
      ]
    }
  ],
  closure: {
    headline: 'Ready to Build Your Next Conversion Story?',
    subheadline: 'Personalized, solution-centric website growth framework trusted by 100+ D2C brands for faster GTM and stronger conversion outcomes.'
  }
};
