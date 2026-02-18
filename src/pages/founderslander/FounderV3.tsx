import { ArrowRight, TrendingDown, BarChart3, IndianRupee, MessageSquare, Target, Zap, Clock, Rocket, ShieldCheck, CheckCircle2, ChevronDown, TrendingUp } from "lucide-react";
import { useEffect, useState, type HTMLAttributes } from "react";
import { useNavigate } from "react-router-dom";
import "./founderslander.css";
import { trackMetaEvent } from "@/lib/metaPixel";

// Brand logos
import logoBombay from "@/assets/founderslander/logos/bombay-shaving-co.png";
import logoDamensch from "@/assets/founderslander/logos/damensch-new.png";
import logoHomelane from "@/assets/founderslander/logos/homelane.png";
import logoProtouch from "@/assets/founderslander/logos/protouch.png";
import logoColgate from "@/assets/founderslander/logos/colgate.png";
import logoNaturals from "@/assets/founderslander/logos/naturals-salon.avif";
import logoNaturalsNew from "@/assets/founderslander/logos/naturals.png";
import logoConscious from "@/assets/founderslander/logos/conscious-chemist.png";
import logoHappi from "@/assets/founderslander/logos/happi-planet.png";
import logoWiselife from "@/assets/founderslander/logos/wiselife-new.avif";
import logoKreo from "@/assets/founderslander/logos/kreo.png";
import logoRazorpay from "@/assets/founderslander/logos/razorpay.png";
import logoCred from "@/assets/founderslander/logos/cred.png";
import logoEatfit from "@/assets/founderslander/logos/eatfit.png";
import logoRebelFoods from "@/assets/founderslander/logos/rebel food.png";
import logoBeenext from "@/assets/founderslander/logos/beenext.png";
import logoAmazon from "@/assets/founderslander/logos/amazon.png";
import logoShopify from "@/assets/founderslander/logos/shopify.png";
import logoFlipkart from "@/assets/founderslander/logos/flipkart.png";
// import logoSanfe from "@/assets/founderslander/logos/sanfe.png";
// import logoPlum from "@/assets/founderslander/logos/plum.png";
// import logoSugar from "@/assets/founderslander/logos/sugar.png";

// Testimonial images
import imgFinalBoss from "@/assets/founderslander/testimonials/final-boss-sour.png";
import imgKreo from "@/assets/founderslander/testimonials/kreo.png";
import imgFluency from "@/assets/founderslander/testimonials/fluency.png";
import imgBombay from "@/assets/founderslander/testimonials/bombay-shaving.png";
import imgRabitat from "@/assets/founderslander/testimonials/rabitat.png";
import imgWiselife from "@/assets/founderslander/testimonials/wiselife.png";
import troopodLogo from "@/assets/troopod-logo.png";

const trustLogos = [
  { name: "Colgate", logo: logoColgate },
  { name: "Bombay Shaving Co", logo: logoBombay },
  { name: "Naturals Salon", logo: logoNaturals },
  { name: "Naturals", logo: logoNaturalsNew },
  { name: "DaMENSCH", logo: logoDamensch },
  { name: "HomeLane", logo: logoHomelane },
  { name: "Conscious Chemist", logo: logoConscious },
  { name: "Happi Planet", logo: logoHappi },
  { name: "Protouch", logo: logoProtouch },
  { name: "Wiselife", logo: logoWiselife },
  { name: "Kreo", logo: logoKreo }
];

const marqueeTrustLogos = [...trustLogos, ...trustLogos, ...trustLogos];

const largerTrustLogos = new Set([
  "Protouch",
  "Sanfe",
  "Plum",
  "Sugar Cosmetics",
  "Colgate",
  "Bombay Shaving Co",
]);

const painPoints = [
  { icon: TrendingUp, text: "Ad spend increasing" },
  { icon: BarChart3, text: "ROAS going up and down" },
  { icon: IndianRupee, text: "Revenue stuck at ₹20–40L per month" },
  { icon: MessageSquare, text: 'Agencies saying "ads are working"' },
  { icon: Target, text: "But profit still not improving" },
];

