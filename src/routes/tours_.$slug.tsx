import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  buildWhatsAppUrl,
  CONTACT_PHONE_DISPLAY,
  CONTACT_WA_BASE_URL,
} from "@/data/contactInfo";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  MapPin,
  Users,
  ChevronRight,
  CheckCircle2,
  XCircle,
  ChevronDown,
  MessageCircle,
  ShieldCheck,
  Star,
  Sparkles,
  Share2,
  Heart,
  Car,
  Calendar,
  Compass,
  Crown,
  Info,
  HelpCircle,
  Check,
  Sun,
  PhoneCall,
  Shirt,
  Banknote,
  Smartphone,
  Minus,
  Plus,
  Mountain,
  Zap,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { tours } from "@/data/tours";
import {
  calculateTourEstimate,
  getTourPricingRule,
  getUnitLabel,
} from "@/data/tourPricing";
import { TRIPADVISOR_SUMMARY, verifiedTripAdvisorReviews } from "@/data/tripadvisorReviews";
import { useState, useMemo, useEffect } from "react";
import { PrintItineraryButton } from "@/components/PrintItineraryButton";
import { TourGallery, getTourGalleryPhotos } from "@/components/TourGallery";
import { TripAdvisorOwlIcon } from "@/components/TripAdvisorSection";
import { toAbsoluteSeoUrl } from "@/components/RouteSeoSync";
import { useTranslation } from "@/services/i18n";
import { useCurrency } from "@/services/currency";
import { useFavorites } from "@/services/favorites";
import { localizeTour } from "@/services/tourLocalization";

export const Route = createFileRoute("/tours_/$slug")({
  loader: ({ params }) => {
    const tour = tours.find((t) => t.slug === params.slug);
    if (!tour) {
      throw notFound();
    }
    return tour;
  },
  head: ({ loaderData: tour }) => {
    const canonicalUrl = tour?.slug
      ? `https://extrasmiletravel.com/tours/${tour.slug}`
      : "https://extrasmiletravel.com/tours";
    const imageUrl = toAbsoluteSeoUrl(tour?.image);
    const metaItems: Array<Record<string, unknown>> = [
      { title: `${tour?.name || "Tour"} — Extra Smile Travel` },
      { name: "description", content: tour?.blurb || "" },
      { property: "og:title", content: `${tour?.name || "Tour"} — Extra Smile Travel` },
      { property: "og:description", content: tour?.blurb || "" },
      { property: "og:image", content: imageUrl },
      { property: "og:type", content: "product" },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: tour?.name,
          description: tour?.blurb,
          image: imageUrl,
          url: canonicalUrl,
          touristType: ["Families", "Couples", "Solo Travelers", "Private Groups"],
          itinerary: tour?.itinerary
            ? {
                "@type": "ItemList",
                itemListElement: tour.itinerary.map((it, idx) => ({
                  "@type": "ListItem",
                  position: idx + 1,
                  name: `${it.time}: ${it.activity}`,
                  description: it.description,
                })),
              }
            : undefined,
          offers: {
            "@type": "Offer",
            price: tour?.from?.replace(/[^0-9]/g, "") || "45",
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url: canonicalUrl,
          },
          provider: {
            "@type": "TravelAgency",
            name: "Extra Smile Travel",
            url: "https://extrasmiletravel.com",
          },
        },
      },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://extrasmiletravel.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Tours",
              item: "https://extrasmiletravel.com/tours",
            },
            {
              "@type": "ListItem",
              position: 3,
              name: tour?.name || "Tour",
              item: canonicalUrl,
            },
          ],
        },
      },
    ];

    if (tour?.faqs && tour.faqs.length > 0) {
      metaItems.push({
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: tour.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
      });
    }

    return {
      links: [{ rel: "canonical", href: canonicalUrl }],
      meta: metaItems,
    };
  },
  component: TourDetailPage,
});

// Helper to extract known scenic stops from itinerary text
const KNOWN_MOROCCO_STOPS = [
  "Tizi n'Tichka",
  "Ait Ben Haddou",
  "Ouarzazate",
  "Dades Valley",
  "Dades Gorges",
  "Todra Gorge",
  "Erfoud",
  "Rissani",
  "Merzouga",
  "Erg Chebbi",
  "Draa Valley",
  "Agdz",
  "Zagora",
  "Erg Chigaga",
  "Imlil",
  "Aroumd",
  "Mount Toubkal",
  "Toubkal Refuge",
  "Ourika Valley",
  "Setti Fatma",
  "Ouzoud Waterfalls",
  "Imi n'Ifri",
  "Essaouira",
  "Taghazout",
  "Agadir",
  "Chefchaouen",
  "Fes Medina",
  "Chouara Tannery",
  "Meknes",
  "Volubilis",
  "Casablanca",
  "Hassan II Mosque",
  "Rabat",
  "Kik Plateau",
  "Lalla Takerkoust",
  "Agafay Desert",
  "Palmeraie",
  "Marrakech Medina",
  "Koutoubia Mosque",
  "Bahia Palace",
  "Saadian Tombs",
  "Jemaa el-Fnaa",
];

function extractStops(activity: string, description: string): string[] {
  const combined = `${activity} ${description}`.toLowerCase();
  const matched = KNOWN_MOROCCO_STOPS.filter((stop) =>
    combined.includes(stop.toLowerCase())
  );
  if (matched.length > 0) return matched.slice(0, 4);

  // Fallback to words from activity
  const words = activity.split(/[:—–-]/)[0].trim();
  return words ? [words] : ["Scenic Route"];
}

