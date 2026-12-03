import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, useRef, useMemo } from "react";
import { scrollToElementTop } from "@/lib/scroll";
import {
  Sparkles,
  MapPin,
  Users,
  Calendar,
  Compass,
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCircle2,
  Mountain,
  Utensils,
  Landmark,
  ShoppingBag,
  Building2,
  Moon,
  Palette,
  Flame,
  Send,
  MessageCircle,
  X,
  ChevronRight,
  ChevronLeft,
  Plus,
  Minus,
  Car,
  ShieldCheck,
  RotateCcw,
  User,
  Loader2,
  Lock,
  Camera,
  Sparkle,
  Route as RouteIcon,
  BedDouble,
  Wallet,
  Heart,
  HeartHandshake,
  Zap,
  Headphones,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { PhoneCountryInput } from "@/components/PhoneCountryInput";
import { PrintItineraryButton } from "@/components/PrintItineraryButton";
import { AITravelConciergeChat } from "@/components/AITravelConciergeChat";
import { TripRouteMap } from "@/components/TripRouteMap";
import { CONTACT_WA_BASE_URL } from "@/data/contactInfo";
import { tours, type Tour } from "@/data/tours";
import { tripBuilderTranslations } from "@/data/tripBuilderI18n";
import { verifiedTripAdvisorReviews } from "@/data/tripadvisorReviews";
import { useTranslation } from "@/services/i18n";
import { useCurrency } from "@/services/currency";
import { localizeTour } from "@/services/tourLocalization";
import {
  generateAITripItinerary,
  parseTourDays,
  type TripPreferences,
  type GeneratedItinerary,
} from "@/services/aiTripPlanner";
import {
  BUILDER_DESTINATIONS,
  getLocalizedStopInfo,
  getExperiencesForStops,
  optimizeStopSequence,
  buildInteractiveItinerary,
  getQuickWizardStopDefaults,
  type RegionFilterKey,
  type ExpCategoryKey,
  type AccomTierKey,
  type PaceKey,
  type TravelStyleKey,
  type FinishModeKey,
} from "@/services/tripPlannerBuilder";
import { submitTourReservation } from "@/services/web3forms";

export const Route = createFileRoute("/build-your-trip")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://extrasmiletravel.com/build-your-trip" }],
    meta: [
      { title: "Tailored Morocco Trip Builder — Design Your Custom Route" },
      {
        name: "description",
        content:
          "Design your bespoke Moroccan adventure in 3 quick steps or build every stop interactively on our live Morocco route map with driving times and real tour matching.",
      },
    ],
  }),
  component: BuildTripPage,
});

interface InterestItem {
  id: string;
  labels: Record<"EN" | "FR" | "ES" | "AR", string>;
  icon: typeof Landmark;
}

const availableInterests: InterestItem[] = [
  {
    id: "history",
    icon: Landmark,
    labels: { EN: "History & Heritage", FR: "Histoire & Médinas", ES: "Historia y Medinas", AR: "التاريخ والتراث" },
  },
  {
    id: "food",
    icon: Utensils,
    labels: { EN: "Food & Cooking", FR: "Gastronomie", ES: "Gastronomía", AR: "المطبخ المغربي" },
  },
  {
    id: "nature",
    icon: Mountain,
    labels: { EN: "Atlas & Nature", FR: "Atlas & Nature", ES: "Atlas y Naturaleza", AR: "الأطلس والطبيعة" },
  },
  {
    id: "adventure",
    icon: Flame,
    labels: { EN: "Sahara & Adventure", FR: "Sahara & Aventure", ES: "Sahara y Aventura", AR: "الصحراء والمغامرة" },
  },
  {
    id: "photography",
    icon: Camera,
    labels: { EN: "Photography", FR: "Photographie", ES: "Fotografía", AR: "التصوير الفوتوغرافي" },
  },
  {
    id: "architecture",
    icon: Building2,
    labels: { EN: "Architecture & Riads", FR: "Architecture & Riads", ES: "Arquitectura y Riads", AR: "العمارة والرياضات" },
  },
  {
    id: "nightlife",
    icon: Moon,
    labels: { EN: "Sunset & Rooftops", FR: "Soirées & Terrasses", ES: "Atardeceres y Terrazas", AR: "أمسيات وغروب" },
  },
  {
    id: "shopping",
    icon: ShoppingBag,
    labels: { EN: "Artisan Souks", FR: "Souks & Artisanat", ES: "Zocos y Artesanía", AR: "الأسواق الحرفية" },
  },
  {
    id: "crafts",
    icon: Palette,
    labels: { EN: "Hammam & Crafts", FR: "Hammam & Savoir-faire", ES: "Hammam y Artesanía", AR: "الحمام والاسترخاء" },
  },
];

const QUICK_REGIONS = [
  { id: "Marrakech", label: { EN: "Marrakech & All-Round", FR: "Marrakech & Circuit", ES: "Marrakech y Ruta", AR: "مراكش وجولة عامة" } },
  { id: "Grand Morocco", label: { EN: "Grand Morocco (South → North)", FR: "Grand Maroc (Sud → Nord)", ES: "Gran Marruecos (Sur → Norte)", AR: "المغرب الكبير (جنوب ← شمال)" } },
  { id: "Merzouga", label: { EN: "Sahara Desert (Merzouga)", FR: "Désert du Sahara", ES: "Desierto del Sahara", AR: "صحراء مرزوكة" } },
  { id: "High Atlas", label: { EN: "High Atlas Mountains", FR: "Haut Atlas & Imlil", ES: "Alto Atlas e Imlil", AR: "جبال الأطلس الكبير" } },
  { id: "Fes", label: { EN: "Fes & Imperial Cities", FR: "Fès & Villes Impériales", ES: "Fez y Ciudades Imperiales", AR: "فاس والمدن العتيقة" } },
  { id: "Chefchaouen", label: { EN: "Chefchaouen Blue Pearl", FR: "Chefchaouen Perle Bleue", ES: "Chefchaouen Perla Azul", AR: "شفشاون الزرقاء" } },
  { id: "Essaouira", label: { EN: "Essaouira Atlantic Coast", FR: "Côte d'Essaouira", ES: "Costa de Essaouira", AR: "ساحل الصويرة" } },
] as const;

type TravelerTypeKey = "solo" | "couple" | "friends" | "family";
type QuickDurationChoice = 1 | 2 | 3 | 4 | 5 | "custom";
type PlannerTabKey = 1 | 2 | 3 | 4 | 5;

