import { mapDestinations, mapDestTranslations, type MapDestination } from "@/components/MoroccoMapExplorer";
import { tours, type Tour } from "@/data/tours";
import type { LanguageCode } from "@/services/i18n";
import { localizeTour } from "@/services/tourLocalization";

export type RegionFilterKey = "all" | "marrakech" | "atlas" | "desert" | "coast" | "north";
export type ExpCategoryKey = "all" | "adventure" | "nature" | "culture" | "desert" | "wellness";
export type AccomTierKey = "self" | "standard" | "riad" | "luxury";
export type PaceKey = "relaxed" | "balanced" | "active";
export type TravelStyleKey = "private" | "group";
export type FinishModeKey = "round_trip" | "last_stop";

export interface BuilderDestinationMeta {
  id: string;
  regionKey: Exclude<RegionFilterKey, "all">;
  recommendedStay: Record<LanguageCode, string>;
  defaultNights: number;
  isGateway?: boolean;
}

export const BUILDER_DESTINATIONS: BuilderDestinationMeta[] = [
  {
    id: "marrakech",
    regionKey: "marrakech",
    defaultNights: 2,
    isGateway: true,
    recommendedStay: { EN: "1–3 days", FR: "1 à 3 jours", ES: "1–3 días", AR: "1–3 أيام" },
  },
  {
    id: "agafay",
    regionKey: "marrakech",
    defaultNights: 1,
    recommendedStay: { EN: "Half-day / 1 night", FR: "Demi-journée / 1 nuit", ES: "Medio día / 1 noche", AR: "نصف يوم / ليلة" },
  },
  {
    id: "atlas",
    regionKey: "atlas",
    defaultNights: 1,
    recommendedStay: { EN: "Day trip / 2 days", FR: "Excursion / 2 jours", ES: "Excursión / 2 días", AR: "رحلة يومية / يومان" },
  },
  {
    id: "imlil",
    regionKey: "atlas",
    defaultNights: 1,
    recommendedStay: { EN: "1–2 days", FR: "1 à 2 jours", ES: "1–2 días", AR: "1–2 يوم" },
  },
  {
    id: "essaouira",
    regionKey: "coast",
    defaultNights: 2,
    recommendedStay: { EN: "1–2 days", FR: "1 à 2 jours", ES: "1–2 días", AR: "1–2 يوم" },
  },
  {
    id: "casablanca",
    regionKey: "coast",
    defaultNights: 1,
    isGateway: true,
    recommendedStay: { EN: "1 day stopover", FR: "Étape 1 jour", ES: "Escala 1 día", AR: "توقف يوم واحد" },
  },
  {
    id: "fes",
    regionKey: "north",
    defaultNights: 2,
    isGateway: true,
    recommendedStay: { EN: "1–2 days", FR: "1 à 2 jours", ES: "1–2 días", AR: "1–2 يوم" },
  },
  {
    id: "chefchaouen",
    regionKey: "north",
    defaultNights: 1,
    recommendedStay: { EN: "1–2 days", FR: "1 à 2 jours", ES: "1–2 días", AR: "1–2 يوم" },
  },
  {
    id: "aitbenhaddou",
    regionKey: "desert",
    defaultNights: 1,
    recommendedStay: { EN: "Stop or 1 night", FR: "Étape ou 1 nuit", ES: "Parada o 1 noche", AR: "توقف أو ليلة" },
  },
  {
    id: "ouarzazate",
    regionKey: "desert",
    defaultNights: 1,
    recommendedStay: { EN: "1 night gateway", FR: "Étape 1 nuit", ES: "1 noche puerta desierto", AR: "ليلة بوابة الصحراء" },
  },
  {
    id: "dades",
    regionKey: "desert",
    defaultNights: 1,
    recommendedStay: { EN: "1 night valley", FR: "1 nuit vallée", ES: "1 noche valle", AR: "ليلة بالوادي" },
  },
  {
    id: "todra",
    regionKey: "desert",
    defaultNights: 1,
    recommendedStay: { EN: "Canyon walk / 1 night", FR: "Balade gorge / 1 nuit", ES: "Caminata cañón", AR: "مشي بالمضيق" },
  },
  {
    id: "merzouga",
    regionKey: "desert",
    defaultNights: 2,
    recommendedStay: { EN: "2 days (1–2 nights)", FR: "2 jours (1–2 nuits)", ES: "2 días (1–2 noches)", AR: "يومان (1–2 ليلة)" },
  },
  {
    id: "zagora",
    regionKey: "desert",
    defaultNights: 1,
    recommendedStay: { EN: "1–2 days", FR: "1 à 2 jours", ES: "1–2 días", AR: "1–2 يوم" },
  },
];

