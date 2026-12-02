import { useState } from "react";
import { ChevronLeft, ChevronRight, ChevronDown, ChevronUp, ArrowRight, ExternalLink } from "lucide-react";
import { useTranslation, type LanguageCode } from "@/services/i18n";
import {
  TRIPADVISOR_MAIN_URL,
  TRIPADVISOR_SUMMARY,
  TRIPADVISOR_WRITE_REVIEW_URL,
  verifiedTripAdvisorReviews,
  type TripTypeKey,
} from "@/data/tripadvisorReviews";

// Authentic Official TripAdvisor Multi-Color Owl & Lockup SVG Component
export function TripAdvisorLogo({ className = "h-4 w-auto" }: { className?: string }) {
  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      {/* Official Multi-Color Owl Icon */}
      <svg viewBox="0 0 200 134" className="h-full w-auto shrink-0" fill="none">
        {/* Left Eye background & Pupil */}
        <circle cx="56" cy="74" r="38" fill="#FFFFFF" stroke="#000000" strokeWidth="11" />
        <circle cx="56" cy="74" r="19" fill="#00AA6C" />
        <circle cx="56" cy="74" r="9" fill="#000000" />
        {/* Right Eye background & Pupil */}
        <circle cx="144" cy="74" r="38" fill="#FFFFFF" stroke="#000000" strokeWidth="11" />
        <circle cx="144" cy="74" r="19" fill="#D80027" />
        <circle cx="144" cy="74" r="9" fill="#000000" />
        {/* Brow / Ears & Head Bridge */}
        <path
          d="M100 68 C88 48 68 28 32 28 C26 28 20 29 14 32 C17 38 23 44 31 47 C44 52 56 61 63 70"
          stroke="#000000"
          strokeWidth="11"
          strokeLinecap="round"
        />
        <path
          d="M100 68 C112 48 132 28 168 28 C174 28 180 29 186 32 C183 38 177 44 169 47 C156 52 144 61 137 70"
          stroke="#000000"
          strokeWidth="11"
          strokeLinecap="round"
        />
        {/* Beak */}
        <polygon points="100,74 91,55 109,55" fill="#FFC107" stroke="#000000" strokeWidth="6" strokeLinejoin="round" />
      </svg>
      {/* Brand text */}
      <span className="font-bold text-ink tracking-tight font-sans text-inherit leading-none">
        Tripadvisor
      </span>
    </div>
  );
}

// Official TripAdvisor Owl Icon alone
export function TripAdvisorOwlIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 134" className={className} fill="none">
      <circle cx="56" cy="74" r="38" fill="#FFFFFF" stroke="#000000" strokeWidth="11" />
      <circle cx="56" cy="74" r="19" fill="#00AA6C" />
      <circle cx="56" cy="74" r="9" fill="#000000" />
      <circle cx="144" cy="74" r="38" fill="#FFFFFF" stroke="#000000" strokeWidth="11" />
      <circle cx="144" cy="74" r="19" fill="#D80027" />
      <circle cx="144" cy="74" r="9" fill="#000000" />
      <path
        d="M100 68 C88 48 68 28 32 28 C26 28 20 29 14 32 C17 38 23 44 31 47 C44 52 56 61 63 70"
        stroke="#000000"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M100 68 C112 48 132 28 168 28 C174 28 180 29 186 32 C183 38 177 44 169 47 C156 52 144 61 137 70"
        stroke="#000000"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <polygon points="100,74 91,55 109,55" fill="#FFC107" stroke="#000000" strokeWidth="6" strokeLinejoin="round" />
    </svg>
  );
}

