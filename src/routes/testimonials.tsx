import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Award,
  CheckCircle2,
  Compass,
  ExternalLink,
  MessageSquarePlus,
  ShieldCheck,
  Star,
  UserCheck,
} from "lucide-react";
import { PageHeader, PageShell, SheetHighlightStrip } from "@/components/PageShell";

const TESTIMONIALS_HERO_BG =
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/56/fb/15/caption.jpg?w=1600&h=-1&s=1";
import {
  TripAdvisorLogo,
  TripAdvisorOwlIcon,
  TripAdvisorRatingCircles,
} from "@/components/TripAdvisorSection";
import {
  TRIPADVISOR_MAIN_URL,
  TRIPADVISOR_SUMMARY,
  TRIPADVISOR_WRITE_REVIEW_URL,
  verifiedTripAdvisorReviews,
  type ReviewTopic,
  type TripTypeKey,
} from "@/data/tripadvisorReviews";
import { useTranslation, type LanguageCode } from "@/services/i18n";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://extrasmiletravel.com/testimonials" }],
    meta: [
      { title: "Verified Tripadvisor Reviews — Extra Smile Travel" },
      {
        name: "description",
        content:
          "Read detailed verified 5-star Tripadvisor reviews (4.9 / 5.0 across 510 reviews) from travelers who toured the Atlas Mountains, Agafay Desert and Marrakech with Extra Smile Tours.",
      },
      { property: "og:title", content: "Verified Tripadvisor Reviews — Extra Smile Travel" },
      { property: "og:description", content: "4.9 / 5.0 across 510 verified Tripadvisor reviews." },
    ],
  }),
  component: TestimonialsPage,
});

const uiCopy: Record<
  LanguageCode,
  {
    headerBadge: string;
    rankingLabel: string;
    reviewsWord: string;
    recommendedNote: string;
    breakdownTitle: string;
    subRatingsTitle: string;
    breakdownLabels: Record<"excellent" | "good" | "average" | "poor" | "terrible", string>;
    subRatingLabels: Record<"guide" | "value" | "pickup", string>;
    verifiedTag: string;
    experienceLabel: string;
    guidesLabel: string;
    photosLabel: string;
    viewOnTa: string;
    filterAll: string;
    filterAtlas: string;
    filterAgafay: string;
    filterFamily: string;
    memberFallback: string;
    tripTypes: Record<TripTypeKey, string>;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaBody: string;
    ctaBrowse: string;
    ctaBuilder: string;
  }
