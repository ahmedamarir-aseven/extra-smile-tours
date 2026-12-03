import { useState } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Car,
  Check,
  ChevronDown,
  Clock,
  Compass,
  Crown,
  Heart,
  HelpCircle,
  MessageCircle,
  Mountain,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { seoHubs, type SeoHubId } from "@/data/seoHubs";
import { CONTACT_WA_BASE_URL } from "@/data/contactInfo";
import { tours } from "@/data/tours";
import { formatTourPriceTag } from "@/data/tourPricing";
import { useTranslation } from "@/services/i18n";
import { useCurrency } from "@/services/currency";
import { useFavorites } from "@/services/favorites";
import { localizeTour } from "@/services/tourLocalization";

export function LandingHubPage({ hubId }: { hubId: SeoHubId }) {
  const { t, language } = useTranslation();
  const { formatPrice } = useCurrency();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const config = seoHubs[hubId];
  const content = config.locales[language] || config.locales.EN;

  const curatedTours = config.tourSlugs
    .map((slug) => tours.find((item) => item.slug === slug))
    .flatMap((item) => (item ? [localizeTour(item, language)] : []));

  const hubUi = {
    EN: {
      curatedEyebrow: "Hand-Picked Private Routes",
      curatedTitle: "Recommended Journeys",
      faqsTitle: "Frequently Asked Questions",
      otherHubsLabel: "Explore More Morocco Collections",
      customizeTitle: "Need a different pace, duration, or luxury riad upgrade?",
      customizeBtn: "Build Custom Itinerary",
    },
    FR: {
      curatedEyebrow: "Sélection Privée Sur-Mesure",
      curatedTitle: "Itinéraires Recommandés",
      faqsTitle: "Questions Fréquentes",
      otherHubsLabel: "Autres Collections au Maroc",
      customizeTitle: "Besoin d'un autre rythme, d'une durée ou d'un riad supérieur ?",
      customizeBtn: "Créer Mon Circuit",
    },
    ES: {
      curatedEyebrow: "Rutas Privadas Seleccionadas",
      curatedTitle: "Viajes Recomendados",
      faqsTitle: "Preguntas Frecuentes",
      otherHubsLabel: "Más Colecciones en Marruecos",
      customizeTitle: "¿Buscas otro ritmo, más días o mejora a riads boutique?",
      customizeBtn: "Diseñar Mi Ruta",
    },
    AR: {
      curatedEyebrow: "برامج مختارة بعناية",
      curatedTitle: "الرحلات المقترحة",
      faqsTitle: "الأسئلة الشائعة",
      otherHubsLabel: "اكتشف المزيد من وجهات المغرب",
      customizeTitle: "هل ترغب في وتيرة مختلفة أو إقامة في رياضات فاخرة؟",
      customizeBtn: "صمم رحلتك الآن",
    },
  }[language];

  const companionHubs = (Object.keys(seoHubs) as SeoHubId[])
    .filter((id) => id !== hubId)
    .map((id) => ({
      path: seoHubs[id].path,
      label: (seoHubs[id].locales[language] || seoHubs[id].locales.EN).breadcrumbName,
    }));

  const hubPillars = {
    EN: [
      { label: "Scenic Landscapes", Icon: Mountain },
      { label: "Authentic Routes", Icon: Compass },
      { label: "Flexible Pace", Icon: Zap },
      { label: "Safe & Licensed", Icon: ShieldCheck },
    ],
    FR: [
      { label: "Paysages Sublimes", Icon: Mountain },
      { label: "Circuits Authentiques", Icon: Compass },
      { label: "Rythme Flexible", Icon: Zap },
      { label: "Agréé & Fiable", Icon: ShieldCheck },
    ],
    ES: [
      { label: "Paisajes Únicos", Icon: Mountain },
      { label: "Rutas Auténticas", Icon: Compass },
      { label: "Ritmo Flexible", Icon: Zap },
      { label: "Seguro y Oficial", Icon: ShieldCheck },
    ],
    AR: [
      { label: "مناظر خلابة", Icon: Mountain },
      { label: "مسارات أصيلة", Icon: Compass },
      { label: "مرونة تامة", Icon: Zap },
      { label: "مرخص وموثوق", Icon: ShieldCheck },
    ],
  }[language];

  const heroBg = curatedTours[0]?.image?.startsWith("http")
    ? curatedTours[0].image.replace("h=1200", "h=-1").replace("w=1200", "w=1600")
    : "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/34/df/9e/c2/caption.jpg?w=1600&h=-1&s=1";

  return (
    <PageShell>
      {/* Atmospheric Hero Banner */}
      <section className="relative min-h-[400px] sm:min-h-[450px] lg:min-h-[480px] pt-24 pb-16 sm:pb-20 w-full overflow-hidden bg-ink text-white flex flex-col justify-between">
        <img
          src={heroBg}
          alt={content.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/80" />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 pt-2">
          <Link
            to="/tours"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/30 hover:bg-black/45 backdrop-blur-md border border-white/20 text-white text-xs font-semibold transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{t.nav.tours}</span>
          </Link>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 space-y-5 mt-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF3DD] text-ink text-xs font-bold shadow-xs">
                <Crown className="w-3.5 h-3.5 text-primary-deep" />
                <span>{content.eyebrow}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                <span>{content.badge}</span>
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08] tracking-tight drop-shadow-sm">
              {content.title}
            </h1>

            <p className="text-sm sm:text-lg text-white/85 font-light max-w-2xl leading-relaxed">
              {content.subtitle}
            </p>
          </div>

          <div className="pt-3 border-t border-white/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-white/90 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-primary" />
              <span>{t.home.privateLabel}</span>
            </span>
            <span className="h-3.5 w-px bg-white/25 hidden sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-primary" />
              <span>{t.common.privateTransport}</span>
            </span>
          </div>
        </div>
      </section>

      {/* Overlapping Rounded Ivory Sheet */}
      <div className="relative z-20 -mt-8 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] pt-6 sm:pt-9">
        {/* 4-Column Pillar Strip */}
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="rounded-2xl bg-[#F2EEE4] border border-[#E5DEC9] px-3 py-4 sm:px-6 sm:py-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {hubPillars.map((pillar) => {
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

      {/* Editorial Guide + Direct Value Proposition */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-medium text-ink tracking-tight leading-snug">
              {content.editorialHeading}
            </h2>
            <div className="space-y-4 text-sm sm:text-base text-ink/75 font-light leading-relaxed">
              {content.editorialParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-2 space-y-3">
              <h3 className="text-xs uppercase tracking-widest font-bold text-primary-deep">
                {content.highlightsHeading}
              </h3>
              <ul className="grid sm:grid-cols-2 gap-3">
                {content.highlights.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-ink/85">
                    <span className="h-5 w-5 rounded-full bg-emerald-500/15 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[2.5]" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-[2rem] overflow-hidden border border-border/60 shadow-soft bg-muted">
              <img
                src={config.heroImage}
                alt={content.title}
                className="w-full h-full object-cover"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Curated Tours Grid */}
      <section className="bg-[#F2EEE4]/65 py-16 lg:py-20 border-y border-[#E5DEC9]">
        <div className="mx-auto max-w-7xl px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-primary-deep block mb-2">
                {hubUi.curatedEyebrow}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink tracking-tight">
                {hubUi.curatedTitle}
              </h2>
            </div>
            <Link
              to="/tours"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-ink/90 text-white text-xs font-semibold px-6 py-3 whitespace-nowrap transition-all hover:-translate-y-0.5 shadow-xs self-start sm:self-auto"
            >
              <span>{t.home.featuredCta}</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {curatedTours.map((tourItem) => (
              <Link
                key={tourItem.slug}
                to="/tours/$slug"
                params={{ slug: tourItem.slug }}
                className="group flex flex-col bg-white rounded-[2rem] overflow-hidden border border-border/50 shadow-xs hover:shadow-warm hover:-translate-y-1 transition-all duration-300"
              >
                <div className="aspect-[16/10] overflow-hidden relative bg-muted">
                  <img
                    src={tourItem.image}
                    alt={tourItem.name}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="text-[10px] uppercase tracking-[0.2em] bg-white/95 text-foreground px-3 py-1 rounded-full font-semibold shadow-xs">
                      {tourItem.category}
                    </span>
                  </div>
                  {tourItem.from && (
                    <div className="absolute top-4 right-4 px-3 py-1 bg-ink/85 text-white text-[11px] font-semibold rounded-full shadow-xs">
                      {t.common.from} {formatTourPriceTag(tourItem.slug, tourItem.from, formatPrice, language)}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      toggleFavorite(tourItem.slug);
                    }}
                    aria-label={isFavorite(tourItem.slug) ? "Remove from favorites" : "Save to favorites"}
                    className={`absolute bottom-3 right-3 w-8 h-8 rounded-full border backdrop-blur-sm flex items-center justify-center transition shadow-xs cursor-pointer ${
                      isFavorite(tourItem.slug)
                        ? "bg-rose-50/95 border-rose-200 text-rose-500"
                        : "bg-white/90 border-white/60 text-ink/75 hover:text-rose-500"
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${isFavorite(tourItem.slug) ? "fill-rose-500" : ""}`}
                    />
                  </button>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex items-center gap-3 text-xs text-ink/70 font-medium mb-2">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-primary-deep" />
                        <span>{tourItem.duration}</span>
                      </span>
                      <span>•</span>
                      <span>{t.home.privateLabel}</span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-ink group-hover:text-primary transition-colors leading-snug mb-2">
                      {tourItem.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-ink/70 font-light line-clamp-2 leading-relaxed">
                      {tourItem.blurb}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-border/40 flex items-center justify-between text-xs font-semibold text-ink group-hover:text-primary-deep">
                    <span>{t.common.viewDetails}</span>
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Hub FAQs + Custom Trip Box */}
      <section className="mx-auto max-w-5xl px-6 py-16 lg:py-20 space-y-12">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary-deep">
            <HelpCircle className="w-4 h-4" />
            <span>{hubUi.faqsTitle}</span>
          </div>
          <div className="space-y-3">
            {content.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#FAF8F5] border border-border/60 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between p-5 text-left hover:text-primary-deep transition-colors cursor-pointer"
                >
                  <span className="font-semibold text-sm sm:text-base text-ink pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform ${
                      openFaq === idx ? "rotate-180 text-primary-deep" : ""
                    }`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-ink/75 font-light leading-relaxed border-t border-border/40 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Tailor-Made & Companion Hubs Strip */}
        <div className="rounded-3xl bg-stone-900 text-white p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-primary">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.home.builderEyebrow}</span>
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-medium">
              {hubUi.customizeTitle}
            </h3>
          </div>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <Link
              to="/build-your-trip"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 py-3 text-xs uppercase tracking-wider whitespace-nowrap transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{hubUi.customizeBtn}</span>
            </Link>
            <a
              href={CONTACT_WA_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:bg-white/10 text-white font-semibold px-5 py-3 text-xs uppercase tracking-wider whitespace-nowrap transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="pt-2 space-y-3 text-center">
          <div className="text-xs uppercase tracking-widest font-semibold text-muted-foreground">
            {hubUi.otherHubsLabel}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {companionHubs.map((hub) => (
              <Link
                key={hub.path}
                to={hub.path as never}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-sand/40 border border-border/70 text-xs font-semibold text-ink whitespace-nowrap transition-colors shadow-2xs"
              >
                <span>{hub.label}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-primary shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </section>
      </div>
    </PageShell>
  );
}