export function getLocalizedStopInfo(id: string, language: LanguageCode): {
  raw: MapDestination;
  name: string;
  badge: string;
  region: string;
  description: string;
  meta: BuilderDestinationMeta;
} | null {
  const raw = mapDestinations.find((d) => d.id === id);
  const meta = BUILDER_DESTINATIONS.find((m) => m.id === id);
  if (!raw || !meta) return null;

  const tr = mapDestTranslations[language]?.[id];
  return {
    raw,
    meta,
    name: tr?.name || raw.name,
    badge: tr?.badge || raw.badge,
    region: tr?.region || raw.region,
    description: tr?.description || raw.description,
  };
}

export function parseEurPrice(from?: string): number {
  if (!from) return 45;
  const num = parseInt(from.replace(/[^\d]/g, ""), 10);
  return Number.isFinite(num) && num > 0 ? num : 45;
}

/* ──────────────── MOROCCO ROAD DISTANCE & DRIVE TIME MATRIX ──────────────── */

const MOUNTAIN_OR_DESERT_STOPS = new Set([
  "atlas",
  "imlil",
  "aitbenhaddou",
  "ouarzazate",
  "dades",
  "todra",
  "merzouga",
  "zagora",
  "chefchaouen",
]);

function haversineKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function estimateRoadLeg(fromId: string, toId: string): { distanceKm: number; driveHours: number } {
  if (fromId === toId) return { distanceKm: 0, driveHours: 0 };
  const a = mapDestinations.find((d) => d.id === fromId);
  const b = mapDestinations.find((d) => d.id === toId);
  if (!a || !b) return { distanceKm: 0, driveHours: 0 };

  const airKm = haversineKm(a.lat, a.lng, b.lat, b.lng);
  const mountainPass = MOUNTAIN_OR_DESERT_STOPS.has(fromId) || MOUNTAIN_OR_DESERT_STOPS.has(toId);
  const roadKm = Math.max(18, Math.round(airKm * (mountainPass ? 1.48 : 1.24)));
  const avgSpeedKmh = mountainPass ? 55 : 74;
  const rawHours = roadKm / avgSpeedKmh;
  const driveHours = Math.max(0.5, Math.round(rawHours * 2) / 2);
  return { distanceKm: roadKm, driveHours };
}

export function optimizeStopSequence(stopIds: string[]): string[] {
  if (stopIds.length <= 2) return [...stopIds];
  // Start from the preferred Morocco gateway priority if present, else first selected stop
  const startId = ["marrakech", "casablanca", "fes"].find((g) => stopIds.includes(g)) || stopIds[0];
  const remaining = new Set(stopIds);
  const ordered: string[] = [startId];
  remaining.delete(startId);

  let current = startId;
  while (remaining.size > 0) {
    let bestNext = "";
    let bestKm = Infinity;
    for (const candidate of remaining) {
      const { distanceKm } = estimateRoadLeg(current, candidate);
      if (distanceKm < bestKm) {
        bestKm = distanceKm;
        bestNext = candidate;
      }
    }
    if (!bestNext) break;
    ordered.push(bestNext);
    remaining.delete(bestNext);
    current = bestNext;
  }

  return ordered;
}

