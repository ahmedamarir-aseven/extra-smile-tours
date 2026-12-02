import { Link } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { Menu, X, ChevronDown, Check, Sparkles, Search, Heart } from "lucide-react";
import logo from "@/assets/est-logo.png";
import logoDark from "@/assets/est-logo-dark.png";
import { TourSearchModal } from "@/components/TourSearchModal";
import { useFavorites } from "@/services/favorites";
import { useTranslation, type LanguageCode } from "@/services/i18n";
import { stripLocalePrefix } from "@/services/localeUrl";
import { useCurrency, currencies, type CurrencyCode } from "@/services/currency";

function FlagUK({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={`${className} rounded-[2px] overflow-hidden shrink-0 shadow-2xs`}>
      <clipPath id="uk-clip">
        <rect width="60" height="40" rx="3" />
      </clipPath>
      <g clipPath="url(#uk-clip)">
        <path d="M0,0 v40 h60 v-40 z" fill="#012169" />
        <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="8" />
        <path d="M0,0 L60,40" stroke="#C8102E" strokeWidth="4" />
        <path d="M60,0 L0,40" stroke="#C8102E" strokeWidth="4" />
        <path d="M30,0 v40 M0,20 h60" stroke="#fff" strokeWidth="12" />
        <path d="M30,0 v40 M0,20 h60" stroke="#C8102E" strokeWidth="7" />
      </g>
    </svg>
  );
}

function FlagFR({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={`${className} rounded-[2px] overflow-hidden shrink-0 shadow-2xs`}>
      <rect width="20" height="40" fill="#002395" />
      <rect x="20" width="20" height="40" fill="#ffffff" />
      <rect x="40" width="20" height="40" fill="#ED2939" />
    </svg>
  );
}

