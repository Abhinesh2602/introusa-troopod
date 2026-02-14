import { useInView } from "@/proposals/silhouette/hooks/useInView";
import { FileText, Smartphone, UserX, Database } from "lucide-react";

const problems = [
  {
    icon: FileText,
    title: "Brochure-like Flow",
    desc: "All campaign traffic lands on the same generic collection page. Engagement is low and conversions are near zero.",
  },
  {
    icon: Smartphone,
    title: "Mobile Friction",
    desc: "With 73% mobile traffic, slow load times and a complicated click-and-collect flow cause heavy drop-off.",
  },
  {
    icon: UserX,
    title: "No Personalization",
    desc: "No dedicated landing pages for campaigns. Some ads redirect to the homepage, pushing bounce rates above 70%.",
  },
  {
    icon: Database,
    title: "Weak Data Capture",
    desc: "No systematic CRM funnel. Missing the opportunity to build a first-party audience for long-term engagement.",
  },
];

export function ProblemSection() {
  const { ref, isInView } = useInView();

  return (
    <section className="slide-section py-24 sm:py-32 px-6" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className={`transition-all duration-700 ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <span className="text-sm font-medium tracking-[0.2em] uppercase text-primary mb-4 block">Problem Identified</span>
          <h2 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight">
            The site is <span className="text-gradient">leaking value</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl text-lg mb-12">
            Key issues preventing Silhouette from converting traffic into measurable outcomes.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {problems.map((p, i) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className={`rounded-xl border border-glow bg-card p-6 sm:p-8 transition-all duration-600 hover:glow-purple-sm ${isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${200 + i * 150}ms` }}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{p.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