const services = [
  { icon: BarChart3, title: "Drop-off analysis", desc: "Find where people leave without purchasing" },
  { icon: Target, title: "Product page optimization", desc: "Improve product pages so more visitors become buyers" },
  { icon: Rocket, title: "Campaign landing pages", desc: "Launch campaign-specific landing pages within 1 day" },
  { icon: TrendingUp, title: "Continuous improvement", desc: "Keep improving your website every week" },
];

const results = [
  { metric: "17%", label: "Revenue increase in 30 days", detail: "Prescription skincare brand" },
  { metric: "1.5X", label: "Increase in sales", detail: "₹800Cr+ personal care brand" },
  { metric: "Hours", label: "High-impact product pages shipped", detail: "Not weeks" },
  { metric: "1 Day", label: "Campaign landing pages live", detail: "Ready for launch" },
];

const caseStudies = [
  {
    brand: "Rabitat",
    logo: logoNaturals,
    problem: "High checkout drop-offs on mobile",
    fix: "UX overhaul + speed optimization + trust signals",
    result: "+38% CVR",
    resultDetail: "in 4 weeks",
    accent: "from-green-500/20 to-emerald-600/5",
  },
  {
    brand: "Kreo",
    logo: logoKreo,
    problem: "Low revenue per session despite high traffic",
    fix: "PDP redesign + funnel optimization + A/B testing",
    result: "800% ROAS",
    resultDetail: "in 15 days",
    accent: "from-purple-500/20 to-violet-600/5",
  },
  {
    brand: "Bombay Shaving Co",
    logo: logoBombay,
    problem: "Low conversion rates across SKUs",
    fix: "End-to-end ownership of product pages and complete website",
    result: "2X CVR",
    resultDetail: "in 1 month",
    accent: "from-amber-500/20 to-yellow-600/5",
  },
];

const testimonials = [
  {
    quote: "With Troopod's modules, product page conversions increased by 33% bringing our TikTok engagement to the website",
    brand: "Final Boss Sour",
    tagline: "Trending & Viral sour candy brand in USA",
    metric: "+33% CVR",
    image: imgFinalBoss,
  },
  {
    quote: "Troopod's personalized videos outperformed our ads and drove a strong uplift of 800% in ROAS within 15 days",
    brand: "Kreo",
    tagline: "Go Beyond Limits",
    metric: "800% ROAS",
    image: imgKreo,
  },
  {
    quote: "Troopod's insights helped optimize our content strategy and 4X revenue by identifying what resonated most with our audience.",
    brand: "Fluency",
    tagline: "Modern Plant-based makeup",
    metric: "4X Revenue",
    image: imgFluency,
  },
  {
    quote: "Troopod's end-to-end ownership helped us 2X our conversion rate across SKUs in just a month!",
    brand: "Bombay Shaving Co",
    tagline: "Luxurious Grooming Experience",
    metric: "2X CVR",
    image: imgBombay,
  },
  {
    quote: "Troopod's solid process for driving website performance, helped us double our ROAS on product pages.",
    brand: "Rabitat",
    tagline: "Making mealtime more fun!",
    metric: "+100% ROAS",
    image: imgRabitat,
  },
  {
    quote: "With Troopod's modules, product page conversions increased by 33%",
    brand: "Wiselife",
    tagline: "Smart Home Solutions",
    metric: "+33% CVR",
    image: imgWiselife,
  },
];

const marqueeTestimonials = [...testimonials, ...testimonials];

const backedByLogos = [
  { name: "Razorpay", logo: logoRazorpay },
  { name: "CRED", logo: logoCred },
  { name: "Eatfit", logo: logoEatfit },
  { name: "rebel foods", logo: logoRebelFoods },
  { name: "Beenext", logo: logoBeenext },
  { name: "HomeLane", logo: logoHomelane },
  { name: "Colgate", logo: logoColgate },
  { name: "Amazon", logo: logoAmazon },
  { name: "Shopify", logo: logoShopify },
  { name: "Flipkart", logo: logoFlipkart },
];

