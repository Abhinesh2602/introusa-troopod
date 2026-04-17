import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import CaseStudyCard from "@/components/CaseStudyCard";
import troopodLogo from "@/assets/troopod-logo.png";
import avantikaPhoto from "@/assets/team/avantika.jpeg";
import nxtfaceLogo from "@/assets/brands/nxtface.png";
import soumyaphoto from "@/assets/team/soumya.jpeg";
import happilogo from "@/assets/team/happi logo.avif";
import adityaPhoto from "@/assets/team/aditya.png";
import gatacaLogo from "@/assets/founderslander/logos/gataca.avif";
import murtuzaPhoto from "@/assets/team/murtuza.png";
import bulbulLogo from "@/assets/founderslander/logos/Bulbul.avif";
import anuragPhoto from "@/assets/team/anurag.jpg";
import damenschLogo from "@/assets/brands/damensch.webp";
import homelaneLogo from "@/assets/brands/homelane.webp";
import swatiPhoto from "@/assets/team/swati.jpg";
import nabhisutraLogo from "@/assets/brands/nabisutra.jpg";

const caseStudies = [
  {
    title: "How a fast-growing prescription skincare brand increased revenue by 17% in 30 days",
    aboutBrand: {
      text: "{Formial Labs} is a doctor-led, personalized prescription skincare brand founded in 2024",
      link: { label: "Formial Labs", url: "https://formial.in/products/recurring-customer-2b" },
    },
    problem:
      "The brand wanted to increase revenue while driving stronger adoption of its 2-month subscription model. The product page was not clearly prioritizing subscription purchases, and users lacked enough trust and clarity to commit confidently",
    solution:
      "Troopod with the help of its dev agent redesigned the product page with a subscription-first strategy\n\nKey optimizations included:\n1. Positioning the 2-month subscription model as the primary and recommended option\n2. Adding trust badges, reviews, and credibility markers\n3. Introducing customer testimonials with before & after imagery\n4. Streamlining the form and checkout flow to reduce friction\n\nThe product page was rebuilt to guide users more clearly toward subscription purchase decisions",
    showcase: {
      type: "video" as const,
      src: "/videos/case-study-3-showcase.mov",
      poster: "/videos/case-study-3-showcase.jpg",
      title: "Product Page Showcase",
    },
    outcome: "Significant improvements across key metrics within 30 days",
    metrics: [
      { value: "20%", label: "Bounce Rate", arrowDown: true },
      { value: "10%", label: "Conversion Rate" },
      { value: "17%", label: "Revenue Increase" },
    ],
  },
  {
    title: "How a Colgate portfolio personal care brand achieved 1.5X conversion in 30 days",
    aboutBrand: {
      text: "{Bombay Shaving Company} is a $100M personal care brand in the men's grooming category",
      link: { label: "Bombay Shaving Company", url: "https://www.bombayshavingcompany.com/products/full-body-trimmer-spl-edition" },
    },
    problem:
      "Users were coming from rich video experiences, but landing on static product pages. The transition felt disconnected",
    solution:
      "Troopod identified a clear intent gap: users were discovering the product through immersive Instagram videos, but the landing page offered no similar visual experience\n\nTo bridge this gap, Troopod:\n1. Launched a shoppable video feed to mirror the ad experience on the page\n2. Introduced a scroll-triggered parallax experience that dynamically revealed product dimensions and details\n\nThe page experience now matched the way users were discovering the product",
    outcome: "The enhanced experience delivered a 1.5X increase in conversion rate within 30 days",
    metrics: [
      { value: "27%", label: "Session Time" },
      { value: "50%", label: "Add-to-Cart Rate" },
      { value: "1.5X", label: "Conversion Rate" },
    ],
    showcase: {
      type: "video" as const,
      src: "/videos/case-study-1-showcase.mp4",
      poster: "/videos/case-study-1-showcase.jpg",
      title: "Landing Page Showcase",
      position: "right" as const,
      aspectRatio: "9/16" as const,
    },
  },
  {
    title: "How a $50M traditional company launches CRO-ready landing pages in 1 day",
    aboutBrand: {
      text: "{NXTFACE} is a DTC skincare brand launched by Naturals Salon & Spa, a leading salon chain in India",
      link: { label: "NXTFACE", url: "https://nxtface.com/collections/face-serums/products/nxtface-3x-sph-spf-50-pa-30ml?variant=42850839199809" },
    },
    problem:
      "The brand needed to launch CRO-optimized landing pages quickly to support ongoing marketing campaigns\n\nInternal processes and development timelines were slowing down execution",
    solution:
      "Troopod combines strategic consulting with its website development agent to build CRO-ready landing pages from scratch within a day\n\nThe agent intelligently edits and develops UI, UX, content, and features based on real performance data and past CRO learnings ensuring every change is grounded in what has historically driven conversion uplift\n\nEach page is structured for clarity, speed, and conversion without compromising site performance",
    showcase: {
      type: "video" as const,
      src: "/videos/case-study-2-showcase.mp4",
      poster: "/videos/case-study-2-showcase.jpg",
      title: "Landing Page Showcase",
      position: "right" as const,
      aspectRatio: "9/16" as const,
    },
    outcome: "1. Landing pages now launch within 1 day\n2. Faster campaign execution",
    metrics: [
      { value: "1 Day", label: "Time to Launch", hideArrow: true },
    ],
    testimonial: "\"Troopod built our entire website from scratch and transformed our product pages into high-converting sales pages incredibly fast without compromising site speed. Truly professional, proactive, and results-driven\"",
    testimonialAuthor: {
      name: "Avantika Chaudhary",
      position: "DTC Head, 100Days",
      photo: avantikaPhoto,
      companyLogo: nxtfaceLogo,
    },
  },
  {
    title: "How a $200K per month DTC brand shipped a high impact product page in hours",
    aboutBrand: {
      text: "{HAPPI PLANET} is a fast growing DTC home care brand building eco friendly, plant based cleaning products for modern Indian homes.",
      link: { label: "HAPPI PLANET", url: "https://www.happi-planet.com/products/tap-cleaner-lime-scale-remover" },
    },
    problem:
      "The founder needed a dedicated product landing page built fast to support ongoing performance campaigns. Their existing product structure was not built for campaign specific traffic. Development timelines were slow and internal bandwidth was limited. Speed and execution were the priority.",
    solution:
      "Troopod deployed its in house development agent to design and build a complete product landing page within a few hours.\n\nThe team handled the complete page structure from scratch including a clean and scalable frontend build, an optimized mobile first layout, smart content hierarchy, fast loading performance, and seamless integration with the existing stack.\n\nThe page was developed, tested and pushed live the same day.",
    showcase: {
      type: "video" as const,
      src: "/videos/case-study-4-showcase.mov",
      poster: "/videos/case-study-4-showcase.jpg",
      title: "Landing Page Showcase",
      position: "right" as const,
      aspectRatio: "9/16" as const,
    },
    outcome: "1. Product landing page built and deployed in a few hours \n2. Improved engagement across campaign traffic",
    metrics: [
      { value: "30%", label: "Bounce Rate", arrowDown: true },
      { value: "63%", label: "Session Time" }
    ],
    testimonial: "\"I can confidently say working with Troopod is a great experience. They manage our website end to end, handle content updates, build high converting landing pages, and help us improve our CRO. Their team is responsive, reliable, and always available for support. We are very happy with the results and highly recommend them.\"",
    testimonialAuthor: {
      name: "Soumya Sahoo",
      position: "EIR, Happi Planet",
      photo: soumyaphoto,
      companyLogo: happilogo,
    },
  },
  {
    title: "How a VC-backed brand Gataca increased AOV by 225% through conversion-focused ecommerce execution",
    aboutBrand: {
      text: "{Gataca} is a venture-backed DTC wellness and performance supplements brand delivering science-backed formulations designed to enhance energy, endurance, recovery, and long-term health optimization.",
      link: { label: "Gataca", url: "https://www.gataca.in/" },
    },
    problem:
      "Although traffic was strong, Gataca's ecommerce experience wasn't converting optimally. Average order values were low, and sales growth was limited due to unclear product journeys and under-optimized checkout and upsell flows.",
    solution:
      "Troopod activated its Performance Agent and TrooCRO intelligence agent to rebuild Gataca's tech and conversion infrastructure, improve site speed, embed AI-driven cross-sell intelligence with human oversight, and increase AOV through strategic pack-size and bundling optimization within the first 1.5 fold.",
    showcase: {
      type: "video" as const,
      src: "/videos/Gataca.mp4",
      poster: "/videos/Gataca.jpg",
      title: "Landing Page Showcase",
      position: "right" as const,
      aspectRatio: "9/16" as const,
    },
    outcome: "Average order value increased dramatically, and sales grew steadily, reflecting better customer engagement and higher transaction value.",
    metrics: [
      { value: "225%", label: "AOV Increase" },
      { value: "20%", label: "Total Sales Increase" },
    ],
    testimonial: "\"Working with Troopod has been a highly positive experience. Their structured CRO execution and end-to-end ownership delivered clear improvements in engagement and conversion performance.\"",
    testimonialAuthor: {
      name: "Aditya",
      position: "Founder, Gataca",
      photo: adityaPhoto,
      companyLogo: gatacaLogo,
    },
  },
  {
    title: "How a modern fusion apparel brand reduced bounce rate by 20% through CRO-Led UX optimization",
    aboutBrand: {
      text: "{Bulbul Fashion} is an Indian DTC fashion brand offering trend-driven apparel at accessible price points, with strong traffic coming from performance marketing.",
      link: { label: "Bulbul Fashion", url: "https://bulbulfashions.com/" },
    },
    problem:
      "Despite healthy traffic, Bulbul Fashion faced a high bounce rate and low average time on site, especially on key landing pages and PDPs. Users were dropping off before exploring the collection.",
    solution:
      "Troopod conducted a deep UX and behavior audit to identify friction points across the journey. Our development agents then rebuilt key experience layers while the CRO intelligence agent ran structured experimentation to optimize the above-the-fold section, refine visual hierarchy, strengthen product storytelling, sharpen CTAs, and reduce performance bottlenecks to deliver a high-converting landing experience.",
    showcase: {
      type: "video" as const,
      src: "/videos/Bulbul.mp4",
      poster: "/videos/Bulbul.jpg",
      title: "Product Page Showcase",
    },
    outcome: "Users stayed longer, explored more products, and dropped off less due to a faster, clearer, and more conversion-focused experience.",
    metrics: [
      { value: "20%", label: "Bounce Rate", arrowDown: true },
      { value: "25%", label: "Average Time on Site" },
    ],
    testimonial: "\"Troopod transformed Bulbul Fashion's website end-to-end. From deep tech consultation and performance optimization to CRO, their team identified and fixed critical friction points across the funnel. They improved site speed, usability, and overall user experience, which directly boosted engagement, reduced drop-offs, and made the website far more conversion-focused.\"",
    testimonialAuthor: {
      name: "Murtuza",
      position: "Founder, Bulbul Fashion",
      photo: murtuzaPhoto,
      companyLogo: bulbulLogo,
    },
  },
  {
    title: "How a $75M brand Damensch increased conversions by 179% through conversion-focussed troopod modules",
    aboutBrand: {
      text: "{Damensch} is a leading DTC men's apparel brand known for premium essentials, comfort-first designs, and strong brand recall in the urban fashion segment.",
      link: { label: "Damensch", url: "https://www.damensch.com/" },
    },
    problem:
      "Despite high traffic and brand awareness, Damensch faced gaps in conversion efficiency. Users were browsing but not adding products to cart or completing purchases at the desired rate.",
    solution:
      "Troopod revamped Damensch's catalog experience and deployed its conversion stack including TrooFeed for video commerce, TrooReview for marketplace-backed social proof, and TrooCart for dynamic checkout optimization, driving stronger buying intent and higher conversions.",
    showcase: {
      type: "video" as const,
      src: "/videos/Damensch.mp4",
      poster: "/videos/Damensch.jpg",
      title: "Landing Page Showcase",
      position: "right" as const,
      aspectRatio: "9/16" as const,
    },
    outcome: "Conversions and add-to-cart actions increased significantly through a stronger catalog, review and cart experience.",
    metrics: [
      { value: "179%", label: "Conversion Rate Increase" },
      { value: "80%", label: "Add-to-Cart Rate Increase" },
    ],
    testimonial: "\"After evaluating various options in the market and even considering in-house development, choosing Troopod was an obvious choice. Their robust technology and proven expertise in owning and driving tangible results end-to-end truly set them apart. I would strongly recommend Troopod to any brand looking to grow.\"",
    testimonialAuthor: {
      name: "Anurag Sahoo",
      position: "Founder, Damensch",
      photo: anuragPhoto,
      companyLogo: damenschLogo,
      companyLogoWhiteBg: true,
    },
  },
  {
    title: "How a $400M leading Furniture brand increased visitor-to-lead conversion by 13.5%",
    aboutBrand: {
      text: "{HomeLane} is a leading home interiors and modular solutions brand offering design-to-execution services for urban homeowners.",
      link: { label: "HomeLane", url: "https://www.homelane.com/" },
    },
    problem:
      "Although HomeLane generated strong website traffic, visitor-to-lead conversion was lower than expected. Users were browsing but not engaging deeply enough to submit inquiries or request consultations.",
    solution:
      "Troopod transformed HomeLane’s discovery journey using TrooFeed for immersive visual engagement and TrooCatalogue to optimize structure and decision flow, reducing friction and driving stronger visitor-to-lead conversions.",
    showcase: {
      type: "video" as const,
      src: "/videos/Hoemlane.mp4",
      poster: "/videos/Hoemlane.jpg",
      title: "Landing Page Showcase",
      position: "right" as const,
      aspectRatio: "9/16" as const,
    },
    outcome: "Visitor-to-lead conversions improved and session duration increased through clearer journeys, stronger CTAs, and more engaging content experiences.",
    metrics: [
      { value: "13.5%", label: "Visitor-to-Lead Increase" },
      { value: "27%", label: "Session Time Increase" },
    ],
    testimonial: "\"We first partnered with Troopod to optimize the visitor-to-lead journey for our sister brand, Doowup. Through a focused 50/50 A/B test, we saw a remarkable 13.5% increase in conversion rates. Encouraged by these results, we're now expanding our partnership to our Primary brand, Homelane, and are excited to see the broader impact Troopod will deliver at scale.\"",
    testimonialAuthor: {
      name: "Marketing Team",
      position: "HomeLane",
      companyLogo: homelaneLogo,
    },
  },
  {
    title: "How Shark Tank brand Nabhisutra accelerated website execution through centralized ownership",
    aboutBrand: {
      text: "{Nabhisutra} is a Shark Tank-featured Ayurvedic wellness brand reviving traditional navel oiling remedies for modern consumers, blending ancient formulations with a digital-first, DTC approach.",
      link: { label: "Nabhisutra", url: "https://nabhisutra.com/" },
    },
    problem:
      "Despite strong post-Shark Tank momentum, Nabhisutra struggled with fragmented website management across multiple vendors, leading to slow updates, inconsistent execution, and limited performance optimization.",
    solution:
      "Troopod centralized ongoing website management, handling banner and offer rollouts, Shopify app consultation and setup, and rapid landing page refinements during sale periods. Troopod's development agents ensured faster execution cycles, cleaner implementation, and seamless coordination across updates to keep the site conversion-ready consistently.",
    showcase: {
      type: "video" as const,
      src: "/videos/Nabhisutra.mp4",
      poster: "/videos/Nabhisutra.jpg",
      title: "Landing Page Showcase",
      position: "right" as const,
      aspectRatio: "9/16" as const,
    },
    outcome:
      "Website execution became centralized, faster, and more reliable, enabling smoother updates and better sale-readiness across campaigns.",
    metrics: [
      { value: "3X", label: "Faster Execution", hideArrow: true },
    ],
    testimonial:
      "\"Troopod took complete ownership of Nabhisutra's website from speed and backend stability to smooth updates and ongoing management. Their proactive approach has made the site faster, more reliable, and easier to scale, while letting us focus on the business instead of tech issues.\"",
    testimonialAuthor: {
      name: "Swati",
      position: "Founder, Nabhisutra",
      photo: swatiPhoto,
      companyLogo: nabhisutraLogo,
      companyLogoWhiteBg: true,
    },
  },
  {
    title: "How a VC-backed brand Conscious Chemist streamlined website management through centralized tech and CRO execution",
    aboutBrand: {
      text: "{Conscious Chemist} is a VC-backed, science-driven skincare brand focused on clean, performance-led formulations. The brand blends clinically researched ingredients with transparent positioning to deliver targeted skincare solutions through a strong DTC-first approach.",
      link: { label: "Conscious Chemist", url: "https://consciouschemist.com/" },
    },
    problem:
      "As a fast-scaling DTC brand, Conscious Chemist required stronger technical stability and structured experimentation to support high-traffic campaigns. Their BYOB (Build Your Own Bundle) page faced performance bottlenecks, logic inconsistencies, and limited optimization, impacting bundle conversions and user experience.",
    solution:
      "Troopod took ownership of the BYOB page end-to-end, rebuilding the bundle architecture to ensure cleaner logic, faster load performance, and seamless product selection. Troopod's development agents optimized the codebase, stabilized dynamic pricing calculations, and removed friction in variant selection and cart syncing. We also refined the UI flow to make bundle creation more intuitive, ensuring clearer value communication and a smoother path to checkout.",
    showcase: {
      type: "video" as const,
      src: "/videos/conscious chemist.mp4",
      poster: "/videos/conscious chemist.jpg",
      title: "Landing Page Showcase",
    },
    outcome:
      "The optimized BYOB experience led to a 27% reduction in bounce rate, improved bundle engagement, and created a smoother, higher-intent conversion journey.",
    metrics: [
      { value: "27%", label: "Bounce Rate", arrowDown: true },
    ],
  },
];

