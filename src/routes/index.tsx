import { createFileRoute, Link } from "@tanstack/react-router";
import { CONTACT_WA_BASE_URL } from "@/data/contactInfo";
import { useState, useEffect } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  Compass,
  Heart,
  Map,
  MessageCircle,
  Sparkles,
  Star,
  Clock,
  ShieldCheck,
  Users,
  MapPin,
  Tent,
  Mountain,
  Waves,
  Landmark,
  Utensils,
  Flame,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { tours } from "@/data/tours";
import { formatTourPriceTag } from "@/data/tourPricing";
import { destinations } from "@/data/destinations";
import { guidebooks } from "@/data/guidebooks";
import { TripAdvisorSection } from "@/components/TripAdvisorSection";
import { DestinationsCoverflow } from "@/components/DestinationsCoverflow";
import { MoroccoMapExplorer } from "@/components/MoroccoMapExplorer";
import { MoroccoDesertsShowcase } from "@/components/MoroccoDesertsShowcase";
import { TrustBadgesBar } from "@/components/TrustBadgesBar";
import { useTranslation } from "@/services/i18n";
import { useCurrency } from "@/services/currency";
import { localizeTour, localizeGuidebook } from "@/services/tourLocalization";
const hero = "https://res.cloudinary.com/do9xoilza/image/upload/f_auto/q_auto/2K_Sahara_Hero_Image_fkznmh.png";
const heroSrcSet = [
  "https://res.cloudinary.com/do9xoilza/image/upload/f_auto,q_auto,w_768/2K_Sahara_Hero_Image_fkznmh.png 768w",
  "https://res.cloudinary.com/do9xoilza/image/upload/f_auto,q_auto,w_1280/2K_Sahara_Hero_Image_fkznmh.png 1280w",
  "https://res.cloudinary.com/do9xoilza/image/upload/f_auto,q_auto/2K_Sahara_Hero_Image_fkznmh.png 2048w",
].join(", ");
import tea from "@/assets/about-tea.jpg";
import desert from "@/assets/desert.jpg";
import aitbenhaddou from "@/assets/aitbenhaddou.jpg";
import camel from "@/assets/camel.jpg";
import tourMarrakech from "@/assets/tour-marrakech.jpg";
import tourFes from "@/assets/tour-fes.jpg";
import tourEssaouira from "@/assets/tour-essaouira.jpg";
import balloon from "@/assets/balloon.jpg";
import atlas from "@/assets/atlas.jpg";

