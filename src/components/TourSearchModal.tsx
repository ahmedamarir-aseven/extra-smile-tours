import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Clock, Compass, Heart, Search, X } from "lucide-react";
import { tours } from "@/data/tours";
import { useCurrency } from "@/services/currency";
import { useFavorites } from "@/services/favorites";
import { useTranslation, type LanguageCode } from "@/services/i18n";
import { localizeTour } from "@/services/tourLocalization";

interface TourSearchModalProps {
  open: boolean;
  onClose: () => void;
}

const modalCopy: Record<
  LanguageCode,
  {
    placeholder: string;
    popularLabel: string;
    resultsLabel: string;
    noResults: string;
    viewAll: string;
    fromPrefix: string;
    popularQueries: string[];
  }
> = {
  EN: {
    placeholder: "Search tours, cities or activities (e.g. Merzouga, Agafay, Ourika, Transfer)...",
    popularLabel: "Popular searches",
    resultsLabel: "Matching Tours & Activities",
    noResults: "No matching tours or activities found. Try another keyword.",
    viewAll: "Browse all tours in catalog",
    fromPrefix: "From",
    popularQueries: ["Merzouga", "Agafay", "Ourika", "Ouzoud", "Essaouira", "Chefchaouen", "Cooking", "Airport"],
  },
  FR: {
    placeholder: "Rechercher un circuit, ville ou activité (ex. Merzouga, Agafay, Ourika, Transfert)...",
    popularLabel: "Recherches populaires",
    resultsLabel: "Circuits & Activités correspondants",
    noResults: "Aucun circuit ou activité trouvé. Essayez un autre mot-clé.",
    viewAll: "Voir tout le catalogue",
    fromPrefix: "Dès",
    popularQueries: ["Merzouga", "Agafay", "Ourika", "Ouzoud", "Essaouira", "Chefchaouen", "Cuisine", "Aéroport"],
  },
  ES: {
    placeholder: "Buscar tours, ciudades o actividades (ej. Merzouga, Agafay, Ourika, Traslado)...",
    popularLabel: "Búsquedas populares",
    resultsLabel: "Tours y Actividades coincidentes",
    noResults: "No encontramos tours con ese término. Prueba otra palabra.",
    viewAll: "Ver todos los tours",
    fromPrefix: "Desde",
    popularQueries: ["Merzouga", "Agafay", "Ourika", "Ouzoud", "Essaouira", "Chefchaouen", "Cocina", "Aeropuerto"],
  },
  AR: {
    placeholder: "ابحث عن جولة، مدينة أو نشاط (مثل: مرزوكة، أكفاي، أوريكا، توصيل)...",
    popularLabel: "عمليات بحث شائعة",
    resultsLabel: "الجولات والأنشطة المطابقة",
    noResults: "لم نجد جولات مطابقة. جرب كلمة بحث أخرى.",
    viewAll: "تصفح جميع الجولات",
    fromPrefix: "ابتداءً من",
    popularQueries: ["مرزوكة", "أكفاي", "أوريكا", "أوزود", "الصويرة", "شفشاون", "طبخ", "المطار"],
  },
};

export function TourSearchModal({ open, onClose }: TourSearchModalProps) {
  const { language } = useTranslation();
  const { formatPrice } = useCurrency();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const copy = modalCopy[language] || modalCopy.EN;

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const localizedTours = useMemo(
    () => tours.map((raw) => ({ raw, localized: localizeTour(raw, language) })),
    [language],
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return localizedTours.slice(0, 6);

    return localizedTours
      .filter(({ raw, localized }) => {
        const haystack = [
          localized.name,
          localized.category,
          localized.oneLiner,
          localized.blurb,
          localized.duration,
          ...localized.highlights,
          raw.name,
          raw.slug,
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase();
        return haystack.includes(q);
      })
      .slice(0, 12);
  }, [query, localizedTours]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[150] bg-black/55 backdrop-blur-xs flex items-start justify-center p-4 sm:pt-20 animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Search tours and activities"
    >
      <div className="w-full max-w-2xl rounded-3xl bg-white border border-border/80 shadow-2xl overflow-hidden flex flex-col max-h-[82vh]">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border/60 bg-[#FAF8F5]">
          <Search className="w-5 h-5 text-primary-deep shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.placeholder}
            className="w-full bg-transparent text-sm sm:text-base text-ink focus:outline-none placeholder:text-muted-foreground/75"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear query"
              className="p-1.5 rounded-full hover:bg-muted text-muted-foreground hover:text-ink cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-full bg-white border border-border/70 text-ink hover:bg-muted cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Popular Search Chips */}
        <div className="px-5 py-3 border-b border-border/40 bg-white flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mr-1">
            {copy.popularLabel}:
          </span>
          {copy.popularQueries.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => setQuery(chip)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition cursor-pointer ${
                query.toLowerCase() === chip.toLowerCase()
                  ? "bg-ink text-white border-ink"
                  : "bg-[#FAF8F5] text-ink/80 border-border/60 hover:bg-muted"
              }`}
            >
              {chip}
            </button>
          ))}
        </div>

        {/* Results Feed */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-2.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground px-1">
            {copy.resultsLabel} ({results.length})
          </div>

          {results.length === 0 ? (
            <div className="py-12 text-center space-y-3">
              <Compass className="w-8 h-8 text-muted-foreground/40 mx-auto" />
              <p className="text-sm text-muted-foreground">{copy.noResults}</p>
            </div>
          ) : (
            results.map(({ raw, localized }) => {
              const saved = isFavorite(raw.slug);
              return (
                <div
                  key={raw.slug}
                  className="flex items-center gap-3 p-2.5 rounded-2xl border border-border/50 bg-[#FAF8F5]/70 hover:bg-[#F5F1E9] transition group"
                >
                  <Link
                    to="/tours/$slug"
                    params={{ slug: raw.slug }}
                    onClick={onClose}
                    className="flex items-center gap-3.5 min-w-0 flex-1"
                  >
                    <img
                      src={raw.image}
                      alt={localized.name}
                      className="w-16 h-14 sm:w-20 sm:h-16 rounded-xl object-cover shrink-0 bg-muted"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="text-[10px] uppercase tracking-wider font-bold text-primary-deep truncate">
                        {localized.category}
                      </div>
                      <div className="font-semibold text-sm text-ink group-hover:text-primary-deep truncate transition-colors">
                        {localized.name}
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-muted-foreground mt-0.5">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 shrink-0" />
                          {localized.duration}
                        </span>
                        {raw.from && (
                          <>
                            <span>•</span>
                            <span className="font-semibold text-ink">
                              {copy.fromPrefix} {formatPrice(raw.from)}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() => toggleFavorite(raw.slug)}
                    aria-label={saved ? "Remove from favorites" : "Add to favorites"}
                    className={`p-2 rounded-full border transition shrink-0 cursor-pointer ${
                      saved
                        ? "bg-rose-50 border-rose-200 text-rose-500"
                        : "bg-white border-border/70 text-muted-foreground hover:text-rose-500"
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${saved ? "fill-rose-500" : ""}`} />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer View All Link */}
        <div className="px-5 py-3.5 border-t border-border/60 bg-[#FAF8F5] flex items-center justify-between gap-3">
          <Link
            to="/tours"
            search={query.trim() ? { q: query.trim() } : {}}
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-ink/90 text-white px-5 py-2.5 text-xs font-semibold tracking-wide transition"
          >
            <span>{copy.viewAll}</span>
            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </div>
  );
}
