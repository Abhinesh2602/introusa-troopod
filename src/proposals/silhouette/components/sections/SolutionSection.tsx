import { useInView } from "@/proposals/silhouette/hooks/useInView";
import { Zap, LayoutTemplate, Users } from "lucide-react";

const solutions = [
  {
    icon: Zap,
    title: "Mobile-First CRO and Speed",
    bullets: [
      "Redesign with mobile-first UX principles",
      "Streamline click-and-collect flow",
      "Improve page load speed in days",
      "Reduce friction on key conversion steps",
    ],
    note: "Even a 5-10% lift, compounding across 345k visits, creates meaningful monthly volume.",
  },
  {
    icon: LayoutTemplate,
    title: "Campaign Landing Page System",
    bullets: [
      "Dedicated pages for each campaign and audience",
      "Message-to-page alignment for ad traffic",
      "Rapid launch cycles in days, not months",
      "Built-in lead and intent capture on every page",
    ],
    note: "This shifts traffic behavior from passive browsing to active conversion actions.",
  },
  {
    icon: Users,
    title: "Retail-Friendly Lead Capture",
    bullets: [
      "Interactive preview and registration experiences",
      "Nearest-store and preferred-optician handoff flow",
      "Lead scoring by city, product line, and campaign",
      "Consent-safe CRM sync for WhatsApp and email follow-up",
    ],
    note: "Builds first-party demand while staying aligned with the optician ecosystem.",
  },
];

export function SolutionSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="slide-section py-24 sm:py-32 px-6 bg-grid" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4 block">Solution</span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight">
            3-Part <span className="text-gradient">Intervention</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-lg mb-12">
            An operator-led approach to unlock growth at every stage of the funnel.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {solutions.map((s, i) => {
            const Icon = s.icon;
            return (
              <div
                key={s.title}
                className={`rounded-xl border border-glow bg-card p-6 sm:p-8 flex flex-col transition-all duration-600 hover:glow-purple-sm ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${200 + i * 150}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-4">{s.title}</h3>
                <ul className="space-y-2 mb-6 flex-1">
                  {s.bullets.map((b) => (
                    <li key={b} className="text-sm text-muted-foreground flex items-start gap-2">
                      <span className="text-primary mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                      {b}
                    </li>
                  ))}
                </ul>
                <p className="text-xs text-primary/80 italic border-t border-glow pt-4">{s.note}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
