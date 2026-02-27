import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import troopodLogo from "@/assets/troopod-logo.png";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const Header = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSolutionsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname === "/") {
      const el = document.getElementById("solutions");
      if (el) el.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/#solutions");
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 sm:px-6 md:px-12 h-16">
        <Link to="/" className="hidden md:block">
          <img src={troopodLogo} alt="Troopod" className="h-6 sm:h-7" />
        </Link>
        <Link to="/" className="md:hidden absolute left-1/2 -translate-x-1/2">
          <img src={troopodLogo} alt="Troopod" className="h-6 sm:h-7" />
        </Link>
        <div className="hidden md:flex items-center gap-4">
          <a
            href="/#solutions"
            onClick={handleSolutionsClick}
            className="inline-flex items-center justify-center rounded-lg bg-card text-foreground border border-border px-5 py-2 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Solutions
          </a>
          <Link
            to="/case-studies"
            className="inline-flex items-center justify-center rounded-lg bg-card text-foreground border border-border px-5 py-2 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            Case Studies
          </Link>
          <a
            href="mailto:hello@troopod.io"
            className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-5 py-2 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Tell us about your brand
          </a>
        </div>
        <div className="flex md:hidden items-center gap-2 w-full justify-between">
          <Sheet>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-card text-foreground border border-border"
              >
                <Menu className="h-4 w-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[82vw] max-w-xs">
              <SheetTitle className="text-left">Menu</SheetTitle>
              <nav className="mt-6 flex flex-col gap-3">
                <SheetClose asChild>
                  <a
                    href="/#solutions"
                    onClick={handleSolutionsClick}
                    className="inline-flex items-center justify-center rounded-lg bg-card text-foreground border border-border px-4 py-2.5 text-sm font-medium"
                  >
                    Solutions
                  </a>
                </SheetClose>
                <SheetClose asChild>
                  <Link
                    to="/case-studies"
                    className="inline-flex items-center justify-center rounded-lg bg-card text-foreground border border-border px-4 py-2.5 text-sm font-medium"
                  >
                    Case Studies
                  </Link>
                </SheetClose>
              </nav>
            </SheetContent>
          </Sheet>
          <a
            href="mailto:hello@troopod.io"
            className="inline-flex items-center justify-center rounded-lg bg-primary text-primary-foreground px-3 py-2 text-xs font-medium"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