const CaseStudies = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.querySelector(hash);
      if (el) {
        el.scrollIntoView({ behavior: "instant" });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main className="pt-16">
        <section className="section-padding text-center">
          <div className="max-w-6xl mx-auto flex flex-col items-center w-full">
            <div className="flex flex-col items-center gap-1 py-10 sm:py-14 md:py-28">
              <img src={troopodLogo} alt="Troopod" className="h-14 sm:h-16 md:h-28" />
              <p className="text-base sm:text-lg md:text-xl font-medium bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(90deg, hsl(0 0% 95%) 0%, hsl(262 83% 58%) 100%)' }}>
                AI-native website growth partner
              </p>
            </div>
            <p className="text-muted-foreground text-base sm:text-lg md:text-xl lg:text-2xl">
              TrooCase Studies
            </p>
          </div>
        </section>

        <hr className="border-border max-w-6xl mx-auto" />

        <section className="section-padding">
          <div className="max-w-6xl mx-auto space-y-12 md:space-y-16">
            {caseStudies.map((cs, index) => (
              <div key={index} id={`case-study-${index + 1}`}>
                {index > 0 && <hr className="border-border mb-12 md:mb-16" />}
                <CaseStudyCard
                  index={index}
                  title={cs.title}
                  aboutBrand={cs.aboutBrand}
                  problem={cs.problem}
                  solution={cs.solution}
                  showcase={cs.showcase}
                  outcome={cs.outcome}
                  metrics={cs.metrics}
                  testimonial={cs.testimonial}
                  testimonialAuthor={cs.testimonialAuthor}
                />
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default CaseStudies;
