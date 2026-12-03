import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { scrollToElementTop } from "@/lib/scroll";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Filter,
  Headphones,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PhoneCountryInput } from "@/components/PhoneCountryInput";

import heroSaharaImg from "@/assets/hero-sahara.jpg";

const CONTACT_HERO_BG = heroSaharaImg;
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL, buildWhatsAppUrl } from "@/data/contactInfo";
import { tours } from "@/data/tours";
import { formatTourPriceTag, getTourPricingRule } from "@/data/tourPricing";
import { verifiedTripAdvisorReviews } from "@/data/tripadvisorReviews";
import { useCurrency } from "@/services/currency";
import { useTranslation, type LanguageCode } from "@/services/i18n";
import { localizeCategory, localizeTour } from "@/services/tourLocalization";

const CATEGORY_ORDER = [
  "Day Trip",
  "Desert Tour",
  "Circuit Tour",
  "Mountain Escape",
  "Coastal Escape",
  "Culture",
  "Adventure & Activities",
  "Experiences & Wellness",
  "Transfers",
] as const;

function normalizeBookingCategory(category: string): string {
  if (category === "Adventure") return "Adventure & Activities";
  return category;
}
import { submitTourReservation } from "@/services/web3forms";

type ContactSearchParams = {
  tour?: string;
  subject?: string;
};

export const Route = createFileRoute("/contact")({
  validateSearch: (search: Record<string, unknown>): ContactSearchParams => {
    const raw = search.tour ?? search.subject;
    return typeof raw === "string" && raw.trim() ? { tour: raw } : {};
  },
  head: () => ({
    meta: [
      { title: "Contact & Booking — Extra Smile Travel" },
      {
        name: "description",
        content: "Plan and book your Morocco trip with our Marrakech concierge team. We reply within 24 hours.",
      },
      { property: "og:title", content: "Contact & Booking — Extra Smile Travel" },
      { property: "og:description", content: "Tell us your tour and dates. We'll handle every detail." },
    ],
  }),
  component: ContactPage,
});

const extraCopy: Record<
  LanguageCode,
  {
    heroEyebrow: string;
    heroTitle: string;
    heroSubtitle: string;
    heroTravelersStat: string;
    headerBadge: string;
    steps: [string, string, string];
    step1Title: string;
    step1Sub: string;
    whereLabel: string;
    step2Title: string;
    step2Sub: string;
    step3Title: string;
    step3Sub: string;
    yourTripBadge: string;
    flexibleDate: string;
    trustItems: [string, string, string];
    continueBtn: string;
    backBtn: string;
    requestTripBtn: string;
    noPaymentNote: string;
    openWhatsappCta: string;
    fastReplyTag: string;
    promiseTitle: string;
    promises: string[];
    fromPrefix: string;
    clearSelection: string;
    allCategories: string;
    travelerOptions: string[];
    validationStep1: string;
    validationStep2: string;
  }
