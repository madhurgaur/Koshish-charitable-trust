import { Link } from "react-router-dom";
import { Heart, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => (
  <footer className="bg-foreground text-background">
    <div className="container py-16">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground font-display font-bold text-lg">K</div>
            <div className="leading-tight">
              <span className="block text-sm font-display font-bold">Koshish</span>
              <span className="block text-[10px] font-body opacity-70">Charitable Trust, Gorakhpur</span>
            </div>
          </div>
          <p className="text-sm opacity-70 leading-relaxed">
            Empowering children with mental disabilities since 2017. Providing free treatment, food, travel support, and disaster relief.
          </p>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-sm">Quick Links</h4>
          <div className="flex flex-col gap-2">
            {[["About Us", "/about/overview"], ["What We Do", "/what-we-do/mental-disability"], ["Our Partners", "/partners"], ["Get Connected", "/get-connected"], ["Donate", "/donate"]].map(([label, path]) => (
              <Link key={path} to={path} className="text-sm opacity-70 hover:opacity-100 transition-opacity">{label}</Link>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-sm">Contact</h4>
          <div className="flex flex-col gap-3 text-sm opacity-70">
            <div className="flex items-start gap-2"><MapPin className="h-4 w-4 mt-0.5 shrink-0" /> Gorakhpur, Uttar Pradesh, India</div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4 shrink-0" /> +91 XXXXX XXXXX</div>
            <div className="flex items-center gap-2"><Mail className="h-4 w-4 shrink-0" /> info@koshishtrust.org</div>
          </div>
        </div>

        <div>
          <h4 className="font-display font-semibold mb-4 text-sm">Make a Difference</h4>
          <p className="text-sm opacity-70 mb-4">Your support can change lives. Every contribution counts.</p>
          <Link to="/donate" className="inline-flex items-center gap-2 rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-secondary-foreground hover:opacity-90 transition-opacity">
            <Heart className="h-4 w-4" /> Donate Now
          </Link>
        </div>
      </div>

      <div className="mt-12 border-t border-background/10 pt-6 text-center text-xs opacity-50">
        © {new Date().getFullYear()} Koshish Charitable Trust, Gorakhpur. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
