import { tours, type Tour } from "@/data/tours";

export interface TripPreferences {
  destination: string;
  travelers: number;
  travelerType?: "solo" | "couple" | "friends" | "family" | "group";
  days: number;
  language: "EN" | "FR" | "AR" | "ES";
  interests: string[];
  travelPace?: "relaxed" | "balanced" | "active";
}

export interface GeneratedDayPlan {
  day: number;
  title: string;
  location: string;
  summary: string;
  overnight: string;
  matchedTourSlugs?: string[];
  matchedTours?: Tour[];
  matchedTourSlug?: string;
  matchedTourName?: string;
  /** Optional label for transit/multi-day stage days when no standalone day tour is needed */
  stageNote?: string;
  // Backwards compatibility optional fields
  morning?: string;
  afternoon?: string;
  evening?: string;
  localTip?: string;
  foodRecommendation?: string;
}

export interface GeneratedItinerary {
  headline: string;
  summary: string;
  destination: string;
  daysCount: number;
  travelersCount: number;
  travelerType?: TripPreferences["travelerType"];
  language: "EN" | "FR" | "AR" | "ES";
  recommendedTours: Tour[];
  /** Multi-day tour from catalog matching prefs.days closely (if any) */
  exactDurationMatchSlug?: string;
  /** Unique destination IDs (matching mapDestinations) visited along this route */
  tripDestinationIds: string[];
  dailySchedule: GeneratedDayPlan[];
  practicalTips: string[];
  engineUsed: "gemini_ai" | "curated_engine";
}

type Lang = "EN" | "FR" | "AR" | "ES";
type LocalizedText = Record<Lang, string>;

// Stored custom API key helper (kept for optional build-time VITE_GEMINI_API_KEY compatibility)
export const AI_STORAGE_KEY = "est_custom_gemini_key";

export function getCustomApiKey(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(AI_STORAGE_KEY) || import.meta.env.VITE_GEMINI_API_KEY || "";
}

export function setCustomApiKey(key: string): void {
  if (typeof window === "undefined") return;
  if (!key.trim()) {
    localStorage.removeItem(AI_STORAGE_KEY);
  } else {
    localStorage.setItem(AI_STORAGE_KEY, key.trim());
  }
}

export function parseTourDays(duration: string): number {
  const lower = duration.toLowerCase().trim();
  const dayMatch = lower.match(/(\d+)\s*day/);
  if (dayMatch) return Number(dayMatch[1]);
  if (lower.includes("hour")) return 0.5;
  if (lower.includes("min")) return 0.1;
  return 0;
}

function tourMatchesInterest(tour: Tour, interests: string[]): number {
  const fullText = `${tour.name} ${tour.blurb} ${tour.highlights.join(" ")} ${tour.category}`.toLowerCase();
  let bonus = 0;
  for (const raw of interests) {
    const interest = raw.toLowerCase();
    if (
      (interest.includes("history") || interest.includes("culture")) &&
      /medina|kasbah|unesco|palace|history|madrasa|mosque|royal|roman/.test(fullText)
    ) {
      bonus += 12;
    }
    if (
      (interest.includes("food") || interest.includes("gastronomy")) &&
      /tagine|tea|cooking|dinner|food|seafood|culinary|market/.test(fullText)
    ) {
      bonus += 14;
    }
    if (
      (interest.includes("nature") || interest.includes("hiking")) &&
      /atlas|valley|waterfall|hiking|gorge|trek|summit|mountain|cascade/.test(fullText)
    ) {
      bonus += 14;
    }
    if (
      (interest.includes("desert") || interest.includes("adventure")) &&
      /camel|dunes|quad|glamping|camp|sahara|buggy|zipline|balloon|paragliding|surf|sandboarding/.test(fullText)
    ) {
      bonus += 15;
    }
    if (
      interest.includes("photography") &&
      /blue|sunset|sunrise|panoramic|scenic|views|viewpoint|dunes/.test(fullText)
    ) {
      bonus += 10;
    }
    if (
      (interest.includes("shopping") || interest.includes("souk")) &&
      /souk|artisan|market|argan|tanneries|carpet/.test(fullText)
    ) {
      bonus += 10;
    }
    if (
      interest.includes("architecture") &&
      /riad|kasbah|palace|mosaic|zellige|mosque|madrasa/.test(fullText)
    ) {
      bonus += 10;
    }
    if (
      (interest.includes("nightlife") || interest.includes("rooftop")) &&
      /dinner|show|gnawa|sunset|campfire|starlit|hammam/.test(fullText)
    ) {
      bonus += 10;
    }
    if (
      (interest.includes("crafts") || interest.includes("wellness")) &&
      /hammam|spa|argan|pottery|tanneries|artisan|villa/.test(fullText)
    ) {
      bonus += 10;
    }
  }
  return bonus;
}

/**
 * Intelligent Tour Matching Algorithm:
 * Matches tours strongly by exact/close trip duration first, then destination affinity and interests.
 */
