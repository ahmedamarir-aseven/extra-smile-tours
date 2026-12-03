import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Clock,
  Compass,
  Heart,
  MessageCircle,
  Sparkles,
  Trash2,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { buildWhatsAppUrl } from "@/data/contactInfo";

const FAVORITES_HERO_BG =
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/4d/c3/07/ii.jpg?w=1600&h=-1&s=1";
import { tours } from "@/data/tours";
import { formatTourPriceTag } from "@/data/tourPricing";
import { useCurrency } from "@/services/currency";
import { useFavorites } from "@/services/favorites";
import { useTranslation, type LanguageCode } from "@/services/i18n";
import { localizeTour } from "@/services/tourLocalization";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://extrasmiletravel.com/favorites" }],
    meta: [
      { title: "Saved Favorites — Extra Smile Travel" },
      {
        name: "description",
        content: "View and book your saved Morocco tours, Sahara desert expeditions, and private day trips.",
      },
      { name: "robots", content: "noindex, follow" },
    ],
  }),
  component: FavoritesPage,
});

const favCopy: Record<
  LanguageCode,
  {
    eyebrow: string;
    title: string;
    subtitle: string;
    savedSingular: string;
    savedPlural: string;
    clearAll: string;
    emptyTitle: string;
    emptyBody: string;
    browseTours: string;
    buildTrip: string;
    fromPrefix: string;
    removeTitle: string;
    sendInquiry: string;
    sendWhatsapp: string;
    bundleTitle: string;
    bundleBody: string;
    bundleBtn: string;
  }
> = {
  EN: {
    eyebrow: "Your Shortlist",
    title: "Saved Morocco Tours",
    subtitle: "Compare your favorite tours, excursions, and transfers — ready whenever you want to send an inquiry.",
    savedSingular: "saved tour",
    savedPlural: "saved tours",
    clearAll: "Clear all",
    emptyTitle: "No favorite tours saved yet",
    emptyBody: "Tap the heart icon on any tour, desert camp, or activity to bookmark it here for easy comparison.",
    browseTours: "Explore All Tours",
    buildTrip: "Build a Custom Trip",
    fromPrefix: "From",
    removeTitle: "Remove from favorites",
    sendInquiry: "Send Reservation Inquiry",
    sendWhatsapp: "Send via WhatsApp",
    bundleTitle: "Want one quote for all your saved tours?",
    bundleBody: "Share your entire favorites list with our Marrakech concierge in a single message for a combined private quote.",
    bundleBtn: "Send Full Shortlist via WhatsApp",
  },
  FR: {
    eyebrow: "Votre Sélection",
    title: "Circuits & Excursions Favoris",
    subtitle: "Retrouvez ici les circuits et activités enregistrés pour comparer facilement ou envoyer votre demande.",
    savedSingular: "circuit enregistré",
    savedPlural: "circuits enregistrés",
    clearAll: "Tout effacer",
    emptyTitle: "Aucun circuit favori pour le moment",
    emptyBody: "Appuyez sur l'icône cœur sur n'importe quel circuit ou activité pour l'ajouter ici.",
    browseTours: "Explorer Tous les Circuits",
    buildTrip: "Créer un Circuit Sur Mesure",
    fromPrefix: "Dès",
    removeTitle: "Retirer des favoris",
    sendInquiry: "Envoyer une Demande de Réservation",
    sendWhatsapp: "Envoyer via WhatsApp",
    bundleTitle: "Un devis unique pour toute votre sélection ?",
    bundleBody: "Partagez l'ensemble de vos favoris avec notre équipe à Marrakech pour recevoir une proposition combinée.",
    bundleBtn: "Envoyer ma Sélection sur WhatsApp",
  },
  ES: {
    eyebrow: "Tus Favoritos",
    title: "Tours y Actividades Guardados",
    subtitle: "Revisa tus experiencias guardadas en Marruecos y solicita reserva o disponibilidad cuando quieras.",
    savedSingular: "tour guardado",
    savedPlural: "tours guardados",
    clearAll: "Vaciar lista",
    emptyTitle: "Aún no tienes tours guardados",
    emptyBody: "Pulsa el icono del corazón en cualquier tour, desierto o excursión para guardarlo aquí.",
    browseTours: "Explorar Todos los Tours",
    buildTrip: "Diseñar Viaje a Medida",
    fromPrefix: "Desde",
    removeTitle: "Quitar de favoritos",
    sendInquiry: "Enviar Solicitud de Reserva",
    sendWhatsapp: "Enviar por WhatsApp",
    bundleTitle: "¿Presupuesto conjunto para tus favoritos?",
    bundleBody: "Comparte toda tu lista guardada con nuestro equipo en Marrakech para recibir una propuesta combinada.",
    bundleBtn: "Enviar Lista por WhatsApp",
  },
  AR: {
    eyebrow: "قائمتك المفضلة",
    title: "الجولات والأنشطة المحفوظة",
    subtitle: "راجع جولاتك المفضلة في المغرب وقارن بينها ثم أرسل طلب الحجز بسهولة.",
    savedSingular: "جولة محفوظة",
    savedPlural: "جولات محفوظة",
    clearAll: "مسح الكل",
    emptyTitle: "لا توجد جولات محفوظة في المفضلة بعد",
    emptyBody: "اضغط على أيقونة القلب على أي جولة أو نشاط لحفظه هنا والرجوع إليه بسهولة.",
    browseTours: "تصفح جميع الجولات",
    buildTrip: "صمّم رحلتك الخاصة",
    fromPrefix: "ابتداءً من",
    removeTitle: "إزالة من المفضلة",
    sendInquiry: "إرسال طلب الحجز أو الاستفسار",
    sendWhatsapp: "إرسال عبر واتساب",
    bundleTitle: "هل تريد عرض سعر موحد لكل جولاتك المحفوظة؟",
    bundleBody: "شارك قائمة جولاتك المفضلة كاملة مع فريقنا في مراكش في رسالة واحدة للحصول على برنامج متكامل.",
    bundleBtn: "إرسال القائمة عبر واتساب",
  },
};