const activities = [
  {
    id: "sahara",
    title: "Sahara Glamping & Camel Treks",
    category: "desert",
    categoryLabel: "Desert & Dunes",
    description: "Venture into Erg Chebbi's golden dunes, sleep in luxury bivouacs, and listen to Berber music under starlit Saharan skies.",
    image: desert,
    icon: Tent,
    tag: "Erg Chebbi & Zagora",
    toursCount: "10+ Journeys",
    link: "/tours?search=merzouga",
  },
  {
    id: "atlas",
    title: "High Atlas & Toubkal Hiking",
    category: "mountain",
    categoryLabel: "Mountain & Valleys",
    description: "Hike alpine trails toward Mount Toubkal, discover Ourika waterfalls, and share mint tea in traditional Berber stone villages.",
    image: atlas,
    icon: Mountain,
    tag: "Toubkal & Imlil",
    toursCount: "8+ Treks",
    link: "/tours?search=atlas",
  },
  {
    id: "balloon",
    title: "Sunrise Hot Air Ballooning",
    category: "adventure",
    categoryLabel: "Air & Adventure",
    description: "Drift in serenity over the Marrakech palmeraie and High Atlas panoramas as dawn breaks, capped with royal Berber breakfast.",
    image: balloon,
    icon: Sparkles,
    tag: "Marrakech Skyway",
    toursCount: "Sunrise Flights",
    link: "/tours/hot-air-balloon",
  },
  {
    id: "medina",
    title: "Imperial Medinas & Souks",
    category: "culture",
    categoryLabel: "Culture & Souks",
    description: "Navigate ancient maze alleys, historic palaces, artisan leather tanneries, and fragrant spice squares with local scholars.",
    image: tourFes,
    icon: Landmark,
    tag: "Fes & Marrakech",
    toursCount: "Guided Walks",
    link: "/tours?search=marrakech",
  },
  {
    id: "coast",
    title: "Atlantic Coast & Ramparts",
    category: "coastal",
    categoryLabel: "Ocean & Coast",
    description: "Breathe the fresh sea salt air along 18th-century sea ramparts of Essaouira, watch blue fishing boats, and dine on fresh ocean catch.",
    image: tourEssaouira,
    icon: Waves,
    tag: "Essaouira & Agadir",
    toursCount: "5+ Day Escapes",
    link: "/tours?search=essaouira",
  },
  {
    id: "kasbahs",
    title: "Ancient Kasbahs & Canyons",
    category: "culture",
    categoryLabel: "History & Gorges",
    description: "Travel the historic caravan trails through UNESCO-listed Aït Benhaddou ksar, Ouarzazate, and dramatic Dades gorges.",
    image: aitbenhaddou,
    icon: Compass,
    tag: "Caravan Route",
    toursCount: "Multi-Day Circuits",
    link: "/tours?search=ouarzazate",
  },
  {
    id: "culinary",
    title: "Berber Gastronomy & Tea Rituals",
    category: "culture",
    categoryLabel: "Culture & Souks",
    description: "Master the subtle spice blends of authentic tajines and discover the time-honored ceremony of Moroccan mint tea pouring.",
    image: tea,
    icon: Utensils,
    tag: "Private Masterclass",
    toursCount: "Riad Experiences",
    link: "/tours",
  },
  {
    id: "agafay",
    title: "Agafay Desert Quads & Sunsets",
    category: "desert",
    categoryLabel: "Desert & Dunes",
    description: "Ride buggies or quads across Agafay's lunar stone dunes, crowned by sunset camel rides and private campfire nomad dinner.",
    image: camel,
    icon: Flame,
    tag: "Agafay Stone Desert",
    toursCount: "Day & Sunset Trips",
    link: "/tours?search=agafay",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://extrasmiletravel.com/" }],
    meta: [
      { title: "Extra Smile Travel — Private Morocco Tours, Sahara & Atlas Journeys" },
      {
        name: "description",
        content:
          "Hand-crafted private Morocco tours: Sahara desert expeditions, Imperial Cities, High Atlas treks & boutique riads. Licensed Marrakech agency since 2012.",
      },
      { property: "og:title", content: "Extra Smile Travel — Authentic Morocco Journeys" },
      {
        property: "og:description",
        content: "Private Morocco tours, Sahara desert camps, and authentic Berber hospitality crafted by Marrakech specialists.",
      },
      { property: "og:image", content: "https://extrasmiletravel.com/og-image.jpg" },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Extra Smile Travel",
          url: "https://extrasmiletravel.com",
          potentialAction: {
            "@type": "SearchAction",
            target: "https://extrasmiletravel.com/tours?search={search_term_string}",
            "query-input": "required name=search_term_string",
          },
        },
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { t, language } = useTranslation();
  const { formatPrice } = useCurrency();
  const [selectedActivityCategory, setSelectedActivityCategory] = useState("all");
  const [showAllActivities, setShowAllActivities] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const localizedActivityCats = [
    { id: "all", label: t.home.activityCats.all },
    { id: "desert", label: t.home.activityCats.desert },
    { id: "mountain", label: t.home.activityCats.mountain },
    { id: "culture", label: t.home.activityCats.culture },
    { id: "coastal", label: t.home.activityCats.coastal },
    { id: "adventure", label: t.home.activityCats.adventure },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 350);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filteredActivities =
    selectedActivityCategory === "all"
      ? activities
      : activities.filter((act) => act.category === selectedActivityCategory);

  const displayedActivities = showAllActivities
    ? filteredActivities
    : filteredActivities.slice(0, 4);

  return (
    <PageShell>
      {/* HERO — Clean, uncrowded left-aligned editorial hero */}
      <section
        id="hero"
        className="relative h-[82svh] min-h-[520px] md:h-screen md:min-h-[680px] w-full overflow-hidden bg-[#0B0908] flex flex-col justify-center"
      >
        {/* Crisp Full-Bleed Backdrop (Unzoomed wide composition) */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={hero}
            srcSet={heroSrcSet}
            sizes="100vw"
            alt="Golden sunset light over the ancient earthen Kasbah of Aït Benhaddou in Morocco"
            width={2048}
            height={1152}
            fetchPriority="high"
            decoding="sync"
            loading="eager"
            className="home-hero-cinematic absolute inset-0 h-full w-full object-cover object-center animate-ken-burns"
          />
        </div>

        {/* Left-weighted directional scrim keeping the right Kasbah bright & clear */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B0908]/85 via-[#0B0908]/40 md:via-[#0B0908]/25 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-[#0B0908]/65" />

        {/* HERO CONTENT — Clean, focused, left-aligned */}
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 w-full pt-16 pb-10 sm:pt-20 sm:pb-12">
          <div className="w-full max-w-xl lg:max-w-2xl space-y-5 sm:space-y-6">
            {/* Reserved eyebrow spacing (kept intentionally blank) */}
            <p
              aria-hidden="true"
              className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase select-none"
            >
              &nbsp;
            </p>

            {/* Statement Headline — All about Morocco */}
            <h1 className="font-display text-[2.65rem] sm:text-6xl lg:text-[4.85rem] font-normal leading-[1.06] text-white tracking-tight drop-shadow-[0_4px_24px_rgba(0,0,0,0.5)] animate-fade-up [animation-delay:120ms]">
              {t.hero.titleLine1}
              <span className="block font-serif italic text-primary font-normal mt-1">
                {t.hero.titleLine2}
              </span>
            </h1>

            {/* Single Clean Sentence */}
            <p className="text-sm sm:text-lg text-white/85 font-light leading-relaxed max-w-lg animate-fade-up [animation-delay:240ms]">
              {t.hero.subtitle}
            </p>

            {/* Two Clean Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-1 animate-fade-up [animation-delay:360ms]">
              <Link
                to="/tours"
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-primary hover:bg-primary/95 text-primary-foreground font-bold px-6 sm:px-8 py-3.5 sm:py-4 text-xs sm:text-sm tracking-wider uppercase whitespace-nowrap text-center transition-all shadow-[0_12px_28px_-8px_rgba(234,179,8,0.4)] hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/build-your-trip"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/35 hover:border-white bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-semibold px-6 sm:px-7 py-3.5 sm:py-4 text-xs sm:text-sm tracking-wider uppercase whitespace-nowrap text-center transition-all shadow-sm hover:-translate-y-0.5"
              >
                <Sparkles className="h-4 w-4 text-primary shrink-0" />
                <span>{t.hero.secondaryCta}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Scroll to Hero Section Button */}
        {scrolled && (
          <button
            type="button"
            onClick={() => {
              const heroEl = document.getElementById("hero");
              if (heroEl) {
                heroEl.scrollIntoView({ behavior: "smooth" });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            aria-label="Back to hero section"
            className="fixed bottom-24 right-6 z-40 h-12 w-12 rounded-full bg-white/95 hover:bg-white text-ink border border-stone-200/90 shadow-md hover:shadow-lg flex items-center justify-center transition-all duration-300 hover:-translate-y-1 active:translate-y-0 cursor-pointer backdrop-blur-sm group"
          >
            <ArrowUp className="h-5 w-5 text-ink group-hover:text-primary transition-colors" />
          </button>
        )}
      </section>

      {/* TRUST & ACCREDITATIONS BADGES */}
      <TrustBadgesBar />

      {/* DESTINATIONS 3D COVERFLOW */}
      <DestinationsCoverflow />

      {/* FEATURED TOURS */}
      <section className="bg-[#F2EEE4]/70 border-y border-[#E5DEC9] pt-24 pb-24 sm:pt-28 sm:pb-28 lg:pt-32 lg:pb-32 scroll-mt-28">
        <div className="mx-auto max-w-7xl px-6">
          <div data-scroll-fade className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground/80 bg-white px-4 py-1.5 rounded-full inline-block border border-[#E7E1D4] mb-4 shadow-2xs">
                {t.home.featuredEyebrow}
              </span>
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] text-ink tracking-tight">
                {t.home.featuredTitleLine1}<br />
                {t.home.featuredTitleLine2}
              </h2>
            </div>
            <Link
              to="/tours"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-ink/90 text-white text-xs font-semibold px-6 py-3 whitespace-nowrap transition-all hover:-translate-y-0.5 shadow-sm self-start md:self-auto"
            >
              <span>{t.home.featuredCta}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          <div data-scroll-stagger className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {[
              tours.find((item) => item.slug === "merzouga-3day"),
              tours.find((item) => item.slug === "marrakech-fes-3day"),
              tours.find((item) => item.slug === "chefchaouen-sahara-6day"),
            ]
              .flatMap((item) => (item ? [localizeTour(item, language)] : []))
              .map((tourItem) => (
                <Link
                  key={tourItem.slug}
                  to="/tours/$slug"
                  params={{ slug: tourItem.slug }}
                  className="group flex flex-col bg-white rounded-[2rem] overflow-hidden border border-[#E7E1D4] shadow-xs hover:shadow-warm hover:-translate-y-1 transition-all duration-500"
                >
                  <div className="aspect-[16/10] overflow-hidden relative bg-muted">
                    <img
                      src={tourItem.image}
                      alt={tourItem.name}
                      loading="lazy"
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out"
                    />
                    <div className="absolute top-4 left-4 flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-[0.2em] bg-white/95 text-foreground px-3.5 py-1.5 rounded-full font-semibold backdrop-blur-sm shadow-xs">
                        {tourItem.category}
                      </span>
                    </div>
                    {tourItem.from && (
                      <div className="absolute top-4 right-4 px-3 py-1 bg-ink/90 backdrop-blur-sm text-white text-[11px] font-semibold rounded-full shadow-xs">
                        {t.common.from} {formatTourPriceTag(tourItem.slug, tourItem.from, formatPrice, language)}
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col flex-1 p-6 lg:p-7">
                    <div className="flex items-center gap-4 text-xs text-ink/75 font-medium mb-3">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-primary-deep" /> {tourItem.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-primary-deep" /> {t.home.privateLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-ink group-hover:text-primary transition-colors leading-snug mb-2">
                      {tourItem.name}
                    </h3>

                    <p className="text-sm text-ink/75 font-light leading-relaxed line-clamp-2 mb-6 flex-1">
                      {tourItem.blurb}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-[#E7E1D4]">
                      <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium bg-[#FAF8F4] px-3.5 py-1 rounded-full border border-[#E7E1D4]">
                        {tourItem.duration} · {t.home.circuitLabel}
                      </span>
                      <span className="h-10 w-10 rounded-full bg-ink group-hover:bg-primary text-white group-hover:text-primary-foreground flex items-center justify-center transition-all shadow-xs">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* EXPLORE THE MAP / SEE WHERE EVERYTHING IS */}
      <MoroccoMapExplorer />

      {/* BROWSE BY ACTIVITY / THINGS TO DO IN MOROCCO */}
      <section className="relative bg-[#FAF8F4] border-y border-[#E7E1D4] py-16 sm:py-20 lg:py-28 overflow-hidden">
        {/* Decorative ambient background glows */}
        <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
          {/* Header row */}
          <div data-scroll-fade className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E1D4] shadow-xs mb-3">
                <Compass className="h-3.5 w-3.5 text-primary-deep" />
                <span className="text-xs uppercase tracking-[0.2em] font-semibold text-ink/80">
                  {t.home.activitiesEyebrow}
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.18] text-ink tracking-tight">
                {t.home.activitiesTitle}
              </h2>
              <p className="mt-3 text-sm sm:text-base text-ink/70 font-light max-w-2xl leading-relaxed">
                {t.home.activitiesSubtitle}
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/tours"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 hover:border-ink bg-white px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-ink whitespace-nowrap transition-all hover:bg-stone-50 shadow-xs group"
              >
                <span>{t.home.activitiesViewAll}</span>
                <ArrowRight className="h-3.5 w-3.5 text-primary shrink-0 group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Activity Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-8 sm:mb-10">
            {localizedActivityCats.map((cat) => {
              const isActive = selectedActivityCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedActivityCategory(cat.id);
                    setShowAllActivities(false);
                  }}
                  className={`shrink-0 rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-ink text-white shadow-sm"
                      : "bg-white text-ink/70 hover:text-ink border border-stone-200 hover:border-stone-300"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Activity Cards Grid — Single Line / Expandable */}
          <div data-scroll-stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
            {displayedActivities.map((act) => {
              const Icon = act.icon;
              return (
                <Link
                  key={act.id}
                  to={act.link}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] bg-stone-900 min-h-[380px] sm:min-h-[410px] p-6 text-white border border-stone-200/20 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-500"
                >
                  {/* Photo background with zoom on hover */}
                  <img
                    src={act.image}
                    alt={act.title}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />

                  {/* Gradient Scrims for contrast */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/20 group-hover:from-black/90 group-hover:via-black/35 transition-colors duration-500" />

                  {/* Card Top: Badges */}
                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-[11px] font-medium text-white shadow-xs">
                      <Icon className="h-3 w-3 text-primary" />
                      <span>{act.categoryLabel}</span>
                    </span>

                    <span className="px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-white/80">
                      {act.toursCount}
                    </span>
                  </div>

                  {/* Card Bottom: Text and Action */}
                  <div className="relative z-10 space-y-2.5 pt-12">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-primary uppercase tracking-wider">
                      <MapPin className="h-3 w-3" />
                      <span>{act.tag}</span>
                    </div>

                    <h3 className="font-display text-xl font-medium leading-snug text-white group-hover:text-primary transition-colors">
                      {act.title}
                    </h3>

                    <p className="text-xs sm:text-[13px] text-white/75 font-light leading-relaxed line-clamp-2">
                      {act.description}
                    </p>

                    <div className="pt-2 flex items-center justify-between border-t border-white/15">
                      <span className="text-xs font-semibold tracking-wider uppercase text-white/90 group-hover:text-white transition-colors">
                        {t.home.exploreActivity}
                      </span>
                      <span className="h-8 w-8 rounded-full bg-white/15 group-hover:bg-primary group-hover:text-ink text-white backdrop-blur-md flex items-center justify-center transition-all duration-300">
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Button to check the rest of the activities */}
          {filteredActivities.length > 4 && (
            <div className="mt-8 sm:mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllActivities((prev) => !prev)}
                className="inline-flex items-center gap-2.5 rounded-full border border-stone-300 hover:border-ink bg-white px-7 py-3 text-xs sm:text-sm font-semibold tracking-wider uppercase text-ink transition-all hover:bg-stone-50 shadow-xs cursor-pointer group"
              >
                <span>
                  {showAllActivities
                    ? t.home.showLess
                    : `${t.home.checkRestPrefix}${filteredActivities.length - 4}${t.home.checkRestSuffix}`}
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-primary-deep transition-transform duration-300 ${
                    showAllActivities ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>
          )}

          {/* Quick Helper Banner below activity grid */}
          <div className="mt-10 sm:mt-12 rounded-[2rem] bg-white border border-[#E7E1D4] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center gap-3.5">
              <div className="h-10 w-10 rounded-full bg-[#F2EEE4] flex items-center justify-center shrink-0 border border-[#E5DEC9]">
                <Sparkles className="h-5 w-5 text-primary-deep" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-ink">
                  {t.home.combineTitle}
                </h4>
                <p className="text-xs text-ink/70 font-light mt-0.5">
                  {t.home.combineSubtitle}
                </p>
              </div>
            </div>
            <Link
              to="/build-your-trip"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-deep text-ink font-semibold px-5 py-3 text-xs tracking-wider uppercase whitespace-nowrap transition-all shadow-xs shrink-0 self-stretch sm:self-auto"
            >
              <span>{t.home.combineCta}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </section>

      {/* TWO DESERTS SHOWCASE (AGAFAY VS SAHARA) */}
      <MoroccoDesertsShowcase />

      {/* TAILOR-MADE JOURNEY BUILDER BANNER */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink text-white p-8 sm:p-12 lg:p-16 border border-white/10 shadow-soft">
          <div className="absolute -right-20 -bottom-20 w-96 h-96 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
          <div className="relative z-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold tracking-widest uppercase text-primary">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t.home.builderEyebrow}</span>
              </span>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white leading-[1.15]">
                {t.home.builderTitleLine1}<br />
                {t.home.builderTitleLine2}
              </h2>
              <p className="text-white/80 text-sm sm:text-base font-light leading-relaxed max-w-xl">
                {t.home.builderBody}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
                <Link
                  to="/build-your-trip"
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-7 py-3.5 text-xs uppercase tracking-wider whitespace-nowrap text-center shadow-md hover:-translate-y-0.5 transition-all"
                >
                  <span>{t.home.builderCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
                <span className="text-xs text-white/60 font-light text-center sm:text-start">
                  {t.home.builderNote}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1.5 backdrop-blur-xs">
                <MapPin className="w-5 h-5 text-primary" />
                <div className="font-bold text-xs text-white">{t.home.builderFeat1Title}</div>
                <div className="text-[11px] text-white/70 font-light">{t.home.builderFeat1Desc}</div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1.5 backdrop-blur-xs">
                <Users className="w-5 h-5 text-primary" />
                <div className="font-bold text-xs text-white">{t.home.builderFeat2Title}</div>
                <div className="text-[11px] text-white/70 font-light">{t.home.builderFeat2Desc}</div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1.5 backdrop-blur-xs">
                <Clock className="w-5 h-5 text-primary" />
                <div className="font-bold text-xs text-white">{t.home.builderFeat3Title}</div>
                <div className="text-[11px] text-white/70 font-light">{t.home.builderFeat3Desc}</div>
              </div>
              <div className="rounded-2xl bg-white/5 border border-white/10 p-4 space-y-1.5 backdrop-blur-xs">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <div className="font-bold text-xs text-white">{t.home.builderFeat4Title}</div>
                <div className="text-[11px] text-white/70 font-light">{t.home.builderFeat4Desc}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TRIPADVISOR REVIEWS */}
      <TripAdvisorSection />

      {/* BLOGS / TRAVEL JOURNAL */}
      <section className="relative py-24 lg:py-32 overflow-hidden bg-[#F2EEE4]/70 border-y border-[#E5DEC9]">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14" data-scroll-fade>
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground/80 bg-white px-4 py-1.5 rounded-full inline-flex items-center gap-2 border border-[#E7E1D4] mb-4 shadow-2xs">
                <BookOpen className="w-3.5 h-3.5 text-primary-deep" />
                <span>{t.home.journalEyebrow}</span>
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium leading-tight text-ink tracking-tight">
                {t.home.journalTitle}
              </h2>
              <p className="mt-3 text-base sm:text-lg text-ink/75 font-light max-w-2xl leading-relaxed">
                {t.home.journalSubtitle}
              </p>
            </div>
            <Link
              to="/blog"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-ink hover:bg-ink/90 text-white text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all hover:-translate-y-0.5 shadow-sm shrink-0 self-start md:self-auto"
            >
              <span>{t.home.journalCta}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {guidebooks.slice(0, 3).map((rawArticle) => {
              const article = localizeGuidebook(rawArticle, language);
              return (
              <article
                key={article.slug}
                data-scroll-fade
                className="group bg-white rounded-[2rem] overflow-hidden border border-[#E7E1D4] shadow-xs hover:shadow-warm hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="overflow-hidden aspect-[16/10] bg-muted relative">
                    <img
                      src={article.image}
                      alt={article.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-foreground/85 bg-white/95 backdrop-blur-xs px-3 py-1 rounded-full border border-border/40 shadow-2xs">
                        {article.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-7">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                      <Clock className="h-3.5 w-3.5 text-primary-deep" />
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug group-hover:text-primary transition-colors mb-3">
                      <Link to="/blog/$slug" params={{ slug: article.slug }}>
                        {article.title}
                      </Link>
                    </h3>
                    <p className="text-ink/70 font-light text-sm leading-relaxed line-clamp-2">
                      {article.summary}
                    </p>
                  </div>
                </div>
                <div className="px-7 pb-7 pt-2">
                  <Link
                    to="/blog/$slug"
                    params={{ slug: article.slug }}
                    className="w-full py-2.5 px-5 rounded-full bg-[#FAF8F4] hover:bg-ink hover:text-white border border-[#E7E1D4] text-ink text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-between shadow-2xs group/btn"
                  >
                    <span>{t.home.readGuide}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
        <div data-scroll-scale className="relative overflow-hidden rounded-[2.5rem] bg-ink text-white p-12 md:p-20 text-center shadow-xl border border-white/10">
          <div className="absolute inset-0 opacity-25 mix-blend-overlay pointer-events-none">
            <img src={hero} alt="" className="h-full w-full object-cover scale-105" />
          </div>
          <div className="relative z-10">
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary bg-white/10 px-4 py-1.5 rounded-full inline-block border border-white/10 mb-4">
              {t.home.finalCtaEyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium max-w-3xl mx-auto leading-[1.06] tracking-tight">
              {t.home.finalCtaTitle}
            </h2>
            <p className="mt-6 text-base sm:text-lg text-white/80 font-light max-w-xl mx-auto leading-relaxed">
              {t.home.finalCtaSubtitle}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 sm:gap-4 max-w-md sm:max-w-none mx-auto">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 py-4 text-xs sm:text-sm tracking-wider uppercase whitespace-nowrap text-center transition-all shadow-md hover:-translate-y-0.5"
              >
                <span>{t.home.finalCtaPrimary}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Link>
              <a
                href={CONTACT_WA_BASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 hover:border-white/60 bg-white/10 hover:bg-white/20 text-white font-semibold px-7 py-4 text-xs sm:text-sm tracking-wider uppercase whitespace-nowrap text-center transition-all backdrop-blur-sm shadow-sm hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4 text-white shrink-0" />
                <span>{t.home.finalCtaWhatsapp}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
