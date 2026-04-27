import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";
import primalWebpage from "@/assets/webpages/8primal-webpage.png";
import anomalyWebpage from "@/assets/webpages/anomaly-webpage-2.png";
import flexproWebpage from "@/assets/webpages/flexpro-meals-webpage.png";
import wondercowWebpage from "@/assets/webpages/wondercow-webpage.png";
import ericAvatar from "@/assets/clients/martin-monroe.png";
import ronakAvatar from "@/assets/clients/ronak-shah.png";
import joshAvatar from "@/assets/clients/josh-pasour.png";

const productCards = [
  {
    image: anomalyWebpage,
    imageAlt: "Anomaly landing page",
    domain: "tryanomaly.com",
    title: "Idea → Dev in 48 hours",
    description: "From concept to a fully functional page, ready to launch",
    quote:
      "We went from idea to a fully functional page in under 48 hours, something that would normally take weeks, if not months.",
    author: "Ronak Shah, Obvi",
    avatar: ronakAvatar,
  },
  {
    image: flexproWebpage,
    imageAlt: "FlexPro Meals landing page",
    domain: "flexpromeals.com",
    title: "Manus → Dev in 24 hours",
    description: "From Manus to a fully functional page, ready to go live",
    quote:
      "We asked if they could take a design from Manus to live, and they delivered it quickly, without any friction. It shows the adaptability of the team.",
    author: "Eric Vaughn, Martin Monroe",
    avatar: ericAvatar,
  },
  {
    image: primalWebpage,
    imageAlt: "8Primal landing page",
    domain: "8primal.com",
    title: "Figma → Full website live in 2 weeks",
    description: "From design to complete website launch without any delays",
    quote:
      "I haven't seen this kind of speed to go live before. Highly recommend for teams looking to launch quickly.",
    author: "Eric Vaughn, Martin Monroe",
    avatar: ericAvatar,
  },
  {
    image: wondercowWebpage,
    imageAlt: "Wondercow landing page",
    domain: "wondercow.com",
    title: "Idea → Design in 24 hours",
    description: "From brief to final landing page design, with minimal to-and-fros",
    quote:
      "We shared minimal context, and Troopod delivered a complete landing page design within 24 hours, with almost no back-and-forth. The speed was impressive.",
    author: "Josh Pasour, NJRAMS",
    avatar: joshAvatar,
  },
];

const ShipFasterSection = () => {
  const total = productCards.length;
  const offset = total;
  const [current, setCurrent] = useState(offset);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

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
        window.requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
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

  const items = [...productCards, ...productCards, ...productCards];

  const cardWidth = isMobile ? 300 : 540;
  const cardGap = isMobile ? 16 : 24;

  const getTransform = () =>
    `translateX(calc(50% - ${current * (cardWidth + cardGap) + cardWidth / 2}px))`;

  const getRealIndex = (i: number) => ((i % total) + total) % total;
  const activeIndex = getRealIndex(current - offset);

  return (
    <section
      className="section-padding overflow-x-clip relative select-none cursor-grab active:cursor-grabbing"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/4 bottom-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 55%, hsl(262 83% 58% / 0.14), transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-center leading-tight tracking-tight mb-16 md:mb-20">
          How agencies{" "}
          <span
            className="bg-clip-text text-transparent"
            style={{ backgroundImage: "linear-gradient(90deg, hsl(262 83% 58%) 0%, hsl(0 0% 95%) 100%)" }}
          >
            ship faster with TrooLaunch
          </span>
        </h2>
      </div>

      <div className="relative">
        <div
          className={`flex items-stretch gap-4 sm:gap-6 ${isTransitioning ? "transition-transform duration-500 ease-in-out" : ""}`}
          style={{ transform: getTransform() }}
        >
          {items.map((card, i) => {
            const isActive = i === current;
            return (
              <div key={i} className="flex-shrink-0 self-stretch" style={{ width: cardWidth }}>
                <div
                  className={`bg-card rounded-2xl overflow-hidden h-full flex flex-col ${isTransitioning ? "transition-all duration-500" : ""} ${
                    isActive
                      ? "opacity-100 scale-100 border border-primary/20 shadow-[0_30px_90px_-20px_hsl(262_83%_58%/0.35),0_0_0_1px_hsl(262_83%_58%/0.08)]"
                      : "opacity-40 scale-95 border border-border"
                  }`}
                >
                  <div className="w-full aspect-[16/10] bg-gradient-to-b from-secondary to-background overflow-hidden flex flex-col">
                    <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border/60 bg-background/40 backdrop-blur-sm flex-shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
                      <div className="flex-1 flex justify-center">
                        <span className="text-[10px] sm:text-[11px] text-muted-foreground font-mono tracking-wide bg-secondary/70 px-3 py-0.5 rounded-md">
                          {card.domain}
                        </span>
                      </div>
                      <span className="w-10" />
                    </div>
                    <div className="flex-1 overflow-hidden">
                      <img
                        src={card.image}
                        alt={card.imageAlt}
                        className="w-full h-full object-cover object-top"
                        loading="lazy"
                      />
                    </div>
                  </div>
                  <div className="p-6 sm:p-7 space-y-5 flex flex-col flex-1">
                    <div>
                      <h3 className="text-xl font-semibold text-primary leading-snug">{card.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed mt-2">{card.description}</p>
                    </div>
                    {card.quote && card.author && (
                      <div className="border-t border-border/60 pt-5 flex flex-col sm:flex-row gap-4 sm:items-start">
                        <div className="flex gap-3 flex-1 min-w-0">
                          <Quote
                            className="w-5 h-5 text-primary/60 flex-shrink-0 mt-0.5"
                            style={{ transform: "scaleX(-1)" }}
                            aria-hidden
                          />
                          <p className="text-foreground/85 italic text-sm leading-relaxed">{card.quote}</p>
                        </div>
                        <div className="flex sm:flex-col items-center gap-2 sm:gap-2 flex-shrink-0">
                          {card.avatar ? (
                            <img
                              src={card.avatar}
                              alt={card.author.split(", ")[0]}
                              className="w-10 h-10 rounded-full object-cover border border-primary/20"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/40 to-primary/10 border border-primary/20 flex items-center justify-center">
                              <span className="text-sm font-semibold text-primary/80">
                                {card.author.split(" ").map((w) => w[0]).slice(0, 2).join("")}
                              </span>
                            </div>
                          )}
                          <div className="sm:text-center">
                            <p className="text-xs font-medium text-foreground/80 whitespace-nowrap">
                              {card.author.split(", ")[0]}
                            </p>
                            <p className="text-[10px] text-muted-foreground whitespace-nowrap">
                              {card.author.split(", ")[1]}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-center gap-5 sm:gap-6 mt-10">
        <button
          onClick={prev}
          className="w-11 h-11 rounded-full border border-border/80 bg-card/40 backdrop-blur-sm flex items-center justify-center hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all"
          aria-label="Previous"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2">
          {productCards.map((_, i) => {
            const isActiveDot = activeIndex === i;
            return (
              <button
                key={i}
                onClick={() => {
                  setIsTransitioning(true);
                  setCurrent(offset + i);
                }}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActiveDot ? "w-8 bg-primary" : "w-1.5 bg-border hover:bg-muted-foreground/60"
                }`}
              />
            );
          })}
        </div>
        <button
          onClick={next}
          className="w-11 h-11 rounded-full border border-border/80 bg-card/40 backdrop-blur-sm flex items-center justify-center hover:border-primary/50 hover:bg-primary/5 hover:text-primary transition-all"
          aria-label="Next"
        >
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
};

export default ShipFasterSection;