function FavoritesPage() {
  const { language } = useTranslation();
  const { formatPrice } = useCurrency();
  const { favorites, count, removeFavorite, clearFavorites } = useFavorites();
  const copy = favCopy[language] || favCopy.EN;

  const savedTours = favorites
    .map((slug) => tours.find((item) => item.slug === slug))
    .flatMap((raw) => (raw ? [{ raw, localized: localizeTour(raw, language) }] : []));

  const bundleWhatsappUrl = buildWhatsAppUrl(
    `Hello Extra Smile Travel! I saved ${savedTours.length} tours to my favorites shortlist and would like availability & a combined quote:\n${savedTours
      .map(({ localized }, i) => `${i + 1}. ${localized.name} (${localized.duration})`)
      .join("\n")}`,
  );

  return (
    <PageShell>
      {/* Atmospheric Hero Banner */}
      <section className="relative min-h-[350px] sm:min-h-[390px] pt-28 pb-16 sm:pb-20 w-full overflow-hidden bg-ink text-white flex flex-col justify-end">
        <img
          src={FAVORITES_HERO_BG}
          alt={copy.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/80" />

        <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8 space-y-3.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-3 py-1 rounded-full bg-[#FAF3DD] text-ink text-xs font-bold shadow-xs">
              {copy.eyebrow}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/25 backdrop-blur-md border border-rose-300/40 text-rose-100 text-xs font-bold">
              <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-300 shrink-0" />
              <span>
                {count} {count === 1 ? copy.savedSingular : copy.savedPlural}
              </span>
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08] tracking-tight max-w-3xl">
            {copy.title}
          </h1>
          <p className="text-sm sm:text-base text-white/85 font-light max-w-2xl leading-relaxed">
            {copy.subtitle}
          </p>
        </div>
      </section>

      {/* Overlapping Rounded Ivory Sheet */}
      <section className="relative z-20 -mt-8 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] pt-8 sm:pt-12 pb-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {savedTours.length === 0 ? (
          <div className="max-w-2xl mx-auto rounded-[2rem] bg-white border border-[#E7E1D4] p-10 sm:p-14 text-center space-y-5 shadow-2xs">
            <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 text-rose-500 flex items-center justify-center mx-auto">
              <Heart className="w-7 h-7" />
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink">
              {copy.emptyTitle}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground font-light leading-relaxed max-w-md mx-auto">
              {copy.emptyBody}
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/tours"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-ink/90 text-white px-7 py-3.5 text-xs sm:text-sm font-semibold transition"
              >
                <Compass className="w-4 h-4 text-primary shrink-0" />
                <span>{copy.browseTours}</span>
              </Link>
              <Link
                to="/build-your-trip"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-muted text-ink border border-border/80 px-6 py-3.5 text-xs sm:text-sm font-semibold transition"
              >
                <Sparkles className="w-4 h-4 text-primary-deep shrink-0" />
                <span>{copy.buildTrip}</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-10">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E7E1D4]">
              <div className="text-sm font-medium text-muted-foreground">
                <span className="font-bold text-ink">{savedTours.length}</span>{" "}
                {savedTours.length === 1 ? copy.savedSingular : copy.savedPlural}
              </div>
              <button
                type="button"
                onClick={clearFavorites}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-rose-600 transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{copy.clearAll}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {savedTours.map(({ raw, localized }) => {
                const waSingleUrl = buildWhatsAppUrl(
                  `Hello Extra Smile Travel! I saved "${localized.name}" (${localized.duration}) to my favorites and would like availability & booking details.`,
                );
                return (
                  <article
                    key={raw.slug}
                    className="rounded-[2rem] bg-white border border-[#E7E1D4] overflow-hidden shadow-2xs hover:shadow-warm transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="relative aspect-[16/10] bg-muted overflow-hidden">
                        <Link to="/tours/$slug" params={{ slug: raw.slug }} className="block w-full h-full">
                          <img
                            src={raw.image}
                            alt={localized.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                          />
                        </Link>
                        <span className="absolute top-3 left-3 text-[10px] uppercase tracking-[0.16em] bg-white/95 text-ink px-3 py-1 rounded-full font-bold shadow-xs">
                          {localized.category}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFavorite(raw.slug)}
                          aria-label={copy.removeTitle}
                          title={copy.removeTitle}
                          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 hover:bg-rose-50 text-rose-500 border border-rose-200 flex items-center justify-center shadow-xs transition cursor-pointer"
                        >
                          <Heart className="w-4 h-4 fill-rose-500" />
                        </button>
                      </div>

                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            <Clock className="w-3.5 h-3.5 text-primary-deep" />
                            <span>{localized.duration}</span>
                          </span>
                          {raw.from && (
                            <span className="font-bold text-ink text-sm">
                              {copy.fromPrefix} {formatTourPriceTag(raw.slug, raw.from, formatPrice, language)}
                            </span>
                          )}
                        </div>

                        <Link to="/tours/$slug" params={{ slug: raw.slug }} className="block">
                          <h2 className="font-display text-xl font-semibold text-ink hover:text-primary-deep transition-colors leading-snug">
                            {localized.name}
                          </h2>
                        </Link>

                        <p className="text-xs sm:text-sm text-ink/75 font-light leading-relaxed line-clamp-2">
                          {localized.oneLiner || localized.blurb}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 space-y-2">
                      <Link
                        to="/contact"
                        search={{ tour: raw.slug }}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-ink/90 text-white px-5 py-3 text-xs font-semibold transition"
                      >
                        <span>{copy.sendInquiry}</span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                      </Link>
                      <a
                        href={waSingleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00AA6C] hover:bg-[#008e59] text-white px-5 py-2.5 text-xs font-semibold transition"
                      >
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{copy.sendWhatsapp}</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {savedTours.length > 1 && (
              <div className="rounded-[2rem] bg-ink text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div className="max-w-2xl space-y-2">
                  <h3 className="font-display text-2xl sm:text-3xl font-light">{copy.bundleTitle}</h3>
                  <p className="text-sm text-white/80 font-light leading-relaxed">{copy.bundleBody}</p>
                </div>
                <a
                  href={bundleWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00AA6C] hover:bg-[#008e59] text-white font-semibold px-6 py-3.5 text-xs sm:text-sm shrink-0 transition"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>{copy.bundleBtn}</span>
                </a>
              </div>
            )}
          </div>
        )}
        </div>
      </section>
    </PageShell>
  );
}
