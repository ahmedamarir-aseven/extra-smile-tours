import type { LanguageCode } from "@/services/translations";

export interface GroupTierRates {
  solo: number;
  two: number;
  threeFour: number;
  fiveSix: number;
}

export interface TourPricingRule {
  unit: "pp" | "car";
  baseEur: number;
  groupTiers?: GroupTierRates;
  sharedPrice?: number;
  privateCarTotal?: number;
  privatePerPerson?: number;
  minPax?: number;
  luxuryAddon?: { amount: number; perNight?: boolean };
  rateNote: string;
}

/**
 * Official pricing table & group-tier reduction rules matching the 65-tour catalog PDF.
 */
export const TOUR_PRICING_RULES: Record<string, TourPricingRule> = {
  // 1. Multi-Day Grand Circuits (01 - 06)
  "casablanca-6day": {
    unit: "pp",
    baseEur: 790,
    groupTiers: { solo: 1340, two: 790, threeFour: 600, fiveSix: 520 },
    rateNote: "Private, per person based on 2 pax · Mid-range riads + std camp (half board)",
  },
  "chefchaouen-sahara-6day": {
    unit: "pp",
    baseEur: 820,
    groupTiers: { solo: 1390, two: 820, threeFour: 620, fiveSix: 540 },
    rateNote: "Private, per person based on 2 pax · Mid-range riads + std camp (half board)",
  },
  "marrakech-tangier-7day": {
    unit: "pp",
    baseEur: 990,
    groupTiers: { solo: 1680, two: 990, threeFour: 750, fiveSix: 650 },
    rateNote: "Private, per person based on 2 pax · Mid-range riads + std camp (half board)",
  },
  "imperial-cities-chefchaouen-8day": {
    unit: "pp",
    baseEur: 1090,
    groupTiers: { solo: 1850, two: 1090, threeFour: 830, fiveSix: 720 },
    rateNote: "Private, per person based on 2 pax · Mid-range riads + std camp (half board)",
  },
  "morocco-discovery-10day": {
    unit: "pp",
    baseEur: 1390,
    groupTiers: { solo: 2360, two: 1390, threeFour: 1060, fiveSix: 920 },
    rateNote: "Private, per person based on 2 pax · Mid-range riads + std camp (half board)",
  },
  "toubkal-sahara-5day": {
    unit: "pp",
    baseEur: 620,
    groupTiers: { solo: 1050, two: 620, threeFour: 470, fiveSix: 410 },
    rateNote: "Private, per person based on 2 pax · Guide, mule, refuge + std camp",
  },

  // 2. Sahara Desert Tours (07 - 17, plus #31 Ouzoud 2-day)
  "merzouga-3day": {
    unit: "pp",
    baseEur: 360,
    groupTiers: { solo: 610, two: 360, threeFour: 270, fiveSix: 240 },
    sharedPrice: 110,
    luxuryAddon: { amount: 90 },
    rateNote: "Private (2 pax base) · Std camp · Luxury +€90 pp · Shared tour €110 pp",
  },
  "marrakech-fes-3day": {
    unit: "pp",
    baseEur: 390,
    groupTiers: { solo: 660, two: 390, threeFour: 300, fiveSix: 260 },
    sharedPrice: 130,
    rateNote: "Private (2 pax base) · Std camp · Shared tour €130 pp",
  },
  "fes-marrakech-3day": {
    unit: "pp",
    baseEur: 390,
    groupTiers: { solo: 660, two: 390, threeFour: 300, fiveSix: 260 },
    sharedPrice: 130,
    rateNote: "Private (2 pax base) · Std camp · Shared tour €130 pp",
  },
  "merzouga-4day": {
    unit: "pp",
    baseEur: 470,
    groupTiers: { solo: 800, two: 470, threeFour: 360, fiveSix: 310 },
    luxuryAddon: { amount: 90, perNight: true },
    rateNote: "Private (2 pax base) · Std camp · Luxury +€90 pp/night",
  },
  "zagora-merzouga-4day": {
    unit: "pp",
    baseEur: 490,
    groupTiers: { solo: 830, two: 490, threeFour: 370, fiveSix: 320 },
    rateNote: "Private (2 pax base) · Std camps · Luxury on request",
  },
  "marrakech-fes-4day": {
    unit: "pp",
    baseEur: 490,
    groupTiers: { solo: 830, two: 490, threeFour: 370, fiveSix: 320 },
    luxuryAddon: { amount: 90 },
    rateNote: "Private (2 pax base) · Std camp · Luxury +€90 pp",
  },
  "erg-chigaga-4day": {
    unit: "pp",
    baseEur: 650,
    groupTiers: { solo: 1110, two: 650, threeFour: 490, fiveSix: 430 },
    rateNote: "Private 4x4 + driver & Chigaga camp · Based on 2 pax",
  },
  "zagora-2day": {
    unit: "pp",
    baseEur: 220,
    groupTiers: { solo: 370, two: 220, threeFour: 170, fiveSix: 150 },
    sharedPrice: 75,
    rateNote: "Private (2 pax base) · Std camp · Shared tour €75 pp",
  },
  "ouarzazate-fint-2day": {
    unit: "pp",
    baseEur: 230,
    groupTiers: { solo: 390, two: 230, threeFour: 170, fiveSix: 150 },
    rateNote: "Private (2 pax base) · Hotel/kasbah half board",
  },
  "morocco-kasbah-5day": {
    unit: "pp",
    baseEur: 590,
    groupTiers: { solo: 1000, two: 590, threeFour: 450, fiveSix: 390 },
    rateNote: "Private (2 pax base) · Hotels + std camp, half board",
  },
  "agadir-merzouga-4day": {
    unit: "pp",
    baseEur: 520,
    groupTiers: { solo: 880, two: 520, threeFour: 400, fiveSix: 340 },
    rateNote: "Private (2 pax base) · Hotels + std camp, half board",
  },

  // 3. Day Trips & Full-Day Excursions (18 - 30)
  "marrakech-ourika": {
    unit: "pp",
    baseEur: 20,
    privateCarTotal: 90,
    rateNote: "Shared group €20 pp · Private car (1–4 pax): €90 total · Lunch extra",
  },
  "marrakech-agafay": {
    unit: "pp",
    baseEur: 35,
    privatePerPerson: 60,
    rateNote: "Shared: transfer, camel, dinner & show €35 pp · Private car: €60 pp",
  },
  "marrakech-ozoud": {
    unit: "pp",
    baseEur: 25,
    privateCarTotal: 140,
    rateNote: "Shared group €25 pp · Private car (1–4 pax): €140 total · Boat & guide extra",
  },
  "telouet-aitbenhaddou": {
    unit: "car",
    baseEur: 160,
    rateNote: "Private car, total price for 1–4 pax · Guide & entries extra",
  },
  "oukaimden-ski-atlas": {
    unit: "pp",
    baseEur: 30,
    privateCarTotal: 110,
    rateNote: "Shared group €30 pp · Private car (1–4 pax): €110 total · Ski/sled rental extra",
  },
  "villa-pool-day-pass": {
    unit: "pp",
    baseEur: 35,
    rateNote: "Per person · Includes pool day access & lunch",
  },
  "agadir-marrakech-day": {
    unit: "car",
    baseEur: 200,
    rateNote: "Private car, total price for 1–4 pax · Long day (3h each way)",
  },
  "casablanca-marrakech-day": {
    unit: "car",
    baseEur: 220,
    rateNote: "Private car, total price for 1–4 pax · Long day (2.5h each way)",
  },
  "casablanca-fez-day": {
    unit: "car",
    baseEur: 220,
    rateNote: "Private car, total price for 1–4 pax · 3.5h each way · Fes guide extra",
  },
  "casablanca-rabat-day": {
    unit: "car",
    baseEur: 110,
    rateNote: "Private car, total price for 1–4 pax · Entries extra",
  },
  "fez-chefchaouen-day": {
    unit: "pp",
    baseEur: 40,
    privateCarTotal: 150,
    rateNote: "Shared group €40 pp · Private car (1–4 pax): €150 total",
  },
  "fez-volubilis-meknes": {
    unit: "pp",
    baseEur: 35,
    privateCarTotal: 110,
    rateNote: "Shared group €35 pp · Private car (1–4 pax): €110 total · Volubilis entry extra",
  },
  "tangier-chefchaouen-day": {
    unit: "pp",
    baseEur: 45,
    privateCarTotal: 150,
    rateNote: "Shared group €45 pp · Private car (1–4 pax): €150 total",
  },

  // 4. Atlas Mountains & Valley Escapes (31 - 34)
  "ouzoud-iminifri-2day": {
    unit: "pp",
    baseEur: 220,
    groupTiers: { solo: 370, two: 220, threeFour: 170, fiveSix: 150 },
    rateNote: "Private (2 pax base) · Hotel half board",
  },
  "marrakech-imlil": {
    unit: "pp",
    baseEur: 25,
    privateCarTotal: 110,
    rateNote: "Shared group €25 pp · Private car (1–4 pax): €110 total · Lunch extra",
  },
  "atlas-mountains-day": {
    unit: "pp",
    baseEur: 25,
    privateCarTotal: 100,
    rateNote: "Shared group €25 pp · Private car (1–4 pax): €100 total · Lunch extra",
  },
  "imlil-kasbah-toubkal": {
    unit: "pp",
    baseEur: 90,
    minPax: 2,
    rateNote: "Private, min 2 pax · Kasbah du Toubkal lunch + village walk included",
  },

  // 5. Atlantic Coastal Excursions (35 - 39)
  "marrakech-essaouira": {
    unit: "pp",
    baseEur: 22,
    privateCarTotal: 130,
    rateNote: "Shared group €22 pp · Private car (1–4 pax): €130 total",
  },
  "marrakech-essaouira-2day": {
    unit: "pp",
    baseEur: 220,
    groupTiers: { solo: 370, two: 220, threeFour: 170, fiveSix: 150 },
    rateNote: "Private (2 pax base) · Boutique Riad B&B in Essaouira",
  },
  "marrakech-agadir": {
    unit: "pp",
    baseEur: 40,
    privateCarTotal: 200,
    rateNote: "Shared group €40 pp · Private car (1–4 pax): €200 total",
  },
  "essaouira-private": {
    unit: "car",
    baseEur: 130,
    rateNote: "Private car, total price for 1–4 pax",
  },
  "agadir-day": {
    unit: "car",
    baseEur: 200,
    rateNote: "Private car, total price for 1–4 pax",
  },

  // 6. Historical & Cultural Tours (40 - 45)
  "blue-pearl": {
    unit: "pp",
    baseEur: 520,
    groupTiers: { solo: 880, two: 520, threeFour: 400, fiveSix: 340 },
    rateNote: "Private (2 pax base) · Mid-range riads, half board",
  },
  "marrakech-walking": {
    unit: "pp",
    baseEur: 30,
    minPax: 2,
    rateNote: "Licensed guide, half day, min 2 pax",
  },
  "fez-city-tour": {
    unit: "pp",
    baseEur: 30,
    minPax: 2,
    rateNote: "Licensed guide, half day, min 2 pax",
  },
  "casablanca-city-tour": {
    unit: "pp",
    baseEur: 45,
    rateNote: "Per person · Hassan II Mosque entry extra",
  },
  "casablanca-day": {
    unit: "pp",
    baseEur: 50,
    privateCarTotal: 220,
    rateNote: "Shared group €50 pp · Private car (1–4 pax): €220 total · Mosque entry extra",
  },
  "ouarzazate-day": {
    unit: "pp",
    baseEur: 28,
    privateCarTotal: 160,
    rateNote: "Shared group €28 pp · Private car (1–4 pax): €160 total · Entries extra",
  },

  // 7. Desert & Palm Grove Outdoor Activities (46 - 53)
  "hot-air-balloon": {
    unit: "pp",
    baseEur: 165,
    rateNote: "Shared basket, hotel transfer + breakfast",
  },
  "quad-palmeraie": {
    unit: "pp",
    baseEur: 40,
    rateNote: "2h ride, mint tea & hotel transfer included",
  },
  "agafay-buggy": {
    unit: "pp",
    baseEur: 65,
    rateNote: "€130 per buggy (2 seats) · 2h ride & transfer",
  },
  "paragliding-kik": {
    unit: "pp",
    baseEur: 70,
    rateNote: "Per person · Tandem flight + transfer",
  },
  "zipline-terres-amanar": {
    unit: "pp",
    baseEur: 40,
    rateNote: "Per person · Aerial park + transfer",
  },
  "jet-ski-lalla": {
    unit: "pp",
    baseEur: 50,
    rateNote: "Per person · Jet ski session + transfer",
  },
  "taghazout-surf": {
    unit: "pp",
    baseEur: 35,
    rateNote: "Per person · Coaching, board & wetsuit",
  },
  "sandboarding-agafay": {
    unit: "pp",
    baseEur: 20,
    rateNote: "Per person · Board & dune session",
  },

  // 8. Nature & Trekking Adventures (54 - 58)
  "toubkal-2day": {
    unit: "pp",
    baseEur: 210,
    groupTiers: { solo: 360, two: 210, threeFour: 160, fiveSix: 140 },
    rateNote: "Private (2 pax base) · Guide, mule, refuge, meals & transfer",
  },
  "toubkal-3day": {
    unit: "pp",
    baseEur: 290,
    groupTiers: { solo: 490, two: 290, threeFour: 220, fiveSix: 190 },
    rateNote: "Private (2 pax base) · Guide, mule, refuge, meals & transfer",
  },
  "atlas-trek-3day": {
    unit: "pp",
    baseEur: 260,
    groupTiers: { solo: 440, two: 260, threeFour: 200, fiveSix: 170 },
    rateNote: "Private (2 pax base) · Guide, mule, gîtes, meals & transfer",
  },
  "toubkal-4day": {
    unit: "pp",
    baseEur: 360,
    groupTiers: { solo: 610, two: 360, threeFour: 270, fiveSix: 240 },
    rateNote: "Private (2 pax base) · Guide, mule, refuge/gîtes & meals",
  },
  "marrakech-ait-bouguemaz": {
    unit: "pp",
    baseEur: 380,
    groupTiers: { solo: 650, two: 380, threeFour: 290, fiveSix: 250 },
    rateNote: "Private (2 pax base) · Guide, gîtes, meals & transfer",
  },

  // 9. Moroccan Culinary & Wellness Experiences (59 - 62)
  "royal-riad": {
    unit: "pp",
    baseEur: 290,
    rateNote: "Per person · 3-day Moroccan heritage rituals",
  },
  "fantasia-chez-ali": {
    unit: "pp",
    baseEur: 49,
    rateNote: "Per person · Dinner & horsemen show",
  },
  "moroccan-cooking-class": {
    unit: "pp",
    baseEur: 35,
    rateNote: "Per person · Market cooking class + souk tour",
  },
  "marrakech-hammam-spa": {
    unit: "pp",
    baseEur: 35,
    rateNote: "Per person · Traditional black-soap hammam & argan massage",
  },

  // 10. Private Airport & Intercity Transfers (63 - 65)
  "marrakech-airport-transfer": {
    unit: "car",
    baseEur: 15,
    rateNote: "Per car (1–4 pax), not per person",
  },
  "intercity-private-transfer": {
    unit: "car",
    baseEur: 120,
    rateNote: "From €120 / car (1–4 pax) · Final rate depends on route",
  },
  "vip-mercedes-vclass-transfer": {
    unit: "car",
    baseEur: 75,
    rateNote: "From €75 / car · Mercedes V-Class luxury MPV",
  },
};