> = {
  EN: {
    headerBadge: "4.9 / 5.0 • 510 Tripadvisor Reviews",
    rankingLabel: "#89 of 6,364 Tours & Activities in Marrakech",
    reviewsWord: "verified reviews",
    recommendedNote: "Recommended by 97% of travelers",
    breakdownTitle: "Traveler Rating Breakdown",
    subRatingsTitle: "Verified Score Highlights",
    breakdownLabels: {
      excellent: "Excellent",
      good: "Very good",
      average: "Average",
      poor: "Poor",
      terrible: "Terrible",
    },
    subRatingLabels: {
      guide: "Guide quality",
      value: "Value for money",
      pickup: "Meeting & pickup",
    },
    verifiedTag: "Verified Tripadvisor Review",
    experienceLabel: "Tour",
    guidesLabel: "Mentioned",
    photosLabel: "Traveler review photos",
    viewOnTa: "View on Tripadvisor",
    filterAll: "All Reviews",
    filterAtlas: "Atlas & Waterfalls",
    filterAgafay: "Agafay Desert & Camels",
    filterFamily: "Family Trips",
    memberFallback: "Verified Tripadvisor Traveler",
    tripTypes: {
      family: "Traveled with family",
      couples: "Couples",
      friends: "Friends",
    },
    ctaEyebrow: "Experience it yourself",
    ctaTitle: "Ready to plan your own 5-star Morocco journey?",
    ctaBody:
      "Every tour includes a private or small-group licensed driver, hotel or riad pickup, and transparent local pricing with zero hidden stops.",
    ctaBrowse: "Explore All Tours",
    ctaBuilder: "Build a Custom Trip",
  },
  FR: {
    headerBadge: "4,9 / 5,0 • 510 Avis Tripadvisor",
    rankingLabel: "N° 89 sur 6 364 visites et activités à Marrakech",
    reviewsWord: "avis vérifiés",
    recommendedNote: "Recommandé par 97 % des voyageurs",
    breakdownTitle: "Répartition des Notes",
    subRatingsTitle: "Notes Détaillées",
    breakdownLabels: {
      excellent: "Excellent",
      good: "Très bien",
      average: "Moyen",
      poor: "Médiocre",
      terrible: "Horrible",
    },
    subRatingLabels: {
      guide: "Qualité du guide",
      value: "Rapport qualité-prix",
      pickup: "Ponctualité & prise en charge",
    },
    verifiedTag: "Avis Tripadvisor Vérifié",
    experienceLabel: "Excursion",
    guidesLabel: "Équipe citée",
    photosLabel: "Photos partagées par le voyageur",
    viewOnTa: "Voir sur Tripadvisor",
    filterAll: "Tous les avis",
    filterAtlas: "Atlas & Cascades",
    filterAgafay: "Désert d'Agafay & Chameaux",
    filterFamily: "Voyages en famille",
    memberFallback: "Voyageur vérifié Tripadvisor",
    tripTypes: {
      family: "En famille",
      couples: "En couple",
      friends: "Entre amis",
    },
    ctaEyebrow: "Vivez l'expérience sur place",
    ctaTitle: "Prêt à vivre votre propre circuit 5 étoiles au Maroc ?",
    ctaBody:
      "Chaque départ inclut chauffeur-guide agréé, prise en charge à votre riad ou hôtel à Marrakech et accompagnement francophone.",
    ctaBrowse: "Voir Tous les Circuits",
    ctaBuilder: "Créer un Circuit Sur Mesure",
  },
  ES: {
    headerBadge: "4,9 / 5,0 • 510 Reseñas en Tripadvisor",
    rankingLabel: "N.º 89 de 6.364 Tours y actividades en Marrakech",
    reviewsWord: "reseñas verificadas",
    recommendedNote: "Recomendado por el 97 % de los viajeros",
    breakdownTitle: "Desglose de Puntuaciones",
    subRatingsTitle: "Valoración por Categoría",
    breakdownLabels: {
      excellent: "Excelente",
      good: "Muy bueno",
      average: "Normal",
      poor: "Malo",
      terrible: "Pésimo",
    },
    subRatingLabels: {
      guide: "Calidad del guía",
      value: "Relación calidad-precio",
      pickup: "Puntualidad y recogida",
    },
    verifiedTag: "Reseña Verificada de Tripadvisor",
    experienceLabel: "Excursión",
    guidesLabel: "Equipo mencionado",
    photosLabel: "Fotos de viajeros",
    viewOnTa: "Ver en Tripadvisor",
    filterAll: "Todas",
    filterAtlas: "Atlas y Cascadas",
    filterAgafay: "Desierto de Agafay y Camellos",
    filterFamily: "Viajes en familia",
    memberFallback: "Viajero verificado en Tripadvisor",
    tripTypes: {
      family: "En familia",
      couples: "En pareja",
      friends: "Con amigos",
    },
    ctaEyebrow: "Vive tu propia ruta",
    ctaTitle: "¿Listo para diseñar tu viaje 5 estrellas por Marruecos?",
    ctaBody:
      "Incluye vehículo privado o grupo reducido, conductor oficial y recogida directa en tu riad u hotel en Marrakech.",
    ctaBrowse: "Explorar Todos los Tours",
    ctaBuilder: "Diseñar Viaje a Medida",
  },
  AR: {
    headerBadge: "4.9 / 5.0 • 510 تقييمات على Tripadvisor",
    rankingLabel: "المركز 89 من أصل 6,364 جولة ونشاطاً في مراكش",
    reviewsWord: "تقييم موثق",
    recommendedNote: "يوصي به 97% من المسافرين",
    breakdownTitle: "توزيع التقييمات الحقيقية",
    subRatingsTitle: "مؤشرات الجودة",
    breakdownLabels: {
      excellent: "ممتاز",
      good: "جيد جداً",
      average: "متوسط",
      poor: "ضعيف",
      terrible: "سيئ",
    },
    subRatingLabels: {
      guide: "كفاءة المرشد",
      value: "القيمة مقابل السعر",
      pickup: "الاستقبال والانضباط",
    },
    verifiedTag: "تقييم موثق من Tripadvisor",
    experienceLabel: "الجولة",
    guidesLabel: "المرشدون المذكورون",
    photosLabel: "صور المسافر",
    viewOnTa: "عرض على Tripadvisor",
    filterAll: "كل التقييمات",
    filterAtlas: "جبال الأطلس والشلالات",
    filterAgafay: "صحراء أكفاي والجمال",
    filterFamily: "رحلات عائلية",
    memberFallback: "مسافر موثق على Tripadvisor",
    tripTypes: {
      family: "رحلة عائلية",
      couples: "للأزواج",
      friends: "مع الأصدقاء",
    },
    ctaEyebrow: "عِش التجربة بنفسك",
    ctaTitle: "مستعد لتخطيط رحلتك الخاصة 5 نجوم في المغرب؟",
    ctaBody:
      "جميع الرحلات تشمل سائقاً محترفاً ومركبة مريحة مع الاستقبال المباشر من رياضك أو فندقك في مراكش.",
    ctaBrowse: "تصفح جميع الجولات",
    ctaBuilder: "صمّم رحلتك الخاصة",
  },
};

