import { ArrowRight, Check, ChevronDown } from "lucide-react";
import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import "./founderslander.css";
import "./founder-logos-landing.css";

import troopodLogo from "@/assets/troopod-logo.png";
import { DeckCaseStudiesCarousel } from "@/pages/deck/components/CaseStudiesCarousel";
import { deckData } from "@/pages/deck/data";
import logoBombay from "@/assets/founderslander/logos/bombay-shaving-co.png";
import logoDamensch from "@/assets/founderslander/logos/damensch-new.png";
import logoHomelane from "@/assets/founderslander/logos/homelane.png";
import logoNaturals from "@/assets/founderslander/logos/naturals-salon.avif";
import logoConscious from "@/assets/founderslander/logos/conscious-chemist.png";
import logoHappi from "@/assets/founderslander/logos/happi-planet.png";
import logoWiselife from "@/assets/founderslander/logos/wiselife-new.avif";
import logoKreo from "@/assets/founderslander/logos/kreo.png";

const trustLogos = [
  { name: "Bombay Shaving Co", src: "/deck/assets/brand-logos/bombay-shaving-company.png" },
  { name: "NXTFACE", src: "/deck/assets/brand-logos/nxtface.png" },
  { name: "Damensch", src: "/deck/assets/brand-logos/damensch.png" },
  { name: "HomeLane", src: "/deck/assets/brand-logos/homelane.png" },
  { name: "Conscious Chemist", src: "/deck/assets/brand-logos/conscious-chemist.png" },
  { name: "Happi Planet", src: "/deck/assets/brand-logos/happi-planet.png" },
  { name: "Bulbul Fashion", src: "/deck/assets/brand-logos/bulbul-fashion.avif" },
  { name: "Kreo", src: logoKreo },
  { name: "Naturals Salon", src: logoNaturals },
  { name: "Wiselife", src: logoWiselife },
];

const marqueeTrustLogos = [...trustLogos, ...trustLogos, ...trustLogos];

const painPoints = [
  {
    title: "ROAS drops every time you scale",
    description: "More budget, same or worse returns. Every extra rupee feels like burning cash.",
  },
  {
    title: "Dev bottlenecks kill every campaign",
    description: "Creative brief ready. Landing page stuck in a 10-day dev sprint queue.",
  },
  {
    title: "Ad tests outpace page tests 15:1",
    description: "Testing 15 creatives a week. The landing page has not changed since Q1.",
  },
  {
    title: "CAC rising with no clear lever",
    description: "Reporting higher CAC every month. No one owns the post-click problem.",
  },
  {
    title: "CVR flatlined at the same number",
    description: "New angles, new offers, same result. The page is not working for your ads.",
  },
];

const services = [
  {
    icon: "01",
    title: "Drop-off Analysis",
    description:
      "Map exactly where visitors exit by section, device, and ad source so the highest-impact fixes are obvious.",
  },
  {
    icon: "02",
    title: "Product Page Optimisation",
    description:
      "CRO audits, A/B tests, and structured PDP improvements tied directly to revenue instead of vanity metrics.",
  },
  {
    icon: "03",
    title: "Campaign Landing Pages",
    description:
      "Dedicated pages per campaign, live in 24 hours, with the same hook and offer as the ad that brought the click.",
  },
  {
    icon: "04",
    title: "Continuous Optimisation",
    description:
      "Weekly improvement cycles driven by heatmaps, session recordings, and CVR trends so the system compounds over time.",
  },
];

const metrics = [
  { metric: "+17%", label: "Revenue increase in 30 days", detail: "Verified result" },
  { metric: "1.5x", label: "Increase in sales, same traffic", detail: "Average client outcome" },
  { metric: "24h", label: "Campaign pages live, not 10 days", detail: "Guaranteed SLA" },
  { metric: "1 Day", label: "Fastest product page shipped", detail: "No dev queue" },
];