export function getTourPricingRule(slug: string, fallbackFrom?: string): TourPricingRule {
  if (slug in TOUR_PRICING_RULES) {
    return TOUR_PRICING_RULES[slug];
  }
  const parsed = parseInt((fallbackFrom || "45").replace(/[^\d]/g, ""), 10) || 45;
  return {
    unit: "pp",
    baseEur: parsed,
    rateNote: "Private Morocco experience",
  };
}

export function getTierUnitPrice(tiers: GroupTierRates, totalGuests: number): number {
  if (totalGuests <= 1) return tiers.solo;
  if (totalGuests === 2) return tiers.two;
  if (totalGuests <= 4) return tiers.threeFour;
  return tiers.fiveSix;
}

export function getUnitLabel(rule: TourPricingRule, lang: LanguageCode): string {
  if (rule.unit === "car") {
    return {
      EN: "/ car",
      FR: "/ véhicule",
      ES: "/ coche",
      AR: "/ سيارة",
    }[lang];
  }
  return {
    EN: "/ person",
    FR: "/ pers.",
    ES: "/ pers.",
    AR: "/ شخص",
  }[lang];
}

export function formatTourPriceTag(
  slug: string,
  rawFrom: string | undefined,
  formatPrice: (eurAmount: number | string) => string,
  lang: LanguageCode,
): string {
  const rule = getTourPricingRule(slug, rawFrom);
  const formatted = formatPrice(rawFrom || rule.baseEur);
  return rule.unit === "car" ? `${formatted} ${getUnitLabel(rule, lang)}` : formatted;
}

