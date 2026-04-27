import { User } from "lucide-react";
import { cn } from "@/lib/utils";
import jyotishkoImg from "@/assets/team/jyotishko.jpeg";
import brendaImg from "@/assets/team/brenda.png";
import zviImg from "@/assets/team/zvi.png";
import neerajImg from "@/assets/team/neeraj.jpeg";
import vinitImg from "@/assets/team/vinit.jpeg";
import rahulImg from "@/assets/team/rahul.jpeg";
import ronakImg from "@/assets/team/ronak-shah.png";
import karthikImg from "@/assets/team/karthik.jpeg";
import seanImg from "@/assets/team/sean-simon.jpg";
import amazonLogo from "@/assets/founderslander/logos/amazon.png";
import shopifyLogo from "@/assets/platforms/shopify-plus-white.svg";

type LeaderLogo =
  | { name: string; type: "image"; src: string; height: number; offsetY?: number; noFilter?: boolean }
  | { name: string; type: "text"; render: () => JSX.Element };

const leaderLogos: LeaderLogo[] = [
  { name: "Amazon", type: "image", src: amazonLogo, height: 44 },
  {
    name: "Walmart",
    type: "text",
    render: () => (
      <span className="font-sans font-bold tracking-tight text-white text-3xl leading-none">
        Walmart
      </span>
    ),
  },
  { name: "Shopify", type: "image", src: shopifyLogo, height: 36, noFilter: true },
  {
    name: "Relay Commerce",
    type: "text",
    render: () => (
      <span className="font-sans font-semibold tracking-tight text-white text-3xl leading-none">
        Relay Commerce
      </span>
    ),
  },
];

type Member = {
  id: number;
  name: string;
  title: string;
  bio: string;
  photo?: string;
  objectPosition?: string;
  scale?: number;
};

const founders: Member[] = [
  { id: 1, name: "Neeraj Joshi", title: "CEO @ Troopod", bio: "Early product at Spinny ($2B Giant)", photo: neerajImg, objectPosition: "center 20%", scale: 1.45 },
  { id: 2, name: "Rahul Bhola", title: "CTO @ Troopod", bio: "Early tech at Lenskart ($6B giant)", photo: rahulImg, objectPosition: "center 20%", scale: 1.0 },
  { id: 3, name: "Vinit Singh", title: "CBO @ Troopod", bio: "Early growth at Spinny ($2B Giant)", photo: vinitImg, objectPosition: "center 20%", scale: 1.0 },
];

const advisors: Member[] = [
  { id: 4, name: "Jyotishko Dutta", title: "Product Advisor", bio: "Digital Lead @ Shopify, Ex-Allbirds", photo: jyotishkoImg, objectPosition: "center 20%" },
  { id: 5, name: "Brenda Lando Fridman", title: "GTM Advisor", bio: "Partner Stage 2 Capital, GTM Fund", photo: brendaImg, objectPosition: "center 20%", scale: 1.075 },
  { id: 6, name: "Zvi Cole", title: "Product Advisor", bio: "Founder ZMG Advisors, Ex-Revlon, Nivea", photo: zviImg, objectPosition: "center 15%", scale: 1.175 },
  { id: 7, name: "Ronak Shah", title: "Growth Advisor", bio: "Growth Advisor to 25+ DTC Brands", photo: ronakImg, objectPosition: "center 30%", scale: 1.05 },
  { id: 8, name: "Karthik", title: "Advisor", bio: "CEO Springworks · AI Assessments (Goodfit)", photo: karthikImg, objectPosition: "center 25%", scale: 1.1 },
  { id: 9, name: "Sean Simon", title: "Advisor", bio: "Co-Founder @ Blurbs & Cogent", photo: seanImg, objectPosition: "center 35%", scale: 1.0 },
];

