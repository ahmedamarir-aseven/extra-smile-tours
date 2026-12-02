import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PageHeader, PageShell } from "@/components/PageShell";
import { PhoneCountryInput } from "@/components/PhoneCountryInput";

import desertImg from "@/assets/desert.jpg";

const CONTACT_HERO_BG = desertImg;
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL, buildWhatsAppUrl } from "@/data/contactInfo";
import { tours } from "@/data/tours";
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
    headerBadge: string;
    formEyebrow: string;
    formTitle: string;
    noPaymentNote: string;
    openWhatsappCta: string;
    fastReplyTag: string;
    promiseTitle: string;
    promises: string[];
    fromPrefix: string;
    clearSelection: string;
    allCategories: string;
  }
> = {
  EN: {
    headerBadge: "Replies within 2 hours",
    formEyebrow: "Direct Reservation",
    formTitle: "Send your booking request",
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
  },
  FR: {
    headerBadge: "Réponse sous 2 heures",
    formEyebrow: "Réservation Directe",
    formTitle: "Envoyer votre demande",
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
  },
  ES: {
    headerBadge: "Respuesta en menos de 2h",
    formEyebrow: "Reserva Directa",
    formTitle: "Envía tu solicitud",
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
  },
  AR: {
    headerBadge: "الرد خلال ساعتين",
    formEyebrow: "حجز مباشر",
    formTitle: "أرسل طلب الحجز الخاص بك",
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
  },
};