/* ──────────────── EXPERIENCES CATALOG LINKED BY DESTINATION ──────────────── */

export interface BuilderExperience {
  slug: string;
  tour: Tour;
  stopIds: string[];
  primaryStopId: string;
  expCategory: Exclude<ExpCategoryKey, "all">;
  priceEur: number;
}

const EXPERIENCE_STOP_MAP: Array<{
  slug: string;
  stopIds: string[];
  expCategory: Exclude<ExpCategoryKey, "all">;
}> = [
  { slug: "marrakech-walking", stopIds: ["marrakech"], expCategory: "culture" },
  { slug: "moroccan-cooking-class", stopIds: ["marrakech"], expCategory: "wellness" },
  { slug: "marrakech-hammam-spa", stopIds: ["marrakech"], expCategory: "wellness" },
  { slug: "hot-air-balloon", stopIds: ["marrakech"], expCategory: "adventure" },
  { slug: "quad-palmeraie", stopIds: ["marrakech"], expCategory: "adventure" },
  { slug: "fantasia-chez-ali", stopIds: ["marrakech"], expCategory: "culture" },
  { slug: "villa-pool-day-pass", stopIds: ["marrakech"], expCategory: "wellness" },
  { slug: "marrakech-ourika", stopIds: ["marrakech", "atlas"], expCategory: "nature" },
  { slug: "marrakech-ozoud", stopIds: ["marrakech", "atlas"], expCategory: "nature" },

  { slug: "marrakech-agafay", stopIds: ["agafay", "marrakech"], expCategory: "desert" },
  { slug: "agafay-buggy", stopIds: ["agafay"], expCategory: "adventure" },
  { slug: "sandboarding-agafay", stopIds: ["agafay", "merzouga"], expCategory: "desert" },
  { slug: "jet-ski-lalla", stopIds: ["agafay", "marrakech"], expCategory: "adventure" },

  { slug: "marrakech-imlil", stopIds: ["imlil", "atlas"], expCategory: "nature" },
  { slug: "atlas-mountains-day", stopIds: ["atlas", "imlil"], expCategory: "nature" },
  { slug: "imlil-kasbah-toubkal", stopIds: ["imlil"], expCategory: "nature" },
  { slug: "zipline-terres-amanar", stopIds: ["atlas", "imlil"], expCategory: "adventure" },
  { slug: "paragliding-kik", stopIds: ["atlas"], expCategory: "adventure" },
  { slug: "toubkal-2day", stopIds: ["imlil", "atlas"], expCategory: "adventure" },

  { slug: "marrakech-essaouira", stopIds: ["essaouira", "marrakech"], expCategory: "nature" },
  { slug: "essaouira-private", stopIds: ["essaouira"], expCategory: "culture" },
  { slug: "marrakech-essaouira-2day", stopIds: ["essaouira"], expCategory: "culture" },
  { slug: "taghazout-surf", stopIds: ["essaouira"], expCategory: "adventure" },

  { slug: "casablanca-city-tour", stopIds: ["casablanca"], expCategory: "culture" },
  { slug: "casablanca-rabat-day", stopIds: ["casablanca"], expCategory: "culture" },

  { slug: "fez-city-tour", stopIds: ["fes"], expCategory: "culture" },
  { slug: "fez-volubilis-meknes", stopIds: ["fes"], expCategory: "culture" },
  { slug: "fez-chefchaouen-day", stopIds: ["fes", "chefchaouen"], expCategory: "culture" },
  { slug: "tangier-chefchaouen-day", stopIds: ["chefchaouen"], expCategory: "culture" },

  { slug: "telouet-aitbenhaddou", stopIds: ["aitbenhaddou", "ouarzazate"], expCategory: "culture" },
  { slug: "ouarzazate-day", stopIds: ["ouarzazate", "aitbenhaddou"], expCategory: "culture" },
  { slug: "ouarzazate-fint-2day", stopIds: ["ouarzazate", "aitbenhaddou"], expCategory: "desert" },

  { slug: "merzouga-3day", stopIds: ["merzouga", "dades", "todra"], expCategory: "desert" },
  { slug: "marrakech-fes-3day", stopIds: ["merzouga", "fes", "dades", "todra"], expCategory: "desert" },
  { slug: "zagora-2day", stopIds: ["zagora", "ouarzazate"], expCategory: "desert" },
  { slug: "erg-chigaga-4day", stopIds: ["zagora", "merzouga"], expCategory: "desert" },
];

