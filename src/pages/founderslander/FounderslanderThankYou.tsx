import { BarChart3, CalendarDays, Clock3, Target, Zap } from "lucide-react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import troopodLogo from "@/assets/troopod-logo.png";
import "./founderslander.css";
import { trackMetaPageView } from "@/lib/metaPixel";

const stats = [
  {
    icon: Target,
    title: "25% Average Lift",
    description: "In conversion rates across clients",
  },
  {
    icon: BarChart3,
    title: "2x Faster Results",
    description: "Than traditional optimization",
  },
  {
    icon: Zap,
    title: "80% Automation",
    description: "Reducing manual effort significantly",
  },
  {
    icon: Target,
    title: "2x ROI Increase",
    description: "Average return on investment",
  },
];

const FounderslanderThankYou = () => {
  useEffect(() => {
    trackMetaPageView();
  }, []);

  return (
    <div className="founderslander min-h-screen bg-background text-foreground">
      <main className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,hsl(var(--primary)/0.14)_0%,transparent_45%)] pointer-events-none" />
        <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-4xl items-center px-4 py-12 sm:px-6">
          <section className="w-full text-center">
            <img src={troopodLogo} alt="Troopod" className="mx-auto mb-7 h-16 w-auto" />
            <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-5xl">
              Thank You for Choosing Troopod!
            </h1>
            <p className="mx-auto mt-4 max-w-3xl text-base text-muted-foreground sm:text-2xl">
              We're excited to show you how we can transform your business with our AI-powered solutions.
            </p>

            <div className="mt-8 rounded-2xl border border-border bg-black/35 px-5 py-6 sm:px-8 sm:py-8">
              <h2 className="font-display text-3xl font-bold">Next Steps</h2>
              <div className="mt-6 grid gap-5 text-left sm:grid-cols-2">
                <div className="flex items-start gap-3">
                  <Clock3 className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="text-lg font-bold">Quick Response</p>
                    <p className="text-sm text-muted-foreground">We'll reach out within 24 hours</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarDays className="mt-0.5 h-5 w-5 text-primary" />
                  <div>
                    <p className="text-lg font-bold">Personal Demo</p>
                    <p className="text-sm text-muted-foreground">Schedule your customized demo session</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
              {stats.map((item) => (
                <div key={item.title} className="rounded-xl border border-border bg-black/35 p-5">
                  <div className="flex items-center gap-2">
                    <item.icon className="h-4 w-4 text-primary" />
                    <p className="text-xl font-bold">{item.title}</p>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{item.description}</p>
                </div>
              ))}
            </div>

            <Link
              to="/founderslander"
              className="mt-10 inline-flex text-xl font-medium text-primary transition-opacity hover:opacity-80"
            >
              ← Back to Homepage
            </Link>
          </section>
        </div>
      </main>

      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <img src={troopodLogo} alt="Troopod" className="h-7 w-auto mx-auto" loading="lazy" decoding="async" />
          <p className="text-xs text-muted-foreground/50 mt-2">© 2026 Troopod. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default FounderslanderThankYou;
