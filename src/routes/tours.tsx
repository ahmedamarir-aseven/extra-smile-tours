import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useRef, useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Compass,
  Search,
  LayoutGrid,
  List,
  Star,
  X,
  ArrowUpDown,
  ChevronDown,
  SlidersHorizontal,
  CheckCircle2,
  MapPin,
  Sparkles,
  ShieldCheck,
  Plus,
  Minus,
  Heart,
  Mountain,
  Zap,
  Filter,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { tours } from "@/data/tours";
import { formatTourPriceTag } from "@/data/tourPricing";
import { TRIPADVISOR_SUMMARY, verifiedTripAdvisorReviews } from "@/data/tripadvisorReviews";
import { useFavorites } from "@/services/favorites";
import { useTranslation } from "@/services/i18n";
import { useCurrency } from "@/services/currency";
import { localizeTour, localizeCategory } from "@/services/tourLocalization";
import aitbenhaddouHero from "@/assets/aitbenhaddou.jpg";

const durationFilters = [
  { label: "All", min: 0, max: Infinity },
  { label: "1 Day", min: 1, max: 1 },
  { label: "2 Days", min: 2, max: 2 },
  { label: "3-5 Days", min: 3, max: 5 },
  { label: "6+ Days", min: 6, max: Infinity },
];

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Duration: Shortest", value: "duration-asc" },
  { label: "Duration: Longest", value: "duration-desc" },
];

const categories = ["All", ...Array.from(new Set(tours.map((t) => t.category)))];
const popularSlugs = ["marrakech-ourika", "marrakech-agafay", "marrakech-essaouira-2day"];

const tourGroups = [
  {
    id: "sahara",
    title: "Sahara Desert Adventures",
    description: "Multi-day journeys into Morocco's golden dunes — camel treks, luxury camps, and unforgettable sunrises.",
    slugs: [
      "merzouga-3day", "marrakech-fes-3day", "fes-marrakech-3day", "merzouga-4day",
      "zagora-merzouga-4day", "marrakech-fes-4day", "erg-chigaga-4day", "zagora-2day",
      "casablanca-6day", "chefchaouen-sahara-6day",
    ],
  },
  {
    id: "atlas",
    title: "Atlas Mountains & Valleys",
    description: "Trekking, valley walks, and Berber hospitality in Morocco's dramatic peaks.",
    slugs: [
      "toubkal-2day", "toubkal-3day", "atlas-trek-3day", "toubkal-4day",
      "toubkal-sahara-5day", "marrakech-ourika", "marrakech-imlil",
      "atlas-mountains-day", "marrakech-ait-bouguemaz",
    ],
  },
  {
    id: "coast",
    title: "Atlantic Coast",
    description: "Escape to Essaouira, Agadir, and the windswept Moroccan shore.",
    slugs: [
      "marrakech-essaouira", "marrakech-essaouira-2day", "marrakech-agadir",
      "essaouira-private", "agadir-day",
    ],
  },
  {
    id: "culture",
    title: "Cities, Culture & Heritage",
    description: "Imperial cities, blue alleys, and authentic encounters across Morocco.",
    slugs: [
      "blue-pearl", "marrakech-walking", "casablanca-day", "ouarzazate-day", "royal-riad",
    ],
  },
  {
    id: "marrakech",
    title: "Marrakech Day Escapes",
    description: "Desert, waterfalls, and adventure just outside the Red City.",
    slugs: [
      "marrakech-agafay", "marrakech-ozoud", "ouzoud-private", "ourika-private",
      "agafay-daytrip", "agafay-sunset-camel", "agafay-dinner-camel", "hot-air-balloon",
    ],
  },
];

function getDurationDays(duration: string): number {
  const match = duration.match(/(\d+)/);
  return match ? parseInt(match[1]) : 0;
}

export const Route = createFileRoute("/tours")({
  validateSearch: (search: Record<string, unknown>): { q?: string } =>
    typeof search.q === "string" && search.q.trim() ? { q: search.q } : {},
  head: () => ({
    meta: [
      { title: "Tours — Extra Smile Travel" },
      {
        name: "description",
        content:
          "Browse hand-crafted Morocco tours: Sahara caravans, imperial cities, Atlas treks and slow riad escapes.",
      },
      { property: "og:title", content: "Morocco Tours — Extra Smile Travel" },
      { property: "og:description", content: "Slow, boutique journeys across Morocco." },
    ],
  }),
  component: ToursPage,
});