export interface TourEstimateResult {
  totalEur: number;
  unitDisplayEur: number;
  isCarRate: boolean;
  appliedMode: "private" | "shared";
  vehiclesNeeded: number;
  activeTierLabel?: string;
}

export function calculateTourEstimate(options: {
  slug: string;
  fallbackFrom?: string;
  adults: number;
  children: number;
  mode?: "private" | "shared";
  comfortTier?: "standard" | "deluxe" | "luxury";
  durationStr?: string;
}): TourEstimateResult {
  const rule = getTourPricingRule(options.slug, options.fallbackFrom);
  const adults = Math.max(1, options.adults);
  const children = Math.max(0, options.children);
  const totalGuests = adults + children;
  const durationDays = parseInt((options.durationStr || "1").match(/\d+/)?.[0] || "1", 10);

  // Pure per-car routes (#21, #24-27, #38-39, #63-65)
  if (rule.unit === "car") {
    const vehiclesNeeded = Math.max(1, Math.ceil(totalGuests / 4));
    const totalEur = rule.baseEur * vehiclesNeeded;
    return {
      totalEur,
      unitDisplayEur: rule.baseEur,
      isCarRate: true,
      appliedMode: "private",
      vehiclesNeeded,
    };
  }

  // Day trips with optional flat Private Car (1-4 pax) rate when user chooses private mode
  const hasCarUpgrade = Boolean(rule.privateCarTotal);
  const defaultMode: "private" | "shared" =
    options.mode ||
    (rule.groupTiers ? "private" : hasCarUpgrade || rule.privatePerPerson ? "shared" : "private");

  if (defaultMode === "private" && rule.privateCarTotal) {
    const vehiclesNeeded = Math.max(1, Math.ceil(totalGuests / 4));
    const totalEur = rule.privateCarTotal * vehiclesNeeded;
    return {
      totalEur,
      unitDisplayEur: rule.privateCarTotal,
      isCarRate: true,
      appliedMode: "private",
      vehiclesNeeded,
    };
  }

  if (defaultMode === "private" && rule.privatePerPerson) {
    const adultRate = rule.privatePerPerson;
    const totalEur = Math.round(adults * adultRate + children * adultRate * 0.5);
    return {
      totalEur,
      unitDisplayEur: adultRate,
      isCarRate: false,
      appliedMode: "private",
      vehiclesNeeded: 1,
    };
  }

  // Multi-day shared alternative (e.g. Merzouga 3-day €110 pp, Zagora 2-day €75 pp)
  if (defaultMode === "shared" && rule.sharedPrice) {
    const adultRate = rule.sharedPrice;
    const totalEur = Math.round(adults * adultRate + children * adultRate * 0.5);
    return {
      totalEur,
      unitDisplayEur: adultRate,
      isCarRate: false,
      appliedMode: "shared",
      vehiclesNeeded: 1,
    };
  }

  // Multi-day private group tiers (Solo / 2 pax / 3-4 pax / 5-6 pax reduction)
  if (rule.groupTiers) {
    const adultRate = getTierUnitPrice(rule.groupTiers, totalGuests);
    let luxuryAddOnPerPax = 0;
    if (options.comfortTier === "deluxe") {
      luxuryAddOnPerPax = Math.round(adultRate * 0.25);
    } else if (options.comfortTier === "luxury") {
      if (rule.luxuryAddon) {
        const nights = rule.luxuryAddon.perNight ? Math.max(1, durationDays - 1) : 1;
        luxuryAddOnPerPax = rule.luxuryAddon.amount * nights;
      } else {
        luxuryAddOnPerPax = Math.round(adultRate * 0.5);
      }
    }
    const perAdult = adultRate + luxuryAddOnPerPax;
    const totalEur = Math.round(adults * perAdult + children * perAdult * 0.5);
    const activeTierLabel =
      totalGuests <= 1
        ? "Solo"
        : totalGuests === 2
          ? "2 pax"
          : totalGuests <= 4
            ? "3–4 pax"
            : "5–6+ pax";

    return {
      totalEur,
      unitDisplayEur: perAdult,
      isCarRate: false,
      appliedMode: "private",
      vehiclesNeeded: Math.max(1, Math.ceil(totalGuests / 6)),
      activeTierLabel,
    };
  }

  // Standard / min-2 pax / fixed pp activities
  const minPax = rule.minPax || 1;
  const effectiveAdults = totalGuests < minPax ? minPax : adults;
  const comfortMult =
    options.comfortTier === "deluxe" ? 1.25 : options.comfortTier === "luxury" ? 1.5 : 1;
  const perAdult = Math.round(rule.baseEur * comfortMult);
  const totalEur = Math.round(
    effectiveAdults * perAdult + (totalGuests < minPax ? 0 : children * perAdult * 0.5),
  );

  return {
    totalEur,
    unitDisplayEur: perAdult,
    isCarRate: false,
    appliedMode: defaultMode,
    vehiclesNeeded: 1,
  };
}
