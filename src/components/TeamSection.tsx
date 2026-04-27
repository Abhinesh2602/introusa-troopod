import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, User } from "lucide-react";
import { cn } from "@/lib/utils";
import jyotishkoImg from "@/assets/team/jyotishko.jpeg";
import brendaImg from "@/assets/team/brenda.png";
import zviImg from "@/assets/team/zvi.png";
import neerajImg from "@/assets/team/neeraj.jpeg";
import vinitImg from "@/assets/team/vinit.jpeg";
import rahulImg from "@/assets/team/rahul.jpeg";
import ronakImg from "@/assets/team/ronakshah.jpg";
import karthikImg from "@/assets/team/karthikmandaville.jpg";
import seanImg from "@/assets/team/sean-simon.jpg";
import amazonLogo from "@/assets/founderslander/logos/amazon.png";
import shopifyLogo from "@/assets/platforms/shopify-plus-white.svg";
import walmartLogo from "@/assets/platforms/walmart-canada-retail-company-logo-walmart-logo-8f2ef989c5129c69f5bbe3dd6ecfdf1d.png";
import relayLogo from "@/assets/platforms/relay.png";

type LeaderLogo =
  | { name: string; type: "image"; src: string; height: number; offsetY?: number; noFilter?: boolean }
  | { name: string; type: "text"; render: () => JSX.Element };

const leaderLogos: LeaderLogo[] = [
  { name: "Amazon", type: "image", src: amazonLogo, height: 56 },
  { name: "Walmart", type: "image", src: walmartLogo, height: 48 },
  { name: "Shopify", type: "image", src: shopifyLogo, height: 44, noFilter: true },
  { name: "Relay Commerce", type: "image", src: relayLogo, height: 44, noFilter: true },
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
  { id: 7, name: "Ronak Shah", title: "Growth Advisor", bio: "Growth Advisor to 25+ DTC Brands", photo: ronakImg, objectPosition: "center 20%", scale: 1.0 },
  { id: 8, name: "Karthik", title: "Advisor", bio: "CEO Springworks · AI Assessments (Goodfit)", photo: karthikImg, objectPosition: "center 15%", scale: 1.0 },
  { id: 9, name: "Sean Simon", title: "Advisor", bio: "Co-Founder @ Blurbs & Cogent", photo: seanImg, objectPosition: "center 20%", scale: 1.0 },
];

