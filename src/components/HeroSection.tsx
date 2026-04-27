import troopodLogo from "@/assets/troopod-logo.png";
import essorLogo from "@/assets/brands/ESSOR_Logo-320x83-black.webp";
import obviLogo from "@/assets/brands/obvi.png";
import colgateLogo from "@/assets/brands/colgate.png";
import martinMonroeLogo from "@/assets/brands/martinmonroe_cover.png";
import homelaneLogo from "@/assets/brands/homelane.webp";
import naturalsSalonLogo from "@/assets/founderslander/logos/naturals.png";
import bombayShavingLogo from "@/assets/founderslander/logos/bombay-shaving-co.png";
import miaByTanishqLogo from "@/assets/brands/mia-by-tanishq.png";
import titanLogo from "@/assets/brands/titan.png";

type TrustLogo =
  | { name: string; type: "image"; src: string; imgClass?: string }
  | { name: string; type: "text"; render: () => JSX.Element };

const trustLogos: TrustLogo[] = [
  { name: "Essor", type: "image", src: essorLogo },
  { name: "Obvi", type: "image", src: obviLogo },
  { name: "Titan", type: "image", src: titanLogo },
  {
    name: "Colgate",
    type: "image",
    src: colgateLogo,
    imgClass: "scale-[3.2] sm:scale-[3.9] max-h-full",
  },
  {
    name: "Martin Monroe",
    type: "image",
    src: martinMonroeLogo,
    imgClass: "scale-[2.2] translate-y-1 max-h-full",
  },
  {
    name: "NJRAMs",
    type: "text",
    render: () => (
      <span className="font-mono font-bold tracking-wider flex items-baseline gap-0.5">
        <span className="text-[#1a1a2e]/60 text-xs tracking-[3px]">NJ</span>
        <span className="text-[#1a1a2e] text-2xl">RAMS</span>
      </span>
    ),
  },
  {
    name: "Mia by Tanishq",
    type: "image",
    src: miaByTanishqLogo,
    imgClass: "scale-[1.35] max-h-full",
  },
  { name: "Naturals Salon", type: "image", src: naturalsSalonLogo },
  { name: "HomeLane", type: "image", src: homelaneLogo },
  {
    name: "BSC",
    type: "image",
    src: bombayShavingLogo,
    imgClass: "scale-[1.4] max-h-full",
  },
];

const HeroSection = () => {
  return (
    <section className="section-padding text-center">
      <div className="max-w-6xl mx-auto flex flex-col items-center w-full">
        <div className="flex flex-col items-center gap-1 py-10 sm:py-14 md:py-28">
          <img src={troopodLogo} alt="Troopod" className="h-14 sm:h-16 md:h-28" />
          <p className="text-base sm:text-lg md:text-xl font-medium bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(90deg, hsl(0 0% 95%) 0%, hsl(262 83% 58%) 100%)' }}>
            AI-native website growth partner
          </p>
        </div>
        <p className="text-muted-foreground text-base sm:text-lg md:text-xl lg:text-2xl">
          Engineered for marketing teams that move fast
        </p>
      </div>

      <div className="-mx-6 md:-mx-12 lg:-mx-24 mt-10 md:mt-14 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex gap-6 w-max animate-marquee">
          {[...trustLogos, ...trustLogos, ...trustLogos, ...trustLogos].map((logo, i) => (
            <div key={`${logo.name}-${i}`} className="flex-shrink-0">
              <div className="h-20 w-44 rounded-lg bg-white flex items-center justify-center overflow-hidden p-4">
                {logo.type === "image" ? (
                  <img
                    src={logo.src}
                    alt={logo.name}
                    className={`max-w-full object-contain ${logo.imgClass ?? "max-h-full"}`}
                  />
                ) : (
                  logo.render()
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