// 5 TripAdvisor signature green circle bubbles
export function TripAdvisorRatingCircles({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${count} of 5 bubbles`}>
      {[...Array(count)].map((_, i) => (
        <span
          key={i}
          className="w-3.5 h-3.5 rounded-full bg-[#00AA6C] inline-block shrink-0 shadow-2xs"
        />
      ))}
    </div>
  );
}

const tripTypeLabels: Record<LanguageCode, Record<TripTypeKey, string>> = {
  EN: { family: "Traveled with family", couples: "Couples", friends: "Friends" },
  FR: { family: "Voyage en famille", couples: "En couple", friends: "Entre amis" },
  ES: { family: "Viaje en familia", couples: "En pareja", friends: "Con amigos" },
  AR: { family: "رحلة عائلية", couples: "زوجان", friends: "مع الأصدقاء" },
};

const memberFallbackLabel: Record<LanguageCode, string> = {
  EN: "Tripadvisor Traveler",
  FR: "Voyageur Tripadvisor",
  ES: "Viajero Tripadvisor",
  AR: "مسافر على Tripadvisor",
};

export function TripAdvisorSection() {
  const { t, language } = useTranslation();
  const [startIndex, setStartIndex] = useState(0);
  const [expandedReviewIds, setExpandedReviewIds] = useState<Record<string, boolean>>({});

  const featuredReviews = verifiedTripAdvisorReviews.slice(0, 6);
  const cardsPerPage = 3;
  const maxStartIndex = Math.max(0, featuredReviews.length - cardsPerPage);

  const handlePrev = () => {
    setStartIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setStartIndex((prev) => Math.min(maxStartIndex, prev + 1));
  };

  const toggleExpand = (id: string) => {
    setExpandedReviewIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const visibleReviews = featuredReviews.slice(startIndex, startIndex + cardsPerPage);

  return (
    <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 lg:py-28">
      {/* ──────────────── Top Green Banner Card ──────────────── */}
      <div className="bg-[#E9F9F0] border border-[#C5ECD6] rounded-2xl sm:rounded-3xl p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-2xs mb-8">
        {/* Left: 4.9 Score + Excellent + 5 Green Bubbles + Review Count */}
        <div className="flex items-center gap-5 sm:gap-6 flex-wrap">
          {/* Big Bold Score */}
          <div className="text-4xl sm:text-6xl font-black font-display tracking-tight text-ink leading-none">
            {TRIPADVISOR_SUMMARY.score}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <span className="font-bold text-base sm:text-lg text-ink">{t.tripAdvisor.excellent}</span>
              <TripAdvisorRatingCircles count={5} />
            </div>

            <div className="flex items-center gap-2 text-xs text-ink/80 font-medium">
              <a
                href={TRIPADVISOR_MAIN_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-emerald-700 font-bold decoration-ink/40 hover:decoration-emerald-700"
              >
                {TRIPADVISOR_SUMMARY.totalReviews} {language === "FR" ? "avis" : language === "ES" ? "opiniones" : language === "AR" ? "تقييمات" : "reviews"}
              </a>
              <span>•</span>
              <div className="flex items-center gap-1.5 text-ink/75">
                <TripAdvisorLogo className="h-4.5" />
                <span className="font-light text-[11px] hidden sm:inline">
                  {t.tripAdvisor.basedOn} Tripadvisor.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Carousel Navigation Arrows */}
        <div className="flex items-center gap-2 self-end md:self-auto">
          <button
            onClick={handlePrev}
            disabled={startIndex === 0}
            aria-label="Previous reviews"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-border/70 bg-white hover:bg-muted text-ink flex items-center justify-center transition disabled:opacity-30 disabled:cursor-not-allowed shadow-2xs cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={handleNext}
            disabled={startIndex >= maxStartIndex}
            aria-label="Next reviews"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-border/70 bg-white hover:bg-muted text-ink flex items-center justify-center transition disabled:opacity-30 disabled:cursor-not-allowed shadow-2xs cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ──────────────── 3 Review Cards ──────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {visibleReviews.map((rev) => {
          const localized = rev.locales[language] || rev.locales.EN;
          const isExpanded = !!expandedReviewIds[rev.id];
          const isLong = localized.body.length > 165;
          const displayBody =
            isExpanded || !isLong ? localized.body : `${localized.body.slice(0, 160)}...`;
          const metaParts = [
            rev.authorLocation || memberFallbackLabel[language],
            rev.contributions !== undefined
              ? `${rev.contributions} ${t.tripAdvisor.contributions}`
              : null,
          ].filter(Boolean);

          return (
            <div
              key={rev.id}
              className="bg-card border border-border/80 rounded-2xl sm:rounded-3xl p-6 sm:p-7 shadow-xs hover:shadow-soft transition-all duration-300 flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3.5">
                {/* Card Top: 5 Green Dots + Tripadvisor Badge */}
                <div className="flex items-center justify-between">
                  <TripAdvisorRatingCircles count={rev.rating} />
                  <a
                    href={rev.reviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:opacity-80 transition"
                    aria-label={`${rev.author} Tripadvisor review`}
                  >
                    <TripAdvisorLogo className="h-4 text-[11px]" />
                    <ExternalLink className="w-3 h-3 text-muted-foreground" />
                  </a>
                </div>

                {/* Review Title */}
                <h3 className="font-bold text-sm sm:text-base text-foreground leading-snug line-clamp-2">
                  {localized.title}
                </h3>

                {/* Review Body */}
                <p className="text-xs sm:text-sm text-foreground/80 font-light leading-relaxed">
                  {displayBody}
                </p>

                {/* Read more dropdown toggle */}
                {isLong && (
                  <button
                    onClick={() => toggleExpand(rev.id)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-foreground hover:text-emerald-700 transition cursor-pointer"
                  >
                    <span>{isExpanded ? t.common.readLess : t.common.readMore}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </div>

              {/* Card Bottom: User Avatar + Name + Contributions + Trip Type */}
              <div className="pt-4 border-t border-border/50 space-y-2">
                <div className="flex items-center gap-3">
                  {/* Circle initial avatar */}
                  <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/70 flex items-center justify-center font-bold text-xs shrink-0">
                    {rev.authorInitial}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-xs sm:text-sm text-foreground truncate">
                      {rev.author}
                    </h4>
                    <p className="text-[11px] text-muted-foreground truncate font-light">
                      {metaParts.join(" • ")}
                    </p>
                  </div>
                </div>

                <div className="text-[11px] text-muted-foreground font-light">
                  <span>
                    {rev.tripType ? `${tripTypeLabels[language][rev.tripType]} • ` : ""}
                    {localized.dateLabel}
                  </span>
                  {localized.originalNote && (
                    <span className="italic block text-[10px] opacity-80 mt-0.5">
                      {localized.originalNote}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ──────────────── Bottom Action Buttons matching reference screenshot ──────────────── */}
      <div className="flex flex-col items-center justify-center gap-3 pt-2">
        {/* Main CTA: Read All Reviews on Tripadvisor */}
        <a
          href={TRIPADVISOR_MAIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00AA6C] hover:bg-[#008d59] text-white font-bold px-7 sm:px-8 py-3.5 text-xs sm:text-sm whitespace-nowrap text-center shadow-md hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>{t.tripAdvisor.readAllBtn}</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </a>

        {/* Secondary Link: Write a review */}
        <a
          href={TRIPADVISOR_WRITE_REVIEW_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs sm:text-sm font-semibold text-foreground underline hover:text-emerald-700 transition decoration-foreground/40 hover:decoration-emerald-700 pt-1"
        >
          {t.tripAdvisor.writeReview}
        </a>
      </div>
    </section>
  );
}