function BuildTripPage() {
  const { language } = useTranslation();
  const { formatPrice } = useCurrency();
  const copy = tripBuilderTranslations[language];

  // Top mode & refs for clean scroll-to-top discipline
  const [topMode, setTopMode] = useState<"wizard" | "chat">("wizard");
  const quickDeckRef = useRef<HTMLElement>(null);
  const plannerSectionRef = useRef<HTMLElement>(null);
  const bookingModalRef = useRef<HTMLDivElement>(null);

  const scrollToRefTop = (ref: React.RefObject<HTMLElement | null>) => {
    scrollToElementTop(ref.current, 88);
  };

  /* ──────────────── PART 1: QUICK 3-STEP WIZARD STATE ──────────────── */
  const [quickStep, setQuickStep] = useState<1 | 2 | 3 | 4>(1); // 4 = results
  const [durationChoice, setDurationChoice] = useState<QuickDurationChoice>("custom");
  const [quickDays, setQuickDays] = useState<number>(7);
  const [quickRegion, setQuickRegion] = useState<string>("Marrakech");
  const [travelerType, setTravelerType] = useState<TravelerTypeKey>("couple");
  const [quickInterests, setQuickInterests] = useState<string[]>(["history", "food", "nature"]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedItinerary, setGeneratedItinerary] = useState<GeneratedItinerary | null>(null);

  const quickTravelersCount =
    travelerType === "solo" ? 1 : travelerType === "couple" ? 2 : 4;

  /* ──────────────── PART 2: CUSTOM 5-TAB MAP BUILDER STATE ──────────────── */
  const [plannerTab, setPlannerTab] = useState<PlannerTabKey>(1);
  const [regionFilter, setRegionFilter] = useState<RegionFilterKey>("all");
  const [expFilter, setExpFilter] = useState<ExpCategoryKey>("all");
  const [selectedStopIds, setSelectedStopIds] = useState<string[]>([
    "marrakech",
    "aitbenhaddou",
    "dades",
    "merzouga",
    "fes",
  ]);
  const [customDays, setCustomDays] = useState<number>(7);
  const [customHasEditedDays, setCustomHasEditedDays] = useState(false);
  const [customDate, setCustomDate] = useState<string>("");
  const [customTravelers, setCustomTravelers] = useState<number>(2);
  const [travelStyle, setTravelStyle] = useState<TravelStyleKey>("private");
  const [customPace, setCustomPace] = useState<PaceKey>("balanced");
  const [accomTier, setAccomTier] = useState<AccomTierKey>("riad");
  const [finishMode, setFinishMode] = useState<FinishModeKey>("round_trip");
  const [selectedExpSlugs, setSelectedExpSlugs] = useState<string[]>([
    "marrakech-walking",
    "telouet-aitbenhaddou",
    "fez-city-tour",
  ]);
  const [expDayAssignments, setExpDayAssignments] = useState<Record<string, number>>({});
  const [addingActivityDay, setAddingActivityDay] = useState<number | null>(null);

  /* ──────────────── SHARED BOOKING / INQUIRY STATE ──────────────── */
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestDate, setGuestDate] = useState("");
  const [guestNotes, setGuestNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const hasMountedQuickRef = useRef(false);
  const hasMountedPlannerRef = useRef(false);

  /* ──────────────── COMPUTED INTERACTIVE ITINERARY (#planner) ──────────────── */
  const availableExperiences = useMemo(
    () => getExperiencesForStops(selectedStopIds, language),
    [selectedStopIds, language]
  );

  const filteredExperiences = useMemo(() => {
    if (expFilter === "all") return availableExperiences;
    return availableExperiences.filter((e) => e.expCategory === expFilter);
  }, [availableExperiences, expFilter]);

  const customItinerary = useMemo(
    () =>
      buildInteractiveItinerary({
        stopIds: selectedStopIds,
        days: customDays,
        travelers: customTravelers,
        travelStyle,
        pace: customPace,
        accomTier,
        finishMode,
        selectedExpSlugs,
        expDayAssignments,
        language,
      }),
    [
      selectedStopIds,
      customDays,
      customTravelers,
      travelStyle,
      customPace,
      accomTier,
      finishMode,
      selectedExpSlugs,
      expDayAssignments,
      language,
    ]
  );

  const goQuickStep = (next: 1 | 2 | 3 | 4) => {
    setQuickStep(next);
  };

  const switchPlannerTab = (tab: PlannerTabKey) => {
    setPlannerTab(tab);
  };

  useEffect(() => {
    if (!hasMountedQuickRef.current) {
      hasMountedQuickRef.current = true;
      return;
    }
    if (quickStep === 4) {
      scrollToRefTop(quickDeckRef);
    } else {
      scrollToRefTop(quickDeckRef);
    }
  }, [quickStep]);

  useEffect(() => {
    if (!hasMountedPlannerRef.current) {
      hasMountedPlannerRef.current = true;
      return;
    }
    scrollToRefTop(plannerSectionRef);
  }, [plannerTab]);

  useEffect(() => {
    if (showBookingModal && bookingModalRef.current) {
      bookingModalRef.current.scrollTo({ top: 0, behavior: "smooth" });
    } else if (plannerTab === 5 && (submitSuccess || submitError)) {
      scrollToRefTop(plannerSectionRef);
    }
  }, [submitSuccess, submitError, showBookingModal, plannerTab]);

  const handleSelectQuickDuration = (choice: QuickDurationChoice) => {
    setDurationChoice(choice);
    if (choice !== "custom") {
      setQuickDays(choice);
      if (!customHasEditedDays) setCustomDays(choice);
      goQuickStep(2);
    }
  };

  const handleSelectTravelerType = (type: TravelerTypeKey) => {
    setTravelerType(type);
    const nextCount = type === "solo" ? 1 : type === "couple" ? 2 : 4;
    if (!customHasEditedDays) setCustomTravelers(nextCount);
    goQuickStep(3);
  };

  const toggleQuickInterest = (id: string) => {
    setQuickInterests((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
    );
  };

  const handleCreateQuickItinerary = async () => {
    setIsGenerating(true);
    goQuickStep(4);

    const prefs: TripPreferences = {
      destination: quickRegion,
      travelers: quickTravelersCount,
      travelerType,
      days: quickDays,
      language,
      interests: quickInterests,
      travelPace: travelerType === "family" || travelerType === "couple" ? "balanced" : "active",
    };

    try {
      const result = await generateAITripItinerary(prefs);
      setGeneratedItinerary(result);
      if (!customHasEditedDays) {
        setCustomDays(quickDays);
        setCustomTravelers(quickTravelersCount);
      }
      scrollToRefTop(quickDeckRef);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCustomizeQuickInPlanner = () => {
    const stopDefaults =
      generatedItinerary?.tripDestinationIds && generatedItinerary.tripDestinationIds.length > 0
        ? generatedItinerary.tripDestinationIds
        : getQuickWizardStopDefaults(quickRegion, quickDays);

    setSelectedStopIds(stopDefaults);
    setCustomDays(quickDays);
    setCustomTravelers(quickTravelersCount);
    setCustomHasEditedDays(true);

    // Pick single-day activity slugs generated in quick itinerary
    const seededSlugs: string[] = [];
    generatedItinerary?.dailySchedule.forEach((d) => {
      (d.matchedTourSlugs || []).forEach((s) => {
        if (!seededSlugs.includes(s)) seededSlugs.push(s);
      });
    });
    if (seededSlugs.length > 0) {
      setSelectedExpSlugs(seededSlugs);
    }

    setPlannerTab(4);
    scrollToRefTop(plannerSectionRef);
  };

  /* ──────────────── CUSTOM BUILDER MUTATION HELPERS ──────────────── */
  const toggleStop = (stopId: string) => {
    setSelectedStopIds((prev) =>
      prev.includes(stopId) ? prev.filter((x) => x !== stopId) : [...prev, stopId]
    );
  };

  const moveStop = (index: number, delta: -1 | 1) => {
    setSelectedStopIds((prev) => {
      const target = index + delta;
      if (target < 0 || target >= prev.length) return prev;
      const copyArr = [...prev];
      const [item] = copyArr.splice(index, 1);
      copyArr.splice(target, 0, item);
      return copyArr;
    });
  };

  const toggleExperience = (slug: string, specificDay?: number) => {
    setSelectedExpSlugs((prev) => {
      const exists = prev.includes(slug);
      if (exists && !specificDay) {
        return prev.filter((s) => s !== slug);
      }
      if (!exists) return [...prev, slug];
      return prev;
    });
    if (specificDay) {
      setExpDayAssignments((prev) => ({ ...prev, [slug]: specificDay }));
    }
  };

  const resetCustomPlanner = () => {
    setSelectedStopIds(["marrakech", "aitbenhaddou", "merzouga", "fes"]);
    setCustomDays(7);
    setCustomTravelers(2);
    setTravelStyle("private");
    setCustomPace("balanced");
    setAccomTier("riad");
    setFinishMode("round_trip");
    setSelectedExpSlugs(["marrakech-walking", "telouet-aitbenhaddou", "fez-city-tour"]);
    setExpDayAssignments({});
    setCustomHasEditedDays(false);
    switchPlannerTab(1);
  };

  /* ──────────────── INQUIRY SUBMISSION & WHATSAPP BUILDER ──────────────── */
  const buildInquirySummary = (source: "quick" | "custom") => {
    if (source === "quick" && generatedItinerary) {
      const daysText = generatedItinerary.dailySchedule
        .map((d) => `Day ${d.day} (${d.location}): ${d.title} — Overnight: ${d.overnight}`)
        .join("\n");
      return `Quick Itinerary (${generatedItinerary.daysCount} Days, ${generatedItinerary.travelersCount} Guests, Style: ${travelerType})\n\n${daysText}`;
    }

    const stopNames = selectedStopIds
      .map((id) => getLocalizedStopInfo(id, language)?.name || id)
      .join(" → ");
    const daysText = customItinerary.dayNodes
      .map((d) => {
        const acts = d.assignedExperiences.map((e) => e.tour.name).join(", ");
        return `Day ${d.day} (${d.stopName}${acts ? ` — ${acts}` : ""})`;
      })
      .join("\n");
    return `Custom Map Route (${customDays} Days, ${customTravelers} Travelers, Style: ${travelStyle}, Accommodation: ${accomTier})\nRoute: ${stopNames}\nEst. Total: €${customItinerary.costs.totalEur}\n\n${daysText}`;
  };

  const handleInquirySubmit = async (e: React.FormEvent, source: "quick" | "custom") => {
    e.preventDefault();
    if (!guestName.trim() || !guestEmail.trim() || !guestPhone.trim()) {
      setSubmitError("Please fill in your name, email, and WhatsApp/phone number.");
      return;
    }

    setIsSubmitting(true);
    setSubmitError("");
    const activeDays = source === "quick" ? quickDays : customDays;
    const activeTravelers = source === "quick" ? quickTravelersCount : customTravelers;

    const response = await submitTourReservation({
      tourName:
        source === "quick"
          ? `Tailored ${activeDays}-Day Morocco Trip (${quickRegion})`
          : `Custom Map Route (${activeDays} Days, ${selectedStopIds.length} Stops)`,
      tourCategory: "Custom Trip Builder",
      tourDuration: `${activeDays} Days`,
      basePrice:
        source === "custom"
          ? `${formatPrice(`€${customItinerary.costs.totalEur}`)} est.`
          : "Custom Quote",
      guestName,
      email: guestEmail,
      phone: guestPhone,
      travelDate: guestDate || customDate || "Flexible",
      travelers: `${activeTravelers} Traveler(s)`,
      pickupLocation:
        source === "custom"
          ? getLocalizedStopInfo(selectedStopIds[0] || "marrakech", language)?.name || "Marrakech"
          : quickRegion,
      customizations: {
        Language: language,
        Summary: buildInquirySummary(source),
      },
      specialNotes: guestNotes,
    });

    setIsSubmitting(false);
    if (response.success) {
      setSubmitSuccess(true);
    } else {
      setSubmitError(response.message || "Unable to send inquiry right now. Please try WhatsApp.");
    }
  };

  const buildWhatsAppLink = (source: "quick" | "custom") => {
    const summary = buildInquirySummary(source);
    const text = encodeURIComponent(
      `Hello Extra Smile Travel!\nI designed my custom Morocco itinerary on your Trip Builder:\n\n${summary}\n\n${guestName ? `Name: ${guestName}\n` : ""}${guestDate || customDate ? `Preferred Date: ${guestDate || customDate}\n` : ""}${guestNotes ? `Notes: ${guestNotes}\n` : ""}\nCould you share availability and exact pricing for this route?`
    );
    return `${CONTACT_WA_BASE_URL}?text=${text}`;
  };

  const mapReadoutSummary = `${copy.yourTripLabel} · ${customDays} ${customDays === 1 ? copy.dayUnit : copy.daysUnit} · ${selectedStopIds.length} ${copy.placesLabel} · ${customItinerary.totalDriveHours} ${copy.driveHoursUnit} · ${customItinerary.totalDriveKm} km · ≈ ${formatPrice(`€${customItinerary.costs.totalEur}`)} · ≈ ${formatPrice(`€${customItinerary.costs.perPersonEur}`)} ${copy.perPersonLabel}`;

  const filteredDestinations = BUILDER_DESTINATIONS.filter(
    (d) => regionFilter === "all" || d.regionKey === regionFilter
  );

  return (
    <PageShell>
      {/* ──────────────── HERO BANNER ──────────────── */}
      <section className="relative min-h-[370px] sm:min-h-[420px] lg:min-h-[450px] pt-28 pb-16 sm:pb-20 w-full overflow-hidden bg-ink flex flex-col justify-end">
        <img
          src="https://res.cloudinary.com/do9xoilza/image/upload/f_auto,q_auto/2K_Sahara_Hero_Image_fkznmh.png"
          alt="Tailored Morocco Sahara itinerary design"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-black/80" />

        <div className="relative z-10 max-w-6xl w-full mx-auto px-5 sm:px-8 text-center sm:text-start space-y-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-[11px] font-semibold tracking-widest uppercase text-white w-fit mx-auto sm:mx-0 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span>{copy.heroEyebrow}</span>
          </span>
          <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.06]">
            {topMode === "chat"
              ? copy.heroTitleChat
              : quickStep === 4
              ? copy.heroTitleResults
              : copy.heroTitle}
          </h1>
          <p className="text-sm sm:text-base text-white/85 font-light max-w-2xl mx-auto sm:mx-0 leading-relaxed">
            {topMode === "chat"
              ? copy.heroSubtitleChat
              : quickStep === 4
              ? copy.heroSubtitleResults
              : copy.heroSubtitle}
          </p>

          {/* Traveler Social Proof Stack */}
          <div className="flex items-center justify-center sm:justify-start gap-3 pt-1">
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
            <span className="text-xs font-medium text-white/90">
              {{
                EN: "+8,400 travelers traveled with us",
                FR: "+8 400 voyageurs ont voyagé avec nous",
                ES: "+8.400 viajeros han viajado con nosotros",
                AR: "+8,400 مسافر سافروا معنا",
              }[language]}
            </span>
          </div>
        </div>
      </section>

      {/* ──────────────── PART 1: QUICK 3-STEP ITINERARY WIZARD (#create) ──────────────── */}
      <section
        id="create"
        ref={quickDeckRef}
        className="relative -mt-8 sm:-mt-10 z-20 rounded-t-[2rem] sm:rounded-t-[2.75rem] pt-6 sm:pt-9 pb-14 bg-[#FAF8F4] dark:bg-background scroll-mt-24 shadow-[0_-12px_40px_rgba(0,0,0,0.12)]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="bg-white dark:bg-card border border-[#E7E1D4] dark:border-border/80 rounded-[2rem] shadow-soft p-5 sm:p-9 space-y-7">
            {/* Top Switcher */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <div className="inline-flex flex-wrap justify-center p-1.5 rounded-2xl bg-stone-100 dark:bg-muted border border-stone-200 dark:border-border gap-1">
                <button
                  type="button"
                  onClick={() => {
                    setTopMode("wizard");
                    scrollToRefTop(quickDeckRef);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    topMode === "wizard"
                      ? "bg-white dark:bg-card text-foreground shadow-xs font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <Sparkles className="w-4 h-4 text-primary" />
                  <span>{copy.modeQuick}</span>
                </button>
                <button
                  type="button"
                  onClick={() => scrollToRefTop(plannerSectionRef)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-white/60 transition cursor-pointer"
                >
                  <RouteIcon className="w-4 h-4 text-primary" />
                  <span>{copy.modeCustom}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTopMode("chat");
                    scrollToRefTop(quickDeckRef);
                  }}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    topMode === "chat"
                      ? "bg-white dark:bg-card text-foreground shadow-xs font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  <MessageCircle className="w-4 h-4 text-primary" />
                  <span>{copy.modeChat}</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-primary/20 text-primary-deep uppercase">
                    {copy.liveBadge}
                  </span>
                </button>
              </div>
            </div>

            {topMode === "chat" ? (
              <AITravelConciergeChat
                onSelectTour={(tour) => {
                  setQuickRegion(tour.category === "Day Trip" ? "Marrakech" : "Merzouga");
                  setQuickDays(parseTourDays(tour.duration) || 3);
                  setTopMode("wizard");
                  goQuickStep(1);
                }}
              />
            ) : (
              <>
                {/* 3-Step Connected Indicator (Steps 1-3) */}
                {quickStep <= 3 && (
                  <div className="pb-5 border-b border-[#EFEAE0] dark:border-border/60">
                    <div className="flex items-center justify-between gap-2 max-w-lg mx-auto">
                      {[
                        { s: 1 as const, label: copy.stepDuration },
                        { s: 2 as const, label: copy.stepTravelers },
                        { s: 3 as const, label: copy.stepInterests },
                      ].map((item, idx) => {
                        const active = quickStep === item.s;
                        const done = quickStep > item.s;
                        return (
                          <div key={item.s} className="flex items-center flex-1 last:flex-none">
                            <button
                              type="button"
                              onClick={() => done && goQuickStep(item.s)}
                              className={`flex flex-col items-center gap-1.5 ${
                                done ? "cursor-pointer" : "cursor-default"
                              }`}
                            >
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all ${
                                  active
                                    ? "bg-ink text-primary shadow-xs ring-4 ring-primary/20"
                                    : done
                                    ? "bg-ink text-primary"
                                    : "bg-[#EAE5DA] text-ink/60 dark:bg-muted dark:text-muted-foreground"
                                }`}
                              >
                                {done ? <Check className="w-4 h-4 stroke-[2.5]" /> : item.s}
                              </div>
                              <span
                                className={`text-[11px] sm:text-xs font-semibold whitespace-nowrap ${
                                  active || done ? "text-foreground" : "text-muted-foreground"
                                }`}
                              >
                                {item.label}
                              </span>
                            </button>
                            {idx < 2 && (
                              <div
                                className={`h-[2px] flex-1 mx-2 sm:mx-4 -mt-5 rounded-full transition-colors ${
                                  quickStep > item.s ? "bg-ink" : "bg-[#E5DFD2] dark:bg-border"
                                }`}
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 1: DURATION */}
                {quickStep === 1 && (
                  <div className="space-y-6">
                    <div className="text-center space-y-1">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                        {copy.stepDurationQuestion}
                      </h2>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {([1, 2, 3, 4, 5] as const).map((d) => {
                        const selected = durationChoice === d;
                        return (
                          <button
                            key={d}
                            type="button"
                            onClick={() => handleSelectQuickDuration(d)}
                            className={`p-4 sm:p-5 rounded-2xl border text-start transition cursor-pointer flex items-center justify-between ${
                              selected
                                ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                                : "border-border hover:border-primary/50 bg-background"
                            }`}
                          >
                            <span className="font-bold text-sm sm:text-base text-foreground">
                              {d} {d === 1 ? copy.dayUnit : copy.daysUnit}
                            </span>
                            <ChevronRight className="w-4 h-4 text-primary" />
                          </button>
                        );
                      })}
                      <button
                        type="button"
                        onClick={() => {
                          setDurationChoice("custom");
                          if (quickDays < 6) setQuickDays(7);
                        }}
                        className={`p-4 sm:p-5 rounded-2xl border text-start transition cursor-pointer flex items-center justify-between ${
                          durationChoice === "custom"
                            ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                            : "border-border hover:border-primary/50 bg-background"
                        }`}
                      >
                        <span className="font-bold text-sm sm:text-base text-foreground">
                          {copy.custom6PlusOption}
                        </span>
                        <Sparkles className="w-4 h-4 text-primary" />
                      </button>
                    </div>

                    {durationChoice === "custom" && (
                      <div className="rounded-2xl bg-muted/40 border border-border/70 p-5 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                          <div>
                            <div className="text-sm font-bold text-foreground">
                              {copy.customDaysLabel}
                            </div>
                            <div className="text-xs text-muted-foreground">{copy.customDaysHint}</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => {
                                const next = Math.max(1, quickDays - 1);
                                setQuickDays(next);
                                if (!customHasEditedDays) setCustomDays(next);
                              }}
                              aria-label="Decrease days"
                              className="w-9 h-9 rounded-full border border-border bg-card hover:bg-muted flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-4 h-4" />
                            </button>
                            <span className="min-w-[82px] text-center font-display text-xl font-bold text-foreground">
                              {quickDays} {quickDays === 1 ? copy.dayUnit : copy.daysUnit}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                const next = Math.min(14, quickDays + 1);
                                setQuickDays(next);
                                if (!customHasEditedDays) setCustomDays(next);
                              }}
                              aria-label="Increase days"
                              className="w-9 h-9 rounded-full border border-border bg-card hover:bg-muted flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => goQuickStep(2)}
                            className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold px-6 py-2.5 text-xs uppercase tracking-wider shadow-sm cursor-pointer transition"
                          >
                            <span>{copy.continueBtn}</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* STEP 2: TRAVELERS */}
                {quickStep === 2 && (
                  <div className="space-y-6">
                    <div className="text-center space-y-1">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                        {copy.stepTravelersQuestion}
                      </h2>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {(["solo", "couple", "friends", "family"] as const).map((tKey) => {
                        const selected = travelerType === tKey;
                        const info = copy.travelersOptions[tKey];
                        const Icon = tKey === "solo" ? User : tKey === "couple" ? Heart : Users;
                        return (
                          <button
                            key={tKey}
                            type="button"
                            onClick={() => handleSelectTravelerType(tKey)}
                            className={`p-5 rounded-2xl border text-center space-y-2 transition cursor-pointer ${
                              selected
                                ? "border-primary bg-primary/10 ring-2 ring-primary/20"
                                : "border-border hover:border-primary/50 bg-background"
                            }`}
                          >
                            <div className="w-10 h-10 rounded-full bg-primary/15 text-primary mx-auto flex items-center justify-center">
                              <Icon className="w-5 h-5" />
                            </div>
                            <div className="font-bold text-sm text-foreground">{info.label}</div>
                            <div className="text-[11px] text-muted-foreground font-light">{info.sub}</div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => goQuickStep(1)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>{copy.backBtn}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* STEP 3: INTERESTS & STARTING REGION */}
                {quickStep === 3 && (
                  <div className="space-y-6">
                    <div className="text-center space-y-1">
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                        {copy.stepInterestsQuestion}
                      </h2>
                      <p className="text-xs text-muted-foreground">{copy.stepInterestsHint}</p>
                    </div>

                    {/* Starting Region Chips */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold text-muted-foreground text-center">
                        {copy.startingRegionLabel}
                      </div>
                      <div className="flex flex-wrap justify-center gap-2">
                        {QUICK_REGIONS.map((reg) => {
                          const active = quickRegion === reg.id;
                          return (
                            <button
                              key={reg.id}
                              type="button"
                              onClick={() => setQuickRegion(reg.id)}
                              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                                active
                                  ? "bg-slate-900 text-white border-slate-900 dark:bg-primary dark:text-primary-foreground dark:border-primary"
                                  : "bg-background text-muted-foreground border-border hover:border-primary/50"
                              }`}
                            >
                              {reg.label[language]}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Interest Toggle Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                      {availableInterests.map((item) => {
                        const selected = quickInterests.includes(item.id);
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => toggleQuickInterest(item.id)}
                            className={`p-3.5 rounded-2xl border text-start transition cursor-pointer flex items-center gap-3 ${
                              selected
                                ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                                : "border-border hover:border-primary/40 bg-background"
                            }`}
                          >
                            <div
                              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                                selected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                              }`}
                            >
                              <Icon className="w-4 h-4" />
                            </div>
                            <span className="text-xs sm:text-sm font-semibold text-foreground leading-tight">
                              {item.labels[language]}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => goQuickStep(2)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" />
                        <span>{copy.backBtn}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCreateQuickItinerary}
                        className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold px-6 sm:px-8 py-3 text-xs uppercase tracking-wider shadow-sm cursor-pointer transition"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>{copy.createItineraryBtn}</span>
                      </button>
                    </div>
                  </div>
                )}

                {quickStep <= 3 && (
                  <div className="pt-4 border-t border-[#EFEAE0] dark:border-border/60 grid grid-cols-3 divide-x divide-[#E7E1D4] dark:divide-border/60 text-center">
                    <div className="px-2 flex flex-col items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-ink/80 dark:text-primary" />
                      <span className="text-[11px] text-ink/75 dark:text-muted-foreground leading-tight">
                        {{
                          EN: "Your information is private & secure",
                          FR: "Données privées & sécurisées",
                          ES: "Información privada y segura",
                          AR: "معلوماتك خاصة وآمنة",
                        }[language]}
                      </span>
                    </div>
                    <div className="px-2 flex flex-col items-center gap-1.5">
                      <Zap className="w-4 h-4 text-ink/80 dark:text-primary" />
                      <span className="text-[11px] text-ink/75 dark:text-muted-foreground leading-tight">
                        {{
                          EN: "Quick response (within 24h)",
                          FR: "Réponse rapide (sous 24h)",
                          ES: "Respuesta rápida (en 24h)",
                          AR: "رد سريع خلال 24 ساعة",
                        }[language]}
                      </span>
                    </div>
                    <div className="px-2 flex flex-col items-center gap-1.5">
                      <Headphones className="w-4 h-4 text-ink/80 dark:text-primary" />
                      <span className="text-[11px] text-ink/75 dark:text-muted-foreground leading-tight">
                        {{
                          EN: "Travel experts at your service",
                          FR: "Experts locaux à votre service",
                          ES: "Expertos locales a tu servicio",
                          AR: "خبراء سفر في خدمتك",
                        }[language]}
                      </span>
                    </div>
                  </div>
                )}

                {/* STEP 4: ORGANIZED RESULTS VIEW */}
                {quickStep === 4 && (
                  <div className="space-y-9">
                    {isGenerating || !generatedItinerary ? (
                      <div className="py-16 text-center space-y-4">
                        <Loader2 className="w-9 h-9 text-primary animate-spin mx-auto" />
                        <p className="text-sm font-semibold text-muted-foreground">
                          {quickDays} {copy.daysUnit} · {quickRegion}
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Contrast Navy Summary Banner */}
                        <div className="rounded-3xl bg-[#162544] text-white p-6 sm:p-8 shadow-lg space-y-4">
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div className="space-y-2.5">
                              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-primary">
                                <Sparkles className="w-3.5 h-3.5" />
                                <span>
                                  {generatedItinerary.daysCount} {generatedItinerary.daysCount === 1 ? copy.dayUnit : copy.daysUnit} ·{" "}
                                  {generatedItinerary.destination}
                                </span>
                              </span>
                              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">
                                {generatedItinerary.headline}
                              </h2>
                              <div className="flex flex-wrap gap-2 pt-1">
                                <span className="px-3 py-1 rounded-full bg-white/15 text-xs font-semibold">
                                  {copy.travelersOptions[travelerType].label}
                                </span>
                                {quickInterests.map((intId) => {
                                  const found = availableInterests.find((x) => x.id === intId);
                                  if (!found) return null;
                                  return (
                                    <span
                                      key={intId}
                                      className="px-3 py-1 rounded-full bg-white/10 text-white/90 text-xs font-medium"
                                    >
                                      {found.labels[language]}
                                    </span>
                                  );
                                })}
                              </div>
                              <p className="text-xs sm:text-sm text-white/80 font-light max-w-2xl">
                                {copy.travelersOptions[travelerType].paceNote}
                              </p>
                            </div>

                            <button
                              type="button"
                              onClick={() => goQuickStep(1)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 text-xs font-semibold text-white border border-white/20 cursor-pointer transition shrink-0"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>{copy.modifyAnswers}</span>
                            </button>
                          </div>
                        </div>

                        {/* Destinations Overview Cards */}
                        {generatedItinerary.tripDestinationIds.length > 0 && (
                          <div className="space-y-4">
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                              {copy.destinationsHeading}
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                              {generatedItinerary.tripDestinationIds.map((destId) => {
                                const info = getLocalizedStopInfo(destId, language);
                                if (!info) return null;
                                return (
                                  <Link
                                    key={destId}
                                    to="/destinations"
                                    className="group bg-card border border-border/80 rounded-2xl overflow-hidden shadow-2xs hover:shadow-soft transition flex flex-col"
                                  >
                                    <div className="h-36 overflow-hidden relative">
                                      <img
                                        src={info.raw.image}
                                        alt={info.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                        loading="lazy"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                                      <span className="absolute bottom-2.5 left-3 text-white font-bold text-sm">
                                        {info.name}
                                      </span>
                                    </div>
                                    <div className="p-3.5 text-xs text-muted-foreground line-clamp-2 font-light">
                                      {info.description}
                                    </div>
                                  </Link>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Day-by-Day Chronological Schedule */}
                        <div className="space-y-4">
                          <div className="flex flex-wrap items-end justify-between gap-3">
                            <div>
                              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                                {copy.dayByDayHeading}
                              </h3>
                              <p className="text-xs text-muted-foreground mt-0.5">{copy.dayByDaySub}</p>
                            </div>
                            <PrintItineraryButton variant="pill" tourTitle={generatedItinerary.headline} />
                          </div>

                          <div className="space-y-4">
                            {generatedItinerary.dailySchedule.map((dayPlan) => {
                              const dayTours: Tour[] =
                                dayPlan.matchedTours && dayPlan.matchedTours.length > 0
                                  ? dayPlan.matchedTours
                                  : (dayPlan.matchedTourSlugs || [])
                                      .map((s) => tours.find((t) => t.slug === s))
                                      .filter((t): t is Tour => Boolean(t));

                              const exactPkg = generatedItinerary.exactDurationMatchSlug
                                ? tours.find((t) => t.slug === generatedItinerary.exactDurationMatchSlug)
                                : undefined;

                              return (
                                <div
                                  key={dayPlan.day}
                                  className="bg-card border border-border/80 rounded-2xl sm:rounded-3xl p-5 sm:p-6 shadow-2xs space-y-4"
                                >
                                  <div className="flex items-start gap-4">
                                    <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-[#F6F1E3] dark:bg-amber-950/40 border border-[#ECE2CA] dark:border-amber-800/40 flex flex-col items-center justify-center shrink-0">
                                      <span className="text-[10px] font-bold uppercase tracking-wider text-amber-900/75 dark:text-amber-300/80 leading-none">
                                        {copy.dayLabel}
                                      </span>
                                      <span className="text-xl font-bold text-foreground leading-none mt-1">
                                        {dayPlan.day}
                                      </span>
                                    </div>
                                    <div className="flex-1 min-w-0 space-y-1.5">
                                      <div className="flex flex-wrap items-center gap-2">
                                        <h4 className="font-display text-lg font-bold text-foreground">
                                          {dayPlan.title}
                                        </h4>
                                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-muted text-[11px] font-medium text-muted-foreground">
                                          <MapPin className="w-3 h-3 text-primary" />
                                          {dayPlan.location}
                                        </span>
                                      </div>
                                      <p className="text-xs sm:text-sm text-muted-foreground font-light leading-relaxed">
                                        {dayPlan.summary}
                                      </p>
                                    </div>
                                  </div>

                                  {dayTours.length > 0 ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                      {dayTours.map((rawT) => {
                                        const locT = localizeTour(rawT, language);
                                        return (
                                          <Link
                                            key={rawT.slug}
                                            to="/tours/$slug"
                                            params={{ slug: rawT.slug }}
                                            className="group flex items-center gap-3 p-3 rounded-2xl bg-muted/40 hover:bg-card border border-border/70 hover:border-primary/60 transition"
                                          >
                                            <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0">
                                              <img
                                                src={rawT.image}
                                                alt={locT.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition"
                                                loading="lazy"
                                              />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                              <span className="text-[10px] font-bold uppercase text-primary">
                                                {locT.duration}
                                              </span>
                                              <h5 className="text-xs sm:text-sm font-semibold text-foreground group-hover:text-primary line-clamp-2">
                                                {locT.name}
                                              </h5>
                                              <div className="mt-0.5 text-xs font-bold text-foreground">
                                                <span className="font-light text-muted-foreground me-1">
                                                  {copy.fromLabel}
                                                </span>
                                                {formatPrice(rawT.from || "€35")}
                                              </div>
                                            </div>
                                          </Link>
                                        );
                                      })}
                                    </div>
                                  ) : dayPlan.stageNote ? (
                                    <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-muted/35 border border-border/60 text-xs text-muted-foreground">
                                      <span className="flex items-center gap-2">
                                        <Compass className="w-3.5 h-3.5 text-primary shrink-0" />
                                        <span>{dayPlan.stageNote}</span>
                                      </span>
                                      {exactPkg && (
                                        <Link
                                          to="/tours/$slug"
                                          params={{ slug: exactPkg.slug }}
                                          className="font-bold text-primary hover:underline inline-flex items-center gap-1"
                                        >
                                          <span>{copy.viewPackageLink}</span>
                                          <ChevronRight className="w-3.5 h-3.5" />
                                        </Link>
                                      )}
                                    </div>
                                  ) : null}

                                  <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2.5 border-t border-border/40">
                                    <Moon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                                    <span>
                                      {copy.overnightLabel}:{" "}
                                      <strong className="text-foreground">{dayPlan.overnight}</strong>
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>

                        {/* Matched Multi-Day Tours */}
                        {generatedItinerary.recommendedTours.length > 0 && (
                          <div className="space-y-4">
                            <div>
                              <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                                {copy.featuredToursHeading}
                              </h3>
                              <p className="text-xs text-muted-foreground">{copy.featuredToursSub}</p>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {generatedItinerary.recommendedTours.map((rawT) => {
                                const tour = localizeTour(rawT, language);
                                const isExact =
                                  rawT.slug === generatedItinerary.exactDurationMatchSlug ||
                                  (generatedItinerary.daysCount >= 2 &&
                                    parseTourDays(rawT.duration) === generatedItinerary.daysCount);
                                return (
                                  <div
                                    key={rawT.slug}
                                    className={`bg-card border rounded-2xl overflow-hidden shadow-2xs hover:shadow-soft transition flex flex-col justify-between ${
                                      isExact ? "border-primary ring-1 ring-primary/30" : "border-border/80"
                                    }`}
                                  >
                                    <div className="relative h-40 overflow-hidden">
                                      <img
                                        src={rawT.image}
                                        alt={tour.name}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                      />
                                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
                                      <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                                        <span className="px-2.5 py-0.5 rounded-full bg-black/55 text-[10px] font-bold text-white uppercase">
                                          {tour.duration}
                                        </span>
                                        {isExact && (
                                          <span className="px-2.5 py-0.5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold uppercase">
                                            {copy.exactMatchBadge}
                                          </span>
                                        )}
                                      </div>
                                      {rawT.from && (
                                        <span className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                                          {copy.fromLabel} {formatPrice(rawT.from)}
                                        </span>
                                      )}
                                      <h4 className="absolute bottom-3 left-3 right-24 text-white font-bold text-sm leading-snug">
                                        {tour.name}
                                      </h4>
                                    </div>
                                    <div className="p-4 flex items-center justify-between border-t border-border/50">
                                      <span className="text-[11px] font-semibold text-primary">
                                        {tour.category}
                                      </span>
                                      <Link
                                        to="/tours/$slug"
                                        params={{ slug: rawT.slug }}
                                        className="text-xs font-bold text-foreground hover:text-primary inline-flex items-center gap-1"
                                      >
                                        <span>{copy.viewDetails}</span>
                                        <ChevronRight className="w-3.5 h-3.5" />
                                      </Link>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}

                        {/* Action Callout: Book, WhatsApp, or Customize Step-by-Step */}
                        <div className="rounded-3xl bg-stone-50 dark:bg-muted/30 border border-border/80 p-6 sm:p-8 text-center space-y-4">
                          <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                            {copy.likeItineraryTitle}
                          </h3>
                          <p className="text-xs sm:text-sm text-muted-foreground max-w-xl mx-auto">
                            {copy.likeItinerarySub}
                          </p>
                          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() => {
                                setSubmitSuccess(false);
                                setShowBookingModal(true);
                              }}
                              className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold px-6 py-3 text-xs uppercase tracking-wider shadow-sm cursor-pointer transition"
                            >
                              <Send className="w-3.5 h-3.5" />
                              <span>{copy.sendReservationBtn}</span>
                            </button>
                            <a
                              href={buildWhatsAppLink("quick")}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 rounded-full border border-emerald-600/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold px-6 py-3 text-xs uppercase tracking-wider transition"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                              <span>{copy.sendWhatsAppBtn}</span>
                            </a>
                            <button
                              type="button"
                              onClick={handleCustomizeQuickInPlanner}
                              className="inline-flex items-center gap-2 rounded-full border border-border bg-card hover:border-primary text-foreground font-semibold px-5 py-3 text-xs cursor-pointer transition"
                            >
                              <RouteIcon className="w-3.5 h-3.5 text-primary" />
                              <span>{copy.customizeStepBtn}</span>
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* ──────────────── PART 2: CUSTOM 5-TAB INTERACTIVE MAP PLANNER (#planner) ──────────────── */}
      <section
        id="planner"
        ref={plannerSectionRef}
        className="pt-14 sm:pt-20 pb-24 sm:pb-24 bg-[#FAF8F4] dark:bg-muted/20 border-t border-[#E5DEC9] scroll-mt-20"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Section Header */}
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-primary-deep">
              <Compass className="w-3.5 h-3.5" />
              <span>{copy.plannerEyebrow}</span>
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-foreground tracking-tight">
              {copy.plannerTitle}
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground font-light">
              {copy.plannerSubtitle}
            </p>
          </div>

          {/* 5-Tab Navigation Pill Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 p-1.5 rounded-2xl bg-white border border-[#E7E1D4] shadow-2xs">
            {(
              [
                { k: 1 as const, label: copy.tabs.destinations },
                { k: 2 as const, label: copy.tabs.experiences },
                { k: 3 as const, label: copy.tabs.durationStyle },
                { k: 4 as const, label: copy.tabs.itinerary },
                { k: 5 as const, label: copy.tabs.request },
              ] as const
            ).map((tab) => {
              const active = plannerTab === tab.k;
              return (
                <button
                  key={tab.k}
                  type="button"
                  onClick={() => switchPlannerTab(tab.k)}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    active
                      ? "bg-ink text-white shadow-xs dark:bg-primary dark:text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-[#FAF8F4]"
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center shrink-0 ${
                      active ? "bg-primary text-ink" : "bg-[#F2EEE4] text-ink"
                    }`}
                  >
                    {tab.k}
                  </span>
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Inline Compact Summary Bar for Planner Tabs 1-3 (non-overlapping) */}
          {plannerTab <= 3 && selectedStopIds.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 rounded-2xl bg-ink text-white border border-white/10 shadow-sm">
              <div className="text-xs font-semibold flex flex-wrap items-center gap-y-1">
                <span>{customDays} {customDays === 1 ? copy.dayUnit : copy.daysUnit}</span>
                <span className="mx-2 opacity-50">·</span>
                <span>{selectedStopIds.length} {copy.placesLabel}</span>
                <span className="mx-2 opacity-50">·</span>
                <span className="text-primary font-bold">
                  ≈ {formatPrice(`€${customItinerary.costs.totalEur}`)}
                </span>
              </div>
              <button
                type="button"
                onClick={() => switchPlannerTab(4)}
                className="rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold px-4 py-1.5 text-xs uppercase tracking-wider cursor-pointer transition shrink-0"
              >
                {copy.stickyViewItinerary}
              </button>
            </div>
          )}

          {/* TAB 1: DESTINATIONS & LIVE MAP */}
          {plannerTab === 1 && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7 bg-card border border-border/80 rounded-3xl p-5 sm:p-7 space-y-5 shadow-2xs">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                    {copy.whereToGoTitle}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{copy.whereToGoSub}</p>
                </div>

                {/* Region Filters */}
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { k: "all", l: copy.regions.all },
                      { k: "marrakech", l: copy.regions.marrakech },
                      { k: "atlas", l: copy.regions.atlas },
                      { k: "desert", l: copy.regions.desert },
                      { k: "coast", l: copy.regions.coast },
                      { k: "north", l: copy.regions.north },
                    ] as const
                  ).map((rf) => (
                    <button
                      key={rf.k}
                      type="button"
                      onClick={() => setRegionFilter(rf.k)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                        regionFilter === rf.k
                          ? "bg-[#162544] text-white border-[#162544] dark:bg-primary dark:text-primary-foreground dark:border-primary"
                          : "bg-background text-muted-foreground border-border hover:border-primary/50"
                      }`}
                    >
                      {rf.l}
                    </button>
                  ))}
                </div>

                {/* Destinations Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {filteredDestinations.map((meta) => {
                    const info = getLocalizedStopInfo(meta.id, language);
                    if (!info) return null;
                    const idx = selectedStopIds.indexOf(meta.id);
                    const isSelected = idx >= 0;

                    return (
                      <button
                        key={meta.id}
                        type="button"
                        onClick={() => toggleStop(meta.id)}
                        className={`text-start rounded-2xl border overflow-hidden transition cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? "border-primary ring-2 ring-primary/25 bg-primary/5"
                            : "border-border/80 bg-card hover:border-primary/50"
                        }`}
                      >
                        <div className="relative h-28 w-full overflow-hidden">
                          <img
                            src={info.raw.image}
                            alt={info.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                          {isSelected && (
                            <span className="absolute top-2 right-2 w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-extrabold flex items-center justify-center shadow">
                              {idx + 1}
                            </span>
                          )}
                          <span className="absolute bottom-2 left-2.5 text-white font-bold text-xs">
                            {info.name}
                          </span>
                        </div>
                        <div className="p-3 space-y-2">
                          <div className="text-[11px] text-muted-foreground line-clamp-2 font-light">
                            {info.description}
                          </div>
                          <div className="flex items-center justify-between pt-1 border-t border-border/50 text-[11px]">
                            <span className="text-muted-foreground">{meta.recommendedStay[language]}</span>
                            <span className={`font-bold ${isSelected ? "text-primary" : "text-foreground"}`}>
                              {isSelected ? copy.selectedStopBtn : copy.addStopBtn}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {selectedStopIds.length === 0 && (
                  <div className="rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 p-3.5 text-xs text-amber-900 dark:text-amber-200">
                    <strong>{copy.noStopsTitle}:</strong> {copy.noStopsSub}
                  </div>
                )}

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    disabled={selectedStopIds.length === 0}
                    onClick={() => switchPlannerTab(2)}
                    className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover disabled:opacity-50 text-primary-foreground font-bold px-6 py-2.5 text-xs uppercase tracking-wider shadow-sm cursor-pointer transition"
                  >
                    <span>
                      {copy.nextPrefix}: {copy.tabs.experiences}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 lg:sticky lg:top-24">
                <TripRouteMap
                  selectedStopIds={selectedStopIds}
                  onToggleStop={toggleStop}
                  finishMode={finishMode}
                  language={language}
                  summaryText={mapReadoutSummary}
                  tipText={copy.clearMapTip}
                />
              </div>
            </div>
          )}

          {/* TAB 2: EXPERIENCES PER DESTINATION */}
          {plannerTab === 2 && (
            <div className="bg-card border border-border/80 rounded-3xl p-5 sm:p-8 space-y-6 shadow-2xs">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                    {copy.experiencesTitle}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{copy.experiencesSub}</p>
                </div>
                <div className="text-xs font-semibold text-primary">
                  {selectedExpSlugs.length} {copy.selectedExperienceBtn}
                </div>
              </div>

              {/* Experience Category Filter */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { k: "all", l: copy.expCategories.all },
                    { k: "adventure", l: copy.expCategories.adventure },
                    { k: "nature", l: copy.expCategories.nature },
                    { k: "culture", l: copy.expCategories.culture },
                    { k: "desert", l: copy.expCategories.desert },
                    { k: "wellness", l: copy.expCategories.wellness },
                  ] as const
                ).map((c) => (
                  <button
                    key={c.k}
                    type="button"
                    onClick={() => setExpFilter(c.k)}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer ${
                      expFilter === c.k
                        ? "bg-[#162544] text-white border-[#162544] dark:bg-primary dark:text-primary-foreground dark:border-primary"
                        : "bg-background text-muted-foreground border-border hover:border-primary/50"
                    }`}
                  >
                    {c.l}
                  </button>
                ))}
              </div>

              {/* Filtered Experiences Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredExperiences.map((exp) => {
                  const chosen = selectedExpSlugs.includes(exp.slug);
                  const stopName = getLocalizedStopInfo(exp.primaryStopId, language)?.name || exp.primaryStopId;
                  return (
                    <div
                      key={exp.slug}
                      className={`rounded-2xl border p-4 flex flex-col justify-between gap-3 transition ${
                        chosen
                          ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                          : "border-border/80 bg-background"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                          <img
                            src={exp.tour.image}
                            alt={exp.tour.name}
                            className="w-full h-full object-cover"
                            loading="lazy"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-bold uppercase text-primary">
                            <span>{stopName}</span>
                            <span>·</span>
                            <span className="text-muted-foreground">{exp.tour.duration}</span>
                          </div>
                          <h4 className="text-sm font-bold text-foreground leading-snug mt-0.5">
                            {exp.tour.name}
                          </h4>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-border/50">
                        <div className="text-xs font-bold text-foreground">
                          {formatPrice(`€${exp.priceEur}`)}{" "}
                          <span className="font-light text-muted-foreground text-[11px]">
                            / {copy.perPersonLabel}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleExperience(exp.slug)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer inline-flex items-center gap-1 ${
                            chosen
                              ? "bg-primary text-primary-foreground"
                              : "border border-border hover:border-primary text-foreground"
                          }`}
                        >
                          {chosen && <Check className="w-3 h-3" />}
                          <span>{chosen ? copy.selectedExperienceBtn : copy.selectExperienceBtn}</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => switchPlannerTab(1)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{copy.backBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => switchPlannerTab(3)}
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold px-6 py-2.5 text-xs uppercase tracking-wider shadow-sm cursor-pointer transition"
                >
                  <span>
                    {copy.nextPrefix}: {copy.tabs.durationStyle}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: DURATION & STYLE */}
          {plannerTab === 3 && (
            <div className="bg-card border border-border/80 rounded-3xl p-5 sm:p-8 space-y-7 shadow-2xs">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                  {copy.durationStyleTitle}
                </h3>
                <p className="text-xs text-muted-foreground mt-0.5">{copy.durationStyleSub}</p>
              </div>

              {/* Duration Presets & Exact Stepper */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {copy.presetDurationsTitle}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[2, 3, 5, 7, 10, 14].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => {
                          setCustomDays(d);
                          setCustomHasEditedDays(true);
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                          customDays === d
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background text-foreground border-border hover:border-primary/50"
                        }`}
                      >
                        {d} {copy.daysUnit}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 pt-1">
                    <span className="text-xs font-semibold text-foreground">{copy.exactDaysLabel}:</span>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomDays((d) => Math.max(1, d - 1));
                        setCustomHasEditedDays(true);
                      }}
                      className="w-8 h-8 rounded-full border border-border flex items-center justify-center cursor-pointer hover:bg-muted"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="font-bold text-sm min-w-[60px] text-center">
                      {customDays} {customDays === 1 ? copy.dayUnit : copy.daysUnit}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setCustomDays((d) => Math.min(14, d + 1));
                        setCustomHasEditedDays(true);
                      }}
                      className="w-8 h-8 rounded-full border border-border flex items-center justify-center cursor-pointer hover:bg-muted"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Departure Date & Travelers Count */}
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground block mb-1.5">
                      {copy.departureDateLabel}
                    </label>
                    <input
                      type="date"
                      value={customDate}
                      onChange={(e) => setCustomDate(e.target.value)}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2 text-xs text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {copy.travelersCountLabel}
                    </span>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setCustomTravelers((n) => Math.max(1, n - 1))}
                        className="w-8 h-8 rounded-full border border-border flex items-center justify-center cursor-pointer hover:bg-muted"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-bold text-sm min-w-[28px] text-center">{customTravelers}</span>
                      <button
                        type="button"
                        onClick={() => setCustomTravelers((n) => Math.min(20, n + 1))}
                        className="w-8 h-8 rounded-full border border-border flex items-center justify-center cursor-pointer hover:bg-muted"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pace & Style */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border/60">
                <div className="space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {copy.paceLabel}
                  </div>
                  <div className="space-y-2">
                    {(["relaxed", "balanced", "active"] as const).map((pKey) => (
                      <button
                        key={pKey}
                        type="button"
                        onClick={() => setCustomPace(pKey)}
                        className={`w-full text-start p-3 rounded-xl border transition cursor-pointer ${
                          customPace === pKey
                            ? "border-primary bg-primary/10"
                            : "border-border bg-background hover:border-primary/40"
                        }`}
                      >
                        <div className="text-xs font-bold text-foreground">{copy.paceOptions[pKey].label}</div>
                        <div className="text-[11px] text-muted-foreground">{copy.paceOptions[pKey].desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {copy.travelStyleLabel}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          { k: "private", l: copy.stylePrivate },
                          { k: "group", l: copy.styleSmallGroup },
                        ] as const
                      ).map((st) => (
                        <button
                          key={st.k}
                          type="button"
                          onClick={() => setTravelStyle(st.k)}
                          className={`p-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                            travelStyle === st.k
                              ? "border-primary bg-primary/10 text-foreground"
                              : "border-border bg-background text-muted-foreground"
                          }`}
                        >
                          {st.l}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                      {copy.finishAtLabel}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {(
                        [
                          { k: "round_trip", l: copy.finishRoundTrip },
                          { k: "last_stop", l: copy.finishLastStop },
                        ] as const
                      ).map((fm) => (
                        <button
                          key={fm.k}
                          type="button"
                          onClick={() => setFinishMode(fm.k)}
                          className={`p-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                            finishMode === fm.k
                              ? "border-primary bg-primary/10 text-foreground"
                              : "border-border bg-background text-muted-foreground"
                          }`}
                        >
                          {fm.l}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Accommodation Tier */}
              <div className="space-y-2.5 pt-4 border-t border-border/60">
                <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                  {copy.accomLabel}
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {(["self", "standard", "riad", "luxury"] as const).map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setAccomTier(tier)}
                      className={`p-3.5 rounded-2xl border text-start transition cursor-pointer space-y-1 ${
                        accomTier === tier
                          ? "border-primary bg-primary/10 ring-1 ring-primary/30"
                          : "border-border bg-background hover:border-primary/40"
                      }`}
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                        <BedDouble className="w-3.5 h-3.5 text-primary" />
                        <span>{copy.accomTiers[tier].label}</span>
                      </div>
                      <div className="text-[11px] text-muted-foreground font-light">
                        {copy.accomTiers[tier].desc}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => switchPlannerTab(2)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{copy.backBtn}</span>
                </button>
                <button
                  type="button"
                  onClick={() => switchPlannerTab(4)}
                  className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold px-6 py-2.5 text-xs uppercase tracking-wider shadow-sm cursor-pointer transition"
                >
                  <span>
                    {copy.nextPrefix}: {copy.tabs.itinerary}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: YOUR INTERACTIVE ITINERARY, ROUTE REORDER & COST ESTIMATE */}
          {plannerTab === 4 && (
            <div className="space-y-6">
              {/* Top Route Map */}
              <TripRouteMap
                selectedStopIds={selectedStopIds}
                onToggleStop={toggleStop}
                finishMode={finishMode}
                language={language}
                summaryText={mapReadoutSummary}
                heightClass="h-[300px] sm:h-[340px]"
              />

              {/* Stop Ordering & Quick Add Panel */}
              <div className="bg-card border border-border/80 rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xs">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-foreground">
                      {copy.myAdventureTitle} · {customDays}{" "}
                      {customDays === 1 ? copy.dayUnit : copy.daysUnit}
                    </h3>
                    {customItinerary.freeDaysAllocated > 0 && (
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {copy.remainingFreeDays} {customItinerary.freeDaysAllocated}
                      </p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedStopIds((prev) => optimizeStopSequence(prev))}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-slate-900 text-white dark:bg-primary dark:text-primary-foreground text-xs font-bold cursor-pointer hover:opacity-90 transition"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{copy.bestOrderBtn}</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetCustomPlanner}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-border text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{copy.resetPlannerBtn}</span>
                    </button>
                    <PrintItineraryButton variant="pill" tourTitle={copy.myAdventureTitle} />
                  </div>
                </div>

                {/* Ordered Stop Sequence */}
                <div className="space-y-2">
                  <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                    {copy.stopOrderTitle}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {selectedStopIds.map((stopId, idx) => {
                      const info = getLocalizedStopInfo(stopId, language);
                      return (
                        <div
                          key={stopId}
                          className="inline-flex items-center gap-1.5 pl-2 pr-1.5 py-1.5 rounded-full bg-muted/60 border border-border text-xs font-semibold"
                        >
                          <span className="w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                            {idx + 1}
                          </span>
                          <span>{info?.name || stopId}</span>
                          {idx > 0 && (
                            <button
                              type="button"
                              onClick={() => moveStop(idx, -1)}
                              aria-label="Move stop earlier"
                              className="p-0.5 hover:text-primary cursor-pointer"
                            >
                              <ChevronLeft className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {idx < selectedStopIds.length - 1 && (
                            <button
                              type="button"
                              onClick={() => moveStop(idx, 1)}
                              aria-label="Move stop later"
                              className="p-0.5 hover:text-primary cursor-pointer"
                            >
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          )}
                          {selectedStopIds.length > 1 && (
                            <button
                              type="button"
                              onClick={() => toggleStop(stopId)}
                              aria-label="Remove stop"
                              className="p-0.5 text-muted-foreground hover:text-destructive cursor-pointer"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Quick-Add Remaining Destinations */}
                {BUILDER_DESTINATIONS.some((d) => !selectedStopIds.includes(d.id)) && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border/50">
                    <span className="text-[11px] font-semibold text-muted-foreground me-1">
                      {copy.addPlaceLabel}
                    </span>
                    {BUILDER_DESTINATIONS.filter((d) => !selectedStopIds.includes(d.id)).map((d) => {
                      const info = getLocalizedStopInfo(d.id, language);
                      return (
                        <button
                          key={d.id}
                          type="button"
                          onClick={() => toggleStop(d.id)}
                          className="px-2.5 py-1 rounded-full bg-background border border-border hover:border-primary text-[11px] font-medium text-foreground cursor-pointer transition"
                        >
                          + {info?.name || d.id}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Day Timeline + Cost Breakdown Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-8 space-y-3">
                  {customItinerary.dayNodes.map((dayNode) => (
                    <div
                      key={dayNode.day}
                      className="bg-card border border-border/80 rounded-2xl p-4 sm:p-5 space-y-3 shadow-2xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span className="px-2.5 py-1 rounded-xl bg-[#F6F1E3] dark:bg-amber-950/40 text-xs font-extrabold text-foreground">
                            {copy.dayLabel} {dayNode.day}
                          </span>
                          <div>
                            <div className="font-bold text-sm sm:text-base text-foreground">
                              {dayNode.isTransitDay && dayNode.fromStopName
                                ? `${dayNode.fromStopName} → ${dayNode.stopName}`
                                : dayNode.stopName}
                            </div>
                            <div className="text-[11px] text-muted-foreground">
                              {dayNode.isTransitDay && dayNode.driveKm > 0
                                ? `${copy.roadTransferLabel} · ${dayNode.driveHours} ${copy.driveHoursUnit} · ${dayNode.driveKm} km`
                                : copy.freeDayLabel}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setAddingActivityDay(addingActivityDay === dayNode.day ? null : dayNode.day)
                          }
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-border hover:border-primary text-[11px] font-semibold cursor-pointer"
                        >
                          <Plus className="w-3 h-3 text-primary" />
                          <span>{copy.addActivityBtn}</span>
                        </button>
                      </div>

                      {/* Assigned Activities */}
                      {dayNode.assignedExperiences.length > 0 && (
                        <div className="space-y-2 pt-1">
                          {dayNode.assignedExperiences.map((exp) => (
                            <div
                              key={exp.slug}
                              className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-xl bg-muted/40 border border-border/60 text-xs"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <img
                                  src={exp.tour.image}
                                  alt={exp.tour.name}
                                  className="w-10 h-10 rounded-lg object-cover shrink-0"
                                />
                                <div className="min-w-0">
                                  <div className="font-semibold text-foreground truncate">
                                    {exp.tour.name}
                                  </div>
                                  <div className="text-[11px] text-primary font-bold">
                                    {formatPrice(`€${exp.priceEur}`)} / {copy.perPersonLabel}
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2">
                                <select
                                  aria-label={copy.moveToDayLabel}
                                  value={dayNode.day}
                                  onChange={(e) =>
                                    setExpDayAssignments((prev) => ({
                                      ...prev,
                                      [exp.slug]: Number(e.target.value),
                                    }))
                                  }
                                  className="rounded-lg border border-border bg-card px-2 py-1 text-[11px]"
                                >
                                  {Array.from({ length: customDays }, (_, i) => i + 1).map((d) => (
                                    <option key={d} value={d}>
                                      {copy.dayLabel} {d}
                                    </option>
                                  ))}
                                </select>
                                <button
                                  type="button"
                                  onClick={() => toggleExperience(exp.slug)}
                                  aria-label="Remove activity"
                                  className="p-1 text-muted-foreground hover:text-destructive cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Quick Inline Activity Picker for This Day */}
                      {addingActivityDay === dayNode.day && (
                        <div className="p-3 rounded-xl bg-muted/50 border border-border space-y-2">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {availableExperiences.map((exp) => (
                              <button
                                key={exp.slug}
                                type="button"
                                onClick={() => {
                                  toggleExperience(exp.slug, dayNode.day);
                                  setAddingActivityDay(null);
                                }}
                                className="flex items-center justify-between gap-2 p-2 rounded-lg bg-card border border-border hover:border-primary text-start text-[11px] cursor-pointer"
                              >
                                <span className="font-semibold truncate">{exp.tour.name}</span>
                                <span className="font-bold text-primary shrink-0">
                                  {formatPrice(`€${exp.priceEur}`)}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground pt-2 border-t border-border/40">
                        <Moon className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                        <span>
                          {copy.overnightLabel}:{" "}
                          <strong className="text-foreground">{dayNode.overnightName}</strong>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Cost Estimate Breakdown Card */}
                <div className="lg:col-span-4 bg-card border border-border/80 rounded-3xl p-5 sm:p-6 space-y-4 shadow-soft lg:sticky lg:top-24">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-bold text-foreground flex items-center gap-2">
                      <Wallet className="w-4 h-4 text-primary" />
                      <span>{copy.costEstimateTitle}</span>
                    </h4>
                  </div>
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-primary/15 text-primary-deep text-[10px] font-bold uppercase tracking-wider">
                    {copy.sampleRatesBadge}
                  </span>

                  <div className="space-y-2.5 text-xs pt-2">
                    <div className="flex justify-between text-muted-foreground">
                      <span>{copy.transportLabel}</span>
                      <span className="font-bold text-foreground">
                        {formatPrice(`€${customItinerary.costs.transportEur}`)}
                      </span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>{copy.activitiesLabel}</span>
                      <span className="font-bold text-foreground">
                        {formatPrice(`€${customItinerary.costs.activitiesEur}`)}
                      </span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>{copy.accommodationLabel}</span>
                      <span className="font-bold text-foreground">
                        {formatPrice(`€${customItinerary.costs.accommodationEur}`)}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-border flex items-baseline justify-between">
                      <span className="font-bold text-foreground text-sm">
                        {copy.estimatedTotalLabel}
                      </span>
                      <div className="text-end">
                        <div className="font-display text-xl font-bold text-foreground">
                          ≈ {formatPrice(`€${customItinerary.costs.totalEur}`)}
                        </div>
                        <div className="text-[11px] text-muted-foreground">
                          ≈ {formatPrice(`€${customItinerary.costs.perPersonEur}`)} {copy.perPersonLabel}
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-muted-foreground font-light leading-relaxed pt-1">
                    {copy.estimateDisclaimer}
                  </p>

                  <div className="flex flex-col gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => switchPlannerTab(5)}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold py-3 text-xs uppercase tracking-wider shadow-sm cursor-pointer transition"
                    >
                      <span>
                        {copy.nextPrefix}: {copy.tabs.request}
                      </span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => switchPlannerTab(3)}
                      className="w-full inline-flex items-center justify-center gap-1.5 rounded-full border border-border py-2.5 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      <span>{copy.backBtn}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: FINAL CUSTOM ROUTE REQUEST */}
          {plannerTab === 5 && (
            <div className="bg-white border border-[#E7E1D4] rounded-[2rem] p-6 sm:p-9 max-w-2xl mx-auto shadow-soft space-y-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  {copy.requestTitle}
                </h3>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">{copy.requestSub}</p>
              </div>

              {submitSuccess ? (
                <div className="py-8 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 text-emerald-600 mx-auto flex items-center justify-center">
                    <HeartHandshake className="w-7 h-7" />
                  </div>
                  <h4 className="font-display text-xl font-bold text-foreground">
                    {copy.successTitle}
                  </h4>
                  <p className="text-xs text-muted-foreground max-w-md mx-auto">
                    {copy.successSub}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitSuccess(false)}
                    className="rounded-full bg-primary text-primary-foreground font-bold px-6 py-2.5 text-xs uppercase tracking-wider cursor-pointer"
                  >
                    {copy.sendAnotherBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={(e) => handleInquirySubmit(e, "custom")} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold block mb-1.5">{copy.nameLabel} *</label>
                      <input
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/40"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold block mb-1.5">{copy.emailLabel} *</label>
                      <input
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold block mb-1.5">{copy.phoneLabel} *</label>
                      <PhoneCountryInput
                        value={guestPhone}
                        onChange={setGuestPhone}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold block mb-1.5">
                        {copy.departureDateLabel}
                      </label>
                      <input
                        type="date"
                        value={guestDate || customDate}
                        onChange={(e) => setGuestDate(e.target.value)}
                        className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold block mb-1.5">{copy.notesLabel}</label>
                    <textarea
                      rows={3}
                      value={guestNotes}
                      onChange={(e) => setGuestNotes(e.target.value)}
                      placeholder={copy.notesPlaceholder}
                      className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
                    />
                  </div>

                  {submitError && (
                    <div className="p-3 rounded-xl bg-destructive/10 text-destructive text-xs font-semibold">
                      {submitError}
                    </div>
                  )}

                  <div className="flex flex-col sm:flex-row gap-3 pt-1">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold py-3 px-6 text-xs uppercase tracking-wider shadow-sm cursor-pointer transition"
                    >
                      {isSubmitting ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Send className="w-4 h-4" />
                      )}
                      <span>{isSubmitting ? copy.submittingBtn : copy.sendReservationBtn}</span>
                    </button>
                    <a
                      href={buildWhatsAppLink("custom")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600/40 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold py-3 px-6 text-xs uppercase tracking-wider transition"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>{copy.sendWhatsAppBtn}</span>
                    </a>
                  </div>

                  <p className="text-[11px] text-center text-muted-foreground flex items-center justify-center gap-1.5 pt-1">
                    <Lock className="w-3 h-3 text-primary" />
                    <span>{copy.securityNote}</span>
                  </p>
                </form>
              )}

              <div className="pt-2 border-t border-border/50 flex justify-start">
                <button
                  type="button"
                  onClick={() => switchPlannerTab(4)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{copy.backBtn}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ──────────────── QUICK WIZARD BOOKING INQUIRY MODAL ──────────────── */}
      {showBookingModal && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div
            ref={bookingModalRef}
            className="bg-white dark:bg-card border border-[#E7E1D4] dark:border-border rounded-[2rem] p-6 sm:p-8 max-w-lg w-full shadow-2xl relative max-h-[90vh] overflow-y-auto space-y-5"
          >
            <button
              type="button"
              onClick={() => setShowBookingModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Extra Smile Travel
              </span>
              <h3 className="font-display text-2xl font-bold text-foreground mt-0.5">
                {copy.requestTitle}
              </h3>
              <p className="text-xs text-muted-foreground mt-1">
                {quickDays} {copy.daysUnit} · {quickTravelersCount} · {quickRegion}
              </p>
            </div>

            {submitSuccess ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
                <h4 className="font-bold text-lg text-foreground">{copy.successTitle}</h4>
                <p className="text-xs text-muted-foreground">{copy.successSub}</p>
              </div>
            ) : (
              <form onSubmit={(e) => handleInquirySubmit(e, "quick")} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold block mb-1">{copy.nameLabel} *</label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1">{copy.emailLabel} *</label>
                  <input
                    type="email"
                    required
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1">{copy.phoneLabel} *</label>
                  <PhoneCountryInput value={guestPhone} onChange={setGuestPhone} required />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1">
                    {copy.departureDateLabel}
                  </label>
                  <input
                    type="date"
                    value={guestDate}
                    onChange={(e) => setGuestDate(e.target.value)}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold block mb-1">{copy.notesLabel}</label>
                  <textarea
                    rows={2}
                    value={guestNotes}
                    onChange={(e) => setGuestNotes(e.target.value)}
                    placeholder={copy.notesPlaceholder}
                    className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-xs resize-none"
                  />
                </div>

                {submitError && (
                  <div className="p-2.5 rounded-xl bg-destructive/10 text-destructive text-xs font-semibold">
                    {submitError}
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-hover text-primary-foreground font-bold py-3 text-xs uppercase tracking-wider cursor-pointer"
                  >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                    <span>{isSubmitting ? copy.submittingBtn : copy.sendReservationBtn}</span>
                  </button>
                  <a
                    href={buildWhatsAppLink("quick")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-emerald-600/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-bold py-3 px-5 text-xs uppercase tracking-wider"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{copy.sendWhatsAppBtn}</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </PageShell>
  );
}
