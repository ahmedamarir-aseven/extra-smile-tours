import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";

const nav = [
  { to: "/", label: "Home" },
  { to: "/tours", label: "Tours" },
  { to: "/destinations", label: "Destinations" },
  { to: "/about", label: "About" },
  { to: "/testimonials", label: "Reviews" },
  { to: "/blog", label: "Journal" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/90 backdrop-blur-xl border-b border-border/60 py-3 text-foreground"
          : "bg-gradient-to-b from-ink/60 via-ink/25 to-transparent py-5 text-background"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 shrink-0 group">
          <img
            src={logo}
            alt="Extra Smile Tours logo"
            className={`h-14 w-auto object-cover transition-all scale-110 ${scrolled ? "" : "brightness-0 invert"}`}
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: item.to === "/" }}
              className={`px-4 py-2 text-sm font-medium transition-colors relative ${
                scrolled
                  ? "text-foreground/75 hover:text-foreground data-[status=active]:text-primary"
                  : "text-background/80 hover:text-background data-[status=active]:text-primary-glow"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full gradient-sunset px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-warm hover:shadow-glow hover:-translate-y-0.5 transition-all"
          >
            Plan your trip →
          </Link>
        </div>

        <button
          onClick={() => setOpen((s) => !s)}
          className="lg:hidden p-2 rounded-full hover:bg-accent/60 transition"
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden mx-6 mt-3 rounded-2xl bg-background/95 backdrop-blur-xl border border-border shadow-soft p-4 flex flex-col gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              activeOptions={{ exact: item.to === "/" }}
              className="px-4 py-3 rounded-xl text-sm font-medium hover:bg-accent/50 data-[status=active]:text-primary data-[status=active]:bg-accent/40"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setOpen(false)}
            className="mt-2 text-center rounded-full gradient-sunset px-5 py-3 text-sm font-semibold text-primary-foreground"
          >
            Plan your trip
          </Link>
        </div>
      )}
    </header>
  );
}