> = {
  EN: {
    heroEyebrow: "PRIVATE JOURNEYS",
    heroTitle: "Book Your Custom Trip",
    heroSubtitle: "Tailor-made journeys across Morocco with a local expert by your side.",
    heroTravelersStat: "+8,400 travelers traveled with us",
    headerBadge: "Replies within 2 hours",
    steps: ["Trip details", "Your info", "Confirm"],
    step1Title: "Tell us about your trip",
    step1Sub: "A few details so we can craft the perfect experience for you.",
    whereLabel: "Where do you want to go?",
    step2Title: "Your contact details",
    step2Sub: "So our Marrakech team can send your tailor-made proposal.",
    step3Title: "Confirm your request",
    step3Sub: "Review your trip summary and send it directly to our local specialists.",
    yourTripBadge: "YOUR TRIP",
    flexibleDate: "Flexible dates",
    trustItems: [
      "Your information is private & secure",
      "Quick response (within 24h)",
      "Travel experts at your service",
    ],
    continueBtn: "Continue",
    backBtn: "Back",
    requestTripBtn: "Request My Trip",
    noPaymentNote: "No payment required today — confirm availability first",
    openWhatsappCta: "Chat on WhatsApp",
    fastReplyTag: "Typically replies in under 15 min",
    promiseTitle: "Why book directly with Extra Smile",
    promises: [
      "Free cancellation up to 24 hours before departure",
      "Direct local Marrakech rates — zero middleman markups",
      "Private A/C vehicle & direct Riad or hotel pickup",
    ],
    fromPrefix: "From",
    clearSelection: "Change tour",
    allCategories: "All",
    travelerOptions: ["1 Traveler", "2 Travelers", "3 Travelers", "4 Travelers", "5 Travelers", "6+ Travelers"],
    validationStep1: "Please enter your preferred travel dates (or type Flexible).",
    validationStep2: "Please fill in your name, email, and WhatsApp/phone number.",
  },
  FR: {
    heroEyebrow: "VOYAGES PRIVÉS",
    heroTitle: "Réservez Votre Voyage Sur Mesure",
    heroSubtitle: "Des itinéraires cousus main à travers le Maroc avec un expert local à vos côtés.",
    heroTravelersStat: "+8 400 voyageurs ont voyagé avec nous",
    headerBadge: "Réponse sous 2 heures",
    steps: ["Votre voyage", "Vos infos", "Confirmer"],
    step1Title: "Parlez-nous de votre voyage",
    step1Sub: "Quelques détails pour imaginer votre expérience idéale au Maroc.",
    whereLabel: "Où souhaitez-vous aller ?",
    step2Title: "Vos coordonnées",
    step2Sub: "Pour recevoir votre proposition personnalisée depuis Marrakech.",
    step3Title: "Confirmer votre demande",
    step3Sub: "Vérifiez le récapitulatif et envoyez-le directement à notre équipe.",
    yourTripBadge: "VOTRE VOYAGE",
    flexibleDate: "Dates flexibles",
    trustItems: [
      "Données privées et sécurisées",
      "Réponse rapide (sous 24h)",
      "Experts locaux à votre écoute",
    ],
    continueBtn: "Continuer",
    backBtn: "Retour",
    requestTripBtn: "Demander Mon Voyage",
    noPaymentNote: "Aucun paiement immédiat — confirmation des disponibilités d'abord",
    openWhatsappCta: "Discuter sur WhatsApp",
    fastReplyTag: "Répond généralement en moins de 15 min",
    promiseTitle: "Pourquoi réserver en direct avec nous",
    promises: [
      "Annulation gratuite jusqu'à 24h avant le départ",
      "Tarifs locaux directs à Marrakech sans intermédiaires",
      "Véhicule privé climatisé et prise en charge à votre riad",
    ],
    fromPrefix: "À partir de",
    clearSelection: "Changer",
    allCategories: "Tous",
    travelerOptions: ["1 Voyageur", "2 Voyageurs", "3 Voyageurs", "4 Voyageurs", "5 Voyageurs", "6+ Voyageurs"],
    validationStep1: "Veuillez indiquer vos dates souhaitées (ou « Flexible »).",
    validationStep2: "Veuillez renseigner votre nom, e-mail et numéro WhatsApp.",
  },
  ES: {
    heroEyebrow: "VIAJES PRIVADOS",
    heroTitle: "Reserva Tu Viaje a Medida",
    heroSubtitle: "Rutas diseñadas a tu ritmo por Marruecos con un experto local a tu lado.",
    heroTravelersStat: "+8.400 viajeros han viajado con nosotros",
    headerBadge: "Respuesta en menos de 2h",
    steps: ["Tu viaje", "Tus datos", "Confirmar"],
    step1Title: "Cuéntanos sobre tu viaje",
    step1Sub: "Unos pocos detalles para diseñar la experiencia perfecta para ti.",
    whereLabel: "¿Dónde quieres ir?",
    step2Title: "Tus datos de contacto",
    step2Sub: "Para que nuestro equipo en Marrakech prepare tu propuesta a medida.",
    step3Title: "Confirmar tu solicitud",
    step3Sub: "Revisa tu resumen y envíalo directamente a nuestros especialistas.",
    yourTripBadge: "TU VIAJE",
    flexibleDate: "Fechas flexibles",
    trustItems: [
      "Tu información es privada y segura",
      "Respuesta rápida (en 24h)",
      "Expertos locales a tu servicio",
    ],
    continueBtn: "Continuar",
    backBtn: "Volver",
    requestTripBtn: "Solicitar Mi Viaje",
    noPaymentNote: "Sin pago hoy — confirmamos disponibilidad primero",
    openWhatsappCta: "Escribir por WhatsApp",
    fastReplyTag: "Suele responder en menos de 15 min",
    promiseTitle: "Por qué reservar directo con nosotros",
    promises: [
      "Cancelación gratuita hasta 24 horas antes de la salida",
      "Tarifas locales directas en Marrakech sin intermediarios",
      "Vehículo privado climatizado y recogida en tu riad u hotel",
    ],
    fromPrefix: "Desde",
    clearSelection: "Cambiar",
    allCategories: "Todos",
    travelerOptions: ["1 Viajero", "2 Viajeros", "3 Viajeros", "4 Viajeros", "5 Viajeros", "6+ Viajeros"],
    validationStep1: "Por favor indica tus fechas aproximadas (o escribe Flexible).",
    validationStep2: "Por favor completa tu nombre, correo y teléfono/WhatsApp.",
  },
  AR: {
    heroEyebrow: "رحلات خاصة",
    heroTitle: "احجز رحلتك المخصصة",
    heroSubtitle: "رحلات مصممة حسب ذوقك عبر المغرب برفقة خبير محلي.",
    heroTravelersStat: "+8,400 مسافر سافروا معنا",
    headerBadge: "الرد خلال ساعتين",
    steps: ["تفاصيل الرحلة", "معلوماتك", "التأكيد"],
    step1Title: "أخبرنا عن رحلتك",
    step1Sub: "تفاصيل بسيطة لنصمم لك التجربة المثالية في المغرب.",
    whereLabel: "إلى أين تود الذهاب؟",
    step2Title: "معلومات التواصل",
    step2Sub: "ليتمكن فريقنا في مراكش من إرسال عرضك المخصص.",
    step3Title: "تأكيد الطلب",
    step3Sub: "راجع ملخص رحلتك وأرسله مباشرة إلى فريقنا المختص.",
    yourTripBadge: "رحلتك",
    flexibleDate: "تواريخ مرنة",
    trustItems: [
      "معلوماتك خاصة وآمنة",
      "رد سريع خلال 24 ساعة",
      "خبراء سفر في خدمتك",
    ],
    continueBtn: "متابعة",
    backBtn: "رجوع",
    requestTripBtn: "اطلب رحلتي الآن",
    noPaymentNote: "لا يتطلب دفعاً الآن — نؤكد التوافر أولاً",
    openWhatsappCta: "تحدث عبر واتساب",
    fastReplyTag: "الرد عادة خلال أقل من 15 دقيقة",
    promiseTitle: "لماذا تحجز مباشرة مع Extra Smile",
    promises: [
      "إلغاء مجاني حتى 24 ساعة قبل موعد الانطلاق",
      "أسعار محلية مباشرة من مراكش بدون وسطاء",
      "سيارة خاصة مكيفة واستقبال مباشر من رياضك أو فندقك",
    ],
    fromPrefix: "ابتداءً من",
    clearSelection: "تغيير",
    allCategories: "الكل",
    travelerOptions: ["مسافر واحد", "مسافران", "3 مسافرين", "4 مسافرين", "5 مسافرين", "6+ مسافرين"],
    validationStep1: "يرجى إدخال تواريخ السفر المفضلة (أو كتابة مرن).",
    validationStep2: "يرجى إدخال الاسم والبريد الإلكتروني ورقم الواتساب.",
  },
};