export function getExperiencesForStops(stopIds: string[], language: LanguageCode): BuilderExperience[] {
  const stopSet = new Set(stopIds);
  const results: BuilderExperience[] = [];

  for (const mapping of EXPERIENCE_STOP_MAP) {
    const matchedStop = mapping.stopIds.find((sid) => stopSet.has(sid));
    if (!matchedStop) continue;
    const raw = tours.find((t) => t.slug === mapping.slug);
    if (!raw) continue;
    results.push({
      slug: raw.slug,
      tour: localizeTour(raw, language),
      stopIds: mapping.stopIds,
      primaryStopId: matchedStop,
      expCategory: mapping.expCategory,
      priceEur: parseEurPrice(raw.from),
    });
  }

  return results;
}

/* ──────────────── INTERACTIVE DAY-BY-DAY BUILDER & COST ESTIMATE ──────────────── */

export interface InteractiveDayNode {
  day: number;
  stopId: string;
  stopName: string;
  fromStopName?: string;
  isTransitDay: boolean;
  driveKm: number;
  driveHours: number;
  overnightName: string;
  assignedExperiences: BuilderExperience[];
}

export interface InteractiveItinerarySummary {
  totalDays: number;
  stopCount: number;
  totalDriveKm: number;
  totalDriveHours: number;
  freeDaysAllocated: number;
  dayNodes: InteractiveDayNode[];
  costs: {
    transportEur: number;
    activitiesEur: number;
    accommodationEur: number;
    totalEur: number;
    perPersonEur: number;
  };
}

