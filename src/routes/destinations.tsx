import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { ArrowUpRight, ArrowRight, Sparkles, MapPin, Compass, Mountain, Sun, Waves } from "lucide-react";
import { PageShell, PageHeader, SheetHighlightStrip } from "@/components/PageShell";
import { destinations } from "@/data/destinations";

import aitbenhaddouImg from "@/assets/aitbenhaddou.jpg";

const DESTINATIONS_HERO_BG = aitbenhaddouImg;
import { useTranslation } from "@/services/i18n";
import { localizeCategory, localizeDestination } from "@/services/tourLocalization";

const categories = [
  "All Categories",
  "Coastal Cities",
  "Sahara Desert",
  "Marrakech & Escapes",
  "Atlas Mountains",
  "Imperial Cities & Culture",
] as const;

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations in Morocco — Extra Smile Travel" },
      {
        name: "description",
        content:
          "Explore Morocco's legendary regions by category: Coastal Cities, Sahara Desert, Marrakech & Escapes, Atlas Mountains, and Imperial Cities & Culture.",
      },
    ],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  const { t, language } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");

  const filteredDestinations = useMemo(() => {
    const base =
      selectedCategory === "All Categories"
        ? destinations
        : destinations.filter((d) => d.category === selectedCategory);
    return base.map((d) => localizeDestination(d, language));
  }, [selectedCategory, language]);

  const destPillars = [
    {
      icon: Sun,
      label: { EN: "Erg Chebbi Sahara", FR: "Sahara d'Erg Chebbi", ES: "Sáhara Erg Chebbi", AR: "صحراء عرق الشبي" }[language],
    },
    {
      icon: Mountain,
      label: { EN: "High Atlas Peaks", FR: "Sommets Haut Atlas", ES: "Cumbres Alto Atlas", AR: "قمم الأطلس الكبير" }[language],
    },
    {
      icon: Waves,
      label: { EN: "Atlantic Coast", FR: "Côte Atlantique", ES: "Costa Atlántica", AR: "الساحل الأطلسي" }[language],
    },
    {
      icon: Compass,
      label: { EN: "Imperial Cities", FR: "Villes Impériales", ES: "Ciudades Imperiales", AR: "المدن الإمبراطورية" }[language],
    },
  ];

  return (
    <PageShell>
      <PageHeader
        eyebrow={t.destinationsPage.eyebrow}
        title={t.destinationsPage.title}
        subtitle={t.destinationsPage.subtitle}
        backgroundImage={DESTINATIONS_HERO_BG}
      />

      {/* Overlapping Rounded Ivory Sheet */}
      <section className="relative z-20 -mt-8 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] pt-6 sm:pt-9 pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="pb-8">
          <SheetHighlightStrip items={destPillars} />
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`whitespace-nowrap rounded-full px-5 py-2.5 text-xs font-semibold tracking-wide transition-all shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-ink text-white shadow-xs"
                    : "bg-white text-ink/75 hover:bg-[#F2EEE4] hover:text-ink border border-[#E7E1D4]"
                }`}
              >
                {cat === "All Categories" ? t.common.allCategories : localizeCategory(cat, language)}
              </button>
            );
          })}
        </div>

        {/* Destination Cards Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
          {filteredDestinations.map((d) => (
            <div
              key={d.name}
              className="group relative overflow-hidden rounded-[2rem] bg-white shadow-xs border border-[#E7E1D4] hover:shadow-warm hover:-translate-y-1 transition-all duration-500 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />

                <div className="absolute top-5 left-5 flex items-center gap-2">
                  <span className="px-3.5 py-1.5 bg-white/95 backdrop-blur-sm text-foreground text-[10px] uppercase tracking-[0.2em] font-semibold rounded-full shadow-xs">
                    {d.category}
                  </span>
                </div>

                {d.toursCount && (
                  <div className="absolute top-5 right-5 px-3 py-1 bg-primary text-primary-foreground text-[10px] uppercase tracking-wider font-bold rounded-full shadow-sm">
                    {d.toursCount}+ {t.nav.tours.split(" ")[0]}
                  </div>
                )}

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <div className="flex items-center gap-1.5 text-white/70 text-xs font-medium uppercase tracking-wider mb-1">
                    <MapPin className="h-3 w-3 text-primary" />
                    <span>{d.region}</span>
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl font-semibold tracking-tight">{d.name}</h3>
                  <p className="mt-2 text-sm text-white/85 font-light leading-relaxed max-w-md">
                    {d.note}
                  </p>
                </div>
              </div>

              {/* Highlights & CTA */}
              <div className="p-6 md:p-8 space-y-6 flex-1 flex flex-col justify-between">
                {d.highlights && (
                  <div className="flex flex-wrap gap-2">
                    {d.highlights.map((h, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FAF8F4] border border-[#E5DEC9] text-ink text-xs rounded-full font-light shadow-2xs">
                        <Sparkles className="h-3 w-3 text-primary-deep" /> {h}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-4 border-t border-[#E7E1D4] flex items-center justify-between gap-2">
                  <span className="text-xs uppercase tracking-wider text-muted-foreground font-medium bg-[#F2EEE4] px-3.5 py-1 rounded-full border border-[#E5DEC9]">
                    {t.destinationsPage.bestLabel} {d.bestTime}
                  </span>

                  <Link
                    to="/tours"
                    search={{ q: d.name }}
                    className="inline-flex items-center gap-2 rounded-full bg-ink group-hover:bg-primary text-white group-hover:text-primary-foreground px-5 py-2.5 text-xs font-semibold transition-all shadow-xs"
                  >
                    <span>
                      {t.destinationsPage.viewDestinationPrefix} {d.name} {t.destinationsPage.viewDestinationSuffix}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA — Smily AI Travel Concierge & Bespoke Trip Architect */}
        <div className="mt-16">
          <div className="bg-ink text-white rounded-[2rem] border border-white/10 p-8 sm:p-12 text-center shadow-soft">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-wider text-primary mb-6 shadow-2xs">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>{t.destinationsPage.aiEyebrow}</span>
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-medium text-white tracking-tight mb-4">
              {t.destinationsPage.aiTitle}
            </h3>
            <p className="text-white/80 max-w-xl mx-auto text-base font-light leading-relaxed mb-8">
              {t.destinationsPage.aiBody}
            </p>
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3 max-w-md sm:max-w-none mx-auto">
              <Link
                to="/build-your-trip"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-deep text-ink px-7 py-3.5 text-xs sm:text-sm font-bold whitespace-nowrap text-center shadow-sm hover:-translate-y-0.5 transition-all"
              >
                <Sparkles className="h-4 w-4 text-ink shrink-0" />
                <span>{t.destinationsPage.aiPrimaryCta}</span>
              </Link>
              <Link
                to="/tours"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 px-6 py-3.5 text-xs sm:text-sm font-semibold whitespace-nowrap text-center shadow-2xs hover:-translate-y-0.5 transition-all"
              >
                <Compass className="h-4 w-4 shrink-0" />
                <span>{t.destinationsPage.aiSecondaryCta}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
        </div>
      </section>
    </PageShell>
  );
}