function ContactPage() {
  const { t, language } = useTranslation();
  const { formatPrice } = useCurrency();
  const ui = extraCopy[language] || extraCopy.EN;
  const search = Route.useSearch();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [stepError, setStepError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const bookingCardRef = useRef<HTMLDivElement>(null);
  const hasMountedBookingRef = useRef(false);

  useEffect(() => {
    if (!hasMountedBookingRef.current) {
      hasMountedBookingRef.current = true;
      return;
    }
    scrollToElementTop(bookingCardRef.current);
  }, [step, sent, stepError, submitError]);

  const [selectedTour, setSelectedTour] = useState<string>(() => {
    if (search.tour) {
      const clean = search.tour.replace(/^Enquiry:\s*/i, "").trim().toLowerCase();
      const matched = tours.find(
        (item) =>
          item.slug.toLowerCase() === clean ||
          item.name.toLowerCase() === clean ||
          item.name.toLowerCase().includes(clean),
      );
      return matched ? matched.slug : "";
    }
    return "";
  });

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [showCategoryBar, setShowCategoryBar] = useState<boolean>(false);

  const categorizedGroups = useMemo(() => {
    const grouped = new Map<string, ReturnType<typeof localizeTour>[]>();
    for (const item of tours) {
      const cat = normalizeBookingCategory(item.category);
      const list = grouped.get(cat) || [];
      list.push(localizeTour(item, language));
      grouped.set(cat, list);
    }

    const orderedKeys = [
      ...CATEGORY_ORDER.filter((cat) => grouped.has(cat)),
      ...[...grouped.keys()].filter(
        (cat) => !CATEGORY_ORDER.includes(cat as (typeof CATEGORY_ORDER)[number]),
      ),
    ];

    return orderedKeys.map((category) => ({
      rawCategory: category,
      label: localizeCategory(category, language),
      tours: grouped.get(category) || [],
    }));
  }, [language]);

  const visibleGroups = useMemo(() => {
    if (activeCategory === "all") return categorizedGroups;
    return categorizedGroups.filter((group) => group.rawCategory === activeCategory);
  }, [activeCategory, categorizedGroups]);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    dates: "",
    travelers: ui.travelerOptions[1] || "2 Travelers",
    notes: "",
  });

  const selectedTourRaw = tours.find((item) => item.slug === selectedTour);
  const selectedTourData = selectedTourRaw ? localizeTour(selectedTourRaw, language) : undefined;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setStepError(null);
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleNextStep = () => {
    setStepError(null);
    if (step === 1) {
      setStep(2);
      return;
    }
    if (step === 2) {
      if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
        setStepError(ui.validationStep2);
        return;
      }
      setStep(3);
    }
  };

  const whatsappMessage = `Hello Extra Smile Travel!\n\nNew Booking / Inquiry\n• Tour: ${
    selectedTourData
      ? `${selectedTourData.name} (${selectedTourData.duration})`
      : "Morocco Tour / Transfer Inquiry"
  }\n• Name: ${formData.name || "Traveler"}\n• Email: ${formData.email || "Not specified"}\n• WhatsApp / Phone: ${
    formData.phone || "Not specified"
  }\n• Dates: ${formData.dates || "Flexible"}\n• Travelers: ${formData.travelers}\n• Notes: ${
    formData.notes || "None"
  }`;

  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(null);

    const result = await submitTourReservation({
      tourName: selectedTourData ? selectedTourData.name : "General Morocco Inquiry",
      tourSlug: selectedTourData?.slug,
      tourCategory: selectedTourData?.category || "Private Tour",
      tourDuration: selectedTourData?.duration || "Flexible",
      basePrice: selectedTourData?.from,
      guestName: formData.name,
      email: formData.email,
      phone: formData.phone,
      travelDate: formData.dates,
      travelers: formData.travelers,
      pickupLocation: "Marrakech",
      specialNotes: formData.notes,
    });

    setIsSubmitting(false);

    if (result.success) {
      setSent(true);
    } else {
      setSubmitError(result.message);
    }
  };

  const yourTripPreviewCard = (
    <div className="rounded-2xl bg-[#F2EEE4] border border-[#E5DEC9] p-3.5 flex items-center gap-3.5">
      <img
        src={selectedTourData?.image || CONTACT_HERO_BG}
        alt={selectedTourData?.name || t.contactPage.customOptionDefault}
        className="h-16 w-24 rounded-xl object-cover shrink-0 bg-muted"
      />
      <div className="min-w-0 flex-1">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-primary-deep block">
          {ui.yourTripBadge}
        </span>
        <div className="font-display text-sm sm:text-base font-semibold text-ink truncate mt-0.5">
          {selectedTourData ? selectedTourData.name : t.contactPage.customOptionDefault}
        </div>
        <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-x-2.5 gap-y-0.5 mt-1">
          <span className="inline-flex items-center gap-1">
            <Calendar className="w-3 h-3 text-ink/70" />
            <span>{formData.dates.trim() || ui.flexibleDate}</span>
          </span>
          <span>•</span>
          <span className="inline-flex items-center gap-1">
            <Users className="w-3 h-3 text-ink/70" />
            <span>{formData.travelers}</span>
          </span>
          {selectedTourData && selectedTourData.from && (
            <>
              <span>•</span>
              <span className="font-semibold text-ink">
                {ui.fromPrefix} {formatTourPriceTag(selectedTourData.slug, selectedTourData.from, formatPrice, language)}
              </span>
            </>
          )}
        </div>
        {selectedTourData && (
          <div className="text-[11px] text-ink/70 mt-1 line-clamp-1">
            {getTourPricingRule(selectedTourData.slug, selectedTourData.from).rateNote}
          </div>
        )}
      </div>
      {selectedTourData && (
        <button
          type="button"
          onClick={() => setSelectedTour("")}
          className="text-[11px] font-semibold text-muted-foreground hover:text-ink underline shrink-0 cursor-pointer"
        >
          {ui.clearSelection}
        </button>
      )}
    </div>
  );

  const trustBar = (
    <div className="grid grid-cols-3 divide-x divide-[#E7E1D4] py-2 text-center">
      <div className="px-2 flex flex-col items-center gap-1.5">
        <ShieldCheck className="w-4 h-4 text-ink/80" />
        <span className="text-[11px] text-ink/75 leading-tight">{ui.trustItems[0]}</span>
      </div>
      <div className="px-2 flex flex-col items-center gap-1.5">
        <Zap className="w-4 h-4 text-ink/80" />
        <span className="text-[11px] text-ink/75 leading-tight">{ui.trustItems[1]}</span>
      </div>
      <div className="px-2 flex flex-col items-center gap-1.5">
        <Headphones className="w-4 h-4 text-ink/80" />
        <span className="text-[11px] text-ink/75 leading-tight">{ui.trustItems[2]}</span>
      </div>
    </div>
  );

  return (
    <PageShell>
      {/* ──────────────── ATMOSPHERIC HERO BANNER ──────────────── */}
      <section className="relative min-h-[370px] sm:min-h-[420px] lg:min-h-[450px] pt-28 pb-16 sm:pb-20 w-full overflow-hidden bg-ink text-white flex flex-col justify-end">
        <img
          src={CONTACT_HERO_BG}
          alt={ui.heroTitle}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/80" />

        <div className="relative z-10 mx-auto max-w-3xl w-full px-5 sm:px-8 space-y-4 text-center flex flex-col items-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-white/90">
              {ui.heroEyebrow}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold">
              <Clock className="w-3 h-3 text-primary" />
              <span>{ui.headerBadge}</span>
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.06] tracking-tight max-w-2xl">
            {ui.heroTitle}
          </h1>

          <p className="text-sm sm:text-base text-white/85 font-light max-w-xl leading-relaxed">
            {ui.heroSubtitle}
          </p>

          {/* Overlapping Traveler Avatar Stack */}
          <div className="flex items-center justify-center gap-3 pt-1">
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
            <span className="text-xs font-medium text-white/90">{ui.heroTravelersStat}</span>
          </div>
        </div>
      </section>

      {/* ──────────────── OVERLAPPING ROUNDED SHEET ──────────────── */}
      <section className="relative z-20 -mt-8 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] pt-7 sm:pt-10 pb-20 shadow-[0_-12px_40px_rgba(0,0,0,0.12)]">
        <div className="mx-auto max-w-5xl px-4 sm:px-8 space-y-14">

          {/* ──────────────── CENTERED 3-STEP BOOKING SHEET ──────────────── */}
          <div ref={bookingCardRef} className="max-w-3xl mx-auto w-full scroll-mt-24">
            <form
              onSubmit={handleFormSubmit}
              className="bg-white border border-[#E7E1D4] rounded-[2rem] p-5 sm:p-8 lg:p-10 shadow-soft space-y-6"
            >
                {/* 3-Step Connected Stepper */}
                {!sent && (
                  <div className="pb-5 border-b border-[#EFEAE0]">
                    <div className="flex items-center justify-between gap-2 max-w-md mx-auto">
                      {([1, 2, 3] as const).map((s, idx) => {
                        const isActive = step === s;
                        const isDone = step > s;
                        return (
                          <div key={s} className="flex items-center flex-1 last:flex-none">
                            <button
                              type="button"
                              onClick={() => isDone && setStep(s)}
                              className={`flex flex-col items-center gap-1.5 ${
                                isDone ? "cursor-pointer" : "cursor-default"
                              }`}
                            >
                              <span
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                                  isActive
                                    ? "bg-ink text-primary ring-4 ring-primary/20 shadow-xs"
                                    : isDone
                                      ? "bg-ink text-primary"
                                      : "bg-[#EAE5DA] text-ink/60"
                                }`}
                              >
                                {isDone ? <Check className="w-4 h-4 stroke-[2.5]" /> : s}
                              </span>
                              <span
                                className={`text-[11px] sm:text-xs font-semibold whitespace-nowrap ${
                                  isActive || isDone ? "text-ink" : "text-muted-foreground"
                                }`}
                              >
                                {ui.steps[idx]}
                              </span>
                            </button>
                            {idx < 2 && (
                              <div
                                className={`h-[2px] flex-1 mx-2 sm:mx-3 -mt-5 rounded-full transition-colors ${
                                  step > s ? "bg-ink" : "bg-[#E5DFD2]"
                                }`}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {sent ? (
                  <div className="text-center py-8 sm:py-10 space-y-6">
                    <div className="mx-auto h-16 w-16 rounded-full bg-ink text-white flex items-center justify-center shadow-md">
                      <Check className="h-7 w-7 text-primary" />
                    </div>
                    <div className="space-y-2">
                      <span className="text-[11px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        {t.contactPage.receivedBadge}
                      </span>
                      <h3 className="font-display text-3xl font-medium text-ink">
                        {t.contactPage.thankYouPrefix} {formData.name || "Traveler"}!
                      </h3>
                      <p className="text-ink/80 text-sm max-w-md mx-auto leading-relaxed">
                        <strong>{selectedTourData ? selectedTourData.name : t.common.tailorMade}</strong>
                      </p>
                    </div>

                    <div className="max-w-md mx-auto p-4 sm:p-5 rounded-2xl bg-[#F8F7F4] border border-border/70 text-left text-xs space-y-2.5">
                      <div className="flex justify-between gap-3 border-b border-border/40 pb-2">
                        <span className="text-muted-foreground">{t.contactPage.selectedTourLabel}:</span>
                        <span className="font-semibold text-ink text-right">
                          {selectedTourData ? selectedTourData.name : t.common.tailorMade}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3 border-b border-border/40 pb-2">
                        <span className="text-muted-foreground">{t.contactPage.datesLabel}:</span>
                        <span className="font-semibold text-ink">{formData.dates || ui.flexibleDate}</span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-muted-foreground">{t.contactPage.travelersLabel}:</span>
                        <span className="font-semibold text-ink">{formData.travelers}</span>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#00AA6C] hover:bg-[#008e59] text-white px-6 py-3.5 text-xs font-semibold uppercase tracking-wider transition-all shadow-xs"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>{t.contactPage.sendViaWhatsapp}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setSent(false);
                          setStep(1);
                        }}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white hover:bg-muted text-ink px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
                      >
                        {t.contactPage.sendAnother}
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {(stepError || submitError) && (
                      <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-3">
                        <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                        <div className="space-y-1">
                          <p className="font-semibold">{stepError || submitError}</p>
                          {submitError && (
                            <p>
                              <a
                                href={whatsappUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline font-bold"
                              >
                                {t.contactPage.sendViaWhatsapp}
                              </a>
                            </p>
                          )}
                        </div>
                      </div>
                    )}

                    {/* ── STEP 1: TRIP DETAILS ── */}
                    {step === 1 && (
                      <div className="space-y-5 animate-fade-in">
                        <div>
                          <h2 className="font-display text-2xl font-bold text-ink">
                            {ui.step1Title}
                          </h2>
                          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                            {ui.step1Sub}
                          </p>
                        </div>

                        {/* Categorized Destination / Tour Picker */}
                        <div className="space-y-2.5">
                          <label
                            htmlFor="tour"
                            className="block text-xs font-semibold text-ink"
                          >
                            {ui.whereLabel}
                          </label>

                          {/* Toggleable Compact Tour Category Bar */}
                          <button
                            type="button"
                            onClick={() => setShowCategoryBar((prev) => !prev)}
                            aria-expanded={showCategoryBar}
                            className={`w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition cursor-pointer ${
                              showCategoryBar || activeCategory !== "all"
                                ? "bg-[#F2EEE4] border-[#E5DEC9] text-ink"
                                : "bg-[#FAF8F4] border-[#E5DFD2] text-ink/85 hover:bg-[#F2EEE4]/70"
                            }`}
                          >
                            <span className="inline-flex items-center gap-2 min-w-0">
                              <Filter className="w-3.5 h-3.5 text-primary-deep shrink-0" />
                              <span className="truncate">
                                {activeCategory === "all"
                                  ? `${ui.allCategories} (${tours.length})`
                                  : (() => {
                                      const found = categorizedGroups.find((g) => g.rawCategory === activeCategory);
                                      return found ? `${found.label} (${found.tours.length})` : ui.allCategories;
                                    })()}
                              </span>
                            </span>
                            <ChevronDown
                              className={`w-4 h-4 text-muted-foreground transition-transform shrink-0 ${
                                showCategoryBar ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          {showCategoryBar && (
                            <div className="p-2.5 rounded-xl bg-[#F2EEE4]/80 border border-[#E5DEC9] flex flex-wrap items-center gap-1.5 animate-fade-up">
                              <button
                                type="button"
                                onClick={() => setActiveCategory("all")}
                                className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                                  activeCategory === "all"
                                    ? "bg-ink text-white border-ink"
                                    : "bg-white text-ink/80 border-[#E5DFD2] hover:bg-[#FAF8F4]"
                                }`}
                              >
                                {ui.allCategories} ({tours.length})
                              </button>
                              {categorizedGroups.map((group) => {
                                const isActive = activeCategory === group.rawCategory;
                                return (
                                  <button
                                    key={group.rawCategory}
                                    type="button"
                                    onClick={() => {
                                      setActiveCategory(group.rawCategory);
                                      if (
                                        selectedTourRaw &&
                                        normalizeBookingCategory(selectedTourRaw.category) !== group.rawCategory
                                      ) {
                                        setSelectedTour("");
                                      }
                                    }}
                                    className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                                      isActive
                                        ? "bg-primary text-ink border-primary shadow-2xs"
                                        : "bg-white text-ink/80 border-[#E5DFD2] hover:bg-[#FAF8F4]"
                                    }`}
                                  >
                                    {group.label} ({group.tours.length})
                                  </button>
                                );
                              })}
                            </div>
                          )}

                          <div className="relative">
                            <MapPin className="w-4 h-4 text-ink/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            <select
                              id="tour"
                              name="tour"
                              value={selectedTour}
                              onChange={(e) => setSelectedTour(e.target.value)}
                              className="w-full appearance-none rounded-xl border border-[#DFD9CC] bg-[#FAF8F4] pl-10 pr-10 py-3 text-sm font-medium text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 transition-all cursor-pointer"
                            >
                              <option value="">{t.contactPage.customOptionDefault}</option>
                              {visibleGroups.map((group) => (
                                <optgroup key={group.rawCategory} label={`${group.label} (${group.tours.length})`}>
                                  {group.tours.map((localized) => (
                                    <option key={localized.slug} value={localized.slug}>
                                      {localized.name} ({localized.duration} •{" "}
                                      {formatTourPriceTag(localized.slug, localized.from, formatPrice, language)})
                                    </option>
                                  ))}
                                </optgroup>
                              ))}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-muted-foreground">
                              <ChevronDown className="h-4 w-4" />
                            </div>
                          </div>
                        </div>

                        {/* Travel Dates & Number of Travelers Row */}
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="dates" className="block text-xs font-semibold text-ink mb-1.5">
                              {t.contactPage.datesLabel}
                            </label>
                            <div className="relative">
                              <Calendar className="w-4 h-4 text-ink/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <input
                                id="dates"
                                name="dates"
                                type="text"
                                value={formData.dates}
                                onChange={handleInputChange}
                                placeholder="e.g. Apr 10 – Apr 15"
                                className="w-full rounded-xl border border-[#DFD9CC] bg-[#FAF8F4] pl-10 pr-3.5 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 transition-all placeholder:text-muted-foreground/70"
                              />
                            </div>
                          </div>

                          <div>
                            <label htmlFor="travelers" className="block text-xs font-semibold text-ink mb-1.5">
                              {t.contactPage.travelersLabel}
                            </label>
                            <div className="relative">
                              <Users className="w-4 h-4 text-ink/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <select
                                id="travelers"
                                name="travelers"
                                value={formData.travelers}
                                onChange={handleInputChange}
                                className="w-full appearance-none rounded-xl border border-[#DFD9CC] bg-[#FAF8F4] pl-10 pr-9 py-3 text-sm font-medium text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 transition-all cursor-pointer"
                              >
                                {ui.travelerOptions.map((opt) => (
                                  <option key={opt} value={opt}>
                                    {opt}
                                  </option>
                                ))}
                              </select>
                              <ChevronDown className="h-4 w-4 text-muted-foreground absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                          </div>
                        </div>

                        {/* Optional Message */}
                        <div>
                          <label htmlFor="notes" className="block text-xs font-semibold text-ink mb-1.5">
                            {t.contactPage.notesLabel}
                          </label>
                          <textarea
                            id="notes"
                            name="notes"
                            rows={3}
                            value={formData.notes}
                            onChange={handleInputChange}
                            placeholder={t.contactPage.notesPlaceholder}
                            className="w-full rounded-xl border border-[#DFD9CC] bg-[#FAF8F4] px-3.5 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 transition-all placeholder:text-muted-foreground/70"
                          />
                        </div>

                        {/* Live YOUR TRIP Preview Card */}
                        {yourTripPreviewCard}

                        {/* 3-Column Trust Strip */}
                        {trustBar}

                        <button
                          type="button"
                          onClick={handleNextStep}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-ink/90 text-white px-7 py-4 text-sm font-semibold tracking-wide transition-all shadow-sm hover:-translate-y-0.5 cursor-pointer"
                        >
                          <span>{ui.continueBtn}</span>
                          <ArrowRight className="h-4 w-4 text-primary shrink-0" />
                        </button>
                      </div>
                    )}

                    {/* ── STEP 2: YOUR INFO ── */}
                    {step === 2 && (
                      <div className="space-y-5 animate-fade-in">
                        <div>
                          <h2 className="font-display text-2xl font-bold text-ink">
                            {ui.step2Title}
                          </h2>
                          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                            {ui.step2Sub}
                          </p>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label htmlFor="name" className="block text-xs font-semibold text-ink mb-1.5">
                              {t.contactPage.nameLabel}
                            </label>
                            <input
                              id="name"
                              name="name"
                              type="text"
                              required
                              value={formData.name}
                              onChange={handleInputChange}
                              placeholder="e.g. Sarah Jenkins"
                              className="w-full rounded-xl border border-[#DFD9CC] bg-[#FAF8F4] px-3.5 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 transition-all placeholder:text-muted-foreground/70"
                            />
                          </div>

                          <div>
                            <label htmlFor="email" className="block text-xs font-semibold text-ink mb-1.5">
                              {t.contactPage.emailLabel}
                            </label>
                            <input
                              id="email"
                              name="email"
                              type="email"
                              required
                              value={formData.email}
                              onChange={handleInputChange}
                              placeholder="name@example.com"
                              className="w-full rounded-xl border border-[#DFD9CC] bg-[#FAF8F4] px-3.5 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/35 transition-all placeholder:text-muted-foreground/70"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="phone" className="block text-xs font-semibold text-ink mb-1.5">
                            {t.contactPage.phoneLabel}
                          </label>
                          <PhoneCountryInput
                            id="phone"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={(nextPhone) => {
                              setStepError(null);
                              setFormData((prev) => ({ ...prev, phone: nextPhone }));
                            }}
                            language={language}
                            variant="contact"
                          />
                        </div>

                        {yourTripPreviewCard}
                        {trustBar}

                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DFD9CC] bg-[#FAF8F4] hover:bg-[#EFECE3] text-ink px-5 py-4 text-xs sm:text-sm font-semibold transition cursor-pointer"
                          >
                            <ArrowLeft className="h-4 w-4" />
                            <span>{ui.backBtn}</span>
                          </button>

                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-ink/90 text-white px-7 py-4 text-sm font-semibold tracking-wide transition-all shadow-sm hover:-translate-y-0.5 cursor-pointer"
                          >
                            <span>{ui.continueBtn}</span>
                            <ArrowRight className="h-4 w-4 text-primary shrink-0" />
                          </button>
                        </div>
                      </div>
                    )}

                    {/* ── STEP 3: CONFIRM & SUBMIT ── */}
                    {step === 3 && (
                      <div className="space-y-5 animate-fade-in">
                        <div>
                          <h2 className="font-display text-2xl font-bold text-ink">
                            {ui.step3Title}
                          </h2>
                          <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                            {ui.step3Sub}
                          </p>
                        </div>

                        {yourTripPreviewCard}

                        <div className="rounded-2xl bg-[#FAF8F4] border border-[#E5DEC9] p-4 text-xs space-y-2.5">
                          <div className="flex justify-between gap-3 border-b border-[#EAE4D7] pb-2">
                            <span className="text-muted-foreground">{t.contactPage.nameLabel}</span>
                            <span className="font-semibold text-ink">{formData.name}</span>
                          </div>
                          <div className="flex justify-between gap-3 border-b border-[#EAE4D7] pb-2">
                            <span className="text-muted-foreground">{t.contactPage.emailLabel}</span>
                            <span className="font-semibold text-ink break-all">{formData.email}</span>
                          </div>
                          <div className="flex justify-between gap-3">
                            <span className="text-muted-foreground">{t.contactPage.phoneLabel}</span>
                            <span className="font-semibold text-ink" dir="ltr">{formData.phone}</span>
                          </div>
                          {formData.notes.trim() && (
                            <div className="pt-2 border-t border-[#EAE4D7]">
                              <span className="text-muted-foreground block mb-0.5">{t.contactPage.notesLabel}</span>
                              <p className="text-ink font-normal leading-relaxed">{formData.notes}</p>
                            </div>
                          )}
                        </div>

                        <div className="text-center">
                          <span className="inline-block text-[11px] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full">
                            {ui.noPaymentNote}
                          </span>
                        </div>

                        {trustBar}

                        <div className="space-y-2.5">
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => setStep(2)}
                              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DFD9CC] bg-[#FAF8F4] hover:bg-[#EFECE3] text-ink px-5 py-4 text-xs sm:text-sm font-semibold transition cursor-pointer"
                            >
                              <ArrowLeft className="h-4 w-4" />
                              <span>{ui.backBtn}</span>
                            </button>

                            <button
                              type="submit"
                              disabled={isSubmitting}
                              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-ink/90 disabled:opacity-60 text-white px-7 py-4 text-sm font-semibold tracking-wide transition-all shadow-sm hover:-translate-y-0.5 cursor-pointer"
                            >
                              {isSubmitting ? (
                                <>
                                  <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                                  <span>{t.contactPage.submittingBtn}</span>
                                </>
                              ) : (
                                <>
                                  <span>{ui.requestTripBtn}</span>
                                  <ArrowRight className="h-4 w-4 text-primary shrink-0" />
                                </>
                              )}
                            </button>
                          </div>

                          <a
                            href={whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00AA6C] hover:bg-[#008e59] text-white px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-2xs"
                          >
                            <MessageCircle className="h-4 w-4 shrink-0" />
                            <span>{t.contactPage.whatsappBtn}</span>
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                )}
            </form>
          </div>

          {/* ──────────────── DIRECT CONCIERGE & TRUST STRIP BELOW ──────────────── */}
          <div className="space-y-6 pt-4 border-t border-[#E7E1D4]">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-foreground/80 bg-[#F2EEE4] px-3.5 py-1.5 rounded-full inline-block border border-[#E5DEC9]">
                {t.contactPage.getInTouch}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink leading-tight tracking-tight">
                {t.contactPage.heading}
              </h2>
              <p className="text-sm sm:text-base text-ink/75 font-light leading-relaxed">
                {t.contactPage.body}
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              {/* WhatsApp & Phone Card */}
              <div className="p-5 rounded-2xl bg-white border border-[#E7E1D4] shadow-2xs flex flex-col justify-between gap-4">
                <div className="flex items-start gap-3.5">
                  <span className="h-10 w-10 rounded-xl bg-ink text-white flex items-center justify-center shrink-0">
                    <Phone className="h-4 w-4 text-primary" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-ink text-sm">{t.contactPage.phoneTitle}</div>
                    <a
                      href={CONTACT_PHONE_TEL}
                      dir="ltr"
                      className="text-sm sm:text-base font-bold text-ink hover:text-primary-deep transition-colors block mt-0.5"
                    >
                      {CONTACT_PHONE_DISPLAY}
                    </a>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {t.contactPage.phoneAvailability} • {ui.fastReplyTag}
                    </div>
                  </div>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#00AA6C] hover:bg-[#008e59] text-white px-4 py-2.5 text-xs font-bold tracking-wide transition shadow-2xs"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{ui.openWhatsappCta}</span>
                </a>
              </div>

              {/* Email Card */}
              <div className="p-5 rounded-2xl bg-white border border-[#E7E1D4] shadow-2xs flex items-start gap-3.5">
                <span className="h-10 w-10 rounded-xl bg-[#FAF8F4] border border-[#E5DEC9] text-ink flex items-center justify-center shrink-0">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-semibold text-ink text-sm">{t.contactPage.emailTitle}</div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-primary-deep transition-colors break-all mt-1 inline-block"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              {/* Marrakech Office Card */}
              <div className="p-5 rounded-2xl bg-white border border-[#E7E1D4] shadow-2xs flex items-start gap-3.5">
                <span className="h-10 w-10 rounded-xl bg-[#FAF8F4] border border-[#E5DEC9] text-ink flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-ink text-sm">{t.contactPage.officeTitle}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-1">
                    14 Derb Sidi Bouloukat, Marrakech 40000, Morocco
                  </div>
                </div>
              </div>
            </div>

            {/* Dark Trust & AI Trip Architect Banner */}
            <div className="p-6 sm:p-7 rounded-2xl bg-ink text-white flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  <ShieldCheck className="h-4 w-4 shrink-0" />
                  <span>{ui.promiseTitle}</span>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-white/85 font-light">
                  {ui.promises.map((item) => (
                    <span key={item} className="inline-flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>

              <Link
                to="/build-your-trip"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary/90 text-ink px-6 py-3.5 text-xs font-bold whitespace-nowrap transition shrink-0"
              >
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>{t.contactPage.aiLink}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

        </div>
      </section>
    </PageShell>
  );
}