export function buildInteractiveItinerary(params: {
  stopIds: string[];
  days: number;
  travelers: number;
  travelStyle: TravelStyleKey;
  pace: PaceKey;
  accomTier: AccomTierKey;
  finishMode: FinishModeKey;
  selectedExpSlugs: string[];
  expDayAssignments: Record<string, number>;
  language: LanguageCode;
}): InteractiveItinerarySummary {
  const {
    stopIds,
    days,
    travelers,
    travelStyle,
    pace,
    accomTier,
    finishMode,
    selectedExpSlugs,
    expDayAssignments,
    language,
  } = params;

  const safeDays = Math.min(Math.max(days, 1), 14);
  const safeTravelers = Math.max(travelers, 1);
  const activeStops = stopIds.length > 0 ? stopIds : ["marrakech"];
  const routeStops =
    finishMode === "round_trip" && activeStops.length > 1
      ? [...activeStops, activeStops[0]]
      : [...activeStops];

  // Compute total driving metrics across sequence
  let totalDriveKm = 0;
  let totalDriveHours = 0;
  const legs: Array<{ fromId: string; toId: string; km: number; hours: number }> = [];
  for (let i = 0; i < routeStops.length; i++) {
    const cur = routeStops[i];
    const prev = i > 0 ? routeStops[i - 1] : null;
    if (prev && prev !== cur) {
      const leg = estimateRoadLeg(prev, cur);
      totalDriveKm += leg.distanceKm;
      totalDriveHours += leg.driveHours;
      legs.push({ fromId: prev, toId: cur, km: leg.distanceKm, hours: leg.driveHours });
    } else {
      legs.push({ fromId: cur, toId: cur, km: 0, hours: 0 });
    }
  }

  // Allocate `safeDays` cleanly across `routeStops`
  const dayStops: Array<{
    stopId: string;
    fromStopId?: string;
    isTransit: boolean;
    km: number;
    hours: number;
  }> = [];

  if (safeDays <= routeStops.length) {
    // Condensed route fitting exact days requested
    for (let d = 0; d < safeDays; d++) {
      const idx = Math.min(Math.floor((d * routeStops.length) / safeDays), routeStops.length - 1);
      const stopId = routeStops[idx];
      const prevStopId = d > 0 ? dayStops[d - 1].stopId : undefined;
      const leg = prevStopId && prevStopId !== stopId ? estimateRoadLeg(prevStopId, stopId) : { distanceKm: 0, driveHours: 0 };
      dayStops.push({
        stopId,
        fromStopId: prevStopId && prevStopId !== stopId ? prevStopId : undefined,
        isTransit: leg.distanceKm > 0,
        km: leg.distanceKm,
        hours: leg.driveHours,
      });
    }
  } else {
    // Give each route stop 1 day first, then distribute remaining extra leisure days at core stays
    const extraDays = safeDays - routeStops.length;
    const perStopCounts = routeStops.map(() => 1);
    const weightOrder = routeStops
      .map((id, idx) => ({
        idx,
        weight:
          idx === routeStops.length - 1 && finishMode === "round_trip"
            ? 1
            : BUILDER_DESTINATIONS.find((b) => b.id === id)?.defaultNights || 1,
      }))
      .sort((a, b) => b.weight - a.weight);

    let left = extraDays;
    let cursor = 0;
    while (left > 0 && weightOrder.length > 0) {
      perStopCounts[weightOrder[cursor % weightOrder.length].idx] += 1;
      left -= 1;
      cursor += 1;
    }

    for (let sIdx = 0; sIdx < routeStops.length; sIdx++) {
      const curId = routeStops[sIdx];
      const prevId = sIdx > 0 ? routeStops[sIdx - 1] : undefined;
      const count = perStopCounts[sIdx];
      for (let k = 0; k < count; k++) {
        const isTransit = k === 0 && Boolean(prevId && prevId !== curId);
        const leg = isTransit && prevId ? estimateRoadLeg(prevId, curId) : { distanceKm: 0, driveHours: 0 };
        dayStops.push({
          stopId: curId,
          fromStopId: isTransit ? prevId : undefined,
          isTransit,
          km: leg.distanceKm,
          hours: leg.driveHours,
        });
      }
    }
  }

  const allAvailableExp = getExperiencesForStops(activeStops, language);
  const chosenExpList = selectedExpSlugs
    .map((slug) => allAvailableExp.find((e) => e.slug === slug))
    .filter((e): e is BuilderExperience => Boolean(e));

  // Assign each selected experience either to user's chosen day or best matching stop day
  const byDay = new Map<number, BuilderExperience[]>();
  for (let d = 1; d <= safeDays; d++) byDay.set(d, []);

  chosenExpList.forEach((exp) => {
    const manualDay = expDayAssignments[exp.slug];
    let targetDay =
      typeof manualDay === "number" && manualDay >= 1 && manualDay <= safeDays ? manualDay : 0;

    if (!targetDay) {
      // Find a non-transit day matching this experience's stop first, then any day matching stop, else Day 1
      const nonTransitMatch = dayStops.findIndex(
        (ds, i) => !ds.isTransit && exp.stopIds.includes(ds.stopId) && (byDay.get(i + 1)?.length || 0) < 2
      );
      if (nonTransitMatch >= 0) {
        targetDay = nonTransitMatch + 1;
      } else {
        const anyMatch = dayStops.findIndex((ds) => exp.stopIds.includes(ds.stopId));
        targetDay = anyMatch >= 0 ? anyMatch + 1 : 1;
      }
    }
    byDay.get(targetDay)?.push(exp);
  });

  const dayNodes: InteractiveDayNode[] = dayStops.map((ds, i) => {
    const dayNum = i + 1;
    const stopInfo = getLocalizedStopInfo(ds.stopId, language);
    const fromInfo = ds.fromStopId ? getLocalizedStopInfo(ds.fromStopId, language) : null;

    return {
      day: dayNum,
      stopId: ds.stopId,
      stopName: stopInfo?.name || ds.stopId,
      fromStopName: fromInfo?.name,
      isTransitDay: ds.isTransit,
      driveKm: ds.km,
      driveHours: ds.hours,
      overnightName: stopInfo?.name || ds.stopId,
      assignedExperiences: byDay.get(dayNum) || [],
    };
  });

  // Transparent indicative cost calculation
  const baseVehiclePerDay = travelStyle === "private" ? (safeTravelers >= 5 ? 165 : 135) : 70;
  const paceMult = pace === "active" ? 1.08 : pace === "relaxed" ? 0.95 : 1;
  const transportEur = Math.round((safeDays * baseVehiclePerDay + totalDriveKm * 0.16) * paceMult);

  const activitiesEur = chosenExpList.reduce((sum, exp) => sum + exp.priceEur * safeTravelers, 0);

  const accomPerNightPerRoom: Record<AccomTierKey, number> = {
    self: 0,
    standard: 75,
    riad: 135,
    luxury: 270,
  };
  const nights = Math.max(safeDays - 1, 0);
  const rooms = Math.max(Math.ceil(safeTravelers / 2), 1);
  const accommodationEur = nights * rooms * accomPerNightPerRoom[accomTier];

  const totalEur = transportEur + activitiesEur + accommodationEur;
  const perPersonEur = Math.round(totalEur / safeTravelers);

  return {
    totalDays: safeDays,
    stopCount: activeStops.length,
    totalDriveKm,
    totalDriveHours: Math.round(totalDriveHours * 10) / 10,
    freeDaysAllocated: Math.max(safeDays - routeStops.length, 0),
    dayNodes,
    costs: {
      transportEur,
      activitiesEur,
      accommodationEur,
      totalEur,
      perPersonEur,
    },
  };
}