const testimonials = [
  {
    brand: "Bombay Shaving Company",
    initials: "BS",
    role: "Marketing Manager · D2C Personal Care",
    quote:
      "ROAS improved meaningfully within the first 30 days. The speed alone, pages live in 24 hours, completely changed how our performance team operates.",
  },
  {
    brand: "DaMENSCH",
    initials: "DM",
    role: "Performance Lead · Premium Menswear",
    quote:
      "We used to spend 2 weeks in arguments between creative, copy, and dev. Now the page is live before the campaign launches.",
  },
  {
    brand: "Happi Planet",
    initials: "HP",
    role: "Founder · Sustainable D2C",
    quote:
      "The structured weekly optimisation cycle changed things. It is not just one good page, it is a system that made scaling feel reliable.",
  },
];

const whyUs = [
  {
    title: "Speed",
    description: "Campaign landing pages live in 24 hours so the ad schedule never waits on a dev sprint again.",
    comparison: "vs. 7-14 day dev turnaround at most D2C brands",
  },
  {
    title: "Performance",
    description: "Every optimisation is tied directly to ROAS and revenue, not bounce rate or session duration.",
    comparison: "vs. CRO agencies chasing vanity metrics",
  },
  {
    title: "Ownership",
    description: "We own the post-click layer end-to-end with no blame-shifting and no roadmap conflicts.",
    comparison: "vs. shared responsibility that nobody owns",
  },
];

const reviewItems = [
  {
    title: "Identify your post-click leak",
    description: "Exactly where traffic exits by section, device, and ad source.",
  },
  {
    title: "2-3 high-impact opportunities",
    description: "Specific fixes with estimated revenue impact instead of generic best practices.",
  },
  {
    title: "One immediate quick win",
    description: "Something your team can implement this week, even before we work together.",
  },
  {
    title: "45-day execution roadmap",
    description: "Week 1, Week 2, Month 1-2, all prioritised clearly.",
  },
];

const timeline = [
  {
    title: "Onboarding & Audit",
    description: "Post-click gap analysis plus quick wins identified.",
    badge: "Day 1-3",
  },
  {
    title: "First Pages Live",
    description: "Campaign-aligned landing pages deployed.",
    badge: "Day 4-7",
  },
  {
    title: "First Optimisation Cycle",
    description: "Data-driven improvements from heatmaps and CVR.",
    badge: "Week 2",
  },
  {
    title: "Measurable ROAS Impact",
    description: "CVR up, CAC improving, ROAS stable at higher spend.",
    badge: "Day 30-45",
    featured: true,
  },
];

const faqs = [
  {
    question: "Will this break our tracking and pixel attribution?",
    answer:
      "No. We work within your existing Shopify setup. Meta pixels, UTM parameters, and attribution windows stay intact.",
  },
  {
    question: "Is this just another landing page builder or SaaS tool?",
    answer:
      "No. This is a Growth x Execution partnership. Strategy, build, and weekly optimisation stay with us rather than becoming another tool your team manages.",
  },
  {
    question: "How quickly will we see ROAS improvement?",
    answer:
      "Most brands see measurable conversion impact within 30 days and ROAS improvement by day 45, with quick wins often visible in the first week.",
  },
  {
    question: "How much time will this require from our marketing team?",
    answer:
      "Usually one weekly 30-minute sync. The goal is to remove execution drag, not create more coordination overhead.",
  },
  {
    question: "We work with a media agency. Will this conflict?",
    answer:
      "No. They handle traffic. We handle what happens after the click, which usually makes their spend perform better.",
  },
];

const reviewHref = "#review";

type LeadFormData = {
  fullName: string;
  email: string;
  phone: string;
  websiteUrl: string;
  adSpend: string;
};

const initialLeadForm: LeadFormData = {
  fullName: "",
  email: "",
  phone: "",
  websiteUrl: "",
  adSpend: "",
};

const adSpendOptions = [
  "less than 5L",
  "5L-10L",
  "10L-30L",
  "30L-50L",
  "50L-1CR",
  "1Cr+",
];

const delayStyle = (value: number): CSSProperties => ({
  animationDelay: `${value}s`,
});

