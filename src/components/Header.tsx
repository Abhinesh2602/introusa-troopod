import troopodLogo from "@/assets/troopod-logo.png";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-12 h-16">
        <img src={troopodLogo} alt="Troopod" className="h-7" />
        <a
          href="mailto:hello@troopod.io"
          className="hidden md:inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-2 text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Tell us about your brand
        </a>
      </div>
    </header>
  );
};

export default Header;
