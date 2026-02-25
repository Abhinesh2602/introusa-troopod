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
import ajayPhoto from "@/assets/team/ajay.jpg";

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
      position: "",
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
      position: "",
      photo: soumyaphoto,
      companyLogo: happilogo,
    },
  },
  {
    title: "How Gataca boosted AOV by 225% and grew sales by 20% with conversion-focused ecommerce execution",
    aboutBrand: {
      text: "{Gataca} is an Indian D2C beauty and personal care supplements brand offering research-backed performance, wellness, and longevity products designed to boost energy, endurance, and overall health.",
      link: { label: "Gataca", url: "https://www.gataca.in/" },
    },
    problem:
      "Although traffic was strong, Gataca's ecommerce experience wasn't converting optimally. Average order values were low, and sales growth was limited due to unclear product journeys and under-optimized checkout and upsell flows.",
    solution:
      "Troopod took over Gataca's tech stack and CRO strategy, improving site performance, restructuring product pages, implementing intelligent cross-sell/upsell funnels, and optimizing purchase experiences.",
    showcase: {
      type: "video" as const,
      src: "/videos/Gataca.mp4",
      title: "Landing Page Showcase",
      position: "right" as const,
      aspectRatio: "9/16" as const,
    },
    outcome: "Average order value increased dramatically, and sales grew steadily, reflecting better customer engagement and higher transaction value.",
    metrics: [
      { value: "225%", label: "AOV Increase" },
      { value: "20%", label: "Total Sales Increase" },
    ],
    testimonial: "\"Working with Troopod has been a highly positive experience for our team. Their end-to-end management approach, combined with well-planned and thoughtfully executed CRO initiatives, has led to measurable improvements in user engagement and overall conversion rates. The team is reliable, responsive, and solutions-oriented. We appreciate their structured approach and ongoing commitment to delivering tangible business impact.\"",
    testimonialAuthor: {
      name: "Aditya",
      position: "Founder, Gataca",
      photo: adityaPhoto,
      companyLogo: gatacaLogo,
    },
  },
  {
    title: "How Bulbul Fashion reduced bounce rate by 20% and increased time on site by 25% through CRO-led UX optimization",
    aboutBrand: {
      text: "Bulbul Fashion is an Indian D2C fashion brand offering trend-driven apparel at accessible price points, with strong traffic coming from performance marketing.",
    },
    problem:
      "Despite healthy traffic, Bulbul Fashion faced a high bounce rate and low average time on site, especially on key landing pages and PDPs. Users were dropping off before exploring the collection.",
    solution:
      "Troopod conducted a UX and behavior audit to identify friction points. We optimized the above-the-fold experience, improved visual hierarchy, refined product storytelling, added clearer CTAs, and reduced page load friction. Content was aligned better with user intent to encourage deeper browsing.",
    showcase: {
      type: "video" as const,
      src: "/videos/Bulbul.mp4",
      title: "Product Page Showcase",
    },
    outcome: "User engagement improved as visitors explored more products longer.\nImproved page performance reduced early drop-offs and strengthened sessions.",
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
    title: "How Damensch increased conversion by 179% and boosted add-to-cart rate by 80% with full-funnel CRO execution",
    aboutBrand: {
      text: "Damensch is a leading Indian D2C men's apparel brand known for premium essentials, comfort-first designs, and strong brand recall in the urban fashion segment.",
    },
    problem:
      "Despite high traffic and brand awareness, Damensch faced gaps in conversion efficiency. Users were browsing but not adding products to cart or completing purchases at the desired rate.",
    solution:
      "Troopod took charge of tech optimization and CRO. We improved site speed, refined PDP layouts, clarified value propositions, strengthened size and fit communication, optimized CTAs, and reduced friction across the add-to-cart and checkout journey.",
    showcase: {
      type: "video" as const,
      src: "/videos/Damensch.mp4",
      title: "Landing Page Showcase",
      position: "right" as const,
      aspectRatio: "9/16" as const,
    },
    outcome: "Conversion rate improved significantly through optimized purchase journeys.\nAdd to cart actions increased due to clearer product presentation.",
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
    title: "How HomeLane improved visitor-to-lead conversion by 13.5% with CRO-led journey optimization",
    aboutBrand: {
      text: "HomeLane is a leading Indian home interiors and modular solutions brand offering design-to-execution services for urban homeowners.",
    },
    problem:
      "Although HomeLane generated strong website traffic, visitor-to-lead conversion was lower than expected. Users were browsing but not engaging deeply enough to submit inquiries or request consultations.",
    solution:
      "Troopod led HomeLane's tech and CRO optimization. We improved site performance, restructured key landing pages, simplified navigation, strengthened content clarity, and placed high-intent lead CTAs at critical decision points.",
    showcase: {
      type: "video" as const,
      src: "/videos/Hoemlane.mp4",
      title: "Landing Page Showcase",
      position: "right" as const,
      aspectRatio: "9/16" as const,
    },
    outcome: "Visitor-to-lead conversion increased through clearer journeys and stronger CTAs.\nAverage session time increased due to improved content engagement.",
    metrics: [
      { value: "13.5%", label: "Visitor-to-Lead Increase" },
      { value: "27%", label: "Session Time Increase" },
    ],
    testimonial: "\"We first partnered with Troopod to optimize the visitor to lead journey for our sister brand, Downup. Through a focused 50/50 A/B test, we saw a remarkable 13.5 percent increase in conversion rates. Encouraged by these results, we are now expanding our partnership to our primary brand HomeLane and excited to see the broader impact Troopod will deliver at scale.\"",
    testimonialAuthor: {
      name: "Ajay Maheska",
      position: "Marketing Director",
      photo: ajayPhoto,
      companyLogo: homelaneLogo,
    },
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
            <div className="flex flex-col items-center gap-1 py-20 md:py-28">
              <img src={troopodLogo} alt="Troopod" className="h-20 md:h-28" />
              <p className="text-lg md:text-xl font-medium bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(90deg, hsl(0 0% 95%) 0%, hsl(262 83% 58%) 100%)' }}>
                AI-native website growth partner
              </p>
            </div>
            <p className="text-muted-foreground text-lg md:text-xl lg:text-2xl">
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