export function matchToursFromCatalog(prefs: TripPreferences): Tour[] {
  const destLower = prefs.destination.toLowerCase();
  const targetDays = Math.min(Math.max(prefs.days, 1), 14);

  const nonTransfers = tours.filter((t) => t.category !== "Transfers");

  const scored = nonTransfers.map((tour) => {
    let score = 0;
    const fullText = `${tour.name} ${tour.blurb} ${tour.highlights.join(" ")} ${tour.category}`.toLowerCase();
    const tourDays = parseTourDays(tour.duration);

    // 1. Duration fit (strong priority on matching the requested number of days)
    if (targetDays === 1) {
      if (tourDays <= 1 && tourDays > 0) score += 60;
      else score -= 40;
    } else {
      if (tourDays === targetDays) {
        score += 95;
      } else if (tourDays >= 2 && Math.abs(tourDays - targetDays) === 1) {
        score += 55;
      } else if (tourDays >= 2 && tourDays < targetDays) {
        score += 28 + Math.min(tourDays * 4, 20);
      } else if (tourDays > targetDays + 1) {
        score -= 55;
      } else if (tourDays <= 1) {
        // Standalone day excursions stay secondary in package showcase for multi-day trips
        score += targetDays <= 2 ? 18 : 4;
      }
    }

    // 2. Destination affinity
    if (destLower.includes("grand morocco") || destLower.includes("multi-city")) {
      if (tour.category === "Circuit Tour" || tour.category === "Desert Tour") score += 36;
    } else if (destLower === "marrakech") {
      if (fullText.includes("marrakech")) score += 28;
      if (targetDays >= 5 && tour.category === "Circuit Tour") score += 24;
    } else if (destLower === "high atlas") {
      if (/toubkal|imlil|atlas|ourika|ouzoud|bouguemaz/.test(tour.name.toLowerCase())) score += 55;
      else if (/atlas|imlil|toubkal|ourika|ouzoud|bouguemaz/.test(fullText)) score += 28;
    } else if (destLower === "merzouga") {
      if (/merzouga|sahara|erg chebbi|zagora|erg chigaga|kasbah|desert/.test(tour.name.toLowerCase())) score += 55;
      else if (/merzouga|sahara|erg chebbi|zagora|erg chigaga|kasbah|desert/.test(fullText)) score += 28;
    } else if (destLower === "fes") {
      if (/fes|fez|volubilis|meknes|chefchaouen/.test(fullText)) score += 38;
    } else if (destLower === "chefchaouen") {
      if (/chefchaouen|blue|rif|tangier|volubilis|fes/.test(fullText)) score += 38;
    } else if (destLower === "essaouira") {
      if (/essaouira|coastal|atlantic|surf/.test(fullText)) score += 38;
    } else if (destLower === "agadir") {
      if (/agadir|taghazout|surf|essaouira/.test(fullText)) score += 38;
    } else if (fullText.includes(destLower)) {
      score += 32;
    }

    // 3. Interest bonus
    score += tourMatchesInterest(tour, prefs.interests);

    return { tour, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 4).map((s) => s.tour);
}

/* ──────────────── CURATED ROUTE STAGES (ORGANIZED, NON-REPETITIVE) ──────────────── */

interface RouteStageTemplate {
  id: string;
  location: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  overnight: LocalizedText;
  candidateSlugs: string[];
  localTip: LocalizedText;
  foodRecommendation: LocalizedText;
}

const STAGES: Record<string, RouteStageTemplate> = {
  "marrakech-arrival": {
    id: "marrakech-arrival",
    location: { EN: "Marrakech", FR: "Marrakech", ES: "Marrakech", AR: "مراكش" },
    title: {
      EN: "Arrival & Medina Welcome Evening",
      FR: "Arrivée à Marrakech & Soirée d'Accueil",
      ES: "Llegada a Marrakech y Noche de Bienvenida",
      AR: "الوصول إلى مراكش وأمسية الترحيب",
    },
    summary: {
      EN: "Private VIP transfer to your Marrakech riad with mint tea, followed by a relaxed sunset orientation around Koutoubia and Jemaa el-Fnaa.",
      FR: "Accueil privé à l'aéroport et installation dans votre riad avec thé à la menthe, puis découverte douce de la Koutoubia et de Jemaa el-Fnaa au coucher du soleil.",
      ES: "Traslado privado a tu riad en Marrakech con té a la menta y paseo al atardecer junto a la Koutoubia y la plaza Jemaa el-Fnaa.",
      AR: "استقبال خاص وتوصيل إلى الرياض مع شاي النعناع، تليه جولة مسائية هادئة عند جامع الكتبية وساحة جامع الفنا.",
    },
    overnight: { EN: "Marrakech", FR: "Marrakech", ES: "Marrakech", AR: "مراكش" },
    candidateSlugs: ["marrakech-hammam-spa", "fantasia-chez-ali", "marrakech-walking"],
    localTip: {
      EN: "Keep small Moroccan Dirham notes on hand for terrace mint tea and artisan tips.",
      FR: "Gardez quelques billets en Dirhams pour les pauses thé en terrasse et petits achats.",
      ES: "Lleve dírhams en efectivo para té en terrazas y pequeñas compras artesanales.",
      AR: "احتفظوا بعملة الدرهم المغربي نقداً للاستراحات والمشتريات الصغيرة.",
    },
    foodRecommendation: {
      EN: "Slow-cooked Lamb Tanjia Marrakchia on a candlelit rooftop terrace.",
      FR: "Tanjia marrakchia mijotée sur une terrasse panoramique éclairée aux bougies.",
      ES: "Tanjia marrakchí cocinada a fuego lento en una azotea panorámica.",
      AR: "طاجين الطنجية المراكشية على شرفة مطلة على المدينة العتيقة.",
    },
  },
  "marrakech-medina": {
    id: "marrakech-medina",
    location: { EN: "Marrakech", FR: "Marrakech", ES: "Marrakech", AR: "مراكش" },
    title: {
      EN: "Marrakech Palaces, Madrasas & Secret Souks",
      FR: "Palais de Marrakech, Jardins & Souks Artisans",
      ES: "Palacios de Marrakech, Jardines y Zocos Secretos",
      AR: "قصور مراكش والأسواق الحرفية العتيقة",
    },
    summary: {
      EN: "Explore Bahia Palace, Saadian Tombs, and the labyrinth of leather, brass, and spice souks with an official licensed city guide.",
      FR: "Visitez le Palais de la Bahia, les Tombeaux Saadiens et les ruelles des artisans du cuir, du cuivre et des épices avec un guide officiel.",
      ES: "Descubra el Palacio Bahía, las Tumbas Saadíes y los zocos tradicionales con un guía oficial de la ciudad.",
      AR: "جولة برفقة مرشد مرخص لاكتشاف قصر الباهية وقبور السعديين وأسواق التوابل والجلد والنحاس.",
    },
    overnight: { EN: "Marrakech", FR: "Marrakech", ES: "Marrakech", AR: "مراكش" },
    candidateSlugs: ["marrakech-walking", "moroccan-cooking-class", "marrakech-hammam-spa"],
    localTip: {
      EN: "Wear breathable linen and comfortable walking shoes through shaded medina lanes.",
      FR: "Privilégiez des chaussures souples et confortables pour arpenter les ruelles de la médina.",
      ES: "Use calzado cómodo para recorrer con tranquilidad las callejuelas de la medina.",
      AR: "ارتدوا أحذية مريحة للمشي في أزقة المدينة العتيقة.",
    },
    foodRecommendation: {
      EN: "Traditional 7-vegetable Friday Couscous or Mechoui slow-roasted lamb.",
      FR: "Couscous royal aux sept légumes ou méchoui fondant de la médina.",
      ES: "Cuscús tradicional de siete verduras o cordero Mechoui asado.",
      AR: "الكسكس المغربي بالسبع خضار أو اللحم المشوي التقليدي.",
    },
  },
  "marrakech-experiences": {
    id: "marrakech-experiences",
    location: { EN: "Marrakech Palmeraie", FR: "Palmeraie de Marrakech", ES: "Palmeral de Marrakech", AR: "نخيل مراكش" },
    title: {
      EN: "Sunrise Skies, Moroccan Culinary Art & Hammam",
      FR: "Montgolfière, Cuisine Marocaine & Détente au Riad",
      ES: "Globo al Amanecer, Cocina Marroquí y Hammam",
      AR: "منطاد الشروق وفن الطبخ المغربي والاسترخاء",
    },
    summary: {
      EN: "Float above the Palmeraie at sunrise or enjoy a hands-on market-to-table Moroccan cooking workshop, afternoon poolside leisure, or traditional eucalyptus hammam.",
      FR: "Survolez la palmeraie au lever du soleil, initiez-vous aux épices lors d'un atelier cuisine marocaine ou détendez-vous en hammam traditionnel.",
      ES: "Vuele en globo al amanecer, disfrute de una clase práctica de cocina marroquí o relájese en un hammam tradicional.",
      AR: "استمتعوا برحلة منطاد وقت الشروق أو ورشة الطبخ المغربي وجلسة حمام تقليدي مريحة.",
    },
    overnight: { EN: "Marrakech", FR: "Marrakech", ES: "Marrakech", AR: "مراكش" },
    candidateSlugs: ["hot-air-balloon", "moroccan-cooking-class", "quad-palmeraie", "villa-pool-day-pass", "marrakech-hammam-spa"],
    localTip: {
      EN: "Morning balloon flights depart before dawn with warm Berber breakfast after landing.",
      FR: "Les vols en montgolfière décollent à l'aube avec petit-déjeuner berbère à l'atterrissage.",
      ES: "Los vuelos en globo salen al amanecer con desayuno bereber al aterrizar.",
      AR: "تنطلق رحلات المنطاد قبل الفجر مع وجبة إفطار أمازيغية بعد الهبوط.",
    },
    foodRecommendation: {
      EN: "Hands-on chicken preserved-lemon tagine prepared fresh in a shaded riad courtyard.",
      FR: "Tajine de poulet au citron confit et olives préparé en cour intérieure.",
      ES: "Tajine de pollo al limón confitado preparado en el patio de un riad.",
      AR: "طاجين الدجاج بالليمون المصير والزيتون المحضر طازجاً.",
    },
  },
  "atlas-imlil": {
    id: "atlas-imlil",
    location: { EN: "High Atlas & Imlil", FR: "Haut Atlas & Imlil", ES: "Alto Atlas e Imlil", AR: "الأطلس الكبير وإمليل" },
    title: {
      EN: "High Atlas Valleys & Berber Villages (Imlil)",
      FR: "Vallées du Haut Atlas & Villages Berbères (Imlil)",
      ES: "Valles del Alto Atlas y Aldeas Bereberes (Imlil)",
      AR: "وديان الأطلس الكبير والقرى الأمازيغية (إمليل)",
    },
    summary: {
      EN: "Ascend into Toubkal National Park to terraced walnut groves, mountain waterfalls, and a rooftop Berber family tagine lunch facing snowy ridges.",
      FR: "Montez au cœur du Parc National du Toubkal entre noyers, cascades et hameaux berbères, avec déjeuner panoramique face aux sommets.",
      ES: "Suba al Parque Nacional del Toubkal entre nogales, cascadas y aldeas bereberes con almuerzo tradicional frente a las cumbres.",
      AR: "انطلقوا إلى حديقة توبقال الوطنية وسط بساتين الجوز والشلالات مع غداء طاجين أمازيغي مطل على القمم الثلجية.",
    },
    overnight: { EN: "Imlil / Marrakech", FR: "Imlil / Marrakech", ES: "Imlil / Marrakech", AR: "إمليل / مراكش" },
    candidateSlugs: ["marrakech-imlil", "atlas-mountains-day", "imlil-kasbah-toubkal", "marrakech-ourika", "zipline-terres-amanar", "paragliding-kik"],
    localTip: {
      EN: "Bring a light fleece or windbreaker even in spring — Atlas mountain air stays crisp.",
      FR: "Prévoyez une petite laine même au printemps : l'air reste frais en altitude.",
      ES: "Lleve una chaqueta ligera incluso en primavera, ya que el aire de montaña es fresco.",
      AR: "اصطحبوا سترة خفيفة لبرودة الطقس في المرتفعات الجبلية.",
    },
    foodRecommendation: {
      EN: "Wood-fired Berber Tafarnout bread with organic argan oil and mountain thyme honey.",
      FR: "Pain tafarnout chaud au feu de bois avec huile d'argan et miel de thym.",
      ES: "Pan Tafarnout recién horneado con aceite de argán y miel de montaña.",
      AR: "خبز تافرنوت الساخن مع زيت الأركان وعسل الزعتر الجبلي.",
    },
  },
  "ouzoud-waterfalls": {
    id: "ouzoud-waterfalls",
    location: { EN: "Ouzoud Cascades", FR: "Cascades d'Ouzoud", ES: "Cascadas de Ouzoud", AR: "شلالات أوزود" },
    title: {
      EN: "Ouzoud 110m Cascades & Olive Canyon",
      FR: "Cascades d'Ouzoud (110 m) & Macaques Sauvages",
      ES: "Cascadas de Ouzoud (110 m) y Macacos",
      AR: "شلالات أوزود ووديان الزيتون",
    },
    summary: {
      EN: "Journey through olive groves to North Africa's tallest 110-meter waterfalls, enjoy a riverside wooden boat ride near the spray, and spot wild Barbary macaques.",
      FR: "Rejoignez les plus hautes chutes du Maroc à travers les oliveraies, embarquez au pied des cascades et observez les macaques de Barbarie.",
      ES: "Visite las cascadas más altas del norte de África entre olivares, dé un paseo en barca y observe macacos en libertad.",
      AR: "رحلة إلى أعلى شلالات شمال أفريقيا وسط بساتين الزيتون مع جولة بالقارب الخشبي ورؤية القردة البرية.",
    },
    overnight: { EN: "Marrakech", FR: "Marrakech", ES: "Marrakech", AR: "مراكش" },
    candidateSlugs: ["marrakech-ozoud"],
    localTip: {
      EN: "Use shoes with steady grip for the terraced canyon steps down to the water.",
      FR: "Portez de bonnes baskets pour descendre et remonter les marches le long des chutes.",
      ES: "Use calzado con buen agarre para bajar los escalones hasta la base de las cascadas.",
      AR: "يُنصح بارتداء أحذية ثابتة ومريحة للنزول نحو مجرى الشلالات.",
    },
    foodRecommendation: {
      EN: "Cliffside Berber lamb & olive tagine facing rainbow mist over the cascades.",
      FR: "Tajine mijoté sur terrasse panoramique face aux arcs-en-ciel des chutes.",
      ES: "Tajine tradicional en una terraza con vistas directas a las cascadas.",
      AR: "طاجين تقليدي على الشرفات المطلة مباشرة على منظر الشلالات.",
    },
  },
  "agafay-desert": {
    id: "agafay-desert",
    location: { EN: "Agafay Desert", FR: "Désert d'Agafay", ES: "Desierto de Agafay", AR: "صحراء أكفاي" },
    title: {
      EN: "Agafay Stone Dunes Sunset & Starlit Camp",
      FR: "Coucher de Soleil au Désert d'Agafay & Bivouac",
      ES: "Atardecer en el Desierto de Agafay y Cena Bereber",
      AR: "غروب صحراء أكفاي وعشاء تحت النجوم",
    },
    summary: {
      EN: "Ride across sculpted moon-like desert ridges on camels or buggies at golden hour, followed by candlelit Moroccan dinner and acoustic fire-show under the stars.",
      FR: "Traversez les dunes minérales d'Agafay à dos de dromadaire ou en buggy au coucher du soleil, puis dînez aux chandelles sous le ciel étoilé.",
      ES: "Recorra las dunas minerales de Agafay en camello o buggy al atardecer antes de cenar a la luz de las velas bajo las estrellas.",
      AR: "جولة وقت الغروب على الجمال أو الباغي في تلال أكفاي تليها أمسية عشاء على ضوء الشموع تحت النجوم.",
    },
    overnight: { EN: "Agafay Camp / Marrakech", FR: "Camp Agafay / Marrakech", ES: "Campamento Agafay / Marrakech", AR: "مخيم أكفاي / مراكش" },
    candidateSlugs: ["marrakech-agafay", "agafay-buggy", "sandboarding-agafay", "jet-ski-lalla"],
    localTip: {
      EN: "Bring a warm layer after sunset — desert camp evenings cool quickly once night falls.",
      FR: "Prévoyez un pull ou châle pour la soirée : la fraîcheur tombe vite dans le désert.",
      ES: "Lleve una prenda de abrigo para la noche al caer la temperatura.",
      AR: "يُنصح بسترة دافئة لفترة المساء بعد غروب الشمس.",
    },
    foodRecommendation: {
      EN: "Charcoal-grilled Berber brochettes, harira soup, and fresh spiced orange salad.",
      FR: "Soupe harira, brochettes berbères grillées et salade d'oranges à la cannelle.",
      ES: "Sopa harira, brochetas bereberes a la brasa y naranjas con canela.",
      AR: "شوربة الحريرة والمشويات الأمازيغية مع سلطة البرتقال بالقرفة.",
    },
  },
  "ait-ben-haddou-dades": {
    id: "ait-ben-haddou-dades",
    location: { EN: "Aït Ben Haddou & Dades Valley", FR: "Aït Ben Haddou & Vallée du Dadès", ES: "Aït Ben Haddou y Valle del Dades", AR: "آيت بن حدو ووادي دادس" },
    title: {
      EN: "High Atlas Crossing, UNESCO Aït Ben Haddou & Dades",
      FR: "Col du Tichka, Kasbah Aït Ben Haddou & Dadès",
      ES: "Puerto Tizi n'Tichka, Aït Ben Haddou y Valle del Dades",
      AR: "ممر تيزي نتيشكا وقصبة آيت بن حدو ووادي دادس",
    },
    summary: {
      EN: "Cross the dramatic Tizi n'Tichka pass (2,260m) to UNESCO earthen fortress Aït Ben Haddou, continue past Ouarzazate's cinema road and Skoura's palm oases to Dades Valley.",
      FR: "Franchissez le Tizi n'Tichka (2 260 m), explorez le ksar UNESCO d'Aït Ben Haddou, puis suivez la Route des Mille Kasbahs jusqu'aux gorges du Dadès.",
      ES: "Cruce el puerto Tizi n'Tichka (2.260 m), recorra la kasbah UNESCO de Aït Ben Haddou y avance por el Valle de las Rosas hasta Dades.",
      AR: "اعبروا ممر تيزي نتيشكا نحو قصبة آيت بن حدو المصنفة في اليونسكو ثم طريق ألف قصبة وواحات النخيل حتى وادي دادس.",
    },
    overnight: { EN: "Dades Valley", FR: "Vallée du Dadès", ES: "Valle del Dades", AR: "وادي دادس" },
    candidateSlugs: ["telouet-aitbenhaddou", "ouarzazate-day"],
    localTip: {
      EN: "Climb to the top granary of Aït Ben Haddou for golden desert horizon views.",
      FR: "Montez jusqu'au grenier fortifié tout en haut du ksar pour une vue imprenable.",
      ES: "Suba hasta el granero superior de la kasbah para disfrutar de vistas panorámicas.",
      AR: "اصعدوا إلى قمة القصبة للاستمتاع بإطلالة شاملة على الوادي.",
    },
    foodRecommendation: {
      EN: "Prune & almond lamb tagine served with rose-water infused pastries in Kelaat M'Gouna.",
      FR: "Tajine aux pruneaux et amandes grillées dans la Vallée des Roses.",
      ES: "Tajine de cordero con ciruelas y almendras en el Valle de las Rosas.",
      AR: "طاجين البرقوق واللوز في منطقة وادي الورود.",
    },
  },
  "todra-merzouga": {
    id: "todra-merzouga",
    location: { EN: "Todra Gorge & Merzouga", FR: "Gorges du Todra & Merzouga", ES: "Gargantas del Todra y Merzouga", AR: "مضيق تودغى ومرزوكة" },
    title: {
      EN: "Todra Canyon & Erg Chebbi Camel Caravan",
      FR: "Gorges du Todra & Dunes de Merzouga à Dromadaire",
      ES: "Gargantas del Todra y Caravana por las Dunas de Merzouga",
      AR: "مضيق تودغى وركوب الجمال في كثبان مرزوكة",
    },
    summary: {
      EN: "Stroll beneath Todra Gorge's 300-meter limestone cliffs before reaching Erg Chebbi for a sunset camel trek into your private luxury Sahara desert camp.",
      FR: "Marchez au pied des falaises vertigineuses de 300 m du Todra avant de rejoindre les dunes dorées d'Erg Chebbi pour votre méharée et nuit en camp de luxe.",
      ES: "Camine por los cañones de 300 metros de altura del Todra antes de llegar a Erg Chebbi para montar en camello hacia su jaima privada.",
      AR: "تجولوا بين الصخور الشاهقة في مضيق تودغى ثم انطلقوا على الجمال وقت الغروب نحو مخيم الصحراء الفاخر في عرق الشبي.",
    },
    overnight: { EN: "Merzouga Luxury Desert Camp", FR: "Bivouac de Luxe à Merzouga", ES: "Campamento de Lujo en Merzouga", AR: "مخيم صحراوي فاخر في مرزوكة" },
    candidateSlugs: [],
    localTip: {
      EN: "Pack a small overnight duffel bag for camp so main suitcases stay comfortably in the 4x4.",
      FR: "Préparez un petit sac souple pour la nuit au camp ; les valises restent en sécurité dans le 4x4.",
      ES: "Prepare una mochila ligera para la noche en el campamento dejando las maletas grandes en el vehículo.",
      AR: "حضروا حقيبة يد خفيفة للمبيت في المخيم بينما تبقى الحقائب الكبيرة في السيارة.",
    },
    foodRecommendation: {
      EN: "Berber Medfouna (stuffed Sahara nomad bread baked directly beneath hot embers).",
      FR: "Medfouna berbère du Tafilalet, la traditionnelle pizza du désert cuite sur pierre chaude.",
      ES: "Medfouna tradicional del Sahara, pan relleno con especias horneado sobre brasas.",
      AR: "المدفونة الفيلالية المحشوة بالأعشاب والتوابل الصحراوية.",
    },
  },
  "merzouga-nomads": {
    id: "merzouga-nomads",
    location: { EN: "Sahara & Khamlia", FR: "Sahara & Village de Khamlia", ES: "Sahara y Khamlia", AR: "صحراء مرزوكة وخملية" },
    title: {
      EN: "Sahara Sunrise, Khamlia Gnawa Music & Desert Nomads",
      FR: "Lever de Soleil sur les Dunes, Nomades & Musique Gnawa",
      ES: "Amanecer en el Sahara, Familias Nómadas y Música Gnawa",
      AR: "شروق الشمس في الصحراء ولقاء الرحل وموسيقى كناوة",
    },
    summary: {
      EN: "Watch sunrise paint the Sahara amber, then explore by 4x4 off-road tracks to share mint tea with nomadic Berber families, see fossil beds, and hear Khamlia Gnawa musicians.",
      FR: "Admirez l'aube sur Erg Chebbi puis partez en piste 4x4 à la rencontre des familles nomades, des sites fossilifères et des musiciens Gnawa de Khamlia.",
      ES: "Contemple el amanecer sobre Erg Chebbi, visite familias nómadas en 4x4, descubra canteras de fósiles y disfrute de la música Gnawa en Khamlia.",
      AR: "شاهدوا شروق الشمس فوق الكثبان الذهبية، تليها جولة بسيارة الدفع الرباعي لزيارة عائلات الرحل وقرية خملية لموسيقى كناوة.",
    },
    overnight: { EN: "Merzouga Desert Riad", FR: "Riad aux Portes des Dunes (Merzouga)", ES: "Riad junto a las Dunas (Merzouga)", AR: "رياض على حافة الكثبان (مرزوكة)" },
    candidateSlugs: [],
    localTip: {
      EN: "Ask your driver for sunset dune sandboarding right beside Rissani palm groves.",
      FR: "Profitez de la fin d'après-midi pour glisser en sandboard sur les dunes dorées.",
      ES: "Aproveche el atardecer para practicar sandboard en las grandes dunas de Erg Chebbi.",
      AR: "يمكنكم تجربة التزلج على الرمال وقت الأصيل قرب الكثبان الكبرى.",
    },
    foodRecommendation: {
      EN: "Spiced Sahara dates with roasted almond milk and charcoal Berber tagine.",
      FR: "Dattes Majhool du Tafilalet et tajine parfumé aux épices du désert.",
      ES: "Dátiles Majhool del Tafilalet con tajine aromático del desierto.",
      AR: "تمور المجهول الفيلالية وطاجين الصحراء المتبل بالأعشاب.",
    },
  },
  "ziz-fes": {
    id: "ziz-fes",
    location: { EN: "Ziz Valley & Middle Atlas", FR: "Vallée du Ziz & Moyen Atlas", ES: "Valle del Ziz y Atlas Medio", AR: "وادي زيز والأطلس المتوسط" },
    title: {
      EN: "Ziz Palm Oasis, Cedar Forest & Middle Atlas to Fes",
      FR: "Palmeraie du Ziz, Forêt de Cèdres d'Azrou & Fès",
      ES: "Palmeras del Valle del Ziz, Cedros de Azrou y Fez",
      AR: "واحة زيز وغابات الأرز بأزرو نحو فاس",
    },
    summary: {
      EN: "Travel north through the lush Ziz Valley palm canyon, cross the Middle Atlas highlands past Azrou's wild Barbary macaques and alpine Ifrane before arriving in Fes.",
      FR: "Remontez la somptueuse vallée du Ziz, traversez la forêt de cèdres d'Azrou peuplée de singes et l'étape alpine d'Ifrane jusqu'à Fès.",
      ES: "Recorra el gran palmeral del Valle del Ziz, los bosques de cedros de Azrou con monos salvajes y la villa alpina de Ifrane hacia Fez.",
      AR: "سافروا شمالاً عبر واحات النخيل في وادي زيز ثم غابات الأرز بأزرو وإفران الساحرة وصولاً إلى مدينة فاس.",
    },
    overnight: { EN: "Fes Medina", FR: "Médina de Fès", ES: "Medina de Fez", AR: "فاس" },
    candidateSlugs: [],
    localTip: {
      EN: "Pause above Errachidia for the iconic panoramic bend over Ziz Valley oasis.",
      FR: "Faites halte au belvédère du Ziz pour la vue célèbre sur des milliers de palmiers.",
      ES: "Pare en el mirador panorámico del Valle del Ziz sobre el río de palmeras.",
      AR: "توقفوا في مطل وادي زيز لالتقاط صور بانورامية رائعة لواحة النخيل.",
    },
    foodRecommendation: {
      EN: "Freshly grilled Middle Atlas river trout or hearty walnut vegetable tagine in Midelt.",
      FR: "Truite grillée du Moyen Atlas ou tajine aux noix lors de la pause à Midelt.",
      ES: "Trucha fresca del Atlas Medio o tajine de verduras durante la parada en Midelt.",
      AR: "سمك السلمون النهري المشوي أو طاجين الخضر والجوز في ميدلت.",
    },
  },
  "fes-medina": {
    id: "fes-medina",
    location: { EN: "Fes", FR: "Fès", ES: "Fez", AR: "فاس" },
    title: {
      EN: "Fes Imperial Medina, Tanneries & Al-Qarawiyyin",
      FR: "Médina Impériale de Fès, Tanneries & Médersas",
      ES: "Medina Imperial de Fez, Curtidurías y Al-Qarawiyyin",
      AR: "المدينة العتيقة لفاس والدباغة وجامعة القرويين",
    },
    summary: {
      EN: "Step inside Fes el-Bali's 9,000 alleys with a master city guide: see Chouara leather tanneries, Bou Inania Madrasa, ceramic workshops, and the Royal Palace bronze doors.",
      FR: "Explorez les 9 000 ruelles de Fès el-Bali avec guide privé : tanneries Chouara, médersa Bou Inania, potiers de zellige et portes d'or du Palais Royal.",
      ES: "Descubra los 9.000 callejones de Fez el-Bali con guía privado: curtidurías Chouara, madraza Bou Inania, talleres de cerámica y Palacio Real.",
      AR: "جولة مع مرشد مختص داخل فاس البالي لزيارة دار الدباغة الشوارة، المدرسة البوعنانية، وجامعة القرويين وورشات الفسيفساء.",
    },
    overnight: { EN: "Fes Medina", FR: "Médina de Fès", ES: "Medina de Fez", AR: "فاس" },
    candidateSlugs: ["fez-city-tour"],
    localTip: {
      EN: "Fresh mint sprigs at the tannery terraces neutralize leather scents naturally.",
      FR: "Le brin de menthe offert à l'entrée des tanneries rafraîchit agréablement l'odorat.",
      ES: "Acepte la ramita de menta fresca en las terrazas panorámicas de las curtidurías.",
      AR: "أغصان النعناع الطازجة في شرفات الدباغة تضفي انتعاشاً لطيفاً أثناء الزيارة.",
    },
    foodRecommendation: {
      EN: "Authentic Fassi Chicken Pastilla dusted with roasted almonds and cinnamon.",
      FR: "Authentique Pastilla fassie croustillante aux amandes grillées et fleur d'oranger.",
      ES: "Auténtica Pastilla tradicional de Fez con almendras tostadas y canela.",
      AR: "البسطيلة الفاسية الأصلية المقرمشة باللوز والقرفة.",
    },
  },
  "volubilis-chefchaouen": {
    id: "volubilis-chefchaouen",
    location: { EN: "Volubilis & Chefchaouen", FR: "Volubilis, Meknès & Chefchaouen", ES: "Volubilis, Meknes y Chefchaouen", AR: "وليلي ومكناس وشفشاون" },
    title: {
      EN: "Roman Volubilis Mosaics, Meknes & Blue Pearl Arrival",
      FR: "Volubilis Romain, Meknès & Arrivée à Chefchaouen",
      ES: "Ruinas Romanas de Volubilis, Meknes y Llegada a Chefchaouen",
      AR: "آثار وليلي الرومانية ومكناس والوصول إلى شفشاون",
    },
    summary: {
      EN: "Walk preserved Roman mosaic streets at UNESCO Volubilis, admire Bab Mansour in Meknes, and climb into the peaceful Rif Mountains to blue-washed Chefchaouen.",
      FR: "Visitez les mosaïques romaines de Volubilis et la porte impériale de Meknès avant de rejoindre les ruelles bleues de Chefchaouen dans le Rif.",
      ES: "Recorra los mosaicos romanos de Volubilis y Meknes antes de subir a las montañas del Rif rumbo a la Perla Azul, Chefchaouen.",
      AR: "استكشفوا الفسيفساء الرومانية في وليلي وباب المنصور بمكناس قبل التوجه نحو جبال الريف والمدينة الزرقاء شفشاون.",
    },
    overnight: { EN: "Chefchaouen", FR: "Chefchaouen", ES: "Chefchaouen", AR: "شفشاون" },
    candidateSlugs: ["fez-volubilis-meknes", "fez-chefchaouen-day"],
    localTip: {
      EN: "Reach Volubilis before midday heat for the clearest mosaic light and quietest colonnades.",
      FR: "Arrivez le matin à Volubilis pour la plus belle lumière sur les colonnes romaines.",
      ES: "Visite Volubilis por la mañana para disfrutar de mejor luz y menos calor.",
      AR: "زيارة آثار وليلي صباحاً توفر أفضل إضاءة للتصوير وطقساً معتدلاً.",
    },
    foodRecommendation: {
      EN: "Olive-infused Rif mountain tagine & local artisan goat cheese at Outa el-Hammam.",
      FR: "Fromage de chèvre frais du Rif et tajine parfumé aux olives locales.",
      ES: "Queso fresco de cabra del Rif y tajine tradicional con aceitunas locales.",
      AR: "جبن الماعز الريفي الطازج وطاجين الزيتون في ساحة وطاء الحمام.",
    },
  },
  "chefchaouen-blue": {
    id: "chefchaouen-blue",
    location: { EN: "Chefchaouen", FR: "Chefchaouen", ES: "Chefchaouen", AR: "شفشاون" },
    title: {
      EN: "Chefchaouen Indigo Lanes & Spanish Mosque Sunset",
      FR: "Chefchaouen la Perle Bleue & Mosquée Espagnole",
      ES: "Chefchaouen la Perla Azul y Atardecer en la Mezquita Española",
      AR: "أزقة شفشاون الزرقاء وغروب المسجد الإسباني",
    },
    summary: {
      EN: "Photograph quiet cobalt staircases at morning light, stroll Ras el-Maa waterfall springs and local wool weavers, then hike up to the Spanish Mosque for Rif valley sunset.",
      FR: "Flânez dès le matin dans les ruelles indigo paisibles, découvrez la source Ras el-Maa et terminez au belvédère panoramique de la Mosquée Espagnole.",
      ES: "Pasee por escaleras azul cobalto por la mañana, visite la fuente Ras el-Maa y suba al mirador de la Mezquita Española al atardecer.",
      AR: "جولة صباحية في الأزقة الزرقاء وشلال رأس الماء، تتوجها إطلالة الغروب الخلابة من المسجد الإسباني.",
    },
    overnight: { EN: "Chefchaouen", FR: "Chefchaouen", ES: "Chefchaouen", AR: "شفشاون" },
    candidateSlugs: ["tangier-chefchaouen-day", "fez-chefchaouen-day"],
    localTip: {
      EN: "08:00–10:00 AM gives pristine empty blue staircases for unforgettable portraits.",
      FR: "De 8h à 10h, les escaliers bleus sont calmes et idéaux pour de superbes photos.",
      ES: "De 8:00 a 10:00 de la mañana las calles azules están tranquilas para fotografiar.",
      AR: "الصباح الباكر بين الثامنة والعاشرة هو الوقت المثالي للتصوير في الأزقة الهادئة.",
    },
    foodRecommendation: {
      EN: "Sfenj doughnuts with spiced mint tea or slow-simmered Rif mountain vegetable soup.",
      FR: "Thé parfumé sur la place Uta el-Hammam avec pâtisseries artisanales au miel.",
      ES: "Té verde tradicional con pasteles de miel en la plaza Outa el-Hammam.",
      AR: "شاي بالنعناع والحلويات المحلية في ساحة وطاء الحمام.",
    },
  },
  "tangier-coast": {
    id: "tangier-coast",
    location: { EN: "Tangier", FR: "Tanger", ES: "Tánger", AR: "طنجة" },
    title: {
      EN: "Tangier Medina, Cap Spartel & Strait of Gibraltar",
      FR: "Tanger, Cap Spartel & Grottes d'Hercule",
      ES: "Tánger, Cabo Espartel y Cuevas de Hércules",
      AR: "طنجة وكاب سبارتيل ومغارة هرقل",
    },
    summary: {
      EN: "Travel across the northern hills to Tangier: visit whitewashed Kasbah museum overlook, stand where the Atlantic meets the Mediterranean at Cap Spartel, and tour Hercules Caves.",
      FR: "Découvrez la casbah blanche de Tanger, le Cap Spartel où se rejoignent Atlantique et Méditerranée et les célèbres Grottes d'Hercule.",
      ES: "Viaje al norte hasta Tánger para visitar su Kasbah, Cabo Espartel entre dos mares y las míticas Cuevas de Hércules.",
      AR: "توجهوا إلى عروس الشمال طنجة لزيارة القصبة وكاب سبارتيل عند ملتقى البحرين ومغارة هرقل.",
    },
    overnight: { EN: "Tangier (or Airport/Ferry Transfer)", FR: "Tanger (ou Transfert Départ)", ES: "Tánger (o Traslado Final)", AR: "طنجة (أو التوصيل للمغادرة)" },
    candidateSlugs: ["tangier-chefchaouen-day"],
    localTip: {
      EN: "Sip mint tea at historic Café Hafa terraced cliffs overlooking Spain across the strait.",
      FR: "Savourez un thé au légendaire Café Hafa face au détroit de Gibraltar.",
      ES: "Tome un té en el mítico Café Hafa frente al estrecho de Gibraltar.",
      AR: "لا تفوتوا شاي النعناع في مقهى الحافة التاريخي المطل على مضيق جبل طارق.",
    },
    foodRecommendation: {
      EN: "Fresh grilled Strait sea bass with northern lemon herb marinade.",
      FR: "Daurade fraîche du détroit grillée aux herbes et citron confit.",
      ES: "Pescado fresco del estrecho a la parrilla con limón y hierbas.",
      AR: "سمك البحر الطازج المشوي على الطريقة الشمالية بالليمون والأعشاب.",
    },
  },
  "rabat-casablanca": {
    id: "rabat-casablanca",
    location: { EN: "Rabat & Casablanca", FR: "Rabat & Casablanca", ES: "Rabat y Casablanca", AR: "الرباط والدار البيضاء" },
    title: {
      EN: "Imperial Rabat Kasbah & Casablanca Hassan II Mosque",
      FR: "Rabat Impériale & Mosquée Hassan II de Casablanca",
      ES: "Rabat Imperial y Mezquita Hassan II de Casablanca",
      AR: "الرباط قصبة الأوداية ومسجد الحسن الثاني بالدار البيضاء",
    },
    summary: {
      EN: "Explore the tranquil blue lanes of Rabat's Kasbah of the Udayas and Hassan Tower, then tour the breathtaking oceanfront Hassan II Mosque and Corniche in Casablanca.",
      FR: "Parcourez la paisible Kasbah des Oudayas et la Tour Hassan à Rabat, puis admirez l'architecture monumentale de la Mosquée Hassan II à Casablanca.",
      ES: "Recorra la Kasbah de los Udayas y la Torre Hassan en Rabat, y visite la majestuosa Mezquita Hassan II frente al Atlántico en Casablanca.",
      AR: "زوروا قصبة الأوداية وصومعة حسان في الرباط، ثم استمتعوا بروعة مسجد الحسن الثاني وكورنيش الدار البيضاء.",
    },
    overnight: { EN: "Casablanca / Rabat", FR: "Casablanca / Rabat", ES: "Casablanca / Rabat", AR: "الدار البيضاء / الرباط" },
    candidateSlugs: ["casablanca-city-tour", "casablanca-rabat-day", "casablanca-fez-day", "casablanca-marrakech-day"],
    localTip: {
      EN: "Modest knee-and-shoulder clothing allows interior guided tours inside Hassan II Mosque.",
      FR: "Prévoyez une tenue couvrant épaules et genoux pour la visite intérieure de la mosquée.",
      ES: "Vista ropa que cubra hombros y rodillas para acceder al interior de la mezquita.",
      AR: "يُراعى ارتداء ملابس محتشمة لدخول الجولات السياحية داخل مسجد الحسن الثاني.",
    },
    foodRecommendation: {
      EN: "Atlantic sea-breeze seafood grill along Casablanca's Corniche boardwalk.",
      FR: "Assiette de fruits de mer et poissons grillés face à l'océan Atlantique.",
      ES: "Mariscada fresca a la parrilla frente al Atlántico en la Corniche.",
      AR: "أطباق الأسماك المشوية الطازجة على كورنيش المحيط الأطلسي.",
    },
  },
  "essaouira-coast": {
    id: "essaouira-coast",
    location: { EN: "Essaouira", FR: "Essaouira", ES: "Essaouira", AR: "الصويرة" },
    title: {
      EN: "Essaouira Sea Ramparts, Blue Port & Argan Forest",
      FR: "Remparts d'Essaouira, Port Bleu & Arganeraie",
      ES: "Murallas de Essaouira, Puerto Azul y Bosques de Argán",
      AR: "أسوار الصويرة والميناء الأزرق وغابات الأركان",
    },
    summary: {
      EN: "Drive west past argan cooperatives to breezy UNESCO Essaouira: walk the medieval Skala cannon walls, choose fresh catch at the blue fishing port, and unwind by the Atlantic.",
      FR: "Traversez les forêts d'arganiers jusqu'à la cité côtière d'Essaouira, arpentez les remparts historiques Skala et savourez du poisson grillé au port.",
      ES: "Viaje hacia el Atlántico cruzando bosques de argán hasta Essaouira para pasear por sus murallas Skala y degustar pescado fresco en el puerto.",
      AR: "رحلة نحو الساحل الأطلسي إلى مدينة الصويرة العتيقة، مع زيارة تعاونيات الأركان والتنزه على أسوار الصقالة وتناول السمك المشوي بالميناء.",
    },
    overnight: { EN: "Essaouira (or Marrakech Return)", FR: "Essaouira (ou Retour Marrakech)", ES: "Essaouira (o Regreso a Marrakech)", AR: "الصويرة (أو العودة لمراكش)" },
    candidateSlugs: ["marrakech-essaouira", "essaouira-private", "taghazout-surf"],
    localTip: {
      EN: "Essaouira's sea breeze is refreshing all year — carry a light scarf for sunset ramparts.",
      FR: "Une brise atlantique rafraîchit Essaouira toute l'année ; prenez un foulard léger.",
      ES: "Lleve una prenda ligera por la brisa marina atlántica al caer la tarde.",
      AR: "نسيم المحيط في الصويرة منعش دائماً، لذا يُنصح بملابس خفيفة مناسبة للمساء.",
    },
    foodRecommendation: {
      EN: "Freshly caught Atlantic lobster, sardines, or sea bream grilled right at the harbor.",
      FR: "Sardines grillées, dorade fraîche ou homard choisis directement sur les étals du port.",
      ES: "Pescado fresco del día elegido y asado al carbón en el puerto azul.",
      AR: "أسماك طازجة مشوية على الفحم مباشرة في مرفأ الصويرة.",
    },
  },
  "agadir-taghazout": {
    id: "agadir-taghazout",
    location: { EN: "Agadir & Taghazout", FR: "Agadir & Taghazout", ES: "Agadir y Taghazout", AR: "أكادير وتغازوت" },
    title: {
      EN: "Agadir Kasbah Oufella, Golden Beach & Taghazout Surf",
      FR: "Agadir Kasbah Oufella, Baie Dorée & Taghazout",
      ES: "Agadir Kasbah Oufella, Playa Dorada y Taghazout",
      AR: "أكادير وقصبة أوفلا وشاطئ تغازوت",
    },
    summary: {
      EN: "Enjoy panoramic coastal views from Kasbah Oufella, browse fragrant spices at Souk El Had, and unwind or catch ocean swells at laid-back Taghazout surf village.",
      FR: "Admirez la baie depuis la Kasbah d'Agadir Oufella, flânez au Souk El Had puis détendez-vous sur les plages ensoleillées de Taghazout.",
      ES: "Disfrute las vistas desde la Kasbah Oufella, recorra el Zoco El Had y relájese en las playas surferas de Taghazout.",
      AR: "استمتعوا بالإطلالة من قصبة أكادير أوفلا وتسوقوا في سوق الأحد قبل الاسترخاء في قرية تغازوت الساحلية.",
    },
    overnight: { EN: "Agadir / Taghazout", FR: "Agadir / Taghazout", ES: "Agadir / Taghazout", AR: "أكادير / تغازوت" },
    candidateSlugs: ["marrakech-agadir", "agadir-day", "taghazout-surf"],
    localTip: {
      EN: "Sunset from Taghazout cliffs overlooks golden surf breaks all the way to Paradise Valley.",
      FR: "Les falaises de Taghazout offrent des couchers de soleil mémorables face à l'océan.",
      ES: "Atardeceres dorados inolvidables desde los acantilados de Taghazout.",
      AR: "لا تفوتوا منظر غروب الشمس فوق أمواج تغازوت.",
    },
    foodRecommendation: {
      EN: "Freshly grilled Atlantic calamari & Souss valley citrus salad on the marina.",
      FR: "Calamars grillés frais et agrumes du Souss sur la promenade maritime.",
      ES: "Calamares frescos a la plancha junto al paseo marítimo de Agadir.",
      AR: "المأكولات البحرية الطازجة وعصائر منطقة سوس على الواجهة البحرية.",
    },
  },
  "farewell-departure": {
    id: "farewell-departure",
    location: { EN: "Marrakech / Departure", FR: "Marrakech / Départ", ES: "Marrakech / Salida", AR: "مراكش / المغادرة" },
    title: {
      EN: "Leisure Morning, Riad Mint Tea & Private Airport Transfer",
      FR: "Matinée Douce, Derniers Souvenirs & Transfert Privé",
      ES: "Mañana Libre, Compras Finales y Traslado Privado al Aeropuerto",
      AR: "صباح هادئ وتوديع المغرب مع التوصيل الخاص للمطار",
    },
    summary: {
      EN: "Savor a relaxed breakfast in your riad courtyard, collect final spice or artisan gifts, and meet your private Extra Smile Travel chauffeur for seamless airport drop-off.",
      FR: "Savourez un dernier petit-déjeuner fleuri au riad, finalisez vos achats d'épices ou d'artisanat, puis transfert privé ponctuel jusqu'à votre vol.",
      ES: "Disfrute de su último desayuno en el riad, compras finales y traslado privado puntual al aeropuerto para su vuelo de regreso.",
      AR: "تناولوا فطوركم الأخير في هدوء الرياض مع وقت للتسوق الأخير، يليه توصيل خاص ومريح إلى المطار.",
    },
    overnight: { EN: "Departure Transfer Included", FR: "Transfert Aéroport Inclus", ES: "Traslado al Aeropuerto Incluido", AR: "شامل التوصيل للمطار" },
    candidateSlugs: [],
    localTip: {
      EN: "Extra Smile drivers pick up directly from your riad 2.5–3 hours before international flights.",
      FR: "Votre chauffeur vous récupère 2h30 à 3h avant votre vol pour un départ serein.",
      ES: "Su chófer le recogerá con 2,5 a 3 horas de antelación para volar sin estrés.",
      AR: "يصل سائقكم قبل الرحلة بساعتين ونصف إلى ثلاث ساعات لضمان مغادرة مريحة.",
    },
    foodRecommendation: {
      EN: "Freshly squeezed Moroccan orange juice, msemen flatbread, and wild mountain honey.",
      FR: "Jus d'oranges pressées, msemen chaud et miel traditionnel au petit-déjeuner.",
      ES: "Zumo de naranja recién exprimido, msemen calientes y miel artesanal.",
      AR: "عصير البرتقال الطازج والمسمن المغربي والعسل الطبيعي.",
    },
  },
};

function getLocalized(text: LocalizedText, lang: Lang): string {
  return text[lang] || text.EN;
}

/**
 * Selects a logically ordered sequence of stage IDs matching `destination`, `days`, and `interests`.
 * Never repeats placeholder days across Days 4..14.
 */
function selectOrderedStageIds(prefs: TripPreferences): string[] {
  const days = Math.min(Math.max(prefs.days, 1), 14);
  const dest = prefs.destination.toLowerCase();
  const wantsNatureOrAtlas = prefs.interests.some((i) => /nature|hiking|mountain/.test(i.toLowerCase()));
  const wantsDesert = prefs.interests.some((i) => /adventure|desert/.test(i.toLowerCase()));

  let masterArc: string[];

  if (dest === "high atlas") {
    masterArc = [
      "marrakech-arrival",
      "atlas-imlil",
      "ouzoud-waterfalls",
      "agafay-desert",
      "marrakech-medina",
      "ait-ben-haddou-dades",
      "essaouira-coast",
      "marrakech-experiences",
      "todra-merzouga",
      "merzouga-nomads",
      "ziz-fes",
      "fes-medina",
      "volubilis-chefchaouen",
      "farewell-departure",
    ];
  } else if (dest === "essaouira") {
    masterArc = [
      "marrakech-arrival",
      "essaouira-coast",
      "agadir-taghazout",
      "marrakech-medina",
      "atlas-imlil",
      "agafay-desert",
      "marrakech-experiences",
      "ouzoud-waterfalls",
      "ait-ben-haddou-dades",
      "todra-merzouga",
      "ziz-fes",
      "fes-medina",
      "volubilis-chefchaouen",
      "farewell-departure",
    ];
  } else if (dest === "agadir") {
    masterArc = [
      "agadir-taghazout",
      "essaouira-coast",
      "marrakech-arrival",
      "atlas-imlil",
      "agafay-desert",
      "marrakech-medina",
      "ait-ben-haddou-dades",
      "todra-merzouga",
      "merzouga-nomads",
      "ouzoud-waterfalls",
      "marrakech-experiences",
      "fes-medina",
      "chefchaouen-blue",
      "farewell-departure",
    ];
  } else if (dest === "fes") {
    masterArc = [
      "fes-medina",
      "volubilis-chefchaouen",
      "chefchaouen-blue",
      "tangier-coast",
      "rabat-casablanca",
      "ziz-fes",
      "todra-merzouga",
      "merzouga-nomads",
      "ait-ben-haddou-dades",
      "marrakech-medina",
      "atlas-imlil",
      "agafay-desert",
      "essaouira-coast",
      "farewell-departure",
    ];
  } else if (dest === "chefchaouen") {
    masterArc = [
      "volubilis-chefchaouen",
      "chefchaouen-blue",
      "tangier-coast",
      "fes-medina",
      "ziz-fes",
      "todra-merzouga",
      "merzouga-nomads",
      "ait-ben-haddou-dades",
      "marrakech-medina",
      "atlas-imlil",
      "essaouira-coast",
      "rabat-casablanca",
      "marrakech-experiences",
      "farewell-departure",
    ];
  } else if (dest === "merzouga") {
    if (days === 5) {
      return [
        "marrakech-arrival",
        "ait-ben-haddou-dades",
        "todra-merzouga",
        "merzouga-nomads",
        "farewell-departure",
      ];
    }
    masterArc = [
      "marrakech-arrival",
      "ait-ben-haddou-dades",
      "todra-merzouga",
      "merzouga-nomads",
      "ziz-fes",
      "fes-medina",
      "atlas-imlil",
      "agafay-desert",
      "marrakech-medina",
      "ouzoud-waterfalls",
      "essaouira-coast",
      "volubilis-chefchaouen",
      "chefchaouen-blue",
      "farewell-departure",
    ];
  } else if (dest.includes("grand morocco") || dest.includes("multi-city")) {
    // Classic South-to-North Grand Moroccan Journey (matches Marrakech-to-Tangier 7-Day & Discovery 10-Day)
    masterArc = [
      "marrakech-arrival",
      "ait-ben-haddou-dades",
      "todra-merzouga",
      "ziz-fes",
      "fes-medina",
      "volubilis-chefchaouen",
      "tangier-coast",
      "chefchaouen-blue",
      "rabat-casablanca",
      "marrakech-medina",
      "atlas-imlil",
      "essaouira-coast",
      "agafay-desert",
      "farewell-departure",
    ];
  } else {
    // Marrakech default: balanced city + Atlas/desert + coast + North expansion as days increase
    masterArc = [
      "marrakech-medina",
      wantsDesert ? "agafay-desert" : "atlas-imlil",
      wantsNatureOrAtlas && wantsDesert ? "ait-ben-haddou-dades" : "essaouira-coast",
      "ait-ben-haddou-dades",
      "todra-merzouga",
      "ziz-fes",
      "fes-medina",
      "volubilis-chefchaouen",
      "chefchaouen-blue",
      "tangier-coast",
      "ouzoud-waterfalls",
      "marrakech-experiences",
      "rabat-casablanca",
      "farewell-departure",
    ];

    // Special tidy 3-to-7 day flows starting in Marrakech so Day 1 is Arrival/Welcome & Day N ends smoothly
    if (days === 1) return [wantsDesert ? "agafay-desert" : wantsNatureOrAtlas ? "atlas-imlil" : "marrakech-medina"];
    if (days === 2) return ["marrakech-medina", wantsDesert ? "agafay-desert" : "essaouira-coast"];
    if (days === 3) {
      return wantsDesert
        ? ["ait-ben-haddou-dades", "todra-merzouga", "marrakech-medina"]
        : ["marrakech-arrival", "atlas-imlil", "essaouira-coast"];
    }
    if (days === 4) {
      return [
        "marrakech-arrival",
        "ait-ben-haddou-dades",
        "todra-merzouga",
        "marrakech-medina",
      ];
    }
    if (days === 5) {
      return [
        "marrakech-arrival",
        "ait-ben-haddou-dades",
        "todra-merzouga",
        "merzouga-nomads",
        "atlas-imlil",
      ];
    }
    if (days === 6) {
      return [
        "marrakech-arrival",
        "ait-ben-haddou-dades",
        "todra-merzouga",
        "ziz-fes",
        "fes-medina",
        "chefchaouen-blue",
      ];
    }
    if (days === 7) {
      return [
        "marrakech-arrival",
        "ait-ben-haddou-dades",
        "todra-merzouga",
        "ziz-fes",
        "fes-medina",
        "volubilis-chefchaouen",
        "tangier-coast",
      ];
    }
  }

  // Exact slice for remaining destinations; if >= 4 days and last day isn't already farewell/tangier/coastal, keep departure smooth
  const sliced = masterArc.slice(0, days);
  if (days === 1 && sliced.length === 1) {
    // Prefer highlight day if single day
    if (dest === "merzouga") return ["agafay-desert"];
    if (dest === "high atlas") return ["atlas-imlil"];
    if (dest === "essaouira") return ["essaouira-coast"];
    if (dest === "chefchaouen") return ["chefchaouen-blue"];
    if (dest === "fes") return ["fes-medina"];
  }
  return sliced;
}

function pickStageTours(
  stage: RouteStageTemplate,
  usedSlugs: Set<string>,
  interests: string[],
  maxTours: number
): Tour[] {
  const candidates = stage.candidateSlugs
    .map((slug) => tours.find((t) => t.slug === slug))
    .filter((t): t is Tour => Boolean(t))
    .filter((t) => !usedSlugs.has(t.slug));

  if (candidates.length === 0) return [];

  candidates.sort((a, b) => tourMatchesInterest(b, interests) - tourMatchesInterest(a, interests));

  const chosen = candidates.slice(0, maxTours);
  chosen.forEach((t) => usedSlugs.add(t.slug));
  return chosen;
}

/**
 * Built-in Organized Curated Day-by-Day Generation Engine (all 4 languages: EN, FR, ES, AR).
 */
const STAGE_TO_DESTINATION_ID: Record<string, string[]> = {
  "marrakech-arrival": ["marrakech"],
  "marrakech-medina": ["marrakech"],
  "marrakech-experiences": ["marrakech"],
  "atlas-imlil": ["atlas", "imlil"],
  "ouzoud-waterfalls": ["atlas"],
  "agafay-desert": ["agafay"],
  "ait-ben-haddou-dades": ["aitbenhaddou", "dades"],
  "todra-merzouga": ["todra", "merzouga"],
  "merzouga-nomads": ["merzouga"],
  "ziz-fes": ["fes"],
  "fes-medina": ["fes"],
  "volubilis-chefchaouen": ["chefchaouen"],
  "chefchaouen-blue": ["chefchaouen"],
  "tangier-coast": ["chefchaouen"],
  "rabat-casablanca": ["casablanca"],
  "essaouira-coast": ["essaouira"],
  "agadir-taghazout": ["essaouira"],
  "farewell-departure": ["marrakech"],
};

function deriveDestinationIds(stageIds: string[]): string[] {
  const unique: string[] = [];
  for (const sId of stageIds) {
    for (const destId of STAGE_TO_DESTINATION_ID[sId] || []) {
      if (!unique.includes(destId)) unique.push(destId);
    }
  }
  return unique.length > 0 ? unique : ["marrakech"];
}

function deriveDestinationIdsFromSchedule(
  schedule: GeneratedDayPlan[],
  fallbackIds: string[]
): string[] {
  const unique: string[] = [];
  const keywordMap: Array<[RegExp, string]> = [
    [/marrakech|palmeraie/, "marrakech"],
    [/agafay/, "agafay"],
    [/imlil|toubkal|armed/, "imlil"],
    [/atlas|bouguemaz|ourika|ouzoud|tichka/, "atlas"],
    [/ait ben|ben haddou|telouet/, "aitbenhaddou"],
    [/ouarzazate/, "ouarzazate"],
    [/dades/, "dades"],
    [/todra/, "todra"],
    [/merzouga|erg chebbi|khamlia|sahara/, "merzouga"],
    [/zagora|draa|chigaga/, "zagora"],
    [/fes|fez|ziz|ifrane|azrou/, "fes"],
    [/chefchaouen|volubilis|meknes|tangier|tanger/, "chefchaouen"],
    [/essaouira|agadir|taghazout/, "essaouira"],
    [/casablanca|rabat/, "casablanca"],
  ];

  for (const day of schedule) {
    const text = `${day.location} ${day.title} ${day.overnight}`.toLowerCase();
    for (const [pattern, destId] of keywordMap) {
      if (pattern.test(text) && !unique.includes(destId)) {
        unique.push(destId);
      }
    }
  }

  return unique.length > 0 ? unique : fallbackIds;
}

export function generateCuratedItinerary(prefs: TripPreferences, matchedTours: Tour[]): GeneratedItinerary {
  const lang: Lang = prefs.language;
  const dest = prefs.destination;
  const days = Math.min(Math.max(prefs.days, 1), 14);
  const interestsSummary = prefs.interests.slice(0, 4).join(", ");

  const headlines: LocalizedText = {
    EN: `Organized ${days}-Day ${dest} & Morocco Itinerary`,
    FR: `Itinéraire organisé de ${days} jour${days > 1 ? "s" : ""} — ${dest}`,
    ES: `Itinerario organizado de ${days} día${days > 1 ? "s" : ""} — ${dest}`,
    AR: `برنامج سفر منظم لمدة ${days} ${days > 2 && days < 11 ? "أيام" : days === 2 ? "يومين" : "يوماً"} — ${dest}`,
  };

  const summaries: LocalizedText = {
    EN: `Coherent day-by-day route for ${prefs.travelers} traveler${prefs.travelers > 1 ? "s" : ""}, matched to your ${days}-day timeframe and focusing on ${interestsSummary}. Private A/C transport and certified local guides included.`,
    FR: `Programme structuré jour après jour pour ${prefs.travelers} voyageur${prefs.travelers > 1 ? "s" : ""}, adapté à vos ${days} jours et centré sur : ${interestsSummary}. Véhicule privé climatisé et guides officiels inclus.`,
    ES: `Ruta organizada día a día para ${prefs.travelers} viajero${prefs.travelers > 1 ? "s" : ""}, diseñada para ${days} días con enfoque en: ${interestsSummary}. Transporte privado y guías oficiales incluidos.`,
    AR: `مسار يومي متكامل ومنظم لـ ${prefs.travelers} مسافر، متوافق مع مدة ${days} أيام واهتماماتكم: ${interestsSummary}. شامل السيارة الخاصة والمرشدين المعتمدين.`,
  };

  // Detect exact-duration multi-day package match
  const exactPackage = matchedTours.find((t) => parseTourDays(t.duration) === days && days >= 2);
  const stageIds = selectOrderedStageIds(prefs);
  const usedSlugs = new Set<string>();
  const maxDayTours = prefs.travelPace === "active" ? 2 : 1;

  const partOfPackageNote: LocalizedText = exactPackage
    ? {
        EN: `Seamless stage included in our "${exactPackage.name}" route`,
        FR: `Étape intégrée au circuit complet « ${exactPackage.name} »`,
        ES: `Etapa incluida en nuestro circuito "${exactPackage.name}"`,
        AR: `مرحلة مدمجة ضمن برنامج "${exactPackage.name}"`,
      }
    : {
        EN: "Private chauffeur scenic transfer & guided stops tailored to your pace",
        FR: "Trajet panoramique privé avec arrêts culturels modulables",
        ES: "Ruta panorámica privada con paradas culturales a su ritmo",
        AR: "تنقل سياحي خاص مع توقفات مخصصة للاستكشاف والتصوير",
      };

  const dailySchedule: GeneratedDayPlan[] = stageIds.map((stageId, index) => {
    const stage = STAGES[stageId] || STAGES["marrakech-medina"];
    const dayTours = pickStageTours(stage, usedSlugs, prefs.interests, maxDayTours);

    return {
      day: index + 1,
      title: getLocalized(stage.title, lang),
      location: getLocalized(stage.location, lang),
      summary: getLocalized(stage.summary, lang),
      overnight: getLocalized(stage.overnight, lang),
      matchedTourSlugs: dayTours.map((t) => t.slug),
      matchedTours: dayTours,
      matchedTourSlug: dayTours[0]?.slug,
      matchedTourName: dayTours[0]?.name,
      stageNote: dayTours.length === 0 ? getLocalized(partOfPackageNote, lang) : undefined,
      localTip: getLocalized(stage.localTip, lang),
      foodRecommendation: getLocalized(stage.foodRecommendation, lang),
    };
  });

  const practicalTipsMap: Record<Lang, string[]> = {
    EN: [
      "Private VIP vehicle (A/C, bottled mineral water, Wi-Fi on board).",
      "Dedicated, experienced Moroccan driver-guide throughout the route.",
      "100% flexible daily rhythm: pause freely for mint tea, photos, or local markets.",
      "24/7 direct WhatsApp concierge support from our Marrakech operations team.",
    ],
    FR: [
      "Véhicule 4x4 ou monospace VIP avec climatisation intégrale et Wi-Fi à bord.",
      "Chauffeur-guide marocain expérimenté dédié exclusivement à votre groupe.",
      "Rythme 100 % modulable chaque jour pour vos arrêts photos et pauses détente.",
      "Assistance conciergerie WhatsApp 24h/24 par l'équipe Extra Smile Travel.",
    ],
    ES: [
      "Vehículo 4x4 o minivan ejecutiva con aire acondicionado y Wi-Fi a bordo.",
      "Chófer-guía marroquí profesional dedicado exclusivamente a su grupo.",
      "Flexibilidad total de horarios y paradas panorámicas durante toda la ruta.",
      "Asistencia directa 24/7 por WhatsApp del equipo de Extra Smile Travel.",
    ],
    AR: [
      "سيارة دفع رباعي أو فان فاخر مكيف مع خدمة إنترنت طوال الرحلة.",
      "سائق ومرشد سياحي خاص ذو خبرة مخصص لمجموعتكم فقط.",
      "مرونة كاملة في البرنامج اليومي للتوقف للاستراحات والتصوير متى شئتم.",
      "دعم وتنسيق مباشر على مدار الساعة عبر الواتساب مع فريق Extra Smile Travel.",
    ],
  };

  return {
    headline: getLocalized(headlines, lang),
    summary: getLocalized(summaries, lang),
    destination: dest,
    daysCount: days,
    travelersCount: prefs.travelers,
    travelerType: prefs.travelerType,
    language: lang,
    recommendedTours: matchedTours,
    exactDurationMatchSlug: exactPackage?.slug,
    tripDestinationIds: deriveDestinationIds(stageIds),
    dailySchedule,
    practicalTips: practicalTipsMap[lang] || practicalTipsMap.EN,
    engineUsed: "curated_engine",
  };
}

/**
 * Itinerary generation entry point:
 * Uses curated coherent route engine, or optional build-time Gemini API if configured via env.
 */
export async function generateAITripItinerary(prefs: TripPreferences): Promise<GeneratedItinerary> {
  const matchedTours = matchToursFromCatalog(prefs);
  const apiKey = getCustomApiKey();

  if (!apiKey) {
    return generateCuratedItinerary(prefs, matchedTours);
  }

  try {
    const catalogSnippet = matchedTours
      .map(
        (t) =>
          `- Tour: "${t.name}" | Slug: "${t.slug}" | Duration: "${t.duration}" | Price: "${t.from || "Price on inquiry"}" | Category: "${t.category}"\n  Highlights: ${t.highlights.join(", ")}\n  Description: ${t.blurb}`
      )
      .join("\n\n");

    const prompt = `You are the lead master travel designer for "Extra Smile Travel", a premier Moroccan boutique travel company.

CLIENT PREFERENCES:
- Main Destination / Region: ${prefs.destination}
- Duration: ${prefs.days} days
- Party Size: ${prefs.travelers} traveler(s)
- Travel Pace: ${prefs.travelPace || "balanced"}
- Selected Interests: ${prefs.interests.join(", ")}
- Preferred Output Language: ${prefs.language}

RELEVANT CATALOG PACKAGES:
${catalogSnippet}

REQUIREMENTS:
1. Build an organized, chronological, geographically realistic ${Math.min(prefs.days, 14)}-day itinerary matching the ${prefs.days}-day duration without repeating days or mismatching regions.
2. Only put 1-day/half-day tours matching that day's city inside matchedTourSlugs. Do not repeat a tour slug across different days.
Return ONLY raw valid JSON matching:
{
  "headline": "...",
  "summary": "...",
  "dailySchedule": [{ "day": 1, "title": "...", "location": "...", "summary": "...", "overnight": "...", "matchedTourSlugs": [] }],
  "practicalTips": ["...", "...", "..."]
}`;

    const candidateModels = ["gemini-3.1-flash-lite", "gemini-3-flash-preview"];
    let rawText: string | null = null;

    for (const model of candidateModels) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5500);

        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          signal: controller.signal,
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.6,
              maxOutputTokens: 1400,
              responseMimeType: "application/json",
            },
          }),
        });
        clearTimeout(timeoutId);

        if (res.ok) {
          const data = await res.json();
          const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (text) {
            rawText = text;
            break;
          }
        }
      } catch {
        // Fallback to next model or curated engine
      }
    }

    if (!rawText) {
      return generateCuratedItinerary(prefs, matchedTours);
    }

    const cleaned = rawText.replace(/```json/g, "").replace(/```/g, "").trim();
    const parsed = JSON.parse(cleaned);
    const rawSchedule: Array<Record<string, unknown>> = Array.isArray(parsed.dailySchedule) ? parsed.dailySchedule : [];
    const used = new Set<string>();

    const departureFallback: Record<Lang, string> = {
      EN: `${prefs.destination} (Departure Transfer)`,
      FR: `${prefs.destination} (Transfert départ)`,
      ES: `${prefs.destination} (Traslado de salida)`,
      AR: `${prefs.destination} (التوصيل للمغادرة)`,
    };

    const dailySchedule: GeneratedDayPlan[] = rawSchedule.map((p, idx) => {
      const slugs = Array.isArray(p.matchedTourSlugs) ? (p.matchedTourSlugs as string[]) : [];
      const foundTours = slugs
        .map((slug) => tours.find((t) => t.slug === slug))
        .filter((t): t is Tour => Boolean(t))
        .filter((t) => parseTourDays(t.duration) <= 1 && !used.has(t.slug));
      foundTours.forEach((t) => used.add(t.slug));

      const rawOvernight = String(p.overnight || "").trim();
      const isPlaceholderOvernight =
        !rawOvernight || /^(n\/a|na|none|null|-|departure|return)$/i.test(rawOvernight);
      const cleanOvernight = isPlaceholderOvernight
        ? idx === rawSchedule.length - 1
          ? departureFallback[prefs.language] || prefs.destination
          : String(p.location || prefs.destination)
        : rawOvernight;

      return {
        day: typeof p.day === "number" ? p.day : idx + 1,
        title: String(p.title || `Day ${idx + 1}: Moroccan Discovery`),
        location: String(p.location || prefs.destination),
        summary: String(p.summary || "Private guided exploration tailored to your pace."),
        overnight: cleanOvernight,
        matchedTourSlugs: foundTours.map((t) => t.slug),
        matchedTours: foundTours,
      };
    });

    const exactPackage = matchedTours.find((t) => parseTourDays(t.duration) === Math.min(prefs.days, 14) && prefs.days >= 2);
    const curatedFallback = generateCuratedItinerary(prefs, matchedTours);
    const finalSchedule = dailySchedule.length > 0 ? dailySchedule : curatedFallback.dailySchedule;

    return {
      headline: String(parsed.headline || curatedFallback.headline),
      summary: String(parsed.summary || curatedFallback.summary),
      destination: prefs.destination,
      daysCount: prefs.days,
      travelersCount: prefs.travelers,
      language: prefs.language,
      recommendedTours: matchedTours,
      exactDurationMatchSlug: exactPackage?.slug,
      tripDestinationIds: deriveDestinationIdsFromSchedule(finalSchedule, curatedFallback.tripDestinationIds),
      travelerType: prefs.travelerType,
      dailySchedule: finalSchedule,
      practicalTips: Array.isArray(parsed.practicalTips) && parsed.practicalTips.length > 0
        ? (parsed.practicalTips as string[])
        : curatedFallback.practicalTips,
      engineUsed: "gemini_ai",
    };
  } catch {
    return generateCuratedItinerary(prefs, matchedTours);
  }
}