function useClickOutside(ref: React.RefObject<HTMLElement | null>, handler: () => void) {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        handler();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [ref, handler]);
}

function ToursPage() {
  const { t, language } = useTranslation();
  const { formatPrice } = useCurrency();
  const { isFavorite, toggleFavorite } = useFavorites();
  const search = Route.useSearch();
  const [selectedDuration, setSelectedDuration] = useState(durationFilters[0]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState(() => search.q || "");
  const [sortBy, setSortBy] = useState(sortOptions[0]);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [showCategoryBar, setShowCategoryBar] = useState(false);
  const [isGridView, setIsGridView] = useState(true);
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (typeof search.q === "string") {
      setSearchQuery(search.q);
    }
  }, [search.q]);

  const filterRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);
  useClickOutside(filterRef, () => setShowFilterDropdown(false));
  useClickOutside(sortRef, () => setShowSortDropdown(false));

  const sortTourList = (list: typeof tours) => {
    const result = [...list];
    switch (sortBy.value) {
      case "duration-asc":
        result.sort((a, b) => getDurationDays(a.duration) - getDurationDays(b.duration));
        break;
      case "duration-desc":
        result.sort((a, b) => getDurationDays(b.duration) - getDurationDays(a.duration));
        break;
    }
    return result;
  };

  const filteredTours = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let result = tours.filter((raw) => {
      const localized = localizeTour(raw, language);
      const days = getDurationDays(raw.duration);
      const matchesDuration = days >= selectedDuration.min && days <= selectedDuration.max;
      const matchesCategory = selectedCategory === "All" || raw.category === selectedCategory;
      const matchesSearch =
        q === "" ||
        raw.name.toLowerCase().includes(q) ||
        raw.blurb.toLowerCase().includes(q) ||
        raw.category.toLowerCase().includes(q) ||
        localized.name.toLowerCase().includes(q) ||
        localized.blurb.toLowerCase().includes(q) ||
        localized.category.toLowerCase().includes(q);
      return matchesDuration && matchesCategory && matchesSearch;
    });
    return sortTourList(result);
  }, [selectedDuration, selectedCategory, searchQuery, sortBy, language]);

  const hasActiveFilters =
    selectedDuration.label !== "All" || selectedCategory !== "All" || searchQuery !== "";

  const clearFilters = () => {
    setSelectedDuration(durationFilters[0]);
    setSelectedCategory("All");
    setSearchQuery("");
    setSortBy(sortOptions[0]);
    setExpandedGroups(new Set());
  };

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const TourCard = ({ tour: rawTour, index }: { tour: (typeof tours)[0]; index: number }) => {
    const tour = localizeTour(rawTour, language);
    const saved = isFavorite(tour.slug);
    return (
    <Link
      key={tour.slug}
      to="/tours/$slug"
      params={{ slug: tour.slug }}
      className="group flex flex-col bg-white rounded-[2rem] overflow-hidden border border-[#E7E1D4] shadow-xs hover:shadow-warm hover:-translate-y-1 transition-all duration-500 animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-muted">
        {tour.image ? (
          <img
            src={tour.image}
            alt={tour.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-sand/50 to-muted flex items-center justify-center">
            <MapPin className="h-10 w-10 text-muted-foreground/30" />
          </div>
        )}
        <div className="absolute top-4 left-4 right-14 flex items-center gap-2 flex-wrap">
          <span className="text-[10px] uppercase tracking-[0.2em] bg-white/95 text-foreground px-3.5 py-1.5 rounded-full font-semibold backdrop-blur-sm shadow-xs">
            {tour.category}
          </span>
          {popularSlugs.includes(tour.slug) && (
            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] bg-primary text-primary-foreground px-3.5 py-1.5 rounded-full font-bold shadow-xs">
              <Star className="h-3 w-3 fill-current" /> {t.toursPage.popularBadge}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(tour.slug);
          }}
          aria-label={saved ? "Remove from favorites" : "Save to favorites"}
          className={`absolute top-4 right-4 w-9 h-9 rounded-full border backdrop-blur-sm flex items-center justify-center transition shadow-xs cursor-pointer ${
            saved
              ? "bg-rose-50/95 border-rose-200 text-rose-500"
              : "bg-white/90 border-white/60 text-ink/70 hover:text-rose-500"
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? "fill-rose-500" : ""}`} />
        </button>
      </div>

      <div className="flex flex-col flex-1 p-6 lg:p-7">
        <div className="flex items-center justify-between gap-3 text-xs text-ink/75 font-medium mb-3">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F2EEE4] text-ink font-semibold">
              <Clock className="h-3 w-3 text-primary-deep" /> {tour.duration}
            </span>
            <span className="inline-flex items-center gap-1">
              <ShieldCheck className="h-3.5 w-3.5 text-primary-deep" /> {t.home.privateLabel}
            </span>
          </div>
          {rawTour.from && (
            <span className="font-display text-sm font-bold text-ink shrink-0">
              {t.common.from} {formatTourPriceTag(rawTour.slug, rawTour.from, formatPrice, language)}
            </span>
          )}
        </div>

        <h3 className="font-display text-2xl font-semibold leading-snug mb-2 group-hover:text-primary-deep transition-colors text-ink">
          {tour.name}
        </h3>

        <p className="text-sm text-ink/70 font-light leading-relaxed line-clamp-2 mb-4 flex-1">
          {tour.blurb}
        </p>

        {tour.highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {tour.highlights.slice(0, 2).map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1 text-[11px] text-foreground/75 bg-[#FAF8F4] px-2.5 py-1 rounded-full border border-[#E7E1D4]"
              >
                <CheckCircle2 className="h-3 w-3 text-primary-deep" /> {h}
              </span>
            ))}
            {tour.highlights.length > 2 && (
              <span className="text-[11px] text-muted-foreground bg-[#F2EEE4] px-2.5 py-1 rounded-full">
                +{tour.highlights.length - 2}
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-[#EFEAE0]">
          <span className="text-xs uppercase tracking-wider text-ink/70 font-medium bg-[#FAF8F4] px-3.5 py-1 rounded-full border border-[#E7E1D4]">
            {t.common.tailorMade}
          </span>
          <span className="h-10 w-10 rounded-full bg-ink group-hover:bg-primary text-white group-hover:text-ink flex items-center justify-center transition-all shadow-xs">
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
  };

  const TourCardList = ({ tour: rawTour, index }: { tour: (typeof tours)[0]; index: number }) => {
    const tour = localizeTour(rawTour, language);
    const saved = isFavorite(tour.slug);
    return (
    <Link
      key={tour.slug}
      to="/tours/$slug"
      params={{ slug: tour.slug }}
      className="group flex flex-col sm:flex-row bg-white rounded-[2rem] overflow-hidden border border-[#E7E1D4] shadow-xs hover:shadow-warm hover:-translate-y-0.5 transition-all duration-500 animate-fade-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative sm:w-72 lg:w-80 shrink-0 aspect-[16/10] sm:aspect-auto overflow-hidden bg-muted">
        {tour.image ? (
          <img
            src={tour.image}
            alt={tour.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-sand/50 to-muted flex items-center justify-center">
            <MapPin className="h-10 w-10 text-muted-foreground/30" />
          </div>
        )}
        <div className="absolute top-4 left-4 right-14 flex items-center gap-2 flex-wrap">
          <span className="text-[10px] uppercase tracking-[0.2em] bg-white/95 text-foreground px-3.5 py-1.5 rounded-full font-semibold backdrop-blur-sm shadow-xs">
            {tour.category}
          </span>
          {popularSlugs.includes(tour.slug) && (
            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] bg-primary text-primary-foreground px-3.5 py-1.5 rounded-full font-bold shadow-xs">
              <Star className="h-3 w-3 fill-current" /> {t.toursPage.popularBadge}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(tour.slug);
          }}
          aria-label={saved ? "Remove from favorites" : "Save to favorites"}
          className={`absolute top-4 right-4 w-9 h-9 rounded-full border backdrop-blur-sm flex items-center justify-center transition shadow-xs cursor-pointer ${
            saved
              ? "bg-rose-50/95 border-rose-200 text-rose-500"
              : "bg-white/90 border-white/60 text-ink/70 hover:text-rose-500"
          }`}
        >
          <Heart className={`w-4 h-4 ${saved ? "fill-rose-500" : ""}`} />
        </button>
      </div>

      <div className="flex flex-col flex-1 p-6 lg:p-8">
        <div className="flex items-center justify-between gap-4 text-xs text-ink/75 font-medium mb-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F2EEE4] text-ink font-semibold">
              <Clock className="h-3 w-3 text-primary-deep" /> {tour.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-primary-deep" /> {t.home.privateLabel}
            </span>
          </div>
          {rawTour.from && (
            <span className="font-display text-base font-bold text-ink">
              {t.common.from} {formatTourPriceTag(rawTour.slug, rawTour.from, formatPrice, language)}
            </span>
          )}
        </div>

        <h3 className="font-display text-2xl lg:text-3xl font-semibold leading-snug mb-3 group-hover:text-primary-deep transition-colors text-ink">
          {tour.name}
        </h3>

        <p className="text-sm lg:text-base text-ink/70 font-light leading-relaxed line-clamp-2 mb-4 max-w-2xl">
          {tour.blurb}
        </p>

        {tour.highlights.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {tour.highlights.slice(0, 3).map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1 text-xs text-foreground/75 bg-[#FAF8F4] px-3 py-1.5 rounded-full border border-[#E7E1D4]"
              >
                <CheckCircle2 className="h-3 w-3 text-primary-deep" /> {h}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-[#EFEAE0]">
          <span className="text-xs uppercase tracking-wider text-ink/70 font-medium bg-[#FAF8F4] px-3.5 py-1 rounded-full border border-[#E7E1D4]">
            {t.common.tailorMade}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full bg-ink group-hover:bg-primary text-white group-hover:text-ink px-5 py-2.5 text-xs font-semibold transition-all shadow-xs">
            <span>{t.common.viewDetails}</span>
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );
  };

  const tourPillars = {
    EN: [
      { label: "Scenic Routes", Icon: Mountain },
      { label: "Local Guides", Icon: Compass },
      { label: "100% Flexible", Icon: Zap },
      { label: "Free 24h Cancel", Icon: ShieldCheck },
    ],
    FR: [
      { label: "Routes Panoramiques", Icon: Mountain },
      { label: "Guides Locaux", Icon: Compass },
      { label: "100 % Flexible", Icon: Zap },
      { label: "Annulation 24h", Icon: ShieldCheck },
    ],
    ES: [
      { label: "Rutas Escénicas", Icon: Mountain },
      { label: "Guías Locales", Icon: Compass },
      { label: "100 % Flexible", Icon: Zap },
      { label: "Cancelación 24h", Icon: ShieldCheck },
    ],
    AR: [
      { label: "مسارات خلابة", Icon: Mountain },
      { label: "مرشدون محليون", Icon: Compass },
      { label: "مرونة 100%", Icon: Zap },
      { label: "إلغاء مجاني 24 ساعة", Icon: ShieldCheck },
    ],
  }[language];

  return (
    <PageShell>
      {/* Atmospheric Hero Banner */}
      <section className="relative min-h-[390px] sm:min-h-[430px] lg:min-h-[460px] pt-28 pb-16 sm:pb-20 w-full overflow-hidden bg-ink text-white flex flex-col justify-end">
        <img
          src={aitbenhaddouHero}
          alt={t.toursPage.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/80" />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-7">
            <div className="max-w-2xl space-y-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF3DD] text-ink text-xs font-bold shadow-xs">
                  <Sparkles className="h-3.5 w-3.5 text-primary-deep" />
                  <span>
                    {tours.length} {t.toursPage.badgeSuffix}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
                  <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                  <span>
                    {TRIPADVISOR_SUMMARY.score}/5 ({TRIPADVISOR_SUMMARY.totalReviews})
                  </span>
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.08] text-white tracking-tight">
                {t.toursPage.title}
              </h1>

              <p className="text-sm sm:text-base text-white/85 font-light max-w-xl leading-relaxed">
                {t.toursPage.subtitle}
              </p>

              {/* Social Proof Avatar Stack */}
              <div className="flex items-center gap-3 pt-1">
                <div className="flex -space-x-2 shrink-0">
                  {verifiedTripAdvisorReviews.slice(0, 3).map((rev, i) => (
                    <span
                      key={rev.id}
                      className={`w-7 h-7 rounded-full border-2 border-white/90 flex items-center justify-center text-[10px] font-bold shadow-xs ${
                        i === 0
                          ? "bg-ink text-primary"
                          : i === 1
                            ? "bg-primary text-ink"
                            : "bg-[#EAE3D2] text-ink"
                      }`}
                    >
                      {rev.authorInitial}
                    </span>
                  ))}
                </div>
                <span className="text-xs font-medium text-white/90">
                  {{
                    EN: "+8,400 travelers explored Morocco with us",
                    FR: "+8 400 voyageurs ont exploré le Maroc avec nous",
                    ES: "+8.400 viajeros exploraron Marruecos con nosotros",
                    AR: "+8,400 مسافر استكشفوا المغرب معنا",
                  }[language]}
                </span>
              </div>
            </div>

            {/* Integrated Search Bar */}
            <div className="w-full lg:w-auto lg:min-w-[380px]">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-ink/60" />
                <input
                  type="text"
                  placeholder={t.toursPage.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-10 py-3.5 rounded-full bg-white/95 text-ink border border-white/40 shadow-soft text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all placeholder:text-muted-foreground"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Rounded Ivory Sheet */}
      <div className="relative z-20 -mt-8 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] pt-6 sm:pt-8">
        {/* 4-Column Pillar Strip */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-5">
          <div className="rounded-2xl bg-[#F2EEE4] border border-[#E5DEC9] px-3 py-4 sm:px-6 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {tourPillars.map((pillar) => {
              const Icon = pillar.Icon;
              return (
                <div key={pillar.label} className="flex flex-col items-center gap-1.5">
                  <Icon className="w-5 h-5 text-ink stroke-[1.75]" />
                  <span className="text-[11px] sm:text-xs font-semibold text-ink/85 leading-snug">
                    {pillar.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Sticky Filter Bar */}
        <div className="sticky top-[72px] z-30 bg-[#FAF8F4]/95 backdrop-blur-xl border-y border-[#E7E1D4]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-3">
          <div className="flex flex-wrap items-center gap-2">
            {/* Compact Toggleable Category Bar Trigger */}
            <button
              type="button"
              onClick={() => setShowCategoryBar((prev) => !prev)}
              aria-expanded={showCategoryBar}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-all cursor-pointer shrink-0 ${
                showCategoryBar || selectedCategory !== "All"
                  ? "bg-ink text-white border-ink shadow-xs"
                  : "bg-white text-ink border-[#E7E1D4] hover:bg-[#F2EEE4]"
              }`}
            >
              <Filter className="h-3.5 w-3.5 text-primary shrink-0" />
              <span>
                {selectedCategory === "All"
                  ? t.toursPage.allCategories
                  : localizeCategory(selectedCategory, language)}
              </span>
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full tabular-nums ${
                  showCategoryBar || selectedCategory !== "All"
                    ? "bg-white/20 text-white"
                    : "bg-[#F2EEE4] text-ink"
                }`}
              >
                {filteredTours.length}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${showCategoryBar ? "rotate-180" : ""}`}
              />
            </button>

            {/* Duration Filter */}
            <div className="relative shrink-0" ref={filterRef}>
              <button
                onClick={() => setShowFilterDropdown(!showFilterDropdown)}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  selectedDuration.label !== "All" || showFilterDropdown
                    ? "bg-primary/10 text-primary"
                    : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{t.common.duration}</span>
                {selectedDuration.label !== "All" && (
                  <span className="ml-0.5 text-[10px] uppercase tracking-wider bg-primary text-white px-1.5 py-0.5 rounded-full">{selectedDuration.label}</span>
                )}
                <ChevronDown className={`h-3 w-3 transition-transform ${showFilterDropdown ? "rotate-180" : ""}`} />
              </button>
              {showFilterDropdown && (
                <div className="absolute left-0 top-full mt-2 w-48 bg-background border border-border rounded-2xl shadow-xl py-2 z-50 animate-fade-up">
                  <p className="px-4 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">Select Duration</p>
                  {durationFilters.map((filter) => (
                    <button
                      key={filter.label}
                      onClick={() => {
                        setSelectedDuration(filter);
                        setShowFilterDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-sand/50 transition-colors flex items-center justify-between ${
                        selectedDuration.label === filter.label ? "text-primary font-medium" : "text-foreground"
                      }`}
                    >
                      {filter.label}
                      {selectedDuration.label === filter.label && <CheckCircle2 className="h-4 w-4" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Sort */}
            <div className="relative shrink-0" ref={sortRef}>
              <button
                onClick={() => setShowSortDropdown(!showSortDropdown)}
                className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  showSortDropdown ? "bg-sand/50 text-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                }`}
              >
                <ArrowUpDown className="h-3.5 w-3.5" />
                <span>Sort</span>
                <ChevronDown className={`h-3 w-3 transition-transform ${showSortDropdown ? "rotate-180" : ""}`} />
              </button>
              {showSortDropdown && (
                <div className="absolute right-0 top-full mt-2 w-56 bg-background border border-border rounded-2xl shadow-xl py-2 z-50 animate-fade-up">
                  <p className="px-4 py-2 text-[10px] font-semibold text-muted-foreground uppercase tracking-widest">Sort By</p>
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSortBy(option);
                        setShowSortDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-sm hover:bg-sand/50 transition-colors flex items-center justify-between ${
                        sortBy.value === option.value ? "text-primary font-medium" : "text-foreground"
                      }`}
                    >
                      {option.label}
                      {sortBy.value === option.value && <CheckCircle2 className="h-4 w-4" />}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="flex-1" />

            {/* View Toggle */}
            <div className="flex bg-muted p-1 rounded-full shrink-0">
              <button
                onClick={() => setIsGridView(true)}
                className={`p-2 rounded-full transition-all ${
                  isGridView ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
                title="Grid view"
              >
                <LayoutGrid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setIsGridView(false)}
                className={`p-2 rounded-full transition-all ${
                  !isGridView ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
                title="List view"
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Expandable Category Toggle Bar */}
          {showCategoryBar && (
            <div className="mt-3 pt-3 border-t border-[#E7E1D4] flex flex-wrap items-center gap-1.5 animate-fade-up">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                      active
                        ? "bg-ink text-white shadow-xs"
                        : "bg-white text-ink/80 hover:bg-[#F2EEE4] hover:text-ink border border-[#E7E1D4]"
                    }`}
                  >
                    {cat === "All" ? t.toursPage.allCategories : localizeCategory(cat, language)}
                  </button>
                );
              })}
            </div>
          )}

          {/* Active Filter Tags */}
          {hasActiveFilters && (
            <div className="flex items-center gap-2 mt-3 animate-fade-up">
              <span className="text-xs text-muted-foreground">Active:</span>
              {selectedCategory !== "All" && (
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
                >
                  {selectedCategory} <X className="h-3 w-3" />
                </button>
              )}
              {selectedDuration.label !== "All" && (
                <button
                  onClick={() => setSelectedDuration(durationFilters[0])}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
                >
                  {selectedDuration.label} <X className="h-3 w-3" />
                </button>
              )}
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium hover:bg-primary/20 transition-colors"
                >
                  &ldquo;{searchQuery}&rdquo; <X className="h-3 w-3" />
                </button>
              )}
              <button
                onClick={clearFilters}
                className="text-xs text-muted-foreground hover:text-foreground underline underline-offset-2 ml-1"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Tours Content */}
      <section className="mx-auto max-w-7xl px-6 py-12 pb-24">
        {filteredTours.length === 0 ? (
          <div className="text-center py-24 bg-sand/20 rounded-[2rem] border border-border/50">
            <div className="inline-flex items-center justify-center h-20 w-20 rounded-full bg-white shadow-soft mb-6">
              <Compass className="h-8 w-8 text-primary/60 animate-pulse" />
            </div>
            <h3 className="font-display text-3xl font-light mb-3">No journeys found</h3>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">We couldn&apos;t find any tours matching your criteria. Try adjusting your filters or search query.</p>
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-2 rounded-full bg-ink hover:bg-ink/90 text-white px-8 py-4 text-sm font-semibold shadow-xs hover:-translate-y-0.5 transition-all"
            >
              {t.toursPage.clearFilters}
            </button>
          </div>
        ) : hasActiveFilters ? (
          <>
            <div className="flex items-center justify-between mb-8">
              <p className="text-sm text-muted-foreground">
                {t.toursPage.showingCount} <span className="font-semibold text-foreground">{filteredTours.length}</span>
              </p>
            </div>
            {isGridView ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                {filteredTours.map((t, i) => (
                  <TourCard key={t.slug} tour={t} index={i} />
                ))}
              </div>
            ) : (
              <div className="grid gap-6">
                {filteredTours.map((t, i) => (
                  <TourCardList key={t.slug} tour={t} index={i} />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="space-y-20">
            {tourGroups.map((group) => {
              const groupTours = sortTourList(
                tours.filter((t) => group.slugs.includes(t.slug))
              );
              if (groupTours.length === 0) return null;

              const isExpanded = expandedGroups.has(group.id);
              const visibleTours = isExpanded ? groupTours : groupTours.slice(0, 3);
              const hasMore = groupTours.length > 3;
              const remainingCount = groupTours.length - 3;

              return (
                <div key={group.id} className="animate-fade-up">
                  {/* Section Header */}
                  <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
                    <div>
                      <h2 className="font-display text-3xl lg:text-4xl font-medium text-ink tracking-tight">
                        {group.title}
                      </h2>
                      <p className="mt-2 text-muted-foreground text-sm sm:text-base font-light max-w-2xl leading-relaxed">
                        {group.description}
                      </p>
                    </div>
                    <span className="text-xs uppercase tracking-wider text-muted-foreground bg-[#F8F7F4] px-3.5 py-1.5 rounded-full border border-border/40 shrink-0 font-medium">
                      <span className="font-semibold text-foreground">{groupTours.length}</span> {groupTours.length === 1 ? "journey" : "journeys"}
                    </span>
                  </div>

                  {/* Cards Grid */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {visibleTours.map((t, i) => (
                      <TourCard key={t.slug} tour={t} index={i} />
                    ))}
                  </div>

                  {/* View More / Show Less */}
                  {hasMore && (
                    <div className="mt-8 text-center">
                      <button
                        onClick={() => toggleGroup(group.id)}
                        className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all shadow-xs cursor-pointer ${
                          isExpanded
                            ? "bg-muted text-foreground hover:bg-muted/80"
                            : "bg-ink text-white hover:bg-ink/90 hover:-translate-y-0.5"
                        }`}
                      >
                        {isExpanded ? (
                          <>
                            <span>{t.home.showLess}</span> <Minus className="h-4 w-4 shrink-0" />
                          </>
                        ) : (
                          <>
                            <span>
                              {{
                                EN: `View ${remainingCount} More`,
                                FR: `Voir ${remainingCount} de Plus`,
                                ES: `Ver ${remainingCount} Más`,
                                AR: `عرض ${remainingCount} أكثر`,
                              }[language]}
                            </span>{" "}
                            <Plus className="h-4 w-4 shrink-0" />
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom CTA — AI Trip Architect & Custom Tours */}
        {filteredTours.length > 0 && (
          <div className="mt-20">
            <div className="max-w-4xl mx-auto bg-white rounded-[2.5rem] border border-[#E7E1D4] p-8 sm:p-12 text-center shadow-soft">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F2EEE4] border border-[#E5DEC9] text-xs font-semibold uppercase tracking-wider text-ink mb-6 shadow-2xs">
                <Sparkles className="h-3.5 w-3.5 text-primary-deep" />
                <span>{t.home.builderEyebrow}</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-ink tracking-tight mb-4">
                {t.home.builderTitleLine1} {t.home.builderTitleLine2}
              </h3>
              <p className="text-ink/75 max-w-xl mx-auto text-base font-light leading-relaxed mb-8">
                {t.home.builderBody}
              </p>
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
                <Link
                  to="/build-your-trip"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-ink/90 text-white px-7 py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap text-center shadow-xs hover:-translate-y-0.5 transition-all"
                >
                  <Sparkles className="h-4 w-4 text-primary shrink-0" />
                  <span>{t.destinationsPage.aiPrimaryCta}</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#FAF8F4] hover:bg-[#F2EEE4] text-ink border border-[#DFD9CC] px-6 py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap text-center shadow-2xs hover:-translate-y-0.5 transition-all"
                >
                  <span>{t.nav.contact}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>
      </div>
    </PageShell>
  );
}