function FlagMA({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={`${className} rounded-[2px] overflow-hidden shrink-0 shadow-2xs`}>
      <rect width="60" height="40" fill="#C1272D" />
      <polygon
        points="30,9 33.8,21.5 23.5,14 36.5,14 26.2,21.5"
        fill="none"
        stroke="#006233"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FlagES({ className = "w-4 h-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 40" className={`${className} rounded-[2px] overflow-hidden shrink-0 shadow-2xs`}>
      <rect width="60" height="10" fill="#AA151B" />
      <rect y="10" width="60" height="20" fill="#F1BF00" />
      <rect y="30" width="60" height="10" fill="#AA151B" />
    </svg>
  );
}

const languages = [
  { code: "EN", label: "English", Flag: FlagUK },
  { code: "FR", label: "Français", Flag: FlagFR },
  { code: "ES", label: "Español", Flag: FlagES },
  { code: "AR", label: "العربية", Flag: FlagMA },
] as const;

type LangCode = (typeof languages)[number]["code"];

export function SiteHeader({ solidHeader = false }: { solidHeader?: boolean }) {
  const { language, setLanguage, t } = useTranslation();
  const { currency, setCurrency } = useCurrency();
  const { count: favoritesCount } = useFavorites();
  const [scrolled, setScrolled] = useState(false);
  const useSolidBar = scrolled || solidHeader;
  const [open, setOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [showBuilderHint, setShowBuilderHint] = useState(true);
  const localeRef = useRef<HTMLDivElement>(null);

  const builderHintText = {
    EN: "Build your custom tour",
    FR: "Créez votre circuit",
    ES: "Diseña tu viaje",
    AR: "صمّم رحلتك الخاصة",
  }[language];

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.sessionStorage.getItem("est_dismiss_menu_hint") === "1") {
      setShowBuilderHint(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setShowBuilderHint(false);
    }, 9500);
    return () => window.clearTimeout(timer);
  }, []);

  const dismissBuilderHint = () => {
    setShowBuilderHint(false);
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem("est_dismiss_menu_hint", "1");
    }
  };

  const navItems = [
    { to: "/tours", label: t.nav.tours },
    { to: "/destinations", label: t.nav.destinations },
    { to: "/about", label: t.nav.about },
    { to: "/testimonials", label: t.nav.reviews },
    { to: "/blog", label: t.nav.journal },
    { to: "/contact", label: t.nav.contact },
  ] as const;

  const activeLang = languages.find((l) => l.code === language) || languages[0];
  const ActiveFlag = activeLang.Flag;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (localeRef.current && !localeRef.current.contains(e.target as Node)) {
        setLocaleOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-[100] transition-all duration-300 ${
          useSolidBar
            ? "bg-background/90 backdrop-blur-md border-b border-border/40 py-2.5 text-foreground shadow-xs"
            : "bg-gradient-to-b from-black/60 via-black/25 to-transparent text-white py-3.5"
        }`}
      >
      <div className="mx-auto max-w-7xl px-4 sm:px-8 flex items-center justify-between gap-3 sm:gap-6">
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={(e) => {
            if (stripLocalePrefix(window.location.pathname) === "/") {
              e.preventDefault();
              const heroEl = document.getElementById("hero");
              if (heroEl) {
                heroEl.scrollIntoView({ behavior: "smooth" });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }
          }}
          className="flex items-center shrink-0 group cursor-pointer"
        >
          <img
            src={useSolidBar ? logoDark : logo}
            alt="Extra Smile Travel logo"
            className="h-10 md:h-11 w-auto object-contain transition-all duration-300 group-hover:opacity-90"
          />
        </Link>

        {/* Clean, Airy Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
          <Link
            to="/tours"
            className={`px-3 py-1.5 rounded-full text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-all ${
              useSolidBar
                ? "text-foreground/75 hover:text-foreground hover:bg-muted/60 data-[status=active]:text-primary-deep data-[status=active]:bg-primary/10 data-[status=active]:font-semibold"
                : "text-white/80 hover:text-white hover:bg-white/10 data-[status=active]:text-white data-[status=active]:bg-white/20 data-[status=active]:font-semibold"
            }`}
          >
            {t.nav.tours}
          </Link>
          <Link
            to="/destinations"
            className={`px-3 py-1.5 rounded-full text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-all ${
              useSolidBar
                ? "text-foreground/75 hover:text-foreground hover:bg-muted/60 data-[status=active]:text-primary-deep data-[status=active]:bg-primary/10 data-[status=active]:font-semibold"
                : "text-white/80 hover:text-white hover:bg-white/10 data-[status=active]:text-white data-[status=active]:bg-white/20 data-[status=active]:font-semibold"
            }`}
          >
            {t.nav.destinations}
          </Link>
          <Link
            to="/about"
            className={`px-3 py-1.5 rounded-full text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-all ${
              useSolidBar
                ? "text-foreground/75 hover:text-foreground hover:bg-muted/60 data-[status=active]:text-primary-deep data-[status=active]:bg-primary/10 data-[status=active]:font-semibold"
                : "text-white/80 hover:text-white hover:bg-white/10 data-[status=active]:text-white data-[status=active]:bg-white/20 data-[status=active]:font-semibold"
            }`}
          >
            {t.nav.about}
          </Link>
          <Link
            to="/testimonials"
            className={`px-3 py-1.5 rounded-full text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-all ${
              useSolidBar
                ? "text-foreground/75 hover:text-foreground hover:bg-muted/60 data-[status=active]:text-primary-deep data-[status=active]:bg-primary/10 data-[status=active]:font-semibold"
                : "text-white/80 hover:text-white hover:bg-white/10 data-[status=active]:text-white data-[status=active]:bg-white/20 data-[status=active]:font-semibold"
            }`}
          >
            {t.nav.reviews}
          </Link>
          <Link
            to="/blog"
            className={`px-3 py-1.5 rounded-full text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-all ${
              useSolidBar
                ? "text-foreground/75 hover:text-foreground hover:bg-muted/60 data-[status=active]:text-primary-deep data-[status=active]:bg-primary/10 data-[status=active]:font-semibold"
                : "text-white/80 hover:text-white hover:bg-white/10 data-[status=active]:text-white data-[status=active]:bg-white/20 data-[status=active]:font-semibold"
            }`}
          >
            {t.nav.journal}
          </Link>
          <Link
            to="/contact"
            className={`px-3 py-1.5 rounded-full text-[13px] font-medium tracking-wide whitespace-nowrap shrink-0 transition-all ${
              useSolidBar
                ? "text-foreground/75 hover:text-foreground hover:bg-muted/60 data-[status=active]:text-primary-deep data-[status=active]:bg-primary/10 data-[status=active]:font-semibold"
                : "text-white/80 hover:text-white hover:bg-white/10 data-[status=active]:text-white data-[status=active]:bg-white/20 data-[status=active]:font-semibold"
            }`}
          >
            {t.nav.contact}
          </Link>
        </nav>

        {/* Right Actions: Search + Favorites + Unified Locale Pill + Primary CTA */}
        <div className="hidden lg:flex items-center gap-2.5">
          {/* Search Button */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search tours and activities"
            title="Search tours & activities"
            className={`inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all cursor-pointer shrink-0 ${
              useSolidBar
                ? "bg-muted/40 hover:bg-muted/80 border-border/50 text-foreground"
                : "bg-white/10 hover:bg-white/20 border-white/20 text-white backdrop-blur-xs"
            }`}
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Favorites Link */}
          <Link
            to="/favorites"
            aria-label="Saved favorite tours"
            title="Favorites"
            className={`relative inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all shrink-0 ${
              useSolidBar
                ? "bg-muted/40 hover:bg-muted/80 border-border/50 text-foreground"
                : "bg-white/10 hover:bg-white/20 border-white/20 text-white backdrop-blur-xs"
            }`}
          >
            <Heart className={`w-4 h-4 ${favoritesCount > 0 ? "fill-rose-500 text-rose-500" : ""}`} />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center leading-none shadow-xs">
                {favoritesCount}
              </span>
            )}
          </Link>

          {/* Unified Compact Locale Dropdown (Language + Currency in one sleek pill) */}
          <div ref={localeRef} className="relative">
            <button
              onClick={() => setLocaleOpen((s) => !s)}
              aria-label="Select language and currency"
              aria-expanded={localeOpen}
              className={`flex items-center gap-1.5 h-8.5 px-3 rounded-full text-xs font-semibold tracking-wide transition-all border cursor-pointer ${
                useSolidBar
                  ? "bg-muted/40 hover:bg-muted/80 border-border/50 text-foreground"
                  : "bg-white/10 hover:bg-white/20 border-white/20 text-white backdrop-blur-xs"
              }`}
            >
              <ActiveFlag className="w-3.5 h-2.5" />
              <span>{language}</span>
              <span className="opacity-40 font-light">|</span>
              <span className="text-[11px] font-bold">{currency}</span>
              <ChevronDown
                className={`h-3 w-3 opacity-60 transition-transform duration-200 ml-0.5 ${
                  localeOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {localeOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 rounded-2xl bg-background/95 backdrop-blur-xl border border-border/80 shadow-xl p-2 z-50 animate-fade-in space-y-2">
                {/* Languages Group */}
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground px-2 py-1">
                    {t.nav.language}
                  </div>
                  <div className="space-y-0.5">
                    {languages.map((l) => {
                      const ItemFlag = l.Flag;
                      const isSelected = language === l.code;
                      return (
                        <button
                          key={l.code}
                          onClick={() => {
                            setLanguage(l.code as LanguageCode);
                            setLocaleOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-xl text-xs font-medium transition cursor-pointer ${
                            isSelected
                              ? "bg-primary/15 text-primary-deep font-bold"
                              : "text-foreground hover:bg-muted"
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <ItemFlag className="w-3.5 h-2.5" />
                            <span>{l.label}</span>
                          </div>
                          {isSelected && <Check className="h-3 w-3 text-primary-deep shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Currency Group */}
                <div className="pt-1.5 border-t border-border/50">
                  <div className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground px-2 py-1">
                    {t.nav.currency}
                  </div>
                  <div className="grid grid-cols-2 gap-1">
                    {(Object.keys(currencies) as CurrencyCode[]).map((c) => {
                      const isSelected = currency === c;
                      return (
                        <button
                          key={c}
                          onClick={() => {
                            setCurrency(c);
                            setLocaleOpen(false);
                          }}
                          className={`px-2 py-1.5 rounded-xl text-xs font-medium transition text-center cursor-pointer ${
                            isSelected
                              ? "bg-primary text-primary-foreground font-bold shadow-2xs"
                              : "text-muted-foreground hover:bg-muted hover:text-foreground"
                          }`}
                        >
                          {currencies[c].label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Trip Builder Primary CTA */}
          <Link
            to="/build-your-trip"
            className="inline-flex items-center justify-center gap-1.5 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold px-4.5 min-h-9 py-1.5 text-xs uppercase tracking-wider whitespace-nowrap shrink-0 shadow-xs hover:shadow transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" />
            <span>{t.nav.tripBuilder}</span>
          </Link>
        </div>

        {/* Mobile Header Actions: Search + Favorites (outside hamburger) + Hamburger */}
        <div className="relative flex items-center gap-1.5 lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              setSearchOpen(true);
            }}
            aria-label="Search tours and activities"
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              useSolidBar
                ? "hover:bg-muted text-foreground border border-border/50 bg-muted/30"
                : "bg-white/10 hover:bg-white/20 text-white backdrop-blur-xs border border-white/15"
            }`}
          >
            <Search className="w-4 h-4" />
          </button>

          <Link
            to="/favorites"
            onClick={() => setOpen(false)}
            aria-label="Saved favorite tours"
            className={`relative w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
              useSolidBar
                ? "hover:bg-muted text-foreground border border-border/50 bg-muted/30"
                : "bg-white/10 hover:bg-white/20 text-white backdrop-blur-xs border border-white/15"
            }`}
          >
            <Heart className={`w-4 h-4 ${favoritesCount > 0 ? "fill-rose-500 text-rose-500" : ""}`} />
            {favoritesCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[16px] h-[16px] px-1 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center leading-none shadow-xs">
                {favoritesCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => {
              setOpen((s) => !s);
              dismissBuilderHint();
            }}
            className={`relative p-2 rounded-full transition-colors cursor-pointer ${
              useSolidBar
                ? "hover:bg-muted text-foreground"
                : "bg-white/10 hover:bg-white/20 text-white backdrop-blur-xs border border-white/15"
            }`}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            {!open && showBuilderHint && (
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-primary ring-2 ring-black/30 animate-pulse" />
            )}
          </button>

          {!open && showBuilderHint && (
            <div
              role="status"
              className="absolute top-full end-0 mt-2.5 z-50 flex items-center gap-1.5 rounded-full bg-stone-950/95 text-white border border-primary/40 shadow-xl ps-3 pe-1.5 py-1.5 backdrop-blur-md animate-fade-in whitespace-nowrap"
            >
              <span className="absolute -top-1.5 end-4 h-3 w-3 rotate-45 bg-stone-950/95 border-s border-t border-primary/40" />
              <button
                type="button"
                onClick={() => {
                  setOpen(true);
                  dismissBuilderHint();
                }}
                className="relative z-10 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-white cursor-pointer"
              >
                <Sparkles className="w-3 h-3 text-primary shrink-0" />
                <span>{builderHintText}</span>
              </button>
              <button
                type="button"
                onClick={dismissBuilderHint}
                aria-label="Dismiss hint"
                className="relative z-10 ml-0.5 rounded-full p-0.5 text-white/60 hover:text-white hover:bg-white/10 transition cursor-pointer"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="lg:hidden mx-4 mt-2 mb-3 rounded-2xl bg-background/95 backdrop-blur-xl border border-border/70 shadow-xl p-4 flex flex-col gap-1.5 text-foreground animate-fade-in">
          {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="px-3.5 py-2.5 rounded-xl text-xs uppercase tracking-wider font-semibold hover:bg-accent/50 data-[status=active]:text-primary-deep data-[status=active]:bg-primary/10 transition-colors"
              >
                {item.label}
              </Link>
            ))}

          {/* Mobile Language & Currency Row */}
          <div className="pt-2 mt-1 border-t border-border/50 flex flex-col gap-2 px-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs text-muted-foreground font-medium">{t.nav.language}</span>
              <div className="flex flex-wrap items-center justify-end gap-1.5">
                {languages.map((l) => {
                  const ItemFlag = l.Flag;
                  const isSelected = language === l.code;
                  return (
                    <button
                      key={l.code}
                      onClick={() => setLanguage(l.code as LanguageCode)}
                      className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-semibold transition-colors ${
                        isSelected
                          ? "bg-primary/15 text-primary-deep border border-primary/30"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      <ItemFlag className="w-3.5 h-2.5" />
                      <span>{l.code}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-medium">{t.nav.currency}</span>
              <div className="flex items-center gap-1.5">
                {(Object.keys(currencies) as CurrencyCode[]).map((c) => {
                  const isSelected = currency === c;
                  return (
                    <button
                      key={c}
                      onClick={() => setCurrency(c)}
                      className={`px-2 py-0.5 rounded-lg text-xs font-semibold transition-colors ${
                        isSelected
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile CTAs: Trip Builder (Yellow) & Book Now (Black) */}
          <div className="pt-2 mt-1 border-t border-border/50 flex flex-col gap-2">
            <Link
              to="/build-your-trip"
              onClick={() => setOpen(false)}
              className="w-full text-center rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 text-xs uppercase tracking-wider shadow-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.nav.buildYourTrip}</span>
            </Link>

            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="w-full text-center rounded-full bg-black hover:bg-black/90 text-white font-bold py-3 text-xs uppercase tracking-wider shadow-xs flex items-center justify-center transition-all active:scale-[0.98]"
            >
              {t.nav.bookNow}
            </Link>
          </div>
        </div>
      )}
      </header>
      <TourSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