const marqueeBackedByLogos = [...backedByLogos, ...backedByLogos, ...backedByLogos];

const whyUs = [
  { icon: Zap, title: "Speed", desc: "Most brands wait weeks to update pages. We move in days." },
  { icon: IndianRupee, title: "Profit First", desc: "We help you earn more from the ad spend you already make." },
  { icon: ShieldCheck, title: "End-to-End Ownership", desc: "Strategy → Build → Improve. Minimal involvement required from your side." },
];

const callIncludes = [
  "Identify where your website is losing buyers",
  "Show you 2–3 areas limiting sales",
  "Suggest one immediate improvement",
  "Outline next steps for profitable growth",
];

const faqs = [
  {
    q: "We already have an agency.",
    a: "That's fine. Agencies bring traffic. We help turn that traffic into more paying customers.",
  },
  {
    q: "We tried improving our website before.",
    a: "Most brands make random changes. We follow a clear system and improve consistently.",
  },
  {
    q: "What if it doesn't work?",
    a: "We define clear goals and measurable impact within 45 days.",
  },
];

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const adSpendOptions = [
  "less than 5L",
  "5L-10L",
  "10L-30L",
  "30L-50L",
  "50L-1CR",
  "1Cr+",
];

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

type MotionDivProps = HTMLAttributes<HTMLDivElement> & {
  initial?: unknown;
  animate?: unknown;
  whileInView?: unknown;
  viewport?: unknown;
  variants?: unknown;
  transition?: unknown;
};

const MotionDiv = ({
  initial: _initial,
  animate: _animate,
  whileInView: _whileInView,
  viewport: _viewport,
  variants: _variants,
  transition: _transition,
  ...props
}: MotionDivProps) => <div {...props} />;

const motion = { div: MotionDiv };

const CTAButton = ({
  text = "Get My 20-Min Revenue Leak Review",
  className = "",
  onClick,
}: {
  text?: string;
  className?: string;
  onClick?: () => void;
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`group inline-flex items-center gap-3 px-8 py-4 rounded-xl gradient-purple-bg text-primary-foreground font-display font-bold text-base shadow-purple hover:shadow-purple-sm transition-all hover:scale-[1.02] ${className}`}
  >
    👉 {text}
    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
  </button>
);

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-border rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-5 text-left hover:bg-secondary/50 transition-colors"
      >
        <span className="font-display font-bold text-sm sm:text-base text-foreground">{q}</span>
        <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
          {a}
        </div>
      )}
    </div>
  );
};