function TestimonialsPage() {
  const { t, language } = useTranslation();
  const copy = uiCopy[language] || uiCopy.EN;
  const [activeTopic, setActiveTopic] = useState<"all" | ReviewTopic>("all");

  const filteredReviews = useMemo(() => {
    if (activeTopic === "all") return verifiedTripAdvisorReviews;
    return verifiedTripAdvisorReviews.filter((r) => r.topics.includes(activeTopic));
  }, [activeTopic]);

  const filters: { id: "all" | ReviewTopic; label: string; count: number }[] = [
    { id: "all", label: copy.filterAll, count: verifiedTripAdvisorReviews.length },
    {
      id: "atlas",
      label: copy.filterAtlas,
      count: verifiedTripAdvisorReviews.filter((r) => r.topics.includes("atlas")).length,
    },
    {
      id: "agafay",
      label: copy.filterAgafay,
      count: verifiedTripAdvisorReviews.filter((r) => r.topics.includes("agafay")).length,
    },
    {
      id: "family",
      label: copy.filterFamily,
      count: verifiedTripAdvisorReviews.filter((r) => r.topics.includes("family")).length,
    },
  ];

  const reviewPillars = [
    {
      icon: Star,
      label: { EN: "4.9 / 5.0 Average Score", FR: "Note Moyenne 4,9 / 5", ES: "Nota Media 4,9 / 5", AR: "تقييم 4.9 من 5.0" }[language],
    },
    {
      icon: Award,
      label: { EN: "510+ Verified Reviews", FR: "510+ Avis Vérifiés", ES: "510+ Reseñas Reales", AR: "أكثر من 510 تقييم" }[language],
    },
    {
      icon: ShieldCheck,
      label: { EN: "97% Traveler Approval", FR: "97% Recommandé", ES: "97% Recomendado", AR: "97% توصية المسافرين" }[language],
    },
    {
      icon: UserCheck,
      label: { EN: "Licensed Driver-Guides", FR: "Guides Agréés d'État", ES: "Guías Oficiales", AR: "مرشدون وسائقون مرخصون" }[language],
    },
  ];

  return (
    <PageShell>
      <PageHeader
        eyebrow={t.testimonialsPage.eyebrow}
        title={t.testimonialsPage.title}
        subtitle={t.testimonialsPage.subtitle}
        backgroundImage={TESTIMONIALS_HERO_BG}
        badge={
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/35 text-emerald-100 text-xs font-bold">
            <Star className="w-3.5 h-3.5 fill-emerald-300 text-emerald-300 shrink-0" />
            <span>{copy.headerBadge}</span>
          </span>
        }
      />

      {/* Overlapping Rounded Ivory Sheet */}
      <div className="relative z-20 -mt-8 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] pt-6 sm:pt-9 pb-20 lg:pb-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-8">
        <SheetHighlightStrip items={reviewPillars} />
      </div>
      {/* ──────────────── Verified TripAdvisor Overview & Score Breakdown ──────────────── */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pb-6">
        <div className="rounded-[2rem] bg-[#E9F9F0] border border-[#C5ECD6] p-6 sm:p-10 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left: Main Score, Ranking & Tripadvisor Action Links */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#00AA6C]/25 text-xs font-bold text-ink">
                <TripAdvisorOwlIcon className="w-5 h-3.5" />
                <span>Extra Smile Tours — Marrakech</span>
              </div>

              <div className="flex items-center gap-5 flex-wrap">
                <div className="text-5xl sm:text-6xl font-black font-display tracking-tight text-ink leading-none">
                  {TRIPADVISOR_SUMMARY.score}
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="font-bold text-lg text-ink">{t.tripAdvisor.excellent}</span>
                    <TripAdvisorRatingCircles count={5} />
                  </div>
                  <p className="text-sm text-ink/80 font-medium">
                    <a
                      href={TRIPADVISOR_MAIN_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold underline decoration-ink/40 hover:text-emerald-800"
                    >
                      {TRIPADVISOR_SUMMARY.totalReviews} {copy.reviewsWord}
                    </a>
                    {" • "}
                    {copy.recommendedNote}
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-950 bg-white/80 px-3.5 py-2 rounded-xl border border-[#00AA6C]/20">
                <Award className="w-4 h-4 text-[#00AA6C] shrink-0" />
                <span>{copy.rankingLabel}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={TRIPADVISOR_MAIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00AA6C] hover:bg-[#008d59] text-white font-bold px-6 py-3 text-xs sm:text-sm shadow-sm transition-all"
                >
                  <span>{t.tripAdvisor.readAllBtn}</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <a
                  href={TRIPADVISOR_WRITE_REVIEW_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-muted text-ink border border-[#00AA6C]/30 font-semibold px-5 py-3 text-xs sm:text-sm transition-all"
                >
                  <MessageSquarePlus className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                  <span>{t.tripAdvisor.writeReview}</span>
                </a>
              </div>
            </div>

            {/* Middle: Distribution Bars */}
            <div className="lg:col-span-4 bg-white/85 rounded-2xl p-5 border border-[#00AA6C]/15 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ink/70">
                {copy.breakdownTitle}
              </h2>
              <div className="space-y-2.5">
                {TRIPADVISOR_SUMMARY.breakdown.map((row) => {
                  const pct = Math.round((row.count / TRIPADVISOR_SUMMARY.totalReviews) * 100);
                  return (
                    <div key={row.key} className="grid grid-cols-[96px_1fr_36px] items-center gap-3 text-xs">
                      <span className="font-medium text-ink truncate">
                        {copy.breakdownLabels[row.key]}
                      </span>
                      <div className="h-2.5 rounded-full bg-[#D9EFE3] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#00AA6C]"
                          style={{ width: `${Math.max(pct, row.count > 0 ? 2 : 0)}%` }}
                        />
                      </div>
                      <span className="text-right font-semibold text-ink/80 tabular-nums">
                        {row.count}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right: Verified Sub-Ratings */}
            <div className="lg:col-span-3 bg-white/85 rounded-2xl p-5 border border-[#00AA6C]/15 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-ink/70">
                {copy.subRatingsTitle}
              </h2>
              <div className="space-y-3">
                {TRIPADVISOR_SUMMARY.subRatings.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center justify-between gap-2 pb-2.5 border-b border-border/40 last:border-none last:pb-0"
                  >
                    <span className="text-xs sm:text-sm font-medium text-ink">
                      {copy.subRatingLabels[item.key]}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#00AA6C]/12 text-[#007E50] font-bold text-xs tabular-nums shrink-0">
                      {item.score} / 5
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ──────────────── Topic Filter Bar + Detailed TripAdvisor Reviews ──────────────── */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pt-10">
        <div className="flex flex-wrap items-center gap-2.5 mb-10">
          {filters.map((filter) => {
            const active = activeTopic === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveTopic(filter.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition cursor-pointer ${
                  active
                    ? "bg-[#00AA6C] text-white border-[#00AA6C] shadow-xs"
                    : "bg-white text-ink border-[#E7E1D4] hover:border-[#00AA6C]/50 hover:bg-[#E9F9F0]/50"
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    active ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {filter.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {filteredReviews.map((review) => {
            const localized = review.locales[language] || review.locales.EN;
            const locationOrFallback = review.authorLocation || copy.memberFallback;
            const metaLine = [
              locationOrFallback,
              review.contributions !== undefined
                ? `${review.contributions} ${t.tripAdvisor.contributions}`
                : null,
              review.tripType ? copy.tripTypes[review.tripType] : null,
            ]
              .filter(Boolean)
              .join(" • ");

            return (
              <article
                key={review.id}
                className="rounded-[2rem] bg-white border border-[#E7E1D4] p-6 sm:p-8 shadow-2xs hover:shadow-warm transition-all duration-300 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  {/* Top Bar: 5 Green Circles + Verified Badge + Owl Link */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <TripAdvisorRatingCircles count={review.rating} />
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#007E50] bg-[#E9F9F0] border border-[#C5ECD6] px-2.5 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3 shrink-0" />
                        <span>{copy.verifiedTag}</span>
                      </span>
                    </div>
                    <TripAdvisorLogo className="h-4 text-[11px]" />
                  </div>

                  {/* Exact Review Title */}
                  <h2 className="font-display text-xl sm:text-2xl font-medium text-ink leading-snug">
                    {localized.title}
                  </h2>

                  {/* Complete Detailed Review Narrative */}
                  <p className="text-sm sm:text-base text-foreground/85 leading-relaxed font-light">
                    "{localized.body}"
                  </p>

                  {/* Authentic Review Photos when attached on TripAdvisor */}
                  {review.photos && review.photos.length > 0 && (
                    <div className="pt-1 space-y-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {copy.photosLabel}
                      </p>
                      <div className="flex flex-wrap gap-2.5">
                        {review.photos.map((photoUrl, idx) => (
                          <a
                            key={photoUrl}
                            href={review.reviewUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block w-16 h-16 sm:w-20 sm:h-20 rounded-xl overflow-hidden border border-border/70 hover:opacity-90 transition"
                          >
                            <img
                              src={photoUrl}
                              alt={`${review.author} Tripadvisor photo ${idx + 1}`}
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </a>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Tour & Guides Tags */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-foreground/85 bg-white px-3 py-1 rounded-full border border-border/60">
                      <Compass className="w-3 h-3 text-primary shrink-0" />
                      <span>
                        {copy.experienceLabel}: {localized.experienceName}
                      </span>
                    </span>
                    {review.guidesMentioned.length > 0 && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-900 bg-emerald-50/80 px-3 py-1 rounded-full border border-emerald-200/70">
                        <UserCheck className="w-3 h-3 text-[#00AA6C] shrink-0" />
                        <span>
                          {copy.guidesLabel}: {review.guidesMentioned.join(", ")}
                        </span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Footer: Author Metadata, Dates & External Link */}
                <div className="pt-5 border-t border-border/50 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-[#E9F9F0] text-[#007E50] border border-[#C5ECD6] flex items-center justify-center font-bold text-sm shrink-0">
                      {review.authorInitial}
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-sm text-ink truncate">{review.author}</div>
                      <div className="text-xs text-muted-foreground">{metaLine}</div>
                      <div className="text-[11px] text-muted-foreground/80 mt-0.5">
                        {localized.dateLabel}
                        {localized.originalNote ? ` • ${localized.originalNote}` : ""}
                      </div>
                    </div>
                  </div>

                  <a
                    href={review.reviewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#007E50] hover:text-[#005e3b] underline decoration-[#00AA6C]/40 shrink-0"
                  >
                    <span>{copy.viewOnTa}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* ──────────────── Bottom CTA Banner ──────────────── */}
        <div className="mt-16 rounded-[2rem] bg-ink text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs uppercase tracking-[0.22em] font-semibold text-saffron">
              {copy.ctaEyebrow}
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-light leading-tight">
              {copy.ctaTitle}
            </h2>
            <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed">
              {copy.ctaBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/tours"
              className="inline-flex items-center justify-center rounded-full bg-saffron hover:bg-saffron/90 text-ink font-bold px-6 py-3.5 text-xs sm:text-sm transition"
            >
              {copy.ctaBrowse}
            </Link>
            <Link
              to="/build-your-trip"
              className="inline-flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold px-6 py-3.5 text-xs sm:text-sm transition"
            >
              {copy.ctaBuilder}
            </Link>
          </div>
        </div>
      </section>
      </div>
    </PageShell>
  );
}