const MemberCard = ({
  member,
  className,
  isActive,
  isTransitioning = true,
}: {
  member: Member;
  className?: string;
  isActive?: boolean;
  isTransitioning?: boolean;
}) => (
  <div
    className={cn(
      "rounded-xl bg-secondary/40 overflow-hidden flex flex-col h-full",
      isTransitioning ? "transition-all duration-500" : "",
      isActive === false
        ? "opacity-40 scale-95 border border-border"
        : isActive === true
        ? "opacity-100 scale-100 border border-primary/20 shadow-[0_30px_90px_-20px_hsl(262_83%_58%/0.35),0_0_0_1px_hsl(262_83%_58%/0.08)]"
        : "border border-border",
      className,
    )}
  >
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

const ADVISOR_CARD_WIDTH = 283;
const ADVISOR_CARD_GAP = 24;

const AdvisorsCarousel = ({ advisors }: { advisors: Member[] }) => {
  const total = advisors.length;
  const offset = total;
  const [current, setCurrent] = useState(offset);
  const [isTransitioning, setIsTransitioning] = useState(true);

  const prev = () => setCurrent((c) => Math.max(c - 1, offset - 1));
  const next = () => setCurrent((c) => Math.min(c + 1, offset + total));

  useEffect(() => {
    if (current === offset - 1) {
      const timer = window.setTimeout(() => {
        setIsTransitioning(false);
        setCurrent(offset + total - 1);
      }, 500);
      return () => window.clearTimeout(timer);
    }
    if (current === offset + total) {
      const timer = window.setTimeout(() => {
        setIsTransitioning(false);
        setCurrent(offset);
      }, 500);
      return () => window.clearTimeout(timer);
    }
  }, [current, offset, total]);

  useEffect(() => {
    if (!isTransitioning) {
      const frame = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => setIsTransitioning(true));
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [isTransitioning]);

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const mouseStartX = useRef<number | null>(null);
  const mouseStartY = useRef<number | null>(null);
  const swiped = useRef(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    swiped.current = false;
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null || swiped.current) return;
    const dx = e.touches[0].clientX - touchStartX.current;
    const dy = e.touches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      swiped.current = true;
      if (dx < 0) next();
      else prev();
    }
  };
  const handleTouchEnd = () => {
    touchStartX.current = null;
    touchStartY.current = null;
  };
  const handleMouseDown = (e: React.MouseEvent) => {
    mouseStartX.current = e.clientX;
    mouseStartY.current = e.clientY;
    swiped.current = false;
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (mouseStartX.current === null || mouseStartY.current === null || swiped.current) return;
    const dx = e.clientX - mouseStartX.current;
    const dy = e.clientY - mouseStartY.current;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
      swiped.current = true;
      if (dx < 0) next();
      else prev();
    }
  };
  const handleMouseUp = () => {
    mouseStartX.current = null;
    mouseStartY.current = null;
  };

  const items = [...advisors, ...advisors, ...advisors];
  const getTransform = () =>
    `translateX(calc(50% - ${current * (ADVISOR_CARD_WIDTH + ADVISOR_CARD_GAP) + ADVISOR_CARD_WIDTH / 2}px))`;
  const getRealIndex = (i: number) => ((i % total) + total) % total;
  const activeIndex = getRealIndex(current - offset);

  return (
    <div
      className="select-none cursor-grab active:cursor-grabbing overflow-x-clip max-w-[897px] mx-auto"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div
        className={cn(
          "flex items-stretch",
          isTransitioning ? "transition-transform duration-500 ease-in-out" : "",
        )}
        style={{ gap: `${ADVISOR_CARD_GAP}px`, transform: getTransform() }}
      >
        {items.map((member, i) => {
          const isActive = i === current;
          return (
            <div key={i} className="flex-shrink-0 self-stretch" style={{ width: ADVISOR_CARD_WIDTH }}>
              <MemberCard member={member} isActive={isActive} isTransitioning={isTransitioning} />
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-5 sm:gap-6 mt-10">
        <button
          onClick={prev}
          aria-label="Previous"
          className="w-11 h-11 rounded-full border border-border/80 bg-card/40 backdrop-blur-sm flex items-center justify-center hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          {advisors.map((_, i) => {
            const isActiveDot = activeIndex === i;
            return (
              <button
                key={i}
                onClick={() => {
                  setIsTransitioning(true);
                  setCurrent(offset + i);
                }}
                aria-label={`Go to advisor ${i + 1}`}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  isActiveDot ? "w-8 bg-primary" : "w-1.5 bg-border hover:bg-muted-foreground/60",
                )}
              />
            );
          })}
        </div>
        <button
          onClick={next}
          aria-label="Next"
          className="w-11 h-11 rounded-full border border-border/80 bg-card/40 backdrop-blur-sm flex items-center justify-center hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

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

          {/* Desktop: ShipFaster-style carousel with active/dim, arrows + dots */}
          <div className="hidden md:block mt-12 lg:mt-16">
            <AdvisorsCarousel advisors={visibleAdvisors} />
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
            <div className="flex w-max gap-6 animate-marquee">
              {[...leaderLogos, ...leaderLogos].map((logo, index) => (
                <div
                  key={`${logo.name}-${index}`}
                  className="flex h-16 min-w-[120px] items-center justify-center overflow-hidden"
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
          <div className="hidden md:flex md:flex-wrap md:justify-center gap-x-16 gap-y-6 items-center w-full">
            {leaderLogos.map((logo) => (
              <div key={logo.name} className="flex h-16 items-center justify-center overflow-hidden">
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
