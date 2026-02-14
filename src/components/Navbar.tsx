import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

const aboutDropdown = [
  { label: "Overview", path: "/about/overview" },
  { label: "Mission & Vision", path: "/about/mission-vision" },
  { label: "Governing Council", path: "/about/governing-council" },
  { label: "Our Team", path: "/about/our-team" },
  { label: "Awards & Recognition", path: "/about/awards" },
  { label: "Certificates", path: "/about/certificates" },
  { label: "Financials", path: "/about/financials" },
];

const whatWeDoDropdown = [
  { label: "Mental Disability Treatment", path: "/what-we-do/mental-disability" },
  { label: "Free Food & Travel Support", path: "/what-we-do/free-food-travel" },
  { label: "Professional Therapy", path: "/what-we-do/professional-therapy" },
  { label: "Disaster Relief", path: "/what-we-do/disaster-relief" },
];

interface DropdownProps {
  label: string;
  items: { label: string; path: string }[];
  mobile?: boolean;
  onNavigate?: () => void;
}

const NavDropdown = ({ label, items, mobile, onNavigate }: DropdownProps) => {
  const [open, setOpen] = useState(false);

  if (mobile) {
    return (
      <div>
        <button
          onClick={() => setOpen(!open)}
          className="flex w-full items-center justify-between py-2 font-body text-sm font-medium text-foreground"
        >
          {label}
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {open && (
          <div className="ml-4 flex flex-col gap-1 border-l-2 border-primary/20 pl-3">
            {items.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={onNavigate}
                className="py-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="group relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button className="flex items-center gap-1 py-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
        {label}
        <ChevronDown className="h-3.5 w-3.5" />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 min-w-[220px] rounded-lg border bg-card p-2 shadow-lg">
          {items.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2 text-sm text-foreground hover:bg-muted hover:text-primary transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground font-display font-bold text-lg">
            K
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-display font-bold text-foreground">Koshish</span>
            <span className="block text-[10px] font-body text-muted-foreground">Charitable Trust</span>
          </div>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-6 lg:flex">
          <Link to="/" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Home</Link>
          <NavDropdown label="About Us" items={aboutDropdown} />
          <NavDropdown label="What We Do" items={whatWeDoDropdown} />
          <Link to="/partners" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Our Partners</Link>
          <Link to="/get-connected" className="text-sm font-medium text-foreground hover:text-primary transition-colors">Get Connected</Link>
          <Link
            to="/donate"
            className="rounded-full bg-secondary px-5 py-2 text-sm font-semibold text-secondary-foreground hover:opacity-90 transition-opacity"
          >
            Donate Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-foreground">
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t bg-background p-4 lg:hidden">
          <div className="flex flex-col gap-1">
            <Link to="/" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium text-foreground">Home</Link>
            <NavDropdown label="About Us" items={aboutDropdown} mobile onNavigate={() => setMobileOpen(false)} />
            <NavDropdown label="What We Do" items={whatWeDoDropdown} mobile onNavigate={() => setMobileOpen(false)} />
            <Link to="/partners" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium text-foreground">Our Partners</Link>
            <Link to="/get-connected" onClick={() => setMobileOpen(false)} className="py-2 text-sm font-medium text-foreground">Get Connected</Link>
            <Link
              to="/donate"
              onClick={() => setMobileOpen(false)}
              className="mt-2 block rounded-full bg-secondary px-5 py-2.5 text-center text-sm font-semibold text-secondary-foreground"
            >
              Donate Now
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