const MemberCard = ({ member, className }: { member: Member; className?: string }) => (
  <div className={cn("rounded-xl border border-border bg-secondary/40 overflow-hidden flex flex-col", className)}>
    <div className="aspect-[3/4] bg-secondary/60 flex items-center justify-center overflow-hidden">
      {member.photo ? (
        <img
          src={member.photo}
          alt={member.name}
          className="w-full h-full object-cover"
          style={{
            objectPosition: member.objectPosition || "top",
            transform: member.scale ? `scale(${member.scale})` : undefined,
          }}
        />
      ) : (
        <User className="w-12 h-12 text-muted-foreground/40" />
      )}
    </div>
    <div className="p-4 text-left space-y-1">
      <p className="text-sm font-semibold text-foreground">{member.name}</p>
      <p className="text-xs text-primary/80">{member.title}</p>
      <p className="text-xs text-muted-foreground leading-relaxed mt-1">{member.bio}</p>
    </div>
  </div>
);

type TeamSectionProps = {
  maxMembers?: number;
  className?: string;
  headingClassName?: string;
};

const TeamSection = ({ maxMembers, className, headingClassName }: TeamSectionProps) => {
  const founderLimit = typeof maxMembers === "number" ? Math.min(maxMembers, founders.length) : founders.length;
  const advisorLimit = typeof maxMembers === "number" ? Math.max(0, maxMembers - founders.length) : advisors.length;
  const visibleFounders = founders.slice(0, founderLimit);
  const visibleAdvisors = advisors.slice(0, advisorLimit);

  return (
    <section className={cn("section-padding text-center", className)}>
      <div className="max-w-6xl mx-auto">
        <h2 className={cn("text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight", headingClassName)}>
          <span className="text-gradient">Built by operators</span>{" "}
          who've owned growth at billion-dollar consumer brands
        </h2>

        <div className="mt-16 md:mt-20">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
            {visibleFounders.map((member) => (
              <MemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </div>

      {visibleAdvisors.length > 0 && (
        <>
          {/* Mobile: static 2-column grid */}
          <div className="md:hidden max-w-4xl mx-auto mt-10">
            <div className="grid grid-cols-2 gap-4">
              {visibleAdvisors.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>

          {/* Desktop: full-width marquee, scrolling right */}
          <div className="hidden md:block -mx-6 md:-mx-12 lg:-mx-24 mt-12 lg:mt-16 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
            <div className="flex gap-6 w-max animate-marquee-reverse">
              {[...visibleAdvisors, ...visibleAdvisors, ...visibleAdvisors, ...visibleAdvisors].map((member, i) => (
                <MemberCard
                  key={`${member.id}-${i}`}
                  member={member}
                  className="w-72 shrink-0"
                />
              ))}
            </div>
          </div>
        </>
      )}

      <div className="max-w-6xl mx-auto">
        {/* Divider */}
        <div className="flex justify-center mt-12 md:mt-16">
          <hr className="border-t border-border w-[25%]" />
        </div>

        {/* Backed by Leaders */}
        <div className="mt-7 md:mt-10 text-center">
          <p className="text-sm font-medium text-muted-foreground tracking-widest uppercase" style={{ marginBottom: '25px' }}>
            Backed by Leaders from
          </p>
          <div className="relative md:hidden overflow-hidden">
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-8 bg-gradient-to-r from-background to-transparent" />
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-8 bg-gradient-to-l from-background to-transparent" />
            <div className="flex w-max gap-10 animate-marquee">
              {[...leaderLogos, ...leaderLogos].map((logo, index) => (
                <div
                  key={`${logo.name}-${index}`}
                  className="flex h-12 min-w-[140px] items-center justify-center overflow-hidden"
                >
                  {logo.type === "image" ? (
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className={`w-auto object-contain ${logo.noFilter ? "" : "brightness-0 invert"}`}
                      style={{ height: `${logo.height}px`, transform: logo.offsetY ? `translateY(${logo.offsetY}px)` : undefined, opacity: 0.21 }}
                    />
                  ) : (
                    <span style={{ opacity: 0.21 }}>{logo.render()}</span>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="hidden md:flex md:flex-wrap md:justify-around gap-8 items-center w-full">
            {leaderLogos.map((logo) => (
              <div key={logo.name} className="flex h-12 items-center justify-center overflow-hidden">
                {logo.type === "image" ? (
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className={`w-auto object-contain ${logo.noFilter ? "" : "brightness-0 invert"}`}
                    style={{ height: `${logo.height}px`, transform: logo.offsetY ? `translateY(${logo.offsetY}px)` : undefined, opacity: 0.21 }}
                  />
                ) : (
                  <span style={{ opacity: 0.21 }}>{logo.render()}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;
