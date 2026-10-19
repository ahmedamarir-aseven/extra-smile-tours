import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

export function SiteFooter() {
  return (
    <footer className="relative mt-32 bg-ink text-background">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      <div className="mx-auto max-w-7xl px-6 py-20 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3 mb-5">
            <img src={logo} alt="" className="h-16 w-auto object-cover scale-110 brightness-0 invert" />
          </div>
          <p className="text-background/70 text-sm leading-relaxed max-w-md">
            Hand-crafted journeys across the dunes, medinas and mountains of Morocco.
            Every itinerary begins with a smile and ends with a story you'll tell forever.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Mail].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="h-10 w-10 rounded-full border border-background/15 flex items-center justify-center hover:bg-primary hover:border-primary transition-all"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="md:col-span-3">
          <div className="text-xs uppercase tracking-[0.2em] text-primary-glow mb-4">Explore</div>
          <ul className="space-y-3 text-sm text-background/80">
            {[
              { to: "/tours", label: "All Tours" },
              { to: "/destinations", label: "Destinations" },
              { to: "/about", label: "Our Story" },
              { to: "/testimonials", label: "Traveler Stories" },
              { to: "/blog", label: "Travel Journal" },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="hover:text-primary-glow transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-4">
          <div className="text-xs uppercase tracking-[0.2em] text-primary-glow mb-4">Contact</div>
          <ul className="space-y-3 text-sm text-background/80">
            <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 text-primary-glow shrink-0" /><span>14 Derb Sidi Bouloukat, Marrakech 40000, Morocco</span></li>
            <li className="flex gap-3"><Phone className="h-4 w-4 mt-0.5 text-primary-glow shrink-0" /><span>+212 524 38 44 12</span></li>
            <li className="flex gap-3"><Mail className="h-4 w-4 mt-0.5 text-primary-glow shrink-0" /><span>hello@extrasmiletours.com</span></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-background/50">
          <div>© {new Date().getFullYear()} Extra Smile Tours. All rights reserved.</div>
          <div>Crafted with care in Marrakech.</div>
        </div>
      </div>
    </footer>
  );
}