export default function FounderLogosLanding() {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(0);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState<LeadFormData>(initialLeadForm);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!isFormOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isFormOpen]);

  const openLeadForm = () => {
    setIsFormOpen(true);
  };

  const closeLeadForm = () => {
    if (isSubmitting) return;
    setIsFormOpen(false);
    setFormError("");
  };

  const updateField = (field: keyof LeadFormData, value: string) => {
    if (formError) {
      setFormError("");
    }

    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const submitLead = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormError("");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[+\d][\d\s-]{6,19}$/;

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.websiteUrl.trim() || !formData.adSpend.trim()) {
      setFormError("Please fill all fields.");
      return;
    }
    if (!emailRegex.test(formData.email)) {
      setFormError("Please enter a valid email.");
      return;
    }
    if (!phoneRegex.test(formData.phone)) {
      setFormError("Please enter a valid phone number.");
      return;
    }

    let normalizedWebsite = formData.websiteUrl.trim();
    if (!/^https?:\/\//i.test(normalizedWebsite)) {
      normalizedWebsite = `https://${normalizedWebsite}`;
    }

    try {
      new URL(normalizedWebsite);
    } catch {
      setFormError("Please enter a valid website URL.");
      return;
    }

    const webhookUrl = import.meta.env.VITE_FOUNDERSLANDER_SHEET_WEBHOOK_URL as string | undefined;
    if (!webhookUrl) {
      setFormError("Submission endpoint is not configured.");
      return;
    }

    const payload = {
      ...formData,
      websiteUrl: normalizedWebsite,
      submittedAt: new Date().toISOString(),
      source: "founderpage",
      recipientEmail: "yashkhatri@pushstart.in",
    };

    setIsSubmitting(true);
    try {
      void fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {
        // Intentionally ignored to keep the UX non-blocking.
      });

      window.fbq?.("track", "Lead");
      setFormData(initialLeadForm);
      navigate("/founderslander/thankyou");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="founderslander founder-logos-landing min-h-screen bg-background text-foreground">
      <nav className="fll-nav">
        <a href="/" className="fll-brand" aria-label="Troopod home">
          <img src={troopodLogo} alt="Troopod" className="fll-brand-mark" />
        </a>
        <button type="button" className="fll-nav-btn" onClick={openLeadForm}>
          Get Free ROAS Review
        </button>
      </nav>

      <main>
        <section className="fll-hero">
          <div className="fll-hero-glow" />
          <div className="fll-wrap">
            <div className="fll-badge">
              <span className="fll-badge-dot" />
              For D2C performance marketers spending Rs10L-Rs50L/mo on Meta
            </div>
            <h1 className="fll-h1">
              Running Rs10L-Rs50L/mo on Meta?
              <br />
              Your <span className="fll-strike">ads</span> are not the problem.
            </h1>
            <p className="fll-hero-copy">
              <strong>68-72% of paid traffic bounces</strong> because your landing pages contradict your ads.
              Your dev team cannot keep up. ROAS suffers. We fix what happens after the click in 24 hours.
            </p>
            <div className="fll-hero-actions">
              <button type="button" className="fll-btn" onClick={openLeadForm}>
                Get My 20-Min ROAS Review - Free
                <ArrowRight size={18} />
              </button>
              <div className="fll-trust-row">
                {["No pitch deck", "Pixels stay intact", "Results in 30-45 days"].map((item) => (
                  <span key={item} className="fll-trust-item">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="fll-logo-strip">
          <div className="fll-logo-section-shell">
            <p className="fll-eyebrow fll-eyebrow-center">Trusted by performance-first D2C brands</p>
            <div className="marquee-mask fll-deck-marquee">
              <div className="deck-logo-scroll fll-deck-logo-scroll">
                {marqueeTrustLogos.map((logo, index) => (
                  <div className="fll-deck-logo-card" key={`${logo.name}-${index}`}>
                    <img src={logo.src} alt={logo.name} className="fll-deck-logo-image" loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="fll-section">
          <div className="fll-wrap">
            <p className="fll-eyebrow">If This Sounds Like You</p>
            <h2 className="fll-h2">
              You are scaling spend.
              <br />
              Post-click is standing still.
            </h2>
            <div className="fll-pain-grid">
              <div className="fll-pain-list">
                {painPoints.map((item, index) => (
                  <div className="fll-pain-row fll-fade-up" key={item.title} style={delayStyle(index * 0.08)}>
                    <div className="fll-pain-icon">{String(index + 1).padStart(2, "0")}</div>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="fll-insight-card fll-fade-up" style={delayStyle(0.2)}>
                <p className="fll-eyebrow">The Post-Click Gap</p>
                <div className="fll-big-stat">
                  <span>68</span>-72%
                </div>
                <p>
                  of paid traffic bounces because the landing page contradicts the ad, not because the ads are bad.
                </p>
                <div className="fll-revenue-card">
                  <p className="fll-revenue-label">The Revenue Math</p>
                  <p>
                    At Rs20L/mo spend, moving CVR from 2.1% to 3.0% adds <strong>Rs17L+ revenue/month</strong> without
                    spending more on ads.
                  </p>
                </div>
                <blockquote>
                  "We were spending Rs30L/month. Our landing page had not been touched in 6 months. We assumed
                  creatives were the problem."
                </blockquote>
                <cite>Performance Head, D2C Brand (Rs200Cr+ ARR)</cite>
              </div>
            </div>
          </div>
        </section>

        <section className="fll-section fll-section-alt">
          <div className="fll-wrap">
            <p className="fll-eyebrow">How We Help</p>
            <h2 className="fll-h2">
              We help Shopify D2C brands
              <br />
              <span className="gradient-purple-text">turn visitors into buyers</span>
            </h2>
            <p className="fll-body-copy">From strategy to build to weekly optimisation, post-click all handled.</p>
            <div className="fll-service-grid">
              {services.map((service, index) => (
                <article className="fll-service-card fll-fade-up" key={service.title} style={delayStyle(index * 0.08)}>
                  <div className="fll-service-icon">{service.icon}</div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fll-section">
          <div className="fll-wrap">
            <p className="fll-eyebrow">Results Within 45 Days</p>
            <h2 className="fll-h2">
              What faster execution plus
              <br />
              focused optimisation delivers
            </h2>
            <div className="fll-metric-grid">
              {metrics.map((item, index) => (
                <div className="fll-metric-card fll-fade-up" key={item.label} style={delayStyle(index * 0.08)}>
                  <div className="fll-metric-value">{item.metric}</div>
                  <p className="fll-metric-label">{item.label}</p>
                  <p className="fll-metric-detail">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="fll-section fll-section-alt">
          <div className="fll-case-section-shell">
            <div className="fll-deck-case-studies">
              <DeckCaseStudiesCarousel items={deckData.indiaCaseStudies} />
            </div>
          </div>
        </section>

        <section className="fll-section">
          <div className="fll-wrap">
            <p className="fll-eyebrow">What Brands Say</p>
            <h2 className="fll-h2">
              Performance marketers
              <br />
              <span className="gradient-purple-text">who have seen the impact</span>
            </h2>
            <div className="fll-testimonial-grid">
              {testimonials.map((item, index) => (
                <article className="fll-testimonial-card fll-fade-up" key={item.brand} style={delayStyle(index * 0.08)}>
                  <div className="fll-stars">★★★★★</div>
                  <p className="fll-testimonial-quote">"{item.quote}"</p>
                  <div className="fll-testimonial-person">
                    <div className="fll-avatar">{item.initials}</div>
                    <div>
                      <p className="fll-testimonial-name">{item.brand}</p>
                      <p className="fll-testimonial-role">{item.role}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fll-section fll-section-alt fll-section-tight">
          <div className="fll-wrap">
            <p className="fll-eyebrow fll-eyebrow-center">Backed By Industry Leaders</p>
            <div className="fll-pill-row">
              {["Razorpay", "Kunal Shah", "beenext", "CRED", "Shopify Partners", "Meta Partners"].map((item) => (
                <span key={item} className="fll-pill">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="fll-section">
          <div className="fll-wrap">
            <p className="fll-eyebrow">Why Performance Marketers Work With Us</p>
            <h2 className="fll-h2">
              You do not need more tools.
              <br />
              You need faster <span className="gradient-purple-text">execution.</span>
            </h2>
            <div className="fll-why-grid">
              {whyUs.map((item, index) => (
                <article className="fll-why-card fll-fade-up" key={item.title} style={delayStyle(index * 0.08)}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="fll-why-compare">{item.comparison}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fll-section fll-section-alt" id="review">
          <div className="fll-wrap">
            <div className="fll-review-grid">
              <div>
                <p className="fll-eyebrow">Your 20-Min ROAS Review</p>
                <h2 className="fll-h2">Walk away with a real 45-day plan to fix post-click.</h2>
                <p className="fll-body-copy">
                  Not a discovery call. Not a sales pitch. A working session with real, actionable answers.
                </p>
                <div className="fll-review-list">
                  {reviewItems.map((item, index) => (
                    <div className="fll-review-item fll-fade-up" key={item.title} style={delayStyle(index * 0.08)}>
                      <div className="fll-check-circle">
                        <Check size={14} />
                      </div>
                      <div>
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="fll-cta-box fll-fade-up" style={delayStyle(0.1)}>
                <div className="fll-cta-pill">20 minutes · No obligation</div>
                <h3>Book Your ROAS Acceleration Review</h3>
                <p>For Shopify D2C brands spending Rs10L-Rs50L/month on Meta.</p>
                <button type="button" className="fll-btn fll-btn-block" onClick={openLeadForm}>
                  Get My Free Review Call
                  <ArrowRight size={18} />
                </button>
                <div className="fll-trust-row fll-trust-row-center">
                  {["No pitch", "Pixels intact", "Zero commitment"].map((item) => (
                    <span key={item} className="fll-trust-item">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="fll-mini-quote">
                  "The review alone gave us 3 fixes we shipped that same week. ROAS moved before we signed a contract."
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="fll-section">
          <div className="fll-wrap">
            <p className="fll-eyebrow">How We Work</p>
            <div className="fll-process-grid">
              <div>
                <h2 className="fll-h2">
                  Strategy -&gt; Build -&gt; Optimise.
                  <br />
                  <span className="gradient-purple-text">All handled by us.</span>
                </h2>
                <p className="fll-body-copy">
                  We operate as your Growth x Execution Partner, not an agency that hands you a deck and disappears.
                </p>
                <div className="fll-step-list">
                  {[
                    ["Align pages to each campaign", "Same hook, same offer, same visual language as the ad."],
                    ["Launch pages within 24 hours", "Your campaign schedule does not depend on a dev sprint."],
                    ["Weekly optimisation cycles", "Data-driven iteration every week using heatmaps, CVR trends, and tests."],
                    ["Zero dev dependency", "We own the post-click layer so your engineering team stays on product."],
                  ].map(([title, description], index) => (
                    <div className="fll-step-row" key={title}>
                      <div className="fll-step-number">{String(index + 1).padStart(2, "0")}</div>
                      <div>
                        <h3>{title}</h3>
                        <p>{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="fll-timeline-card fll-fade-up" style={delayStyle(0.1)}>
                <p className="fll-timeline-label">Execution Timeline</p>
                {timeline.map((item) => (
                  <div className={`fll-timeline-row${item.featured ? " is-featured" : ""}`} key={item.title}>
                    <div className="fll-timeline-icon">{item.featured ? "GO" : "->"}</div>
                    <div className="fll-timeline-copy">
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </div>
                    <span className="fll-timeline-badge">{item.badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="fll-section fll-section-alt">
          <div className="fll-wrap fll-faq-wrap">
            <div className="fll-section-heading-center">
              <p className="fll-eyebrow fll-eyebrow-center">Common Questions</p>
              <h2 className="fll-h2">
                Questions performance
                <br />
                marketers always ask
              </h2>
            </div>
            <div className="fll-faq-list">
              {faqs.map((item, index) => {
                const isOpen = openFaq === index;

                return (
                  <div className={`fll-faq-item${isOpen ? " is-open" : ""}`} key={item.question}>
                    <button
                      type="button"
                      className="fll-faq-trigger"
                      onClick={() => setOpenFaq(isOpen ? -1 : index)}
                    >
                      <span>{item.question}</span>
                      <ChevronDown size={18} />
                    </button>
                    <div className="fll-faq-answer">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="fll-final-cta">
          <div className="fll-wrap">
            <p className="fll-eyebrow fll-eyebrow-center">Before Increasing Ad Spend Again</p>
            <h2 className="fll-h1 fll-final-title">
              Fix what happens
              <br />
              after the click.
              <br />
              <span className="gradient-purple-text">Then scale.</span>
            </h2>
            <p className="fll-final-copy">Free 20-minute review. Real answers. No obligation, no pitch.</p>
            <button type="button" className="fll-btn" onClick={openLeadForm}>
              Book My ROAS Review - Free
              <ArrowRight size={18} />
            </button>
            <div className="fll-trust-row fll-trust-row-center fll-final-trust">
              {["Built for Shopify D2C", "Rs10L-Rs50L/mo spenders", "Results in 30-45 days"].map((item) => (
                <span key={item} className="fll-trust-item">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="fll-footer">
        <div className="fll-wrap fll-footer-inner">
          <div className="fll-brand">
            <img src={troopodLogo} alt="Troopod" className="fll-brand-mark" />
          </div>
          <p className="fll-footer-note">© 2026 Troopod · Bengaluru, India · Growth x Execution for D2C Brands</p>
        </div>
      </footer>

      {isFormOpen && (
        <div className="fll-modal-wrap">
          <button type="button" aria-label="Close form" onClick={closeLeadForm} className="fll-modal-overlay" />
          <div className="fll-modal-card">
            <h3 className="fll-modal-title">
              Get My <span className="gradient-purple-text">20-Min Revenue Leak Review</span>
            </h3>
            <p className="fll-modal-copy">Fill this form to request your review.</p>

            <form className="fll-modal-form" onSubmit={submitLead}>
              <div>
                <label htmlFor="fullName" className="fll-modal-label">
                  Full Name
                </label>
                <input
                  id="fullName"
                  required
                  value={formData.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  className="fll-modal-input"
                  placeholder="Your full name"
                />
              </div>

              <div className="fll-modal-grid">
                <div>
                  <label htmlFor="email" className="fll-modal-label">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="fll-modal-input"
                    placeholder="you@brand.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="fll-modal-label">
                    Phone no
                  </label>
                  <input
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="fll-modal-input"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="websiteUrl" className="fll-modal-label">
                  Website URL
                </label>
                <input
                  id="websiteUrl"
                  required
                  value={formData.websiteUrl}
                  onChange={(e) => updateField("websiteUrl", e.target.value)}
                  className="fll-modal-input"
                  placeholder="yourbrand.com"
                />
              </div>

              <div>
                <label htmlFor="adSpend" className="fll-modal-label">
                  Website ad spend per month
                </label>
                <select
                  id="adSpend"
                  required
                  value={formData.adSpend}
                  onChange={(e) => updateField("adSpend", e.target.value)}
                  className="fll-modal-input"
                >
                  <option value="">Select ad spend range</option>
                  {adSpendOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {formError && <p className="fll-modal-error">{formError}</p>}

              <div className="fll-modal-actions">
                <button type="button" onClick={closeLeadForm} className="fll-modal-cancel">
                  Cancel
                </button>
                <button type="submit" disabled={isSubmitting} className="fll-modal-submit">
                  {isSubmitting ? "Submitting..." : "Submit & Continue"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
