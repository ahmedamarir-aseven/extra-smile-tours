import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo, useRef, useEffect } from "react";
import {
  ArrowRight,
  Clock,
  Tag,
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
  Users,
  Sparkles,
  Plus,
  Minus,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { tours } from "@/data/tours";

const durationFilters = [
  { label: "All", min: 0, max: Infinity },
  { label: "1 Day", min: 1, max: 1 },
  { label: "2 Days", min: 2, max: 2 },
  { label: "3-5 Days", min: 3, max: 5 },
  { label: "6+ Days", min: 6, max: Infinity },
];

const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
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

function getPriceValue(from: string): number {
  const match = from.match(/[\d,]+/);
  return match ? parseInt(match[0].replace(",", "")) : 0;
}

export const Route = createFileRoute("/tours")({
  head: () => ({
    meta: [
      { title: "Tours — Extra Smile Tours" },
      {
        name: "description",
        content:
          "Browse hand-crafted Morocco tours: Sahara caravans, imperial cities, Atlas treks and slow riad escapes.",
      },
      { property: "og:title", content: "Morocco Tours — Extra Smile Tours" },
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
  const [selectedDuration, setSelectedDuration] = useState(durationFilters[0]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState(sortOptions[0]);
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [showSortDropdown, setShowSortDropdown] = useState(false);
  const [isGridView, setIsGridView] = useState(true);
  const [expandedGroups, setExpandedGroups] = useState<Set<string>>(new Set());

  const filterRef = useRef<HTMLDivElement>(null);
  const sortRef = useRef<HTMLDivElement>(null);
  useClickOutside(filterRef, () => setShowFilterDropdown(false));
  useClickOutside(sortRef, () => setShowSortDropdown(false));

  const sortTourList = (list: typeof tours) => {
    const result = [...list];
    switch (sortBy.value) {
      case "price-asc":
        result.sort((a, b) => getPriceValue(a.from) - getPriceValue(b.from));
        break;
      case "price-desc":
        result.sort((a, b) => getPriceValue(b.from) - getPriceValue(a.from));
        break;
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
    let result = tours.filter((t) => {
      const days = getDurationDays(t.duration);
      const matchesDuration = days >= selectedDuration.min && days <= selectedDuration.max;
      const matchesCategory = selectedCategory === "All" || t.category === selectedCategory;
      const matchesSearch =
        searchQuery === "" ||
        t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.blurb.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesDuration && matchesCategory && matchesSearch;
    });
    return sortTourList(result);
  }, [selectedDuration, selectedCategory, searchQuery, sortBy]);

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

  const TourCard = ({ tour, index }: { tour: (typeof tours)[0]; index: number }) => (
    <Link
      key={tour.slug}
      to="/tours/$slug"
      params={{ slug: tour.slug }}
      className="group flex flex-col bg-background rounded-3xl overflow-hidden border border-border/50 shadow-soft hover:shadow-warm hover:-translate-y-1 transition-all duration-500 animate-fade-up"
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
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] bg-background/95 text-foreground px-3 py-1.5 rounded-full font-semibold backdrop-blur-sm shadow-sm">
            {tour.category}
          </span>
          {popularSlugs.includes(tour.slug) && (
            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] bg-amber-500 text-white px-3 py-1.5 rounded-full font-semibold shadow-sm">
              <Star className="h-3 w-3 fill-current" /> Popular
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-6">
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" /> {tour.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5 text-primary" /> {tour.from}
          </span>
        </div>

        <h3 className="font-display text-xl font-medium leading-snug mb-2 group-hover:text-primary transition-colors">
          {tour.name}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-4 flex-1">
          {tour.blurb}
        </p>

        {tour.highlights.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {tour.highlights.slice(0, 2).map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1 text-[11px] text-foreground/70 bg-sand/40 px-2.5 py-1 rounded-full"
              >
                <CheckCircle2 className="h-3 w-3 text-primary-deep" /> {h}
              </span>
            ))}
            {tour.highlights.length > 2 && (
              <span className="text-[11px] text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                +{tour.highlights.length - 2} more
              </span>
            )}
          </div>
        )}

        <div className="flex items-center justify-between pt-4 border-t border-border/40">
          <span className="text-sm font-semibold text-foreground">
            {tour.from}
            <span className="text-muted-foreground font-normal text-xs ml-1">/ person</span>
          </span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2 transition-all">
            Explore <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );

  const TourCardList = ({ tour, index }: { tour: (typeof tours)[0]; index: number }) => (
    <Link
      key={tour.slug}
      to="/tours/$slug"
      params={{ slug: tour.slug }}
      className="group flex flex-col sm:flex-row bg-background rounded-3xl overflow-hidden border border-border/50 shadow-soft hover:shadow-warm hover:-translate-y-0.5 transition-all duration-500 animate-fade-up"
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
        <div className="absolute top-4 left-4 flex items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] bg-background/95 text-foreground px-3 py-1.5 rounded-full font-semibold backdrop-blur-sm shadow-sm">
            {tour.category}
          </span>
          {popularSlugs.includes(tour.slug) && (
            <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] bg-amber-500 text-white px-3 py-1.5 rounded-full font-semibold shadow-sm">
              <Star className="h-3 w-3 fill-current" /> Popular
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-6 lg:p-8">
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary" /> {tour.duration}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Tag className="h-3.5 w-3.5 text-primary" /> {tour.from}
          </span>
        </div>

        <h3 className="font-display text-2xl lg:text-3xl font-medium leading-snug mb-3 group-hover:text-primary transition-colors">
          {tour.name}
        </h3>

        <p className="text-sm lg:text-base text-muted-foreground leading-relaxed line-clamp-2 mb-4 max-w-2xl">
          {tour.blurb}
        </p>

        {tour.highlights.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-5">
            {tour.highlights.slice(0, 3).map((h) => (
              <span
                key={h}
                className="inline-flex items-center gap-1 text-xs text-foreground/70 bg-sand/40 px-3 py-1.5 rounded-full"
              >
                <CheckCircle2 className="h-3 w-3 text-primary-deep" /> {h}
              </span>
            ))}
          </div>
        )}

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-border/40">
          <span className="text-base font-semibold text-foreground">
            {tour.from}
            <span className="text-muted-foreground font-normal text-sm ml-1">/ person</span>
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold group-hover:border-primary group-hover:text-primary group-hover:bg-primary/5 transition-all">
            View Details <ArrowRight className="h-4 w-4" />
          </span>
        </div>
      </div>
    </Link>
  );

  return (
    <PageShell>
      {/* Clean Header Hero */}
      <section className="relative pt-28 pb-12 lg:pt-36 lg:pb-16 bg-gradient-warm border-b border-border/40">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-[11px] uppercase tracking-[0.2em] font-semibold">
                <Sparkles className="h-3 w-3" />
                {tours.length} Hand-crafted Experiences
              </div>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-light leading-[1.05] tracking-tight">
                Find your <span className="italic text-primary">perfect</span> journey
              </h1>
              <p className="mt-5 text-lg text-muted-foreground max-w-xl leading-relaxed">
                From day trips to the Atlas Mountains to week-long desert adventures — every tour is designed around you.
              </p>
            </div>

            {/* Search Bar */}
            <div className="w-full lg:w-auto lg:min-w-[380px]">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search destinations, tours..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-background border border-border shadow-soft text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all placeholder:text-muted-foreground"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X className="h-3 w-3" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Filter Bar */}
      <div className="sticky top-[72px] z-30 bg-background/80 backdrop-blur-xl border-b border-border/40">
        <div className="mx-auto max-w-7xl px-6 py-3">
          <div className="flex items-center gap-3 overflow-x-auto scrollbar-hide pb-1">
            {/* Category Pills */}
            <div className="flex items-center gap-1.5 shrink-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="h-5 w-px bg-border shrink-0" />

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
                <span>Duration</span>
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
              className="inline-flex items-center gap-2 rounded-full gradient-sunset px-8 py-4 text-sm font-semibold text-primary-foreground shadow-warm hover:shadow-glow hover:-translate-y-1 transition-all"
            >
              Clear all filters
            </button>
          </div>
        ) : hasActiveFilters ? (
          <>
            <div className="flex items-center justify-between mb-8">
              <p className="text-sm text-muted-foreground">
                Showing <span className="font-semibold text-foreground">{filteredTours.length}</span> {filteredTours.length === 1 ? "tour" : "tours"}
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
                      <h2 className="font-display text-3xl lg:text-4xl font-light tracking-tight">
                        {group.title}
                      </h2>
                      <p className="mt-2 text-muted-foreground max-w-2xl leading-relaxed">
                        {group.description}
                      </p>
                    </div>
                    <span className="text-sm text-muted-foreground shrink-0">
                      <span className="font-semibold text-foreground">{groupTours.length}</span> {groupTours.length === 1 ? "tour" : "tours"}
                    </span>
                  </div>

                  {/* Cards Grid */}
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
                    {visibleTours.map((t, i) => (
                      <TourCard key={t.slug} tour={t} index={i} />
                    ))}
                  </div>

                  {/* View More / Show Less */}
                  {hasMore && (
                    <div className="mt-8 text-center">
                      <button
                        onClick={() => toggleGroup(group.id)}
                        className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all ${
                          isExpanded
                            ? "bg-muted text-foreground hover:bg-muted/80"
                            : "bg-primary text-primary-foreground shadow-sm hover:shadow-md hover:-translate-y-0.5"
                        }`}
                      >
                        {isExpanded ? (
                          <>
                            Show Less <Minus className="h-4 w-4" />
                          </>
                        ) : (
                          <>
                            View {remainingCount} More <Plus className="h-4 w-4" />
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

        {/* Bottom CTA */}
        {filteredTours.length > 0 && (
          <div className="mt-20 text-center">
            <div className="max-w-2xl mx-auto bg-gradient-to-b from-sand/30 to-background rounded-3xl border border-border/50 p-10 lg:p-12 shadow-soft">
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl gradient-sunset mb-6 shadow-warm">
                <Users className="h-6 w-6 text-primary-foreground" />
              </div>
              <h3 className="font-display text-2xl lg:text-3xl font-medium mb-3">Can&apos;t decide which tour?</h3>
              <p className="text-muted-foreground mb-8 max-w-lg mx-auto leading-relaxed">
                Let us help you find the perfect journey. Every tour can be customized to your pace, interests, and travel style.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full gradient-sunset px-8 py-4 text-sm font-semibold text-primary-foreground shadow-warm hover:shadow-glow hover:-translate-y-0.5 transition-all"
              >
                Get Personalized Advice <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        )}
      </section>
    </PageShell>
  );
}