const FounderV3 = () => {
  const navigate = useNavigate();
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
    trackMetaEvent("Contact", {
      content_name: "Open Founderslander Lead Form",
      content_category: "CTA Click",
    });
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

  const submitLead = async (e: React.FormEvent<HTMLFormElement>) => {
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

    const payload = {
      ...formData,
      websiteUrl: normalizedWebsite,
      submittedAt: new Date().toISOString(),
      source: "founderslander",
      recipientEmail: "yashkhatri@pushstart.in",
    };

    const webhookUrl = import.meta.env.VITE_FOUNDERSLANDER_SHEET_WEBHOOK_URL as string | undefined;
    if (!webhookUrl) {
      setFormError("Submission endpoint is not configured.");
      return;
    }

    setIsSubmitting(true);
    try {
      // Don't block UX on webhook latency; fire request in background.
      void fetch(webhookUrl, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      }).catch(() => {
        // Intentionally ignored: redirect should not depend on webhook response time.
      });

      trackMetaEvent("Lead", {
        content_name: "Founderslander Revenue Leak Review",
        content_category: "Form Submission",
      });
      setFormData(initialLeadForm);
      navigate("/founderslander/thankyou");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="founderslander min-h-screen bg-background text-foreground">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="container mx-auto flex items-center justify-between py-4 px-4">
          <img src={troopodLogo} alt="Troopod" className="h-8 w-auto" decoding="async" />
          <a
            href="#audit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg gradient-purple-bg text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            Book Free Review
          </a>
        </div>
      </nav>

      <main>
        {/* ═══════════════════════════════════════════════ */}
        {/* HERO */}
        {/* ═══════════════════════════════════════════════ */}
        <section className="relative min-h-screen flex items-center pt-20 lg:pt-24 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-15 blur-[120px] bg-primary pointer-events-none" />

          <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl lg:max-w-5xl">
            <motion.div initial="hidden" animate="visible" variants={sectionVariants}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
                <span className="text-xs font-medium text-primary">For Shopify D2C brands spending ₹5L+ on Meta</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-6xl font-extrabold leading-[1.15] tracking-tight mb-6 lg:mb-8">
                Spending ₹5L–₹25L per month on Meta?
                <span className="block mt-3 text-xl sm:text-2xl lg:text-4xl font-bold text-muted-foreground">
                  But sales still aren't growing the way you expected?
                </span>
              </h1>

              <p className="text-lg lg:text-xl text-secondary-foreground/80 mb-2 max-w-xl lg:max-w-2xl mx-auto">
                If people are visiting your website
              </p>
              <p className="text-lg lg:text-xl font-semibold text-foreground mb-2 max-w-xl lg:max-w-2xl mx-auto">
                but not buying enough…
              </p>
              <p className="text-base lg:text-lg text-destructive font-medium mb-6 lg:mb-8 max-w-lg lg:max-w-2xl mx-auto">
                your website might be the reason.
              </p>

              <div className="p-4 lg:p-5 rounded-xl bg-secondary/50 border border-border mb-8 lg:mb-10 max-w-md lg:max-w-xl mx-auto">
                <p className="text-sm lg:text-base text-muted-foreground">You don't need more traffic.</p>
                <p className="text-sm lg:text-base font-semibold text-foreground mt-1">You need more buyers from the same traffic.</p>
              </div>

              <CTAButton onClick={openLeadForm} />

              <p className="mt-4 text-xs text-muted-foreground">
                Visible impact within 45 days.
              </p>

              {/* Scrolling Trust logos */}
              <div className="mt-14 lg:mt-[4.4rem]">
                <p className="text-[11px] lg:text-xs text-muted-foreground uppercase tracking-widest mb-5 lg:mb-6">
                  Trusted by teams across
                </p>
                <div className="overflow-hidden relative lg:w-screen lg:left-1/2 lg:-translate-x-1/2 lg:px-6">
                  <div className="absolute left-0 top-0 bottom-0 w-16 lg:w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                  <div className="absolute right-0 top-0 bottom-0 w-16 lg:w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
                  <div className="flex gap-4 lg:gap-6 animate-logo-scroll w-max">
                    {marqueeTrustLogos.map((b, i) => (
                      <div key={i} className="shrink-0 px-4 py-2.5 lg:px-[18px] lg:py-3 rounded-lg bg-white/95 border border-white/20 shadow-sm flex items-center justify-center h-[48px] lg:h-[53px] min-w-[100px] lg:min-w-[110px]">
                        <img
                          src={b.logo}
                          alt={b.name}
                          loading={i < trustLogos.length ? "eager" : "lazy"}
                          decoding="async"
                          className={`w-auto object-contain ${b.name === "Kreo" ? "h-14 lg:h-[62px] max-w-[180px] lg:max-w-[198px]" : largerTrustLogos.has(b.name) ? "h-8 lg:h-[35px] max-w-[100px] lg:max-w-[110px]" : "h-7 lg:h-[31px] max-w-[90px] lg:max-w-[99px]"}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════ */}
        {/* SECTION 2 – THE REAL ISSUE */}
        {/* ═══════════════════════════════════════════════ */}
        <section className="py-20 lg:py-24 bg-card/50 border-y border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-10 blur-[100px] bg-destructive pointer-events-none" />

          <div className="container mx-auto px-4 relative z-10 max-w-2xl lg:max-w-4xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl font-extrabold mb-10 lg:mb-12 text-center">
                If this <span className="gradient-purple-text">sounds like you:</span>
              </h2>

              <div className="space-y-4 lg:space-y-5 mb-10 lg:mb-12">
                {painPoints.map((p, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center gap-4 lg:gap-5 p-4 lg:p-5 rounded-xl bg-card border border-border hover:border-destructive/30 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-destructive/10 shrink-0">
                      <p.icon className="w-4 h-4 text-destructive" />
                    </div>
                    <span className="text-sm lg:text-base font-medium text-foreground">{p.text}</span>
                  </motion.div>
                ))}
              </div>

              <div className="text-center space-y-4">
                <p className="text-base text-muted-foreground">
                  You're likely <span className="text-destructive font-semibold">losing sales on your website.</span>
                </p>
                <div className="p-5 lg:p-6 rounded-xl bg-secondary/50 border border-border">
                  <p className="text-sm lg:text-base text-secondary-foreground/80 leading-relaxed">
                    If 1,000 people visit your site and only 10 buy, even a <span className="text-primary font-semibold">small increase in buyers</span> can mean lakhs in extra revenue.
                  </p>
                </div>
                <p className="font-display text-lg lg:text-xl font-bold text-foreground">
                  You don't need more ads. You need more sales from the same traffic.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════ */}
        {/* SECTION 3 – WHAT WE DO */}
        {/* ═══════════════════════════════════════════════ */}
        <section className="py-20 lg:py-24 relative overflow-hidden">
          <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full opacity-10 blur-[100px] bg-primary pointer-events-none" />

          <div className="container mx-auto px-4 relative z-10 max-w-3xl lg:max-w-5xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl font-extrabold mb-4 lg:mb-5 text-center">
                We help Shopify D2C brands{" "}
                <span className="gradient-purple-text">turn more visitors into buyers:</span>
              </h2>
              <p className="text-muted-foreground text-center mb-12 lg:mb-14 text-sm lg:text-base">
                From strategy to execution to improvement, we own the entire process.
              </p>

              <div className="grid sm:grid-cols-2 gap-5 lg:gap-6 mb-10 lg:mb-12">
                {services.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 lg:p-7 rounded-xl bg-card border border-border hover:border-primary/30 transition-all group"
                  >
                    <div className="p-2.5 rounded-lg bg-primary/10 w-fit mb-4 group-hover:bg-primary/20 transition-colors">
                      <s.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-display font-bold text-sm lg:text-base mb-2 text-foreground">{s.title}</h3>
                    <p className="text-xs lg:text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </motion.div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
                <span className="px-3 py-1.5 rounded-full bg-secondary border border-border">No hiring extra people</span>
                <span className="px-3 py-1.5 rounded-full bg-secondary border border-border">No chasing developers</span>
                <span className="px-3 py-1.5 rounded-full bg-secondary border border-border">No slow agency cycles</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════ */}
        {/* SECTION 4 – REAL RESULTS */}
        {/* ═══════════════════════════════════════════════ */}
        <section className="py-20 lg:py-24 bg-card/50 border-y border-border relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10 max-w-3xl lg:max-w-6xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl font-extrabold mb-3 lg:mb-4 text-center">
                Results within <span className="gradient-purple-text">45 days</span>
              </h2>
              <p className="text-muted-foreground text-center mb-12 lg:mb-14 text-sm lg:text-base">
                We focus on measurable revenue growth not vanity metrics.
              </p>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 mb-16 lg:mb-20">
                {results.map((r, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 lg:p-7 rounded-xl bg-card border border-primary/15 hover:border-primary/30 transition-all"
                  >
                    <span className="font-display text-3xl lg:text-[2.1rem] font-extrabold gradient-purple-text">{r.metric}</span>
                    <p className="font-display font-bold text-sm lg:text-base mt-2 text-foreground">{r.label}</p>
                    <p className="text-xs lg:text-sm text-muted-foreground mt-1">{r.detail}</p>
                  </motion.div>
                ))}
              </div>

              {/* Case Studies */}
              <div className="mb-16 lg:mb-20">
                <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold mb-8 lg:mb-10 text-center">
                  Case <span className="gradient-purple-text">Studies</span>
                </h3>
                <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
                  {caseStudies.map((c, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.12 }}
                      className="rounded-xl bg-background border border-border hover:border-primary/30 transition-all overflow-hidden"
                    >
                      <div className={`h-1.5 bg-gradient-to-r ${c.accent}`} />
                      <div className="p-5 lg:p-6">
                        <div className="flex h-10 items-center gap-2 mb-3">
                          <TrendingUp className="w-4 h-4 text-success" />
                          <img
                            src={c.logo}
                            alt={c.brand}
                            loading="lazy"
                            decoding="async"
                            className={`w-auto object-contain ${c.brand === "Kreo" ? "h-20 max-w-[500px]" : c.brand === "Bombay Shaving Co" ? "h-8 max-w-[145px]" : "h-6 max-w-[120px]"}`}
                          />
                        </div>
                        <div className="space-y-2 mb-4">
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Problem</span>
                            <p className="text-xs lg:text-sm text-secondary-foreground/80">{c.problem}</p>
                          </div>
                          <div>
                            <span className="text-[10px] uppercase tracking-wider text-muted-foreground">What we did</span>
                            <p className="text-xs lg:text-sm text-secondary-foreground/80">{c.fix}</p>
                          </div>
                        </div>
                        <div className="pt-3 border-t border-border">
                          <p className="font-display text-2xl lg:text-3xl font-extrabold text-success">{c.result}</p>
                          <p className="text-xs lg:text-sm text-muted-foreground">{c.resultDetail}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Testimonials */}
              <div className="mb-16 lg:mb-20">
                <h3 className="font-display text-xl sm:text-2xl lg:text-3xl font-extrabold mb-8 lg:mb-10 text-center">
                  What Brands <span className="gradient-purple-text">Say</span>
                </h3>
                <div className="overflow-hidden relative lg:w-screen lg:left-1/2 lg:-translate-x-1/2 lg:px-6">
                  <div className="absolute left-0 top-0 bottom-0 w-16 lg:w-24 bg-gradient-to-r from-card/80 to-transparent z-10 pointer-events-none" />
                  <div className="absolute right-0 top-0 bottom-0 w-16 lg:w-24 bg-gradient-to-l from-card/80 to-transparent z-10 pointer-events-none" />
                  <div className="flex gap-5 animate-logo-scroll w-max">
                    {marqueeTestimonials.map((t, i) => (
                      <div
                        key={i}
                        className="shrink-0 w-[280px] sm:w-[320px] lg:w-[360px] rounded-xl bg-card border border-border overflow-hidden hover:scale-[1.02] transition-transform"
                      >
                        <div className="relative h-[180px] lg:h-[210px] overflow-hidden">
                          <img src={t.image} alt={`${t.brand} store`} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                          <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-primary text-primary-foreground font-display font-bold text-xs flex items-center gap-1 shadow-md">
                            <TrendingUp className="w-3 h-3" />
                            {t.metric}
                          </div>
                        </div>
                        <div className="p-4 lg:p-5">
                          <p className="text-xs lg:text-sm text-muted-foreground leading-relaxed mb-3">"{t.quote}"</p>
                          <div className="border-t border-border pt-2">
                            <p className="font-display font-bold text-xs lg:text-sm text-foreground">{t.brand}</p>
                            <p className="text-[10px] lg:text-xs text-muted-foreground">{t.tagline}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Investors / Backed By */}
              <div className="text-center">
                <h3 className="font-display text-2xl sm:text-3xl lg:text-5xl font-extrabold mb-6 lg:mb-8">
                  Backed by <span className="gradient-purple-text">industry leaders</span>
                </h3>
                <div className="overflow-hidden relative lg:w-screen lg:left-1/2 lg:-translate-x-1/2 lg:px-6">
                  <div className="absolute left-0 top-0 bottom-0 w-16 lg:w-24 bg-gradient-to-r from-card/80 to-transparent z-10 pointer-events-none" />
                  <div className="absolute right-0 top-0 bottom-0 w-16 lg:w-24 bg-gradient-to-l from-card/80 to-transparent z-10 pointer-events-none" />
                  <div className="flex gap-4 lg:gap-6 animate-logo-scroll w-max">
                    {marqueeBackedByLogos.map((b, i) => (
                      <div key={i} className="shrink-0 px-4 py-2.5 lg:px-[18px] lg:py-3 rounded-lg bg-white/95 border border-white/20 shadow-sm flex items-center justify-center h-[48px] lg:h-[53px] min-w-[100px] lg:min-w-[110px]">
                        <img
                          src={b.logo}
                          alt={b.name}
                          loading="lazy"
                          decoding="async"
                          className={`w-auto object-contain ${b.name === "Amazon" ? "h-8 lg:h-[35px] max-w-[120px] lg:max-w-[132px]" : "h-7 lg:h-[31px] max-w-[100px] lg:max-w-[110px]"}`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-4">Trusted and backed by leading investors and enterprise partners</p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════ */}
        {/* SECTION 5 – WHY FOUNDERS WORK WITH US */}
        {/* ═══════════════════════════════════════════════ */}
        <section className="py-20 lg:py-24 relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10 max-w-3xl lg:max-w-5xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl font-extrabold mb-12 lg:mb-14 text-center">
                Why founders <span className="gradient-purple-text">work with us</span>
              </h2>

              <div className="grid sm:grid-cols-3 gap-6 lg:gap-7">
                {whyUs.map((w, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.12 }}
                    className="text-center p-6 lg:p-7 rounded-xl bg-card border border-border"
                  >
                    <div className="p-3 rounded-xl bg-primary/10 w-fit mx-auto mb-4">
                      <w.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-display font-bold text-base lg:text-lg mb-2 text-foreground">{w.title}</h3>
                    <p className="text-xs lg:text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════ */}
        {/* SECTION 6 – WHAT YOU GET ON THE CALL */}
        {/* ═══════════════════════════════════════════════ */}
        <section id="audit" className="py-20 lg:py-24 bg-card/50 border-y border-border relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-10 blur-[100px] bg-primary pointer-events-none" />

          <div className="container mx-auto px-4 relative z-10 max-w-2xl lg:max-w-4xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl font-extrabold mb-3 lg:mb-4 text-center">
                What you get on the <span className="gradient-purple-text">call</span>
              </h2>
              <p className="text-muted-foreground text-center mb-10 lg:mb-12 text-sm lg:text-base">
                In your 20-minute Revenue Leak Review, we will:
              </p>

              <div className="p-8 lg:p-10 rounded-2xl bg-card border border-primary/20 shadow-purple-sm mb-8">
                <div className="space-y-5 mb-8">
                  {callIncludes.map((item, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                      <p className="text-sm lg:text-base text-secondary-foreground/80">{item}</p>
                    </motion.div>
                  ))}
                </div>

                <p className="text-xs text-muted-foreground text-center mb-6">
                  Clear. Practical. No fluff.
                </p>

                <div className="text-center">
                  <CTAButton onClick={openLeadForm} />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════ */}
        {/* SECTION 7 – FAQ */}
        {/* ═══════════════════════════════════════════════ */}
        <section className="py-20 lg:py-24 relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10 max-w-2xl lg:max-w-4xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-5xl font-extrabold mb-10 lg:mb-12 text-center">
                Common <span className="gradient-purple-text">questions</span>
              </h2>

              <div className="space-y-3">
                {faqs.map((faq, i) => (
                  <FAQItem key={i} q={faq.q} a={faq.a} />
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════════ */}
        {/* FINAL SECTION */}
        {/* ═══════════════════════════════════════════════ */}
        <section className="py-24 lg:py-28 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-10 blur-[120px] bg-primary pointer-events-none" />

          <div className="container mx-auto px-4 relative z-10 text-center max-w-2xl lg:max-w-4xl">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={sectionVariants}>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-6xl font-extrabold mb-4 lg:mb-5 leading-tight">
                Before increasing your ad budget again…
              </h2>
              <p className="text-muted-foreground mb-8 text-base lg:text-lg">
                Make sure your website isn't costing you sales.
              </p>

              <CTAButton onClick={openLeadForm} />

              <p className="mt-4 text-xs text-muted-foreground">
                For Shopify D2C brands spending ₹5L–₹25L per month on Meta.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <img src={troopodLogo} alt="Troopod" className="h-7 w-auto mx-auto" loading="lazy" decoding="async" />
          <p className="text-xs text-muted-foreground/50 mt-2">© 2026 Troopod. All rights reserved.</p>
        </div>
      </footer>

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden p-3 bg-background/90 backdrop-blur-xl border-t border-border">
        <button
          type="button"
          onClick={openLeadForm}
          className="flex items-center justify-center gap-2 w-full py-3 rounded-xl gradient-purple-bg text-primary-foreground font-display font-bold text-sm shadow-purple"
        >
          Get Revenue Leak Review
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {isFormOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
          <button
            type="button"
            aria-label="Close form"
            onClick={closeLeadForm}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />
          <div className="relative w-full max-w-xl rounded-2xl border border-primary/30 bg-card p-6 sm:p-7 shadow-purple">
            <h3 className="font-display text-2xl font-extrabold">
              Get My <span className="gradient-purple-text">20-Min Revenue Leak Review</span>
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">Fill this form to request your review.</p>

            <form className="mt-6 space-y-4" onSubmit={submitLead}>
              <div>
                <label htmlFor="fullName" className="mb-1.5 block text-xs uppercase tracking-wider text-muted-foreground">
                  Full Name
                </label>
                <input
                  id="fullName"
                  required
                  value={formData.fullName}
                  onChange={(e) => updateField("fullName", e.target.value)}
                  className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none ring-0 transition-colors focus:border-primary"
                  placeholder="Your full name"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="mb-1.5 block text-xs uppercase tracking-wider text-muted-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none ring-0 transition-colors focus:border-primary"
                    placeholder="you@brand.com"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="mb-1.5 block text-xs uppercase tracking-wider text-muted-foreground">
                    Phone no
                  </label>
                  <input
                    id="phone"
                    required
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none ring-0 transition-colors focus:border-primary"
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="websiteUrl" className="mb-1.5 block text-xs uppercase tracking-wider text-muted-foreground">
                  Website URL
                </label>
                <input
                  id="websiteUrl"
                  required
                  value={formData.websiteUrl}
                  onChange={(e) => updateField("websiteUrl", e.target.value)}
                  className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none ring-0 transition-colors focus:border-primary"
                  placeholder="yourbrand.com"
                />
              </div>

              <div>
                <label htmlFor="adSpend" className="mb-1.5 block text-xs uppercase tracking-wider text-muted-foreground">
                  Website ad spend per month
                </label>
                <select
                  id="adSpend"
                  required
                  value={formData.adSpend}
                  onChange={(e) => updateField("adSpend", e.target.value)}
                  className="w-full rounded-xl border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none ring-0 transition-colors focus:border-primary"
                >
                  <option value="">Select ad spend range</option>
                  {adSpendOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {formError && <p className="text-xs text-destructive">{formError}</p>}

              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={closeLeadForm}
                  className="rounded-xl border border-border bg-secondary px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-secondary/70"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 rounded-xl gradient-purple-bg px-5 py-3 text-sm font-display font-bold text-primary-foreground shadow-purple transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? "Submitting..." : "Submit & Continue"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default FounderV3;