export function getQuickWizardStopDefaults(destination: string, days: number): string[] {
  const dest = destination.toLowerCase();
  if (dest === "fes") {
    return days >= 6 ? ["fes", "chefchaouen", "merzouga", "marrakech"] : ["fes", "chefchaouen"];
  }
  if (dest === "chefchaouen") {
    return days >= 5 ? ["chefchaouen", "fes", "casablanca"] : ["chefchaouen", "fes"];
  }
  if (dest === "essaouira") {
    return days >= 4 ? ["marrakech", "essaouira", "agafay"] : ["marrakech", "essaouira"];
  }
  if (dest === "high atlas") {
    return days >= 4 ? ["marrakech", "imlil", "atlas", "aitbenhaddou"] : ["marrakech", "imlil", "atlas"];
  }
  if (dest === "merzouga") {
    return days >= 5
      ? ["marrakech", "aitbenhaddou", "dades", "merzouga", "fes"]
      : ["marrakech", "aitbenhaddou", "dades", "merzouga"];
  }
  if (dest.includes("grand morocco")) {
    return days >= 7
      ? ["marrakech", "aitbenhaddou", "dades", "merzouga", "fes", "chefchaouen"]
      : ["marrakech", "dades", "merzouga", "fes"];
  }
  // Default Marrakech-based progression by duration
  if (days <= 2) return ["marrakech", "agafay"];
  if (days <= 4) return ["marrakech", "aitbenhaddou", "dades", "merzouga"];
  if (days <= 6) return ["marrakech", "aitbenhaddou", "dades", "merzouga", "fes"];
  return ["marrakech", "aitbenhaddou", "dades", "merzouga", "fes", "chefchaouen"];
}
