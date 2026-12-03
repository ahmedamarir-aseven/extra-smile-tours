import { useState } from "react";
import { Calculator, Users, Sparkles, MessageCircle, ShieldCheck, Check } from "lucide-react";
import { useTranslation } from "@/services/i18n";
import { useCurrency } from "@/services/currency";
import type { Tour } from "@/data/tours";
import { calculateTourEstimate, getTourPricingRule } from "@/data/tourPricing";
import { buildWhatsAppUrl } from "@/data/contactInfo";

interface TourPriceCalculatorProps {
  tour: Tour;
}

export function TourPriceCalculator({ tour }: TourPriceCalculatorProps) {
  const { t, language } = useTranslation();
  const { formatPrice } = useCurrency();
  const rule = getTourPricingRule(tour.slug, tour.from);
  const [adults, setAdults] = useState<number>(2);
  const [children, setChildren] = useState<number>(0);
  const [comfortTier, setComfortTier] = useState<"standard" | "deluxe" | "luxury">("standard");
  const [mode, setMode] = useState<"private" | "shared">(() =>
    rule.groupTiers ? "private" : rule.privateCarTotal || rule.privatePerPerson ? "shared" : "private",
  );

  const totalGuests = adults + children;
  const estimate = calculateTourEstimate({
    slug: tour.slug,
    fallbackFrom: tour.from,
    adults,
    children,
    mode,
    comfortTier,
    durationStr: tour.duration,
  });

  const adultPrice = estimate.unitDisplayEur;
  const totalPrice = estimate.totalEur;

  const calcUi = {
    EN: {
      bestRate: "Best Rate Guarantee",
      approx: "approx.",
      bookQuote: "Book This Quote",
      v1: "Private Vehicle",
      v2: "Fuel & Chauffeur",
      v3: "No Hidden Fees",
      tiers: [
        { id: "standard", label: "Standard", hint: "Authentic Riad" },
        { id: "deluxe", label: "Deluxe", hint: "Superior Boutique" },
        { id: "luxury", label: "Luxury", hint: "5-Star Royal VIP" },
      ],
    },
    FR: {
      bestRate: "Meilleur Tarif Garanti",
      approx: "env.",
      bookQuote: "Réserver ce Devis",
      v1: "Véhicule Privé",
      v2: "Chauffeur & Carburant",
      v3: "Sans Frais Cachés",
      tiers: [
        { id: "standard", label: "Standard", hint: "Riad Authentique" },
        { id: "deluxe", label: "Deluxe", hint: "Boutique Supérieur" },
        { id: "luxury", label: "Luxe", hint: "5 Étoiles Royal VIP" },
      ],
    },
    ES: {
      bestRate: "Mejor Tarifa Garantizada",
      approx: "aprox.",
      bookQuote: "Reservar Presupuesto",
      v1: "Vehículo Privado",
      v2: "Chófer y Combustible",
      v3: "Sin Cargos Ocultos",
      tiers: [
        { id: "standard", label: "Estándar", hint: "Riad Auténtico" },
        { id: "deluxe", label: "Deluxe", hint: "Boutique Superior" },
        { id: "luxury", label: "Lujo", hint: "5 Estrellas Royal VIP" },
      ],
    },
    AR: {
      bestRate: "أفضل سعر مضمون",
      approx: "حوالي",
      bookQuote: "احجز هذا العرض",
      v1: "سيارة خاصة",
      v2: "الوقود والسائق",
      v3: "بدون رسوم خفية",
      tiers: [
        { id: "standard", label: "أساسي", hint: "رياض أصيل" },
        { id: "deluxe", label: "ديلوكس", hint: "بوتيك راقٍ" },
        { id: "luxury", label: "فاخر", hint: "5 نجوم ملكي VIP" },
      ],
    },
  }[language];

  const whatsappMessage = `Hello Extra Smile Travel! I configured a quote for "${tour.name}" (${tour.duration}):\n- Party: ${adults} adult(s), ${children} child(ren)\n- Tier: ${comfortTier.toUpperCase()}\n- Estimated Quote: €${totalPrice} (approx. €${adultPrice}/adult)\nPlease confirm availability and details.`;
  const whatsappUrl = buildWhatsAppUrl(whatsappMessage);

  return (
    <div className="bg-card border border-border/80 rounded-3xl p-5 sm:p-7 shadow-soft space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-border/60">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
            <Calculator className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-foreground text-base sm:text-lg">
              {t.calculator.title}
            </h4>
            <p className="text-[11px] text-muted-foreground font-light">
              {t.calculator.subtitle}
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-[10px] font-bold uppercase tracking-wider">
          {calcUi.bestRate}
        </span>
      </div>

      {/* Guest Counters */}
      <div className="grid grid-cols-2 gap-3 text-xs">
        {/* Adults */}
        <div className="p-3 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
          <span className="font-semibold text-foreground block">{t.calculator.adults}</span>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setAdults((prev) => Math.max(1, prev - 1))}
              className="w-7 h-7 rounded-lg bg-card border border-border/70 font-bold hover:bg-muted transition cursor-pointer flex items-center justify-center"
            >
              -
            </button>
            <span className="font-bold text-sm text-foreground">{adults}</span>
            <button
              type="button"
              onClick={() => setAdults((prev) => Math.min(20, prev + 1))}
              className="w-7 h-7 rounded-lg bg-card border border-border/70 font-bold hover:bg-muted transition cursor-pointer flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>

        {/* Children */}
        <div className="p-3 rounded-2xl bg-muted/40 border border-border/60 space-y-2">
          <span className="font-semibold text-foreground block">{t.calculator.children}</span>
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setChildren((prev) => Math.max(0, prev - 1))}
              className="w-7 h-7 rounded-lg bg-card border border-border/70 font-bold hover:bg-muted transition cursor-pointer flex items-center justify-center"
            >
              -
            </button>
            <span className="font-bold text-sm text-foreground">{children}</span>
            <button
              type="button"
              onClick={() => setChildren((prev) => Math.min(10, prev + 1))}
              className="w-7 h-7 rounded-lg bg-card border border-border/70 font-bold hover:bg-muted transition cursor-pointer flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Experience / Accommodation Tier */}
      {(rule.groupTiers || rule.sharedPrice || rule.privateCarTotal || rule.privatePerPerson) && (
        <div className="space-y-2">
          {(rule.sharedPrice || rule.privateCarTotal || rule.privatePerPerson) && (
            <div className="grid grid-cols-2 gap-2 text-xs pb-1">
              <button
                type="button"
                onClick={() => setMode("shared")}
                className={`p-2 rounded-xl border font-semibold transition cursor-pointer ${
                  mode === "shared"
                    ? "bg-ink text-white border-ink"
                    : "border-border/60 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                Shared ({formatPrice(rule.sharedPrice || rule.baseEur)} pp)
              </button>
              <button
                type="button"
                onClick={() => setMode("private")}
                className={`p-2 rounded-xl border font-semibold transition cursor-pointer ${
                  mode === "private"
                    ? "bg-ink text-white border-ink"
                    : "border-border/60 text-muted-foreground hover:bg-muted/40"
                }`}
              >
                Private (
                {rule.privateCarTotal
                  ? `${formatPrice(rule.privateCarTotal)} / car`
                  : `${formatPrice(rule.privatePerPerson || rule.baseEur)} pp`}
                )
              </button>
            </div>
          )}

          {rule.groupTiers && mode === "private" && (
            <div className="grid grid-cols-4 gap-1.5 text-[11px]">
              {[
                { label: "Solo", val: rule.groupTiers.solo, active: totalGuests <= 1 },
                { label: "2 pax", val: rule.groupTiers.two, active: totalGuests === 2 },
                { label: "3–4 pax", val: rule.groupTiers.threeFour, active: totalGuests >= 3 && totalGuests <= 4 },
                { label: "5–6 pax", val: rule.groupTiers.fiveSix, active: totalGuests >= 5 },
              ].map((tier) => (
                <div
                  key={tier.label}
                  className={`p-2 rounded-xl border text-center ${
                    tier.active
                      ? "bg-primary/15 border-primary font-bold text-ink"
                      : "border-border/60 text-muted-foreground bg-muted/20"
                  }`}
                >
                  <div className="opacity-75">{tier.label}</div>
                  <div className="font-bold">{formatPrice(tier.val)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="space-y-2">
        <label className="text-xs font-semibold text-foreground block">
          {t.calculator.comfortOption}
        </label>
        <div className="grid grid-cols-3 gap-2 text-xs">
          {calcUi.tiers.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => setComfortTier(tier.id as any)}
              className={`p-2.5 rounded-xl border text-center transition cursor-pointer ${
                comfortTier === tier.id
                  ? "bg-primary/10 border-primary font-bold text-primary-deep shadow-2xs"
                  : "border-border/60 text-muted-foreground hover:bg-muted/40"
              }`}
            >
              <div className="leading-tight">{tier.label}</div>
              <div className="text-[10px] opacity-70 font-light mt-0.5">{tier.hint}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Dynamic Total Price Box */}
      <div className="p-4 rounded-2xl bg-[#F6F1E3] dark:bg-amber-950/40 border border-[#ECE2CA] dark:border-amber-800/40 flex items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-medium text-amber-900/80 dark:text-amber-200/90 block">
            {t.common.totalEstimated} ({totalGuests} {t.common.guests})
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
            {formatPrice(totalPrice)}
          </div>
          <span className="text-[10px] text-muted-foreground font-light">
            {estimate.isCarRate
              ? `${formatPrice(adultPrice)} / car (1–4 pax)`
              : `${calcUi.approx} ${formatPrice(adultPrice)} ${t.common.perPerson}`}
          </span>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 text-xs uppercase tracking-wider shadow-xs hover:shadow transition"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>{calcUi.bookQuote}</span>
        </a>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground uppercase tracking-widest font-medium pt-1">
        <span className="inline-flex items-center gap-1">
          <Check className="w-3 h-3 text-emerald-600 shrink-0" />
          <span>{calcUi.v1}</span>
        </span>
        <span>•</span>
        <span className="inline-flex items-center gap-1">
          <Check className="w-3 h-3 text-emerald-600 shrink-0" />
          <span>{calcUi.v2}</span>
        </span>
        <span>•</span>
        <span className="inline-flex items-center gap-1">
          <Check className="w-3 h-3 text-emerald-600 shrink-0" />
          <span>{calcUi.v3}</span>
        </span>
      </div>
    </div>
  );
}