function TourDetailPage() {
  const rawTour = Route.useLoaderData();
  const { t, language } = useTranslation();
  const { formatPrice } = useCurrency();
  const { isFavorite: checkFavorite, toggleFavorite } = useFavorites();
  const isFavorite = checkFavorite(rawTour.slug);
  const tour = useMemo(() => localizeTour(rawTour, language), [rawTour, language]);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [expandedDayIdx, setExpandedDayIdx] = useState<number | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const [adults, setAdults] = useState(2);
  const [childrenCount, setChildrenCount] = useState(0);
  const [preferredDate, setPreferredDate] = useState("");

  const galleryPhotos = useMemo(() => getTourGalleryPhotos(rawTour), [rawTour]);

  // Handle share click with clipboard fallback
  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 2500);
    }
  };

  const pricingRule = useMemo(
    () => getTourPricingRule(rawTour.slug, rawTour.from),
    [rawTour.slug, rawTour.from],
  );
  const [bookingMode, setBookingMode] = useState<"private" | "shared">(() =>
    pricingRule.groupTiers
      ? "private"
      : pricingRule.privateCarTotal || pricingRule.privatePerPerson
        ? "shared"
        : "private",
  );

  useEffect(() => {
    setBookingMode(
      pricingRule.groupTiers
        ? "private"
        : pricingRule.privateCarTotal || pricingRule.privatePerPerson
          ? "shared"
          : "private",
    );
  }, [rawTour.slug, pricingRule]);

  const totalGuests = adults + childrenCount;
  const estimate = useMemo(
    () =>
      calculateTourEstimate({
        slug: rawTour.slug,
        fallbackFrom: rawTour.from,
        adults,
        children: childrenCount,
        mode: bookingMode,
        durationStr: rawTour.duration,
      }),
    [rawTour.slug, rawTour.from, adults, childrenCount, bookingMode, rawTour.duration],
  );
  const baseEurPrice = pricingRule.baseEur;
  const estimatedTotalEur = estimate.totalEur;
  const headerUnitLabel = getUnitLabel(pricingRule, language);

  const bookingPanelCopy = {
    EN: {
      preferredDate: "Preferred Date",
      adultsLabel: "Adults (12+)",
      childrenLabel: "Children (2–11)",
      estimatedTotal: "Estimated total",
      guestsLabel: totalGuests === 1 ? "guest" : "guests",
      noPaymentNow: "No payment today · Free 24h cancellation",
      durationLabel: "Duration",
    },
    FR: {
      preferredDate: "Date souhaitée",
      adultsLabel: "Adultes (12+)",
      childrenLabel: "Enfants (2–11)",
      estimatedTotal: "Total estimé",
      guestsLabel: totalGuests === 1 ? "voyageur" : "voyageurs",
      noPaymentNow: "Aucun paiement immédiat · Annulation 24h",
      durationLabel: "Durée",
    },
    ES: {
      preferredDate: "Fecha preferida",
      adultsLabel: "Adultos (12+)",
      childrenLabel: "Niños (2–11)",
      estimatedTotal: "Total estimado",
      guestsLabel: totalGuests === 1 ? "viajero" : "viajeros",
      noPaymentNow: "Sin pago hoy · Cancelación gratis 24h",
      durationLabel: "Duración",
    },
    AR: {
      preferredDate: "التاريخ المفضل",
      adultsLabel: "البالغون (12+)",
      childrenLabel: "الأطفال (2–11)",
      estimatedTotal: "الإجمالي التقديري",
      guestsLabel: "مسافر",
      noPaymentNow: "لا يتطلب دفعاً الآن · إلغاء مجاني 24 ساعة",
      durationLabel: "المدة",
    },
  }[language];

  const whatsappMessage = `Hello Extra Smile Travel!\nI would like to book: "${tour.name}" (${tour.duration}).\n• Guests: ${adults} adult(s)${childrenCount > 0 ? `, ${childrenCount} child(ren)` : ""}\n• Preferred Date: ${preferredDate || "Flexible"}\n• Estimated Total: ${formatPrice(estimatedTotalEur)}\nPlease confirm availability and pickup details.`;
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  // Find related tours in the same raw category, localized
  const relatedTours = useMemo(() => {
    return tours
      .filter((item) => item.category === rawTour.category && item.slug !== rawTour.slug)
      .slice(0, 3)
      .map((item) => localizeTour(item, language));
  }, [rawTour.category, rawTour.slug, language]);

  const detailUi = {
    EN: {
      bestSeller: "Best Seller",
      regionTag: "Marrakech & Beyond",
      reviewsText: "4.9 / 5.0 (340+ Reviews)",
      share: "Share",
      copied: "Link Copied!",
      save: "Save",
      saved: "Saved",
      cancellation: "Cancellation",
      freeCancel: "Free up to 24h",
      highlightsEyebrow: "Highlights",
      overviewEyebrow: "Overview",
      aboutHeading: "About the Experience",
      aboutExtra:
        "With Extra Smile Travel, every tour is operated privately with comfortable air-conditioned vehicles, seasoned multilingual driver-guides, and flexible pacing. We craft your itinerary to ensure you witness Morocco's most magnificent landscapes, meet local Berber communities, and enjoy authentic Moroccan hospitality without rushed tourist schedules.",
      dailyProgram: "Daily Program",
      daysLabel: "Days",
      stageLabel: "Stage",
      stopsLabel: "Stops:",
      inclusionsEyebrow: "Inclusions",
      inclusionsHeading: "What's Included & Excluded",
      logisticsEyebrow: "Logistics",
      pickupHeading: "Pickup & Meeting Point",
      hotelPickupTitle: "Hotel / Riad Pickup",
      hotelPickupBody:
        "Complimentary pickup directly from your hotel or riad in Marrakech. For riads located in car-free medina alleys, your driver greets you at the closest accessible square. Pickup time is re-confirmed via WhatsApp the evening before.",
      meetingTitle: "Central Meeting Point",
      meetingBody:
        "Prefer to meet directly? Rendez-vous at the Koutoubia Mosque central parking area (Avenue Mohammed V) 15 minutes before your scheduled departure time.",
      adviceEyebrow: "Practical Advice",
      adviceHeading: "Good to Know Before You Go",
      tip1Title: "What to Wear & Pack",
      tip1Body:
        "Comfortable footwear for walking, sunglasses, sunscreen, and a light jacket or scarf (temperatures drop significantly in desert camps and mountain altitudes at night).",
      tip2Title: "Cash & Local Currencies",
      tip2Body:
        "We suggest bringing small Moroccan Dirham banknotes (MAD) for roadside cafe refreshments, bathroom tips (2–5 MAD), and artisan village souvenirs.",
      tip3Title: "Connectivity & Comfort",
      tip3Body:
        "All our private vans are equipped with USB charging ports and air-conditioning. Complimentary bottled water is provided throughout your journey.",
      tip4Title: "Private & Flexible Pacing",
      tip4Body:
        "As a 100% private excursion, your driver accommodates your preferences for scenic photo stops, coffee breaks, and relaxed sightseeing at your own pace.",
      faqEyebrow: "Frequently Asked",
      faqHeading: "Common Questions",
    },
    FR: {
      bestSeller: "Coup de Cœur",
      regionTag: "Marrakech & Grand Sud",
      reviewsText: "4,9 / 5,0 (340+ Avis)",
      share: "Partager",
      copied: "Lien Copié !",
      save: "Favoris",
      saved: "Enregistré",
      cancellation: "Annulation",
      freeCancel: "Gratuite jusqu'à 24h",
      highlightsEyebrow: "Points Forts",
      overviewEyebrow: "Aperçu",
      aboutHeading: "À Propos de l'Expérience",
      aboutExtra:
        "Avec Extra Smile Travel, chaque circuit est 100 % privé en véhicule récent climatisé, accompagné d'un chauffeur-guide multilingue expérimenté. Nous adaptons le rythme à vos envies pour vous faire vivre la vraie hospitalité marocaine loin du tourisme de masse.",
      dailyProgram: "Programme Jour par Jour",
      daysLabel: "Jours",
      stageLabel: "Étape",
      stopsLabel: "Étapes :",
      inclusionsEyebrow: "Prestations",
      inclusionsHeading: "Ce Qui Est Inclus & Non Inclus",
      logisticsEyebrow: "Logistique",
      pickupHeading: "Prise en Charge & Point de Rencontre",
      hotelPickupTitle: "Prise en Charge Hôtel / Riad",
      hotelPickupBody:
        "Prise en charge gratuite directement à votre hôtel ou riad. Pour les riads au cœur des ruelles piétonnes, votre chauffeur vous rejoint au point d'accès le plus proche. Confirmation par WhatsApp la veille au soir.",
      meetingTitle: "Point de Rencontre Central",
      meetingBody:
        "Vous préférez nous rejoindre ? Rendez-vous sur l'esplanade du parking central de la Koutoubia (Avenue Mohammed V) 15 minutes avant le départ.",
      adviceEyebrow: "Conseils Pratiques",
      adviceHeading: "Bon à Savoir Avant de Partir",
      tip1Title: "Tenue & Préparatifs",
      tip1Body:
        "Chaussures confortables pour marcher, lunettes de soleil, crème solaire et veste légère ou chèche (les nuits peuvent être fraîches dans l'Atlas et au désert).",
      tip2Title: "Espèces & Monnaie Locale",
      tip2Body:
        "Prévoyez de petits billets en Dirhams marocains (MAD) pour les pauses café sur la route, pourboires et souvenirs artisanaux dans les villages.",
      tip3Title: "Connectivité & Confort",
      tip3Body:
        "Tous nos véhicules privés disposent de ports USB de recharge, climatisation efficace et eau minérale fraîche offerte tout au long du trajet.",
      tip4Title: "Rythme Privé & Flexible",
      tip4Body:
        "En formule 100 % privée, votre chauffeur s'adapte à vos envies pour les arrêts photo panoramiques, pauses café et visites à votre rythme.",
      faqEyebrow: "Questions Fréquentes",
      faqHeading: "Questions Courantes",
    },
    ES: {
      bestSeller: "Más Vendido",
      regionTag: "Marrakech y Alrededores",
      reviewsText: "4,9 / 5,0 (340+ Reseñas)",
      share: "Compartir",
      copied: "¡Enlace Copiado!",
      save: "Guardar",
      saved: "Guardado",
      cancellation: "Cancelación",
      freeCancel: "Gratis hasta 24h",
      highlightsEyebrow: "Lo Más Destacado",
      overviewEyebrow: "Resumen",
      aboutHeading: "Sobre la Experiencia",
      aboutExtra:
        "Con Extra Smile Travel todos nuestros recorridos son 100 % privados en vehículos modernos climatizados con chóferes-guías expertos. Diseñamos el ritmo para que disfrutes la auténtica hospitalidad marroquí y paisajes memorables sin prisas.",
      dailyProgram: "Programa Diario",
      daysLabel: "Días",
      stageLabel: "Etapa",
      stopsLabel: "Paradas:",
      inclusionsEyebrow: "Servicios",
      inclusionsHeading: "Qué Incluye y Qué No Incluye",
      logisticsEyebrow: "Logística",
      pickupHeading: "Recogida y Punto de Encuentro",
      hotelPickupTitle: "Recogida en Hotel / Riad",
      hotelPickupBody:
        "Recogida gratuita en tu hotel o riad en Marrakech. Si tu riad se ubica en calle peatonal, el chófer te espera en la plaza accesible más cercana. Confirmamos hora por WhatsApp la tarde anterior.",
      meetingTitle: "Punto de Encuentro Central",
      meetingBody:
        "¿Prefieres reunirte en un punto céntrico? Encuentro en el aparcamiento central de la Mezquita Koutoubia (Avenue Mohammed V) 15 minutos antes de la salida.",
      adviceEyebrow: "Consejos Prácticos",
      adviceHeading: "Qué Conviene Saber Antes de Viajar",
      tip1Title: "Ropa y Equipaje",
      tip1Body:
        "Calzado cómodo para caminar, gafas de sol, protector solar y chaqueta ligera o pañuelo (las noches refrescan bastante en el desierto y la montaña).",
      tip2Title: "Efectivo y Moneda Local",
      tip2Body:
        "Recomendamos llevar billetes pequeños de Dirhams marroquíes (MAD) para cafés en ruta, propinas y compras de artesanía local.",
      tip3Title: "Conectividad y Comodidad",
      tip3Body:
        "Todas nuestras furgonetas privadas disponen de cargadores USB, aire acondicionado y agua mineral embotellada gratuita durante todo el trayecto.",
      tip4Title: "Ritmo Privado y Flexible",
      tip4Body:
        "Al ser una excursión 100 % privada, tu conductor se adapta para paradas fotográficas panorámicas, pausas y visitas a tu ritmo.",
      faqEyebrow: "Preguntas Frecuentes",
      faqHeading: "Dudas Habituales",
    },
    AR: {
      bestSeller: "الأكثر طلباً",
      regionTag: "مراكش ونواحيها",
      reviewsText: "4.9 / 5.0 (أكثر من 340 تقييماً)",
      share: "مشاركة",
      copied: "تم نسخ الرابط!",
      save: "حفظ",
      saved: "محفوظ",
      cancellation: "الإلغاء",
      freeCancel: "مجاني حتى 24 ساعة",
      highlightsEyebrow: "أبرز المحطات",
      overviewEyebrow: "نظرة عامة",
      aboutHeading: "عن هذه التجربة",
      aboutExtra:
        "مع Extra Smile Travel تُنظَّم كل رحلة بشكل خاص 100% بسيارات حديثة ومكيفة مع سائقين مرشدين ذوي خبرة ومتعددي اللغات، لنضمن لك الاستمتاع بجمال المغرب وكرم الضيافة الأصيلة دون أي استعجال.",
      dailyProgram: "البرنامج اليومي",
      daysLabel: "أيام",
      stageLabel: "مرحلة",
      stopsLabel: "المحطات:",
      inclusionsEyebrow: "التفاصيل",
      inclusionsHeading: "ما هو مشمول وغير مشمول",
      logisticsEyebrow: "التنظيم",
      pickupHeading: "الاستقبال ونقطة الالتقاء",
      hotelPickupTitle: "الاستقبال من الفندق أو الرياض",
      hotelPickupBody:
        "استقبال مجاني من فندقك أو رياضك في مراكش. للرياضات داخل الأزقة الضيقة، يلتقي بك السائق في أقرب ساحة يمكن للسيارة الوصول إليها مع تأكيد الموعد عبر واتساب مسبقاً.",
      meetingTitle: "نقطة الالتقاء المركزية",
      meetingBody:
        "إذا كنت تفضل الالتقاء في نقطة مركزية، فالموعد في ساحة وقوف السيارات بجانب مسجد الكتبية (شارع محمد الخامس) قبل موعد الانطلاق بـ 15 دقيقة.",
      adviceEyebrow: "نصائح عملية",
      adviceHeading: "معلومات مهمة قبل الانطلاق",
      tip1Title: "الملابس والتجهيزات",
      tip1Body:
        "أحذية مشي مريحة، نظارات شمسية، واقي شمس وسترة دافئة أو شال، حيث تنخفض الحرارة ليلاً في الجبال والصحراء.",
      tip2Title: "النقود والعملة المحلية",
      tip2Body:
        "ننصح بحمل أوراق نقدية صغيرة بالدرهم المغربي للمشروبات على الطريق والإكراميات والتذكارات من الحرفيين المحليين.",
      tip3Title: "الاتصال والراحة",
      tip3Body:
        "جميع سياراتنا الخاصة مجهزة بمنافذ شحن USB وتكييف هواء ومياه معدنية مجانية طوال الرحلة.",
      tip4Title: "مرونة وخصوصية تامة",
      tip4Body:
        "لأنها رحلة خاصة بالكامل، يتوقف سائقك أينما أردت لالتقاط الصور أو احتساء القهوة حسب جدولك المريح.",
      faqEyebrow: "الأسئلة الشائعة",
      faqHeading: "إجابات عن أكثر التساؤلات",
    },
  }[language];

  const sheetUi = {
    EN: {
      privateJourneyBadge: "Private Journey",
      backToTours: "All Tours",
      transportMeta: "4x4 & VIP Minivan",
      pillars: [
        { label: "Stunning Landscapes", Icon: Mountain },
        { label: "Authentic Experiences", Icon: Compass },
        { label: "Flexible & Customizable", Icon: Zap },
        { label: "Safe & Reliable", Icon: ShieldCheck },
      ],
      tripOverviewTitle: "Trip Overview",
      includedSummary: "Transport · Accommodation · Activities · Guide",
      bookJourneyCta: "Book This Journey",
      travelersCountTop: "850+ travelers",
      travelersCountSub: "have booked this journey",
      reviewsSub: `from ${TRIPADVISOR_SUMMARY.totalReviews} reviews`,
      dayPrefix: "Day",
    },
    FR: {
      privateJourneyBadge: "Voyage Privé",
      backToTours: "Tous les Circuits",
      transportMeta: "4x4 & Van VIP",
      pillars: [
        { label: "Paysages Sublimes", Icon: Mountain },
        { label: "Expériences Authentiques", Icon: Compass },
        { label: "Flexible & Sur-Mesure", Icon: Zap },
        { label: "Sûr & Fiable", Icon: ShieldCheck },
      ],
      tripOverviewTitle: "Aperçu du Voyage",
      includedSummary: "Transport · Hébergement · Activités · Guide",
      bookJourneyCta: "Réserver ce Voyage",
      travelersCountTop: "850+ voyageurs",
      travelersCountSub: "ont réservé ce parcours",
      reviewsSub: `sur ${TRIPADVISOR_SUMMARY.totalReviews} avis`,
      dayPrefix: "Jour",
    },
    ES: {
      privateJourneyBadge: "Viaje Privado",
      backToTours: "Todos los Tours",
      transportMeta: "4x4 y Van VIP",
      pillars: [
        { label: "Paisajes Increíbles", Icon: Mountain },
        { label: "Experiencias Auténticas", Icon: Compass },
        { label: "Flexible y a Medida", Icon: Zap },
        { label: "Seguro y Fiable", Icon: ShieldCheck },
      ],
      tripOverviewTitle: "Resumen del Viaje",
      includedSummary: "Transporte · Alojamiento · Actividades · Guía",
      bookJourneyCta: "Reservar Este Viaje",
      travelersCountTop: "850+ viajeros",
      travelersCountSub: "han reservado esta ruta",
      reviewsSub: `de ${TRIPADVISOR_SUMMARY.totalReviews} reseñas`,
      dayPrefix: "Día",
    },
    AR: {
      privateJourneyBadge: "رحلة خاصة",
      backToTours: "جميع الجولات",
      transportMeta: "4x4 وميني فان VIP",
      pillars: [
        { label: "مناظر خلابة", Icon: Mountain },
        { label: "تجارب أصيلة", Icon: Compass },
        { label: "مرونة وتخصيص كامل", Icon: Zap },
        { label: "أمان وموثوقية", Icon: ShieldCheck },
      ],
      tripOverviewTitle: "نظرة عامة على الرحلة",
      includedSummary: "النقل · الإقامة · الأنشطة · المرشد",
      bookJourneyCta: "احجز هذه الرحلة",
      travelersCountTop: "+850 مسافر",
      travelersCountSub: "حجزوا هذه التجربة",
      reviewsSub: `من ${TRIPADVISOR_SUMMARY.totalReviews} تقييم`,
      dayPrefix: "اليوم",
    },
  }[language];

  const socialProofBar = (
    <div className="flex items-center justify-between gap-3 pt-1">
      <div className="flex items-center gap-2.5 min-w-0">
        <div className="flex -space-x-2 shrink-0">
          {verifiedTripAdvisorReviews.slice(0, 3).map((rev, i) => (
            <span
              key={rev.id}
              className={`w-7 h-7 rounded-full border-2 border-[#FAF8F4] dark:border-card flex items-center justify-center text-[10px] font-bold shadow-2xs ${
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
        <div className="text-[11px] leading-tight min-w-0">
          <div className="font-bold text-ink dark:text-foreground truncate">
            {sheetUi.travelersCountTop}
          </div>
          <div className="text-muted-foreground truncate">{sheetUi.travelersCountSub}</div>
        </div>
      </div>

      <div className="h-7 w-px bg-[#E5DEC9] dark:bg-border/70 shrink-0" aria-hidden="true" />

      <div className="flex items-center gap-1.5 shrink-0">
        <Star className="w-4 h-4 text-primary fill-primary shrink-0" />
        <div className="text-[11px] leading-tight">
          <div className="font-bold text-ink dark:text-foreground">
            {TRIPADVISOR_SUMMARY.score}/5
          </div>
          <div className="text-muted-foreground">{sheetUi.reviewsSub}</div>
        </div>
      </div>
    </div>
  );

  const heroImageSrc = (
    galleryPhotos[1]?.url ||
    galleryPhotos[0]?.url ||
    rawTour.image
  )
    .replace("h=1200", "h=-1")
    .replace("w=1200", "w=1600");

  return (
    <PageShell>
      {/* ======================================================== */}
      {/* 1. ATMOSPHERIC HERO BANNER (Editorial Sheet Layout)      */}
      {/* ======================================================== */}
      <section className="relative min-h-[410px] sm:min-h-[460px] lg:min-h-[500px] pt-24 pb-16 sm:pb-20 w-full overflow-hidden bg-ink text-white flex flex-col justify-between">
        <img
          src={heroImageSrc}
          alt={tour.name}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/80" />

        {/* Top Bar: Back + Share / Favorite / Print */}
        <div className="relative z-10 mx-auto max-w-[85rem] w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 pt-2">
          <Link
            to="/tours"
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/30 hover:bg-black/45 backdrop-blur-md border border-white/20 text-white text-xs font-semibold transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{sheetUi.backToTours}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => toggleFavorite(rawTour.slug)}
              className={`w-9 h-9 sm:w-auto sm:px-3.5 sm:py-2 rounded-full border text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer backdrop-blur-md ${
                isFavorite
                  ? "bg-rose-500/35 border-rose-300/60 text-white"
                  : "bg-black/30 hover:bg-black/45 border-white/25 text-white"
              }`}
              aria-label="Save to favorites"
            >
              <Heart className={`w-4 h-4 shrink-0 ${isFavorite ? "fill-rose-400 text-rose-300" : "text-white"}`} />
              <span className="hidden sm:inline">{isFavorite ? detailUi.saved : detailUi.save}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="w-9 h-9 sm:w-auto sm:px-3.5 sm:py-2 rounded-full bg-black/30 hover:bg-black/45 backdrop-blur-md border border-white/25 text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
              aria-label="Share tour"
            >
              <Share2 className="w-4 h-4 text-white shrink-0" />
              <span className="hidden sm:inline">{copiedShare ? detailUi.copied : detailUi.share}</span>
            </button>

            <div className="hidden sm:block">
              <PrintItineraryButton variant="hero" tourTitle={tour.name} />
            </div>
          </div>
        </div>

        {/* Hero Copy + Bottom Metadata Strip */}
        <div className="relative z-10 mx-auto max-w-[85rem] w-full px-4 sm:px-6 lg:px-8 space-y-5 mt-8">
          <div className="max-w-3xl space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF3DD] text-ink text-xs font-bold tracking-wide shadow-xs">
                <Crown className="w-3.5 h-3.5 text-primary-deep" />
                <span>{sheetUi.privateJourneyBadge}</span>
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
                <TripAdvisorOwlIcon className="w-3.5 h-3.5 text-emerald-300" />
                <span>{detailUi.reviewsText}</span>
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold text-white tracking-tight leading-[1.08] drop-shadow-sm">
              {tour.name}
            </h1>

            <p className="text-sm sm:text-lg text-white/90 font-light leading-relaxed max-w-2xl">
              {tour.duration} {sheetUi.privateJourneyBadge} · {tour.oneLiner || tour.blurb}
            </p>
          </div>

          {/* Bottom Metadata Bar (matches screenshot bottom hero strip) */}
          <div className="pt-3 border-t border-white/20 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-white/90 font-medium">
            <span className="inline-flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-primary" />
              <span>{t.home.privateLabel}</span>
            </span>
            <span className="h-3.5 w-px bg-white/25 hidden sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <Car className="w-3.5 h-3.5 text-primary" />
              <span>{sheetUi.transportMeta}</span>
            </span>
            <span className="h-3.5 w-px bg-white/25 hidden sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-primary" />
              <span>{tour.category}</span>
            </span>
            <span className="h-3.5 w-px bg-white/25 hidden sm:inline-block" aria-hidden="true" />
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <span>{tour.duration}</span>
            </span>
          </div>
        </div>
      </section>

      {/* ======================================================== */}
      {/* 2. OVERLAPPING ROUNDED WARM-IVORY SHEET                  */}
      {/* ======================================================== */}
      <div className="relative z-20 -mt-7 sm:-mt-9 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] dark:bg-background pt-6 sm:pt-9 pb-20 shadow-[0_-12px_40px_rgba(0,0,0,0.12)] min-h-screen">
        <div className="mx-auto max-w-[85rem] px-4 sm:px-6 lg:px-8 space-y-8">

          {/* 4-Column Icon Highlight Strip (Warm Sand Card) */}
          <div className="rounded-2xl bg-[#F2EEE4] dark:bg-card border border-[#E5DEC9] dark:border-border/70 px-3 py-4 sm:px-6 sm:py-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
            {sheetUi.pillars.map((pillar) => {
              const Icon = pillar.Icon;
              return (
                <div key={pillar.label} className="flex flex-col items-center gap-1.5">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-ink dark:text-primary stroke-[1.75]" />
                  <span className="text-[11px] sm:text-xs font-semibold text-ink/85 dark:text-foreground leading-snug max-w-[140px]">
                    {pillar.label}
                  </span>
                </div>
              );
            })}
          </div>

          {/* ======================================================== */}
          {/* 3. MAIN TWO-COLUMN BODY: CONTENT (8 COLS) + STICKY SIDEBAR */}
          {/* ======================================================== */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">

            {/* ------------------------------------------------------ */}
            {/* LEFT COLUMN: TRIP OVERVIEW, GALLERY & DETAILS (8 COLS) */}
            {/* ------------------------------------------------------ */}
            <div className="lg:col-span-8 space-y-10">

              {/* Trip Overview — Day-by-Day Photo Thumbnail Timeline */}
              {tour.itinerary && tour.itinerary.length > 0 && (
                <section className="space-y-5">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink dark:text-foreground">
                      {sheetUi.tripOverviewTitle}
                    </h2>
                    <span className="px-3 py-1 rounded-full bg-[#F2EEE4] dark:bg-muted border border-[#E5DEC9] dark:border-border text-xs font-semibold text-ink/80 dark:text-foreground">
                      {tour.itinerary.length}{" "}
                      {tour.itinerary.length > 1 ? detailUi.daysLabel : detailUi.stageLabel}
                    </span>
                  </div>

                  <div className="relative pl-5 sm:pl-7 space-y-3.5 before:absolute before:top-7 before:bottom-7 before:left-[7px] sm:before:left-[9px] before:w-px before:bg-[#D8D0C0] dark:before:bg-border">
                    {tour.itinerary.map((item: any, idx: number) => {
                      const dayStops = extractStops(item.activity, item.description);
                      const dayLabel = item.time || `${sheetUi.dayPrefix} ${idx + 1}`;
                      const thumbUrl =
                        galleryPhotos[idx % Math.max(1, galleryPhotos.length)]?.url ||
                        rawTour.image;
                      const isExpanded = expandedDayIdx === idx;

                      return (
                        <div key={idx} className="relative">
                          {/* Timeline Dot */}
                          <span
                            className={`absolute -left-5 sm:-left-7 top-7 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full border-2 border-[#FAF8F4] dark:border-background transition-colors ${
                              isExpanded ? "bg-primary ring-4 ring-primary/20" : "bg-ink dark:bg-primary"
                            }`}
                          />

                          <div className="bg-white dark:bg-card rounded-2xl border border-[#E7E1D4] dark:border-border/70 shadow-2xs hover:border-primary/60 transition-all overflow-hidden">
                            <button
                              type="button"
                              onClick={() => setExpandedDayIdx(isExpanded ? null : idx)}
                              className="w-full p-3 sm:p-4 flex items-center gap-3.5 sm:gap-4 text-start cursor-pointer"
                            >
                              <img
                                src={thumbUrl}
                                alt={item.activity}
                                loading="lazy"
                                className="w-24 h-16 sm:w-32 sm:h-20 rounded-xl object-cover shrink-0 bg-muted"
                              />

                              <div className="min-w-0 flex-1 space-y-1">
                                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#EFECE3] dark:bg-muted text-ink/85 dark:text-foreground text-[11px] font-bold">
                                  {dayLabel}
                                </span>
                                <h3 className="font-display text-sm sm:text-base font-semibold text-ink dark:text-foreground leading-snug line-clamp-1">
                                  {item.activity}
                                </h3>
                                <p className="text-xs text-muted-foreground truncate">
                                  {dayStops.length > 0 ? dayStops.join(" · ") : item.description}
                                </p>
                              </div>

                              <ChevronRight
                                className={`w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground shrink-0 transition-transform duration-200 ${
                                  isExpanded ? "rotate-90 text-ink dark:text-primary" : ""
                                }`}
                              />
                            </button>

                            {isExpanded && (
                              <div className="px-4 pb-4 pt-1 border-t border-[#EFEAE0] dark:border-border/50 space-y-2.5 animate-fade-in">
                                <p className="text-xs sm:text-sm text-foreground/85 font-light leading-relaxed">
                                  {item.description}
                                </p>
                                {dayStops.length > 0 && (
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="text-[11px] font-semibold text-muted-foreground uppercase tracking-wider">
                                      {detailUi.stopsLabel}
                                    </span>
                                    {dayStops.map((stop, sIdx) => (
                                      <span
                                        key={sIdx}
                                        className="px-2.5 py-0.5 rounded-full bg-primary/15 text-primary-deep dark:text-primary text-[11px] font-semibold"
                                      >
                                        {stop}
                                      </span>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Mobile Price & Inclusions + Book This Journey + Social Proof (Matches Mobile Reference) */}
              <div className="lg:hidden space-y-4">
                <div className="rounded-2xl bg-[#F2EEE4] dark:bg-card border border-[#E5DEC9] dark:border-border/70 p-4 grid grid-cols-2 gap-3 items-center">
                  <div className="min-w-0">
                    <span className="text-[11px] text-muted-foreground block">
                      {t.common.from}
                    </span>
                    <div className="flex items-baseline gap-1 mt-0.5 flex-wrap">
                      <span className="font-display text-2xl font-bold text-ink dark:text-foreground">
                        {formatPrice(estimate.unitDisplayEur)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {estimate.isCarRate ? getUnitLabel({ ...pricingRule, unit: "car" }, language) : headerUnitLabel}
                      </span>
                    </div>
                  </div>
                  <div className="border-l border-[#DDD5C3] dark:border-border/70 pl-3 flex items-start gap-2 text-xs text-ink/80 dark:text-muted-foreground leading-snug">
                    <Info className="w-4 h-4 text-ink/70 dark:text-primary shrink-0 mt-0.5" />
                    <span>{sheetUi.includedSummary}</span>
                  </div>
                </div>

                <Link
                  to="/contact"
                  search={{ tour: rawTour.slug }}
                  className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-ink hover:bg-ink/90 text-white px-6 py-4 text-sm font-semibold shadow-sm transition-all"
                >
                  <Calendar className="w-4 h-4 text-primary shrink-0" />
                  <span>{sheetUi.bookJourneyCta}</span>
                </Link>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00AA6C] hover:bg-[#008c58] text-white px-6 py-3.5 text-xs font-semibold transition-all"
                >
                  <MessageCircle className="w-4 h-4 fill-white/20 shrink-0" />
                  <span>{t.tourDetail.bookWhatsapp}</span>
                </a>

                {socialProofBar}
              </div>

              {/* Photo Gallery Bento */}
              <TourGallery tour={tour} />

              {/* Journey Highlights (Points forts) */}
              <section className="bg-white dark:bg-card rounded-3xl p-6 sm:p-8 border border-[#E7E1D4] dark:border-border/70 shadow-2xs space-y-6">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary-deep">
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span>{detailUi.highlightsEyebrow}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink dark:text-foreground">
                  {t.tourDetail.highlightsTitle}
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {tour.highlights.map((h: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3">
                      <div className="w-6 h-6 rounded-full bg-primary/15 text-primary-deep flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <p className="text-sm sm:text-base text-foreground/90 font-light leading-relaxed">
                        {h}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* About This Tour / Overview (À propos) */}
              <section className="space-y-4">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary-deep">
                  <Info className="w-4 h-4 text-primary" />
                  <span>{detailUi.overviewEyebrow}</span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink dark:text-foreground">
                  {detailUi.aboutHeading}
                </h2>
                <div className="prose prose-neutral dark:prose-invert max-w-none text-muted-foreground font-light leading-relaxed text-base space-y-4">
                  <p className="text-lg text-foreground font-normal leading-relaxed">
                    {tour.blurb}
                  </p>
                  <p>
                    {detailUi.aboutExtra}
                  </p>
                  <p>
                    {{
                      EN: `Designed as a private ${tour.duration} ${tour.category.toLowerCase()} experience, this itinerary suits couples, families with children, and small private groups seeking direct local rates without intermediary agency markups. Departure timing, scenic rest stops, and dietary accommodations are adjusted to your party's comfort, backed by free cancellation up to 24 hours before travel.`,
                      FR: `Conçue en formule privée (${tour.duration} · ${tour.category}), cette expérience convient parfaitement aux couples, familles avec enfants et petits groupes recherchant des tarifs directs locaux sans frais d'intermédiaire. L'heure de départ, les arrêts photo et les repas sont adaptés à votre confort avec annulation gratuite jusqu'à 24h.`,
                      ES: `Diseñado en formato privado (${tour.duration} · ${tour.category}), este viaje es ideal para parejas, familias con niños y grupos reducidos que buscan precios locales directos sin intermediarios. Horarios de salida, paradas panorámicas y menús se adaptan a tu preferencia con cancelación gratuita hasta 24 horas antes.`,
                      AR: `صُممت هذه الرحلة الخاصة (${tour.duration} · ${tour.category}) لتناسب الأزواج والعائلات والمجموعات الصغيرة الباحثة عن أسعار محلية مباشرة دون وسطاء. نضبط وقت الانطلاق ومحطات التوقف والوجبات حسب راحتكم مع إلغاء مجاني حتى 24 ساعة قبل الموعد.`,
                    }[language]}
                  </p>
                </div>
              </section>

              {/* What's Included & Excluded (Ce qui est inclus) */}
              <section className="space-y-6 pt-6 border-t border-border/60">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary mb-1">
                    <ShieldCheck className="w-4 h-4" />
                    <span>{detailUi.inclusionsEyebrow}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink dark:text-foreground">
                    {detailUi.inclusionsHeading}
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  {/* Inclusions */}
                  <div className="bg-emerald-500/5 dark:bg-emerald-950/20 border border-emerald-500/20 rounded-3xl p-6 sm:p-7 space-y-4">
                    <div className="flex items-center gap-2.5 text-emerald-800 dark:text-emerald-300 font-bold text-base">
                      <div className="w-7 h-7 rounded-full bg-emerald-500/20 flex items-center justify-center">
                        <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400 stroke-[2.5]" />
                      </div>
                      <span>{t.tourDetail.inclusionsTitle}</span>
                    </div>
                    <ul className="space-y-3">
                      {(tour.inclusions || [
                        "Private air-conditioned vehicle",
                        "Professional English & French speaking driver",
                        "Hotel & Riad pickup and drop-off",
                        "Bottled mineral water during transport",
                        "All road tolls, fuel, and parking fees",
                      ]).map((inc: string, i: number) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/90 font-light">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Exclusions */}
                  <div className="bg-rose-500/5 dark:bg-rose-950/20 border border-rose-500/20 rounded-3xl p-6 sm:p-7 space-y-4">
                    <div className="flex items-center gap-2.5 text-rose-800 dark:text-rose-300 font-bold text-base">
                      <div className="w-7 h-7 rounded-full bg-rose-500/20 flex items-center justify-center">
                        <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 stroke-[2.5]" />
                      </div>
                      <span>{t.tourDetail.exclusionsTitle}</span>
                    </div>
                    <ul className="space-y-3">
                      {(tour.exclusions || [
                        "Lunches and personal beverages",
                        "Monument & museum entrance tickets",
                        "Personal expenses and tips for guides",
                      ]).map((exc: string, i: number) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-muted-foreground font-light">
                          <XCircle className="w-4 h-4 text-rose-500/80 shrink-0 mt-0.5" />
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>

              {/* Pickup & Meeting Point (Prise en charge & point de rencontre) */}
              <section className="space-y-6 pt-6 border-t border-border/60">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary mb-1">
                    <Car className="w-4 h-4" />
                    <span>{detailUi.logisticsEyebrow}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink dark:text-foreground">
                    {detailUi.pickupHeading}
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border/70 space-y-2.5 shadow-2xs">
                    <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-foreground">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                        <Car className="w-4 h-4" />
                      </div>
                      <span>{detailUi.hotelPickupTitle}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
                      {detailUi.hotelPickupBody}
                    </p>
                  </div>

                  <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border/70 space-y-2.5 shadow-2xs">
                    <div className="flex items-center gap-2 font-bold text-sm sm:text-base text-foreground">
                      <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-600 flex items-center justify-center">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <span>{detailUi.meetingTitle}</span>
                    </div>
                    <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
                      {detailUi.meetingBody}
                    </p>
                  </div>
                </div>
              </section>

              {/* Good to Know / Practical Advice (Bon à savoir) */}
              <section className="space-y-6 pt-6 border-t border-border/60">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary mb-1">
                    <Info className="w-4 h-4" />
                    <span>{detailUi.adviceEyebrow}</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink dark:text-foreground">
                    {detailUi.adviceHeading}
                  </h2>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                  <div className="p-5 rounded-2xl bg-card border border-border/70 space-y-2.5">
                    <div className="flex items-center gap-2 font-bold text-foreground">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Shirt className="w-4 h-4" />
                      </div>
                      <span>{detailUi.tip1Title}</span>
                    </div>
                    <p className="text-muted-foreground font-light leading-relaxed">
                      {detailUi.tip1Body}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-card border border-border/70 space-y-2.5">
                    <div className="flex items-center gap-2 font-bold text-foreground">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Banknote className="w-4 h-4" />
                      </div>
                      <span>{detailUi.tip2Title}</span>
                    </div>
                    <p className="text-muted-foreground font-light leading-relaxed">
                      {detailUi.tip2Body}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-card border border-border/70 space-y-2.5">
                    <div className="flex items-center gap-2 font-bold text-foreground">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Smartphone className="w-4 h-4" />
                      </div>
                      <span>{detailUi.tip3Title}</span>
                    </div>
                    <p className="text-muted-foreground font-light leading-relaxed">
                      {detailUi.tip3Body}
                    </p>
                  </div>

                  <div className="p-5 rounded-2xl bg-card border border-border/70 space-y-2.5">
                    <div className="flex items-center gap-2 font-bold text-foreground">
                      <div className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-4 h-4" />
                      </div>
                      <span>{detailUi.tip4Title}</span>
                    </div>
                    <p className="text-muted-foreground font-light leading-relaxed">
                      {detailUi.tip4Body}
                    </p>
                  </div>
                </div>
              </section>

              {/* Frequently Asked Questions (FAQ) */}
              {tour.faqs && tour.faqs.length > 0 && (
                <section className="space-y-6 pt-6 border-t border-border/60">
                  <div>
                    <div className="flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-primary mb-1">
                      <HelpCircle className="w-4 h-4" />
                      <span>{detailUi.faqEyebrow}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink dark:text-foreground">
                      {detailUi.faqHeading}
                    </h2>
                  </div>

                  <div className="space-y-3">
                    {tour.faqs.map((faq: any, idx: number) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-card border border-border/70 overflow-hidden shadow-2xs"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                          className="w-full flex items-center justify-between p-5 sm:p-6 text-left hover:text-primary transition-colors cursor-pointer group"
                        >
                          <span className="font-semibold text-foreground text-sm sm:text-base group-hover:text-primary transition-colors pr-4">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-5 h-5 text-muted-foreground transition-transform duration-300 shrink-0 ${
                              openFaq === idx ? "rotate-180 text-primary" : ""
                            }`}
                          />
                        </button>
                        {openFaq === idx && (
                          <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-muted-foreground font-light leading-relaxed border-t border-border/40 animate-fade-in">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              )}

            </div>

            {/* ------------------------------------------------------ */}
            {/* RIGHT COLUMN: STICKY BOOKING CARD & CALCULATOR (4 COLS) */}
            {/* ------------------------------------------------------ */}
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">

              {/* Primary Sticky Booking Box */}
              <div className="bg-white dark:bg-card rounded-[2rem] border border-[#E7E1D4] dark:border-border/80 p-6 sm:p-7 shadow-soft space-y-5">
                {/* Split Price & Inclusions Bar */}
                <div className="rounded-2xl bg-[#F2EEE4] dark:bg-muted/40 border border-[#E5DEC9] dark:border-border/60 p-4 grid grid-cols-2 gap-3 items-center">
                  <div className="min-w-0">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground block">
                      {t.common.from}
                    </span>
                    <div className="flex items-baseline gap-1 mt-0.5 flex-wrap">
                      <span className="font-display text-2xl sm:text-3xl font-bold text-ink dark:text-foreground">
                        {formatPrice(estimate.unitDisplayEur)}
                      </span>
                      <span className="text-[11px] text-muted-foreground">
                        {estimate.isCarRate ? getUnitLabel({ ...pricingRule, unit: "car" }, language) : headerUnitLabel}
                      </span>
                    </div>
                  </div>
                  <div className="border-l border-[#DDD5C3] dark:border-border/70 pl-3 flex items-start gap-2 text-[11px] text-ink/80 dark:text-muted-foreground leading-snug">
                    <Info className="w-3.5 h-3.5 text-ink/70 dark:text-primary shrink-0 mt-0.5" />
                    <span>{sheetUi.includedSummary}</span>
                  </div>
                </div>

                {/* Shared vs Private / Group Tier Reduction Rules from PDF */}
                {(pricingRule.groupTiers ||
                  pricingRule.sharedPrice ||
                  pricingRule.privateCarTotal ||
                  pricingRule.privatePerPerson ||
                  pricingRule.unit === "car") && (
                  <div className="space-y-2.5">
                    {(pricingRule.sharedPrice || pricingRule.privateCarTotal || pricingRule.privatePerPerson) && (
                      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#FAF8F4] border border-[#E5DEC9] text-[11px] font-semibold">
                        <button
                          type="button"
                          onClick={() => setBookingMode("shared")}
                          className={`py-2 px-2 rounded-lg transition cursor-pointer ${
                            bookingMode === "shared"
                              ? "bg-ink text-white shadow-2xs"
                              : "text-ink/75 hover:bg-[#F2EEE4]"
                          }`}
                        >
                          Shared · {formatPrice(pricingRule.sharedPrice || pricingRule.baseEur)} pp
                        </button>
                        <button
                          type="button"
                          onClick={() => setBookingMode("private")}
                          className={`py-2 px-2 rounded-lg transition cursor-pointer ${
                            bookingMode === "private"
                              ? "bg-ink text-white shadow-2xs"
                              : "text-ink/75 hover:bg-[#F2EEE4]"
                          }`}
                        >
                          Private ·{" "}
                          {pricingRule.privateCarTotal
                            ? `${formatPrice(pricingRule.privateCarTotal)} / car`
                            : `${formatPrice(pricingRule.privatePerPerson || pricingRule.baseEur)} pp`}
                        </button>
                      </div>
                    )}

                    {pricingRule.groupTiers && bookingMode === "private" && (
                      <div className="grid grid-cols-4 gap-1.5 text-[10px]">
                        {[
                          { label: "Solo", price: pricingRule.groupTiers.solo, active: totalGuests <= 1 },
                          { label: "2 pax", price: pricingRule.groupTiers.two, active: totalGuests === 2 },
                          {
                            label: "3–4 pax",
                            price: pricingRule.groupTiers.threeFour,
                            active: totalGuests >= 3 && totalGuests <= 4,
                          },
                          { label: "5–6 pax", price: pricingRule.groupTiers.fiveSix, active: totalGuests >= 5 },
                        ].map((tier) => (
                          <div
                            key={tier.label}
                            className={`px-1.5 py-2 rounded-xl border text-center transition ${
                              tier.active
                                ? "bg-primary/20 border-primary text-ink font-bold"
                                : "bg-[#FAF8F4] border-[#E7E1D4] text-muted-foreground"
                            }`}
                          >
                            <div className="uppercase tracking-tight">{tier.label}</div>
                            <div className="font-bold text-ink mt-0.5">{formatPrice(tier.price)}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    <p className="text-[11px] text-muted-foreground leading-snug">
                      {pricingRule.rateNote}
                    </p>
                  </div>
                )}

                {/* Quick Trip Highlights */}
                <div className="grid grid-cols-2 gap-2.5 text-xs">
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#FAF8F5] dark:bg-muted/40 border border-border/50">
                    <Clock className="w-3.5 h-3.5 text-primary shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">
                        {bookingPanelCopy.durationLabel}
                      </span>
                      <span className="font-semibold text-foreground truncate block">{tour.duration}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#FAF8F5] dark:bg-muted/40 border border-border/50">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[10px] uppercase tracking-wider text-muted-foreground block">
                        {detailUi.cancellation}
                      </span>
                      <span className="font-semibold text-foreground truncate block">{detailUi.freeCancel}</span>
                    </div>
                  </div>
                </div>

                {/* Preferred Date & Travelers */}
                <div className="space-y-3">
                  <div>
                    <label
                      htmlFor="tour-booking-date"
                      className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5 mb-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5 text-primary" />
                      <span>{bookingPanelCopy.preferredDate}</span>
                    </label>
                    <input
                      id="tour-booking-date"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-2xl border border-border/70 bg-[#FAF8F5] dark:bg-muted/40 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded-2xl border border-border/70 bg-[#FAF8F5] dark:bg-muted/40 p-2.5 flex flex-col gap-2">
                      <span className="text-[11px] font-semibold text-foreground leading-tight whitespace-nowrap">
                        {bookingPanelCopy.adultsLabel}
                      </span>
                      <div className="flex items-center justify-between gap-1.5">
                        <button
                          type="button"
                          onClick={() => setAdults((prev) => Math.max(1, prev - 1))}
                          aria-label="Decrease adults"
                          className="w-7 h-7 rounded-lg bg-white dark:bg-card border border-border/70 hover:bg-muted flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold tabular-nums">{adults}</span>
                        <button
                          type="button"
                          onClick={() => setAdults((prev) => Math.min(20, prev + 1))}
                          aria-label="Increase adults"
                          className="w-7 h-7 rounded-lg bg-white dark:bg-card border border-border/70 hover:bg-muted flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="rounded-2xl border border-border/70 bg-[#FAF8F5] dark:bg-muted/40 p-2.5 flex flex-col gap-2">
                      <span className="text-[11px] font-semibold text-foreground leading-tight whitespace-nowrap">
                        {bookingPanelCopy.childrenLabel}
                      </span>
                      <div className="flex items-center justify-between gap-1.5">
                        <button
                          type="button"
                          onClick={() => setChildrenCount((prev) => Math.max(0, prev - 1))}
                          aria-label="Decrease children"
                          className="w-7 h-7 rounded-lg bg-white dark:bg-card border border-border/70 hover:bg-muted flex items-center justify-center cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold tabular-nums">{childrenCount}</span>
                        <button
                          type="button"
                          onClick={() => setChildrenCount((prev) => Math.min(10, prev + 1))}
                          aria-label="Increase children"
                          className="w-7 h-7 rounded-lg bg-white dark:bg-card border border-border/70 hover:bg-muted flex items-center justify-center cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Total Summary Bar */}
                <div className="rounded-2xl bg-[#F6F1E3] dark:bg-amber-950/30 border border-[#ECE2CA] dark:border-amber-800/40 px-4 py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-ink dark:text-foreground">
                      {bookingPanelCopy.estimatedTotal} ({totalGuests} {bookingPanelCopy.guestsLabel})
                    </div>
                    <div className="text-[10px] text-amber-900/75 dark:text-amber-200/80 mt-0.5">
                      {bookingPanelCopy.noPaymentNow}
                    </div>
                  </div>
                  <div className="font-display text-2xl font-bold text-ink dark:text-foreground shrink-0">
                    {formatPrice(estimatedTotalEur)}
                  </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="space-y-2.5 pt-1">
                  <Link
                    to="/contact"
                    search={{ tour: rawTour.slug }}
                    className="w-full inline-flex items-center justify-center gap-2.5 rounded-full bg-ink hover:bg-ink/90 text-white px-6 py-4 text-sm font-semibold shadow-sm transition-all group"
                  >
                    <Calendar className="w-4 h-4 text-primary shrink-0" />
                    <span>{sheetUi.bookJourneyCta}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform shrink-0" />
                  </Link>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00AA6C] hover:bg-[#008c58] text-white px-6 py-3.5 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-white/20 shrink-0" />
                    <span>{t.tourDetail.bookWhatsapp}</span>
                  </a>
                </div>

                {/* Social Proof Footer */}
                <div className="pt-3 border-t border-border/60">
                  {socialProofBar}
                </div>

                {/* Trust Points */}
                <div className="pt-4 border-t border-border/60 space-y-2 text-xs text-muted-foreground font-light">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{t.tourDetail.trust1}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{t.tourDetail.trust2}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{t.tourDetail.trust3}</span>
                  </div>
                </div>
              </div>

              {/* Direct Concierge Support Card */}
              <div className="p-5 rounded-2xl bg-amber-500/5 dark:bg-amber-950/20 border border-amber-500/20 flex items-center gap-3.5 shadow-2xs">
                <div className="w-10 h-10 rounded-full bg-amber-500/15 text-amber-600 flex items-center justify-center shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-xs text-foreground">
                    {t.tourDetail.questionsTitle}
                  </h4>
                  <p className="text-[11px] text-muted-foreground">
                    {t.tourDetail.questionsSubtitle}
                  </p>
                  <a
                    href={CONTACT_WA_BASE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-primary-deep hover:underline inline-flex items-center gap-1 mt-1"
                  >
                    {CONTACT_PHONE_DISPLAY}
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* ======================================================== */}
          {/* 4. CUSTOM TRIP BANNER (WITH SMILY)                       */}
          {/* ======================================================== */}
          <div className="pt-10">
            <div className="bg-card rounded-3xl border border-border/80 p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
              <div className="space-y-2 text-center md:text-left">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary-deep text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{t.tourDetail.customBannerBadge}</span>
                </div>
                <h3 className="font-display text-2xl font-medium text-ink dark:text-foreground">
                  {t.tourDetail.customBannerTitle}
                </h3>
                <p className="text-sm text-muted-foreground font-light max-w-xl leading-relaxed">
                  {t.tourDetail.customBannerDesc}
                </p>
              </div>
              <Link
                to="/build-your-trip"
                className="inline-flex items-center gap-2 rounded-full bg-ink hover:bg-ink/90 text-white px-7 py-3.5 text-xs font-semibold whitespace-nowrap shadow-warm hover:-translate-y-0.5 transition-all shrink-0"
              >
                <Sparkles className="w-4 h-4 text-primary" />
                <span>{t.tourDetail.customBannerBtn}</span>
              </Link>
            </div>
          </div>

          {/* ======================================================== */}
          {/* 5. SIMILAR EXPERIENCES (Expériences similaires)           */}
          {/* ======================================================== */}
          {relatedTours.length > 0 && (
            <section className="pt-10 border-t border-border/60 space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary block mb-1">
                    {t.tourDetail.similarEyebrow}
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-medium text-ink dark:text-foreground">
                    {t.tourDetail.similarTitle}
                  </h2>
                </div>
                <Link
                  to="/tours"
                  className="text-xs font-semibold text-primary hover:text-primary-deep inline-flex items-center gap-1 transition"
                >
                  <span>{t.tourDetail.viewAllTours}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {relatedTours.map((rt) => (
                  <Link
                    key={rt.slug}
                    to="/tours/$slug"
                    params={{ slug: rt.slug }}
                    className="group bg-card rounded-3xl overflow-hidden border border-border/70 shadow-2xs hover:shadow-soft transition-all flex flex-col justify-between"
                  >
                    <div className="aspect-[16/10] overflow-hidden relative">
                      <img
                        src={rt.image}
                        alt={rt.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-3 right-3 px-3 py-1 bg-black/60 backdrop-blur-md text-white text-xs rounded-full font-semibold">
                        {formatPrice(rt.from || "35")}
                        {getTourPricingRule(rt.slug, rt.from).unit === "car"
                          ? ` ${getUnitLabel(getTourPricingRule(rt.slug, rt.from), language)}`
                          : ""}
                      </div>
                      <div className="absolute bottom-3 left-3 px-2.5 py-0.5 bg-white/20 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-wider rounded-md">
                        {rt.category}
                      </div>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="text-[10px] uppercase font-bold tracking-wider text-primary flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{rt.duration}</span>
                      </div>
                      <h3 className="font-display text-base font-semibold text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {rt.name}
                      </h3>
                      <p className="text-xs text-muted-foreground font-light line-clamp-2">
                        {rt.blurb}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

        </div>
      </div>
    </PageShell>
  );
}