function ContactPage() {
  const { t, language } = useTranslation();
  const ui = extraCopy[language] || extraCopy.EN;
  const search = Route.useSearch();
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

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
    travelers: "2 Travelers",
    notes: "",
  });

  const selectedTourRaw = tours.find((item) => item.slug === selectedTour);
  const selectedTourData = selectedTourRaw ? localizeTour(selectedTourRaw, language) : undefined;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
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

  return (
    <PageShell>
      <PageHeader
        eyebrow={t.contactPage.eyebrow}
        title={t.contactPage.title}
        subtitle={t.contactPage.subtitle}
        backgroundImage={CONTACT_HERO_BG}
        badge={
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/35 text-emerald-100 text-xs font-semibold">
            <Clock className="w-3.5 h-3.5 text-emerald-300" />
            <span>{ui.headerBadge}</span>
          </span>
        }
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-14 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* ──────────────── Left Rail: Concierge Info & Trust Promises ──────────────── */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-foreground/80 bg-[#F4F1EA] px-3.5 py-1.5 rounded-full inline-block border border-border/50">
                {t.contactPage.getInTouch}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium text-ink leading-tight tracking-tight">
                {t.contactPage.heading}
              </h2>
              <p className="text-sm sm:text-base text-ink/75 font-light leading-relaxed">
                {t.contactPage.body}
              </p>
            </div>

            {/* Direct Contact Channels */}
            <div className="space-y-3.5">
              {/* WhatsApp & Phone Card */}
              <div className="p-5 rounded-2xl bg-[#F8F7F4] border border-border/60 shadow-2xs space-y-3">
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
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F7F4] border border-border/60 shadow-2xs flex items-start gap-3.5">
                <span className="h-10 w-10 rounded-xl bg-white border border-border/70 text-ink flex items-center justify-center shrink-0">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-semibold text-ink text-sm">{t.contactPage.emailTitle}</div>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-xs sm:text-sm text-muted-foreground hover:text-primary-deep transition-colors break-all mt-0.5 inline-block"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </div>
              </div>

              {/* Marrakech Office Card */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#F8F7F4] border border-border/60 shadow-2xs flex items-start gap-3.5">
                <span className="h-10 w-10 rounded-xl bg-white border border-border/70 text-ink flex items-center justify-center shrink-0">
                  <MapPin className="h-4 w-4" />
                </span>
                <div>
                  <div className="font-semibold text-ink text-sm">{t.contactPage.officeTitle}</div>
                  <div className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                    14 Derb Sidi Bouloukat, Marrakech 40000, Morocco
                  </div>
                </div>
              </div>
            </div>

            {/* Dark Trust & Assurance Card */}
            <div className="p-6 rounded-2xl bg-ink text-white space-y-4 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-saffron">
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>{ui.promiseTitle}</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-white/85 font-light">
                {ui.promises.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-3 border-t border-white/15 flex items-center justify-between gap-2 text-xs">
                <span className="text-white/70 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-saffron shrink-0" />
                  <span>{t.contactPage.aiTitle}</span>
                </span>
                <Link
                  to="/build-your-trip"
                  className="inline-flex items-center gap-1 font-semibold text-saffron hover:underline shrink-0"
                >
                  <span>{t.contactPage.aiLink}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* ──────────────── Right Column: Streamlined Booking / Contact Form ──────────────── */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleFormSubmit}
              className="bg-white border border-border/70 rounded-[2rem] p-6 sm:p-8 lg:p-10 shadow-soft space-y-6"
            >
              {/* Form Header Strip */}
              {!sent && (
                <div className="pb-5 border-b border-border/50 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary-deep">
                      {ui.formEyebrow}
                    </span>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-ink mt-1">
                      {ui.formTitle}
                    </h3>
                  </div>
                  <span className="text-[11px] font-medium text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-3 py-1 rounded-full self-start sm:self-auto">
                    {ui.noPaymentNote}
                  </span>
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

                  {/* Confirmation Receipt */}
                  <div className="max-w-md mx-auto p-4 sm:p-5 rounded-2xl bg-[#F8F7F4] border border-border/70 text-left text-xs space-y-2.5">
                    <div className="flex justify-between gap-3 border-b border-border/40 pb-2">
                      <span className="text-muted-foreground">{t.contactPage.selectedTourLabel}:</span>
                      <span className="font-semibold text-ink text-right">
                        {selectedTourData ? selectedTourData.name : t.common.tailorMade}
                      </span>
                    </div>
                    <div className="flex justify-between gap-3 border-b border-border/40 pb-2">
                      <span className="text-muted-foreground">{t.contactPage.datesLabel}:</span>
                      <span className="font-semibold text-ink">{formData.dates || "Flexible"}</span>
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
                      onClick={() => setSent(false)}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-border bg-white hover:bg-muted text-ink px-5 py-3.5 text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
                    >
                      {t.contactPage.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {submitError && (
                    <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-3">
                      <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="font-semibold">{submitError}</p>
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
                      </div>
                    </div>
                  )}

                  {/* 1. Categorized Tour Selector */}
                  <div className="space-y-2.5">
                    <label
                      htmlFor="tour"
                      className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold"
                    >
                      {t.contactPage.selectedTourLabel}
                    </label>

                    {/* Category filter pills */}
                    <div className="flex flex-wrap items-center gap-1.5 pb-1">
                      <button
                        type="button"
                        onClick={() => setActiveCategory("all")}
                        className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                          activeCategory === "all"
                            ? "bg-ink text-white border-ink"
                            : "bg-[#FAF8F5] text-ink/80 border-border/70 hover:bg-muted"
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
                            className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition cursor-pointer ${
                              isActive
                                ? "bg-primary text-primary-foreground border-primary shadow-2xs"
                                : "bg-[#FAF8F5] text-ink/80 border-border/70 hover:bg-muted"
                            }`}
                          >
                            {group.label} ({group.tours.length})
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative">
                      <select
                        id="tour"
                        name="tour"
                        value={selectedTour}
                        onChange={(e) => setSelectedTour(e.target.value)}
                        className="w-full appearance-none rounded-2xl border border-border/80 bg-[#FAF8F5] px-4 py-3.5 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all pr-11 cursor-pointer"
                      >
                        <option value="">{t.contactPage.customOptionDefault}</option>
                        {visibleGroups.map((group) => (
                          <optgroup key={group.rawCategory} label={`${group.label} (${group.tours.length})`}>
                            {group.tours.map((localized) => (
                              <option key={localized.slug} value={localized.slug}>
                                {localized.name} ({localized.duration} • {localized.from})
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-muted-foreground">
                        <ChevronDown className="h-4 w-4" />
                      </div>
                    </div>

                    {selectedTourData && (
                      <div className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#FAF8F5] border border-border/60 mt-2">
                        <img
                          src={selectedTourData.image}
                          alt={selectedTourData.name}
                          className="h-14 w-20 rounded-xl object-cover shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold text-ink truncate">
                            {selectedTourData.name}
                          </div>
                          <div className="text-xs text-muted-foreground flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-0.5">
                            <span className="text-primary-deep font-semibold">
                              {selectedTourData.duration}
                            </span>
                            <span>•</span>
                            <span>
                              {ui.fromPrefix} {selectedTourData.from}
                            </span>
                            <span>•</span>
                            <span>{t.common.privateTransport}</span>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedTour("")}
                          className="text-[11px] font-semibold text-muted-foreground hover:text-ink underline shrink-0 cursor-pointer"
                        >
                          {ui.clearSelection}
                        </button>
                      </div>
                    )}
                  </div>

                  {/* 2. Traveler Information */}
                  <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1.5"
                      >
                        {t.contactPage.nameLabel}
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Marco Rossi"
                        className="w-full rounded-2xl border border-border/80 bg-[#FAF8F5] px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-muted-foreground/70"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1.5"
                      >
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
                        className="w-full rounded-2xl border border-border/80 bg-[#FAF8F5] px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-muted-foreground/70"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1.5"
                      >
                        {t.contactPage.phoneLabel}
                      </label>
                      <PhoneCountryInput
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={(nextPhone) => setFormData((prev) => ({ ...prev, phone: nextPhone }))}
                        language={language}
                        variant="contact"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="dates"
                        className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1.5"
                      >
                        {t.contactPage.datesLabel}
                      </label>
                      <input
                        id="dates"
                        name="dates"
                        type="text"
                        required
                        value={formData.dates}
                        onChange={handleInputChange}
                        placeholder="15/10/2026"
                        className="w-full rounded-2xl border border-border/80 bg-[#FAF8F5] px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-muted-foreground/70"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="travelers"
                      className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1.5"
                    >
                      {t.contactPage.travelersLabel}
                    </label>
                    <input
                      id="travelers"
                      name="travelers"
                      type="text"
                      value={formData.travelers}
                      onChange={handleInputChange}
                      placeholder="2 Adults"
                      className="w-full rounded-2xl border border-border/80 bg-[#FAF8F5] px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-muted-foreground/70"
                    />
                  </div>

                  {/* 3. Notes & Pickup Details */}
                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1.5"
                    >
                      {t.contactPage.notesLabel}
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={4}
                      value={formData.notes}
                      onChange={handleInputChange}
                      placeholder={t.contactPage.notesPlaceholder}
                      className="w-full rounded-2xl border border-border/80 bg-[#FAF8F5] px-4 py-3 text-sm text-ink focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all placeholder:text-muted-foreground/70"
                    />
                  </div>

                  {/* 4. Actions */}
                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="sm:flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-ink/90 disabled:opacity-60 text-white px-7 py-4 text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-sm hover:-translate-y-0.5 cursor-pointer"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                          <span>{t.contactPage.submittingBtn}</span>
                        </>
                      ) : (
                        <>
                          <span>{t.contactPage.submitBtn}</span>
                          <ArrowUpRight className="h-4 w-4 shrink-0" />
                        </>
                      )}
                    </button>

                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00AA6C] hover:bg-[#008e59] text-white px-6 py-4 text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-sm hover:-translate-y-0.5 cursor-pointer"
                    >
                      <MessageCircle className="h-4 w-4 shrink-0" />
                      <span>{t.contactPage.whatsappBtn}</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
