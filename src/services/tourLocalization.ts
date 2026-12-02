import type { LanguageCode } from "./translations";
import type { Tour } from "@/data/tours";
import type { Destination } from "@/data/destinations";
import type { GuidebookArticle } from "@/data/guidebooks";
import { getLoadedLocaleBundle } from "./localeBundles/loader";
import { getEnrichedTourFaqs } from "./tourFaqs";

const categoryTranslations: Record<LanguageCode, Record<string, string>> = {
  EN: {},
  FR: {
    "Day Trip": "Excursion à la Journée",
    "Desert Tour": "Circuit Désert",
    "Mountain Escape": "Évasion en Montagne",
    "Atlas & Trekking": "Atlas & Randonnée",
    "Coastal Escape": "Évasion Côtière",
    "Circuit Tour": "Grand Circuit",
    Culture: "Culture & Patrimoine",
    "Cultural & City": "Culture & Cités Impériales",
    Adventure: "Aventure & Plein Air",
    "Adventure & Activities": "Aventure & Activités",
    "Experiences & Wellness": "Expériences & Bien-être",
    Transfers: "Transferts Privés",
    "Coastal Cities": "Villes Côtières",
    "Sahara Desert": "Désert du Sahara",
    "Marrakech & Escapes": "Marrakech & Évasions",
    "Atlas Mountains": "Montagnes de l'Atlas",
    "Imperial Cities & Culture": "Villes Impériales & Culture",
    "Hiking & Mountain": "Randonnée & Montagne",
    "Desert Expedition": "Expédition Désert",
    "Culture & Souks": "Culture & Souks",
    "Travel Essentials": "Conseils Pratiques",
    "Family & Safety": "Famille & Sécurité",
  },
  ES: {
    "Day Trip": "Excursión de un Día",
    "Desert Tour": "Tour por el Desierto",
    "Mountain Escape": "Escapada de Montaña",
    "Atlas & Trekking": "Atlas y Senderismo",
    "Coastal Escape": "Escapada Costera",
    "Circuit Tour": "Gran Circuito",
    Culture: "Cultura y Patrimonio",
    "Cultural & City": "Cultura y Ciudades",
    Adventure: "Aventura y Naturaleza",
    "Adventure & Activities": "Aventura y Actividades",
    "Experiences & Wellness": "Experiencias y Bienestar",
    Transfers: "Traslados Privados",
    "Coastal Cities": "Ciudades Costeras",
    "Sahara Desert": "Desierto del Sahara",
    "Marrakech & Escapes": "Marrakech y Escapadas",
    "Atlas Mountains": "Montañas del Atlas",
    "Imperial Cities & Culture": "Ciudades Imperiales y Cultura",
    "Hiking & Mountain": "Senderismo y Montaña",
    "Desert Expedition": "Expedición al Desierto",
    "Culture & Souks": "Cultura y Zocos",
    "Travel Essentials": "Guía Práctica",
    "Family & Safety": "Familia y Seguridad",
  },
  AR: {
    "Day Trip": "رحلة يوم واحد",
    "Desert Tour": "جولة صحراوية",
    "Mountain Escape": "هروب إلى الجبال",
    "Atlas & Trekking": "الأطلس والمشي الجبلي",
    "Coastal Escape": "جولة ساحلية",
    "Circuit Tour": "جولة كبرى",
    Culture: "الثقافة والتراث",
    "Cultural & City": "ثقافة ومدن عتيقة",
    Adventure: "مغامرة وتشويق",
    "Adventure & Activities": "مغامرات وأنشطة",
    "Experiences & Wellness": "تجارب واستجمام",
    Transfers: "توصيل خاص",
    "Coastal Cities": "المدن الساحلية",
    "Sahara Desert": "الصحراء الكبرى",
    "Marrakech & Escapes": "مراكش ونواحيها",
    "Atlas Mountains": "جبال الأطلس",
    "Imperial Cities & Culture": "المدن الإمبراطورية والثقافة",
    "Hiking & Mountain": "تسلق ومشي جبلي",
    "Desert Expedition": "رحلات الصحراء",
    "Culture & Souks": "الثقافة والأسواق",
    "Travel Essentials": "أساسيات السفر",
    "Family & Safety": "العائلة والسلامة",
  },
};

export function localizeCategory(category: string, lang: LanguageCode): string {
  if (lang === "EN") return category;
  return categoryTranslations[lang]?.[category] || category;
}

export function localizeDuration(duration: string, lang: LanguageCode): string {
  if (lang === "EN") return duration;
  const lower = duration.trim().toLowerCase();

  if (lower === "flexible") {
    return (
      { FR: "Flexible", ES: "Flexible", AR: "مرن" }[lang] ||
      duration
    );
  }

  const dayMatch = lower.match(/^(\d+)\s+days?$/);
  if (dayMatch) {
    const n = parseInt(dayMatch[1], 10);
    if (lang === "FR") return `${n} ${n === 1 ? "jour" : "jours"}`;
    if (lang === "ES") return `${n} ${n === 1 ? "día" : "días"}`;
    if (lang === "AR") return n === 1 ? "يوم واحد" : n === 2 ? "يومان" : `${n} أيام`;
  }

  const hourMatch = lower.match(/^(\d+)\s+hours?$/);
  if (hourMatch) {
    const n = parseInt(hourMatch[1], 10);
    if (lang === "FR") return `${n} ${n === 1 ? "heure" : "heures"}`;
    if (lang === "ES") return `${n} ${n === 1 ? "hora" : "horas"}`;
    if (lang === "AR") return n === 1 ? "ساعة" : `${n} ساعات`;
  }

  const minMatch = lower.match(/^(\d+)\s+min$/);
  if (minMatch) {
    const n = parseInt(minMatch[1], 10);
    if (lang === "FR" || lang === "ES") return `${n} min`;
    if (lang === "AR") return `${n} دقيقة`;
  }

  const readMatch = lower.match(/^(\d+)\s+min read$/);
  if (readMatch) {
    const n = parseInt(readMatch[1], 10);
    if (lang === "FR") return `${n} min de lecture`;
    if (lang === "ES") return `${n} min de lectura`;
    if (lang === "AR") return `${n} دقائق قراءة`;
  }

  return duration;
}

const inclusionDict: Record<LanguageCode, Record<string, string>> = {
  EN: {},
  FR: {
    "Private air-conditioned vehicle": "Véhicule privé climatisé récent",
    "Professional English-speaking driver/guide": "Chauffeur-guide professionnel multilingue",
    "Riad or Hotel pickup and drop-off": "Prise en charge et retour à votre Hôtel/Riad",
    "Fuel, tolls, and all transport fees": "Carburant, péages et tous frais routiers",
    "Bottled water during transport": "Eau minérale offerte à bord",
    "Local mountain guide in Setti Fatma": "Guide de montagne local à Setti Fatma",
    "Berber family tea ceremony": "Cérémonie du thé dans une famille berbère",
    "Sunset camel ride with traditional scarf": "Balade à dromadaire au coucher du soleil avec chèche",
    "3-course Moroccan dinner": "Dîner marocain 3 plats",
    "Live Gnawa musical show": "Spectacle musical Gnawa en direct",
    "Local guide in Ouzoud": "Guide local aux cascades d'Ouzoud",
    "Wooden boat ride ticket": "Ticket de traversée en barque traditionnelle",
    "Local Kasbah guide": "Guide local des kasbahs",
    "Villa pool entry & lunch": "Entrée piscine en villa & déjeuner inclus",
    "Licensed Marrakech city guide": "Guide officiel agréé de Marrakech",
    "Private guide": "Guide privé dédié",
    "Licensed Fes guide": "Guide officiel agréé de Fès",
    "Local guide in Volubilis": "Guide officiel sur le site de Volubilis",
    "1 night in Dades Valley hotel (dinner & breakfast included)": "1 nuit en hôtel/riad dans la vallée du Dadès (dîner & petit-déjeuner)",
    "1 night in Erg Chebbi Luxury Desert Camp (private ensuite tent, dinner & breakfast)": "1 nuit en bivouac de luxe à Erg Chebbi (tente avec salle d'eau privée, dîner & petit-déjeuner)",
    "Sunset & sunrise camel treks": "Balades à dromadaire coucher et lever du soleil",
    "Sandboarding in Erg Chebbi dunes": "Sandboard dans les dunes d'Erg Chebbi",
    "1 night Dades Valley hotel (dinner/breakfast)": "1 nuit en hôtel/riad dans le Dadès (demi-pension)",
    "1 night Erg Chebbi luxury desert camp (ensuite, dinner/breakfast)": "1 nuit en bivouac de luxe à Erg Chebbi (tente privée, demi-pension)",
    "Sunset camel trek & luggage transport": "Méharée au coucher du soleil & transfert bagages",
    "Drop-off at your Fes riad": "Dépose directe à votre riad à Fès",
    "1 night Erg Chebbi luxury camp (ensuite)": "1 nuit en bivouac de luxe à Erg Chebbi (salle de bain privée)",
    "1 night Dades Valley hotel": "1 nuit en hôtel dans la vallée du Dadès",
    "Camel rides & desert sandboarding": "Balades à dromadaire & sandboard dans les dunes",
    "3 nights accommodation with breakfast & dinner": "3 nuits d'hébergement avec dîners & petits-déjeuners",
    "Camel trek & 4x4 desert safari": "Balade à dromadaire & safari désert en 4x4",
    "4-day private transport & stay with half-board": "4 jours de transport privé & hébergement en demi-pension",
    "3 nights boutique accommodations with dinners": "3 nuits en hébergements de charme avec dîners",
    "Private 4x4 Prado with expert desert driver": "4x4 Toyota Prado privé avec chauffeur expert du désert",
    "3 nights accommodations half-board": "3 nuits en demi-pension",
    "1 night desert camp stay with dinner & breakfast": "1 nuit en campement saharien (dîner & petit-déjeuner)",
    "Sunset & sunrise camel trek": "Balades à dromadaire coucher et lever du soleil",
    "1 night boutique hotel stay half-board": "1 nuit en hôtel de charme en demi-pension",
    "1 night Ouzoud hotel stay with dinner & breakfast": "1 nuit en hôtel à Ouzoud (dîner & petit-déjeuner)",
    "4 nights stays half-board": "4 nuits d'hébergement en demi-pension",
    "3 nights accommodation half-board": "3 nuits d'hébergement en demi-pension",
    "Licensed High Atlas mountain guide": "Guide de haute montagne certifié",
    "Home-cooked Berber lunch": "Déjeuner berbère fait maison",
    "Berber home lunch": "Déjeuner chez l'habitant berbère",
    "Camel ride": "Balade à dromadaire",
    "Lunch at Kasbah Toubkal": "Déjeuner à la Kasbah du Toubkal",
    "Licensed UIAGM mountain guide": "Guide alpin certifié UIAGM",
    "Mule support for backpacks": "Mules et muletier pour le portage des sacs",
    "1 night refuge lodge with dinner & breakfast": "1 nuit au refuge d'altitude en demi-pension",
    "Full mountain trekking guide team & cook": "Équipe complète : guide de montagne & cuisinier",
    "2 nights mountain refuge stays": "2 nuits en refuge / gîte de montagne",
    "Guide, cook, and mule support": "Guide, cuisinier et mules d'assistance",
    "Gîte stays with meals": "Nuits en gîtes berbères avec repas",
    "Full mountain trekking team": "Équipe complète d'expédition montagne",
    "3 nights accommodation": "3 nuits d'hébergement en montagne",
    "Guide & gîte accommodations half-board": "Guide de montagne & gîtes en demi-pension",
    "Argan co-op tour": "Visite de coopérative d'huile d'argan",
    "1 night in boutique Essaouira Riad with breakfast": "1 nuit en riad boutique à Essaouira avec petit-déjeuner",
    "5 nights accommodation in boutique riads & luxury desert camp half-board": "5 nuits en riads de charme & bivouac de luxe (demi-pension)",
    "5 nights hotel & luxury desert camp stays half-board": "5 nuits en hôtels & bivouac de luxe en demi-pension",
    "6 nights stays with breakfast & dinners": "6 nuits d'hébergement avec dîners & petits-déjeuners",
    "7 nights boutique accommodations with breakfast & dinners": "7 nuits en adresses de charme en demi-pension",
    "9 nights boutique riads & luxury desert camp": "9 nuits en riads de charme & bivouac de luxe",
    "Mountain guide team + 4 nights accommodation half-board": "Équipe montagne + 4 nuits d'hébergement en demi-pension",
    "3 nights boutique riad accommodation": "3 nuits en riad de charme",
    "Private licensed guide for 4-5 hours": "Guide officiel privé pendant 4 à 5 heures",
    "Mint tea tasting": "Dégustation de thé à la menthe",
    "Official licensed Fes city guide": "Guide officiel certifié de la ville de Fès",
    "Hassan II Mosque entrance ticket": "Billet d'entrée à la Mosquée Hassan II",
    "Local guide in Aït Ben Haddou": "Guide local à Aït Ben Haddou",
    "2 nights boutique riad accommodation": "2 nuits en riad boutique",
    "Hammam spa session": "Séance Hammam & Spa",
    "Cooking class & lunch": "Atelier cuisine & déjeuner",
    "1 hour flight ticket": "Billet de vol 1 heure en montgolfière",
    "Fresh Berber tent breakfast": "Petit-déjeuner frais sous tente berbère",
    "Flight certificate": "Certificat de vol souvenir",
    "Quad bike, helmet, goggles": "Quad, casque et lunettes de protection",
    "Berber tea": "Thé à la menthe berbère",
    "Buggy rental & gear": "Location de buggy et équipement complet",
    "Paragliding flight & HD GoPro video": "Vol en parapente & vidéo HD GoPro incluse",
    "Zipline park pass & harness equipment": "Pass parc tyroliennes & harnais de sécurité",
    "Jet Ski rental & life vest": "Location Jet Ski & gilet de sauvetage",
    "Surf board, wetsuit, coach": "Planche de surf, combinaison & moniteur",
    "Sandboard": "Planche de sandboard",
    "Dinner ticket & show entry": "Billet dîner-spectacle inclus",
    "All food ingredients": "Tous les ingrédients frais du marché",
    "3-course meal": "Repas complet 3 plats",
    "Recipe booklet": "Carnet de recettes",
    "Hammam scrub & 1h massage spa package": "Gommage hammam & massage 1h spa complet",
    "45 min free waiting time": "45 min d'attente gratuite à l'aéroport",
    "Flight tracking": "Suivi des horaires de vol en direct",
    "On-board Wi-Fi": "Wi-Fi haut débit à bord",
    "Refreshments": "Boissons et serviettes rafraîchissantes",
    "Lunches and personal drinks": "Déjeuners et boissons personnelles",
    "Entrance fees to monuments/museums": "Billets d'entrée aux monuments et musées",
    "Personal expenses & souvenirs": "Dépenses personnelles et souvenirs",
    "Gratuities for driver and local guides": "Pourboires pour le chauffeur et les guides",
    "Quad bike rental (optional add-on)": "Location de quad (option en supplément)",
    "Alcoholic beverages": "Boissons alcoolisées",
    "Sleeping bag (rental available)": "Sac de couchage (location possible)",
    "Crampons/ice axe (winter months only)": "Crampons et piolet (en hiver uniquement)",
  },
  ES: {
    "Private air-conditioned vehicle": "Vehículo privado con aire acondicionado",
    "Professional English-speaking driver/guide": "Chófer-guía profesional multilingüe",
    "Riad or Hotel pickup and drop-off": "Recogida y regreso a tu Riad u Hotel",
    "Fuel, tolls, and all transport fees": "Combustible, peajes y tasas de transporte",
    "Bottled water during transport": "Agua mineral durante el trayecto",
    "Local mountain guide in Setti Fatma": "Guía local de montaña en Setti Fatma",
    "Berber family tea ceremony": "Ceremonia del té con familia bereber",
    "Sunset camel ride with traditional scarf": "Paseo en camello al atardecer con turbante cheich",
    "3-course Moroccan dinner": "Cena marroquí de 3 platos",
    "Live Gnawa musical show": "Espectáculo de música Gnawa en vivo",
    "Local guide in Ouzoud": "Guía local en las cascadas de Ouzoud",
    "Wooden boat ride ticket": "Billete de paseo en barca de madera",
    "Local Kasbah guide": "Guía local en las kasbahs",
    "Villa pool entry & lunch": "Entrada a piscina en villa y almuerzo incluidos",
    "Licensed Marrakech city guide": "Guía oficial acreditado de Marrakech",
    "Private guide": "Guía privado dedicado",
    "Licensed Fes guide": "Guía oficial de Fez",
    "Local guide in Volubilis": "Guía local en Volubilis",
    "1 night in Dades Valley hotel (dinner & breakfast included)": "1 noche en hotel en el Valle del Dadès (cena y desayuno incluidos)",
    "1 night in Erg Chebbi Luxury Desert Camp (private ensuite tent, dinner & breakfast)": "1 noche en campamento de lujo en Erg Chebbi (jaima con baño privado, cena y desayuno)",
    "Sunset & sunrise camel treks": "Paseos en camello al atardecer y amanecer",
    "Sandboarding in Erg Chebbi dunes": "Sandboard en las dunas de Erg Chebbi",
    "1 night Dades Valley hotel (dinner/breakfast)": "1 noche en hotel en el Dadès (media pensión)",
    "1 night Erg Chebbi luxury desert camp (ensuite, dinner/breakfast)": "1 noche campamento lujo Erg Chebbi (baño privado, media pensión)",
    "Sunset camel trek & luggage transport": "Camello al atardecer y traslado de equipaje",
    "Drop-off at your Fes riad": "Traslado directo a tu riad en Fez",
    "1 night Erg Chebbi luxury camp (ensuite)": "1 noche campamento de lujo en Erg Chebbi (baño privado)",
    "1 night Dades Valley hotel": "1 noche hotel en el Valle del Dadès",
    "Camel rides & desert sandboarding": "Camellos y sandboard en el desierto",
    "3 nights accommodation with breakfast & dinner": "3 noches de alojamiento con cena y desayuno",
    "Camel trek & 4x4 desert safari": "Paseo en camello y safari en 4x4",
    "4-day private transport & stay with half-board": "4 días de transporte privado y estancia en media pensión",
    "3 nights boutique accommodations with dinners": "3 noches en alojamientos boutique con cenas",
    "Private 4x4 Prado with expert desert driver": "4x4 Toyota Prado privado con conductor experto del desierto",
    "3 nights accommodations half-board": "3 noches en media pensión",
    "1 night desert camp stay with dinner & breakfast": "1 noche en campamento con cena y desayuno",
    "Sunset & sunrise camel trek": "Paseo en camello al ocaso y alba",
    "1 night boutique hotel stay half-board": "1 noche en hotel boutique media pensión",
    "1 night Ouzoud hotel stay with dinner & breakfast": "1 noche en hotel de Ouzoud con cena y desayuno",
    "4 nights stays half-board": "4 noches en régimen de media pensión",
    "3 nights accommodation half-board": "3 noches de alojamiento en media pensión",
    "Licensed High Atlas mountain guide": "Guía oficial de montaña del Alto Atlas",
    "Home-cooked Berber lunch": "Almuerzo casero bereber",
    "Berber home lunch": "Almuerzo tradicional en casa bereber",
    "Camel ride": "Paseo en camello",
    "Lunch at Kasbah Toubkal": "Almuerzo en Kasbah du Toubkal",
    "Licensed UIAGM mountain guide": "Guía alpino oficial UIAGM",
    "Mule support for backpacks": "Mulas de apoyo para mochilas",
    "1 night refuge lodge with dinner & breakfast": "1 noche en refugio de montaña con cena y desayuno",
    "Full mountain trekking guide team & cook": "Equipo completo de guía de montaña y cocinero",
    "2 nights mountain refuge stays": "2 noches en refugios de montaña",
    "Guide, cook, and mule support": "Guía, cocinero y mulas de carga",
    "Gîte stays with meals": "Estancia en albergues rurales con comidas",
    "Full mountain trekking team": "Equipo completo de trekking en montaña",
    "3 nights accommodation": "3 noches de alojamiento",
    "Guide & gîte accommodations half-board": "Guía y albergues locales en media pensión",
    "Argan co-op tour": "Visita a cooperativa de aceite de argán",
    "1 night in boutique Essaouira Riad with breakfast": "1 noche en riad boutique en Essaouira con desayuno",
    "5 nights accommodation in boutique riads & luxury desert camp half-board": "5 noches en riads boutique y campamento de lujo en media pensión",
    "5 nights hotel & luxury desert camp stays half-board": "5 noches en hoteles y campamento de lujo en media pensión",
    "6 nights stays with breakfast & dinners": "6 noches con desayuno y cenas incluidas",
    "7 nights boutique accommodations with breakfast & dinners": "7 noches en hoteles/riads boutique con media pensión",
    "9 nights boutique riads & luxury desert camp": "9 noches en riads boutique y campamento de lujo",
    "Mountain guide team + 4 nights accommodation half-board": "Equipo de montaña + 4 noches en media pensión",
    "3 nights boutique riad accommodation": "3 noches en riad boutique",
    "Private licensed guide for 4-5 hours": "Guía oficial privado durante 4–5 horas",
    "Mint tea tasting": "Degustación de té con menta",
    "Official licensed Fes city guide": "Guía oficial acreditado de Fez",
    "Hassan II Mosque entrance ticket": "Entrada interior a la Mezquita Hassan II",
    "Local guide in Aït Ben Haddou": "Guía local en Aït Ben Haddou",
    "2 nights boutique riad accommodation": "2 noches en riad boutique",
    "Hammam spa session": "Sesión de Hammam Spa",
    "Cooking class & lunch": "Clase de cocina y almuerzo",
    "1 hour flight ticket": "Vuelo de 1 hora en globo aerostático",
    "Fresh Berber tent breakfast": "Desayuno fresco bajo jaima bereber",
    "Flight certificate": "Certificado conmemorativo de vuelo",
    "Quad bike, helmet, goggles": "Quad, casco y gafas de protección",
    "Berber tea": "Té bereber con menta",
    "Buggy rental & gear": "Alquiler de buggy y equipamiento",
    "Paragliding flight & HD GoPro video": "Vuelo en parapente y vídeo HD GoPro",
    "Zipline park pass & harness equipment": "Acceso a tirolinas y arnés completo",
    "Jet Ski rental & life vest": "Alquiler de moto de agua y chaleco",
    "Surf board, wetsuit, coach": "Tabla de surf, neopreno e instructor",
    "Sandboard": "Tabla de sandboard",
    "Dinner ticket & show entry": "Cena y entrada al espectáculo",
    "All food ingredients": "Todos los ingredientes frescos",
    "3-course meal": "Comida de 3 platos",
    "Recipe booklet": "Libreto de recetas",
    "Hammam scrub & 1h massage spa package": "Exfoliación hammam y masaje spa de 1 hora",
    "45 min free waiting time": "45 min de espera gratuita en aeropuerto",
    "Flight tracking": "Seguimiento del vuelo en directo",
    "On-board Wi-Fi": "Wi-Fi a bordo",
    "Refreshments": "Agua mineral y toallitas refrescantes",
    "Lunches and personal drinks": "Almuerzos y bebidas personales",
    "Entrance fees to monuments/museums": "Entradas a monumentos y museos",
    "Personal expenses & souvenirs": "Gastos personales y recuerdos",
    "Gratuities for driver and local guides": "Propinas para conductor y guías locales",
    "Quad bike rental (optional add-on)": "Alquiler de quad (suplemento opcional)",
    "Alcoholic beverages": "Bebidas alcohólicas",
    "Sleeping bag (rental available)": "Saco de dormir (alquiler disponible)",
    "Crampons/ice axe (winter months only)": "Crampones y piolet (solo invierno)",
  },
  AR: {
    "Private air-conditioned vehicle": "سيارة سياحية خاصة ومكيفة",
    "Professional English-speaking driver/guide": "سائق ومرشد محترف متعدد اللغات",
    "Riad or Hotel pickup and drop-off": "الاستقبال والتوصيل من الفندق أو الرياض",
    "Fuel, tolls, and all transport fees": "الوقود ورسوم الطرق السريعة والنقل",
    "Bottled water during transport": "قوارير ماء معدني طوال الرحلة",
    "Local mountain guide in Setti Fatma": "مرشد جبلي محلي في ستي فاطمة",
    "Berber family tea ceremony": "جلسة شاي في ضيافة عائلة أمازيغية",
    "Sunset camel ride with traditional scarf": "ركوب الجمال وقت الغروب مع الشاش التقليدي",
    "3-course Moroccan dinner": "عشاء مغربي فاخر من 3 أطباق",
    "Live Gnawa musical show": "عرض موسيقي حي لفرقة كناوة",
    "Local guide in Ouzoud": "مرشد محلي في شلالات أوزود",
    "Wooden boat ride ticket": "تذكرة ركوب القارب الخشبي",
    "Local Kasbah guide": "مرشد محلي للقصبات",
    "Villa pool entry & lunch": "دخول مسبح الفيلا والغداء مشمولان",
    "Licensed Marrakech city guide": "مرشد سياحي مرخص في مراكش",
    "Private guide": "مرشد خاص مرافق",
    "Licensed Fes guide": "مرشد سياحي مرخص في فاس",
    "Local guide in Volubilis": "مرشد محلي في آثار وليلي",
    "1 night in Dades Valley hotel (dinner & breakfast included)": "ليلة في فندق بوادي دادس (شامل العشاء والفطور)",
    "1 night in Erg Chebbi Luxury Desert Camp (private ensuite tent, dinner & breakfast)": "ليلة في مخيم صحراوي فاخر بعرق الشبي (خيمة بحمام خاص مع العشاء والفطور)",
    "Sunset & sunrise camel treks": "جولتان بالجمال عند الغروب والشروق",
    "Sandboarding in Erg Chebbi dunes": "التزلج على كثبان عرق الشبي الرملية",
    "1 night Dades Valley hotel (dinner/breakfast)": "ليلة بفندق وادي دادس (نصف إقامة)",
    "1 night Erg Chebbi luxury desert camp (ensuite, dinner/breakfast)": "ليلة في مخيم فاخر بعرق الشبي (حمام خاص ونصف إقامة)",
    "Sunset camel trek & luggage transport": "ركوب الجمال عند الغروب ونقل الأمتعة",
    "Drop-off at your Fes riad": "توصيل مباشر إلى الرياض في فاس",
    "1 night Erg Chebbi luxury camp (ensuite)": "ليلة في مخيم عرق الشبي الفاخر (حمام خاص)",
    "1 night Dades Valley hotel": "ليلة بفندق وادي دادس",
    "Camel rides & desert sandboarding": "ركوب الجمال والتزلج على الرمال",
    "3 nights accommodation with breakfast & dinner": "إقامة 3 ليالٍ مع الفطور والعشاء",
    "Camel trek & 4x4 desert safari": "ركوب الجمال وسفاري بسيارة 4x4 في الصحراء",
    "4-day private transport & stay with half-board": "نقل خاص وإقامة 4 أيام بنصف إقامة",
    "3 nights boutique accommodations with dinners": "3 ليالٍ في رياضات فاخرة مع وجبات العشاء",
    "Private 4x4 Prado with expert desert driver": "سيارة تويوتا برادو 4x4 خاصة مع سائق خبير بالصحراء",
    "3 nights accommodations half-board": "إقامة 3 ليالٍ بنصف إقامة",
    "1 night desert camp stay with dinner & breakfast": "ليلة في مخيم صحراوي مع العشاء والفطور",
    "Sunset & sunrise camel trek": "ركوب الجمال عند الغروب والشروق",
    "1 night boutique hotel stay half-board": "ليلة في فندق بوتيك بنصف إقامة",
    "1 night Ouzoud hotel stay with dinner & breakfast": "ليلة بفندق في أوزود مع العشاء والفطور",
    "4 nights stays half-board": "إقامة 4 ليالٍ بنصف إقامة",
    "3 nights accommodation half-board": "إقامة 3 ليالٍ بنصف إقامة",
    "Licensed High Atlas mountain guide": "مرشد جبلي معتمد بالأطلس الكبير",
    "Home-cooked Berber lunch": "غداء أمازيغي مطهو منزلياً",
    "Berber home lunch": "غداء في بيت أمازيغي أصيل",
    "Camel ride": "جولة ركوب الجمال",
    "Lunch at Kasbah Toubkal": "غداء في قصبة توبقال",
    "Licensed UIAGM mountain guide": "مرشد جبلي دولي معتمد UIAGM",
    "Mule support for backpacks": "بغال مرافقة لحمل الأمتعة",
    "1 night refuge lodge with dinner & breakfast": "ليلة في الملجأ الجبلي مع العشاء والفطور",
    "Full mountain trekking guide team & cook": "فريق متكامل من المرشد والطباخ الجبلي",
    "2 nights mountain refuge stays": "ليلتان في الملاجئ الجبلية",
    "Guide, cook, and mule support": "مرشد وطباخ وبغال للحقائب",
    "Gîte stays with meals": "إقامة في المآوي القروية مع الوجبات",
    "Full mountain trekking team": "فريق متكامل للمشي الجبلي",
    "3 nights accommodation": "إقامة 3 ليالٍ",
    "Guide & gîte accommodations half-board": "مرشد وإقامة بالمآوي الجبلية بنصف إقامة",
    "Argan co-op tour": "زيارة تعاونية زيت الأركان",
    "1 night in boutique Essaouira Riad with breakfast": "ليلة في رياض بوتيك بالصويرة مع الفطور",
    "5 nights accommodation in boutique riads & luxury desert camp half-board": "5 ليالٍ بين الرياضات الفاخرة والمخيم الصحراوي بنصف إقامة",
    "5 nights hotel & luxury desert camp stays half-board": "5 ليالٍ في فنادق ومخيم صحراوي فاخر بنصف إقامة",
    "6 nights stays with breakfast & dinners": "إقامة 6 ليالٍ مع الفطور والعشاء",
    "7 nights boutique accommodations with breakfast & dinners": "7 ليالٍ في فنادق ورياضات أنيقة بنصف إقامة",
    "9 nights boutique riads & luxury desert camp": "9 ليالٍ بين الرياضات الفاخرة والمخيم الصحراوي",
    "Mountain guide team + 4 nights accommodation half-board": "فريق جبلي + إقامة 4 ليالٍ بنصف إقامة",
    "3 nights boutique riad accommodation": "إقامة 3 ليالٍ في رياض بوتيك",
    "Private licensed guide for 4-5 hours": "مرشد خاص مرخص لمدة 4 إلى 5 ساعات",
    "Mint tea tasting": "تذوق الشاي المغربي بالنعناع",
    "Official licensed Fes city guide": "مرشد رسمي معتمد لمدينة فاس",
    "Hassan II Mosque entrance ticket": "تذكرة دخول مسجد الحسن الثاني",
    "Local guide in Aït Ben Haddou": "مرشد محلي في آيت بن حدو",
    "2 nights boutique riad accommodation": "إقامة ليلتين في رياض أنيق",
    "Hammam spa session": "جلسة حمام مغربي وسبا",
    "Cooking class & lunch": "ورشة طبخ وغداء",
    "1 hour flight ticket": "تذكرة طيران لمدة ساعة بالمنطاد",
    "Fresh Berber tent breakfast": "فطور طازج داخل خيمة أمازيغية",
    "Flight certificate": "شهادة طيران تذكارية",
    "Quad bike, helmet, goggles": "دراجة كواد وخوذة ونظارات واقية",
    "Berber tea": "شاي أمازيغي بالنعناع",
    "Buggy rental & gear": "استئجار البوجي ومعدات الحماية",
    "Paragliding flight & HD GoPro video": "طيران مظلي مع فيديو عالي الدقة GoPro",
    "Zipline park pass & harness equipment": "تذكرة مسار الانزلاق بالحبال ومعدات الأمان",
    "Jet Ski rental & life vest": "تأجير الجيت سكي وسترة النجاة",
    "Surf board, wetsuit, coach": "لوحة تزلج وبدلة بحرية ومدرب",
    "Sandboard": "لوح التزلج على الرمل",
    "Dinner ticket & show entry": "تذكرة العشاء والعرض الاستعراضي",
    "All food ingredients": "جميع مكونات الطبخ الطازجة",
    "3-course meal": "وجبة كاملة من 3 أطباق",
    "Recipe booklet": "كتيب الوصفات المغربية",
    "Hammam scrub & 1h massage spa package": "تقشير الحمام المغربي وجلسة مساج ساعة",
    "45 min free waiting time": "45 دقيقة انتظار مجاني في المطار",
    "Flight tracking": "متابعة فورية لموعد الرحلة",
    "On-board Wi-Fi": "إنترنت واي فاي داخل السيارة",
    "Refreshments": "مرطبات ومياه معدنية",
    "Lunches and personal drinks": "وجبات الغداء والمشروبات الشخصية",
    "Entrance fees to monuments/museums": "تذاكر دخول المعالم والمتاحف",
    "Personal expenses & souvenirs": "المصاريف الشخصية والهدايا",
    "Gratuities for driver and local guides": "إكراميات السائق والمرشدين",
    "Quad bike rental (optional add-on)": "استئجار دراجات الكواد (إضافة اختيارية)",
    "Alcoholic beverages": "المشروبات الكحولية",
    "Sleeping bag (rental available)": "كيس نوم (يتوفر للإيجار)",
    "Crampons/ice axe (winter months only)": "مسامير جليد وفأس تسلق (فصل الشتاء فقط)",
  },
};

export function localizeLineItem(text: string, lang: LanguageCode): string {
  if (lang === "EN") return text;
  return inclusionDict[lang]?.[text] || text;
}

const tourOverrides: Partial<
  Record<string, Partial<Record<LanguageCode, { name: string; oneLiner?: string; blurb: string }>>>
> = {
  "merzouga-3day": {
    FR: {
      name: "Circuit Désert Marrakech à Merzouga 3 Jours",
      oneLiner: "Le voyage mythique vers les dunes dorées d'Erg Chebbi via le Haut Atlas.",
      blurb:
        "Notre voyage le plus célébré : traversez le col du Tizi n'Tichka, visitez la kasbah UNESCO d'Aït Ben Haddou, dormez dans les Gorges du Dadès et passez une nuit magique en bivouac de luxe dans les dunes de Merzouga.",
    },
    ES: {
      name: "Tour Desierto Marrakech a Merzouga 3 Días",
      oneLiner: "El viaje mítico por el Alto Atlas hacia las dunas doradas de Erg Chebbi.",
      blurb:
        "Nuestro recorrido estrella: cruza el paso de Tizi n'Tichka, visita la kasbah UNESCO de Aït Ben Haddou, descansa en las Gargantas del Dadès y duerme en un campamento de lujo en Merzouga.",
    },
    AR: {
      name: "جولة صحراء مرزوكة من مراكش 3 أيام",
      oneLiner: "الرحلة الأيقونية عبر جبال الأطلس إلى كثبان عرق الشبي الذهبية.",
      blurb:
        "رحلتنا الأكثر طلباً: اعبر ممر تيزي نتيشكا، زر قصبة آيت بن حدو التراثية، استمتع بمضيق دادس واقضِ ليلة ساحرة في مخيم صحراوي فاخر بمرزوكة.",
    },
  },
  "marrakech-fes-3day": {
    FR: {
      name: "Circuit Désert Marrakech à Fès 3 Jours",
      oneLiner: "Reliez les deux capitales impériales en traversant les dunes du Sahara.",
      blurb:
        "Reliez Marrakech à Fès via Aït Ben Haddou, les Gorges du Todra et une nuit sous les étoiles en bivouac de luxe à Merzouga avant de traverser la vallée du Ziz et les forêts de cèdres.",
    },
    ES: {
      name: "Tour Desierto Marrakech a Fez 3 Días",
      oneLiner: "Conecta las dos ciudades imperiales atravesando el Sáhara de Merzouga.",
      blurb:
        "Conecta Marrakech con Fez pasando por Aït Ben Haddou, Gargantas del Todra, noche bajo las estrellas en Erg Chebbi y el Valle del Ziz hasta los bosques de cedros.",
    },
    AR: {
      name: "رحلة مراكش إلى فاس عبر الصحراء 3 أيام",
      oneLiner: "اربط بين عاصمتين إمبراطوريتين مروراً بكثبان مرزوكة الساحرة.",
      blurb:
        "انطلق من مراكش نحو فاس عبر قصبة آيت بن حدو ومضيق تودغى مع ليلة في مخيم فاخر بعرق الشبي ووادي زيز وغابات الأرز بأزرو.",
    },
  },
  "chefchaouen-sahara-6day": {
    FR: {
      name: "Grand Circuit Maroc 6 Jours : Marrakech, Sahara, Fès & Chefchaouen",
      oneLiner: "Dunes dorées, médinas médiévales et la Perle Bleue du Rif.",
      blurb:
        "Un itinéraire complet de 6 jours reliant Marrakech au Sahara de Merzouga, puis la médina historique de Fès, les ruines romaines de Volubilis et les ruelles bleues de Chefchaouen.",
    },
    ES: {
      name: "Gran Tour Marruecos 6 Días: Marrakech, Sáhara, Fez y Chefchaouen",
      oneLiner: "Dunas doradas, medinas históricas y la Perla Azul del Rif.",
      blurb:
        "Recorrido completo de 6 días conectando Marrakech con el desierto de Merzouga, la medina de Fez, Volubilis y las callejuelas azules de Chefchaouen.",
    },
    AR: {
      name: "جولة المغرب الكبرى 6 أيام: مراكش، الصحراء، فاس وشفشاون",
      oneLiner: "الصحراء الذهبية والمدن التاريخية والجوهرة الزرقاء.",
      blurb:
        "برنامج متكامل لمدة 6 أيام من مراكش إلى صحراء مرزوكة وفاس العتيقة ووليلي وصولاً إلى أزقة شفشاون الزرقاء.",
    },
  },
  "marrakech-ourika": {
    FR: {
      name: "Excursion Vallée de l'Ourika & Cascades",
      oneLiner: "Une escapade rafraîchissante au pied du Haut Atlas et cascades de Setti Fatma.",
      blurb:
        "Échappez à l'effervescence de Marrakech vers les vallées verdoyantes de l'Ourika. Visitez une maison berbère traditionnelle, longez la rivière et marchez jusqu'aux cascades.",
    },
    ES: {
      name: "Excursión Valle del Ourika y Cascadas",
      oneLiner: "Escapada refrescante a los pies del Alto Atlas y cascadas de Setti Fatma.",
      blurb:
        "Escapa del bullicio de Marrakech hacia los valles verdes del Ourika. Visita una casa bereber tradicional y disfruta de un almuerzo junto al río.",
    },
    AR: {
      name: "رحلة وادي أوريكا وشلالات ستي فاطمة",
      oneLiner: "نزهة طبيعية منعشة في أحضان جبال الأطلس والشلالات.",
      blurb: "اهرب من صخب المدينة إلى وادي أوريكا الأخضر مع زيارة بيت أمازيغي تقليدي والمشي نحو الشلالات.",
    },
  },
  "marrakech-agafay": {
    FR: {
      name: "Désert d'Agafay : Quad, Dromadaire & Dîner-Spectacle",
      oneLiner: "Collines minérales, balade à dromadaire au coucher du soleil et dîner sous les étoiles.",
      blurb:
        "À seulement 45 minutes de Marrakech, le désert de pierre d'Agafay vous offre quad dans les pistes, balade en dromadaire au crépuscule et dîner berbère autour du feu.",
    },
    ES: {
      name: "Desierto de Agafay: Quad, Camello y Cena Espectáculo",
      oneLiner: "Colinas lunares, paseo en camello al atardecer y cena bajo las estrellas.",
      blurb:
        "A solo 45 minutos de Marrakech, el desierto de piedra de Agafay ofrece rutas en quad, paseo en camello al ocaso y cena tradicional con música gnawa.",
    },
    AR: {
      name: "صحراء أكفاي: كواد، جمال وعشاء تحت النجوم",
      oneLiner: "غروب ساحر في صحراء مراكش الصخرية مع عشاء وعرض موسيقي.",
      blurb: "على بعد 45 دقيقة فقط من مراكش، استمتع بركوب الجمال والكواد وعشاء أمازيغي فاخر حول النار.",
    },
  },
};

function localizeItineraryTime(time: string | undefined, lang: LanguageCode): string | undefined {
  if (!time || lang === "EN") return time;
  const trimmed = time.trim();
  if (trimmed === "Arrival") {
    return { FR: "Arrivée", ES: "Llegada", AR: "الوصول" }[lang] || time;
  }
  if (trimmed === "Flexible") {
    return { FR: "Flexible", ES: "Flexible", AR: "مرن" }[lang] || time;
  }
  const dayRange = trimmed.match(/^Day\s+(\d+(?:-\d+)?)$/i);
  if (dayRange) {
    const num = dayRange[1];
    const isPlural = num.includes("-");
    if (lang === "FR") return `${isPlural ? "Jours" : "Jour"} ${num}`;
    if (lang === "ES") return `${isPlural ? "Días" : "Día"} ${num}`;
    if (lang === "AR") return `اليوم ${num}`;
  }
  return time;
}

export function localizeTour(tour: Tour, lang: LanguageCode): Tour {
  if (lang === "EN") {
    return {
      ...tour,
      faqs: getEnrichedTourFaqs(tour, tour.faqs, "EN"),
    };
  }
  const full = getLoadedLocaleBundle(lang)?.tours?.[tour.slug];
  const override = tourOverrides[tour.slug]?.[lang];
  const localizedFaqs = tour.faqs?.map((faq, idx) => ({
    question: full?.faqs?.[idx]?.question || faq.question,
    answer: full?.faqs?.[idx]?.answer || faq.answer,
  }));

  return {
    ...tour,
    name: full?.name || override?.name || tour.name,
    oneLiner: full?.oneLiner || override?.oneLiner || tour.oneLiner,
    blurb: full?.blurb || override?.blurb || tour.blurb,
    category: localizeCategory(tour.category, lang),
    duration: localizeDuration(tour.duration, lang),
    highlights:
      full?.highlights && full.highlights.length === tour.highlights.length
        ? full.highlights
        : tour.highlights,
    itinerary: tour.itinerary?.map((step, idx) => ({
      time: localizeItineraryTime(step.time, lang),
      activity: full?.itinerary?.[idx]?.activity || step.activity,
      description: full?.itinerary?.[idx]?.description || step.description,
    })),
    faqs: getEnrichedTourFaqs(tour, localizedFaqs, lang),
    inclusions: tour.inclusions?.map((item) => localizeLineItem(item, lang)),
    exclusions: tour.exclusions?.map((item) => localizeLineItem(item, lang)),
  };
}

const destinationTranslations: Record<
  LanguageCode,
  Record<string, { name?: string; region?: string; note: string; highlights?: string[]; bestTime?: string }>
> = {
  EN: {},
  FR: {
    Marrakech: {
      region: "Sud Impérial",
      note: "La Ville Ocre, joyau du sud : souks envoûtants, riads secrets, jardins et nuits animées à Jemaa el-Fnaa.",
      bestTime: "Septembre à Mai",
    },
    "Merzouga & Sahara": {
      name: "Merzouga & Sahara",
      region: "Désert du Sahara",
      note: "Porte des grandes dunes dorées d'Erg Chebbi, caravanes à dromadaire et bivouacs de luxe sous les étoiles.",
      bestTime: "Octobre à Avril",
    },
    Chefchaouen: {
      region: "Montagnes du Rif",
      note: "La Perle Bleue du Maroc : ruelles escarpées peintes dans toutes les nuances d'indigo.",
      bestTime: "Toute l'année",
    },
    Fes: {
      name: "Fès",
      region: "Nord Impérial",
      note: "La plus ancienne médina médiévale vivante du monde : tanneries célèbres, médersas et maîtres artisans.",
      bestTime: "Octobre à Mai",
    },
    Essaouira: {
      region: "Côte Atlantique",
      note: "Alizés atlantiques, remparts portugais du XVIIIe siècle, barques bleues et sardines grillées au port.",
      bestTime: "Toute l'année",
    },
    "High Atlas & Imlil": {
      name: "Haut Atlas & Imlil",
      region: "Montagnes",
      note: "Villages berbères accrochés aux vallées de noyers sous les sommets enneigés du Mont Toubkal.",
      bestTime: "Mars à Novembre",
    },
    "Aït Ben Haddou & Ouarzazate": {
      region: "Portes du Pré-Sahara",
      note: "Le ksar fortifié classé UNESCO vu dans Gladiator et Game of Thrones, près des studios de cinéma d'Ouarzazate.",
      bestTime: "Octobre à Avril",
    },
  },
  ES: {
    Marrakech: {
      region: "Sur Imperial",
      note: "La Ciudad Roja, joya del sur: zocos vibrantes, riads secretos, jardines y noches mágicas en Jemaa el-Fnaa.",
      bestTime: "Septiembre a Mayo",
    },
    "Merzouga & Sahara": {
      region: "Desierto del Sáhara",
      note: "Puerta a las dunas gigantes de Erg Chebbi, caravanas en camello y campamentos de lujo bajo las estrellas.",
      bestTime: "Octubre a Abril",
    },
    Chefchaouen: {
      region: "Montañas del Rif",
      note: "La Perla Azul de Marruecos: callejuelas empinadas pintadas en infinitos tonos de añil.",
      bestTime: "Todo el año",
    },
    Fes: {
      name: "Fez",
      region: "Norte Imperial",
      note: "La ciudad medieval viva más antigua del mundo: curtidurías famosas, madrazas y artesanos.",
      bestTime: "Octubre a Mayo",
    },
    Essaouira: {
      region: "Costa Atlántica",
      note: "Vientos atlánticos, murallas históricas, barcas azules y pescado recién asado en el puerto.",
      bestTime: "Todo el año",
    },
    "High Atlas & Imlil": {
      name: "Alto Atlas e Imlil",
      region: "Montañas",
      note: "Pueblos bereberes colgados sobre valles verdes bajo los picos nevados del Monte Toubkal.",
      bestTime: "Marzo a Noviembre",
    },
    "Aït Ben Haddou & Ouarzazate": {
      region: "Puerta del Presáhara",
      note: "La fortaleza de adobe UNESCO famosa en Gladiator y Game of Thrones, junto a los estudios de cine.",
      bestTime: "Octubre a Abril",
    },
  },
  AR: {
    Marrakech: {
      name: "مراكش",
      region: "الجنوب الإمبراطوري",
      note: "المدينة الحمراء الساحرة: الأسواق التقليدية، الرياضات الهادئة، الحدائق وساحة جامع الفنا.",
      bestTime: "سبتمبر إلى مايو",
    },
    "Merzouga & Sahara": {
      name: "مرزوكة والصحراء",
      region: "الصحراء الكبرى",
      note: "بوابة كثبان عرق الشبي الذهبية، قوافل الجمال والمخيمات الصحراوية الفاخرة تحت النجوم.",
      bestTime: "أكتوبر إلى أبريل",
    },
    Chefchaouen: {
      name: "شفشاون",
      region: "جبال الريف",
      note: "الجوهرة الزرقاء للمغرب بأزقتها الجبلية المطلية بدرجات اللون الأزرق الساحر.",
      bestTime: "طوال العام",
    },
    Fes: {
      name: "فاس",
      region: "الشمال الإمبراطوري",
      note: "أقدم مدينة عتيقة مأهولة في العالم: دار الدباغين والمدارس التاريخية والحرف الأصيلة.",
      bestTime: "أكتوبر إلى مايو",
    },
    Essaouira: {
      name: "الصويرة",
      region: "الساحل الأطلسي",
      note: "أسوار تاريخية مطلة على المحيط الأطلسي، قوارب الصيد الزرقاء وأجواء موسيقية هادئة.",
      bestTime: "طوال العام",
    },
    "High Atlas & Imlil": {
      name: "الأطلس الكبير وإمليل",
      region: "الجبال",
      note: "قرى أمازيغية أصيلة بين أشجار الجوز تحت قمم جبل توبقال المكسوة بالثلوج.",
      bestTime: "مارس إلى نوفمبر",
    },
    "Aït Ben Haddou & Ouarzazate": {
      name: "آيت بن حدو وورزازات",
      region: "بوابة الصحراء",
      note: "القصر الطيني التراثي المصنف باليونسكو ومواقع تصوير أشهر الأفلام العالمية.",
      bestTime: "أكتوبر إلى أبريل",
    },
  },
};

export function localizeDestination(dest: Destination, lang: LanguageCode): Destination {
  if (lang === "EN") return dest;
  const tr = destinationTranslations[lang]?.[dest.name];
  return {
    ...dest,
    name: tr?.name || dest.name,
    region: tr?.region || dest.region,
    category: localizeCategory(dest.category, lang) as Destination["category"],
    note: tr?.note || dest.note,
    bestTime: tr?.bestTime || dest.bestTime,
  };
}

const guidebookSummaryTranslations: Record<
  LanguageCode,
  Record<string, { title: string; summary: string }>
> = {
  EN: {},
  FR: {
    "high-atlas-hiking-survival-guide": {
      title: "Guide Randonnée Haut Atlas : Équipement, Sentiers & Sécurité",
      summary: "Des vallées d'Imlil au sommet du Toubkal (4 167m) : bâtons de marche, acclimatation et valise idéale.",
    },
    "sahara-desert-packing-survival": {
      title: "Expédition Sahara : Quoi Emporter & Étiquette des Dunes",
      summary: "Préparez Erg Chebbi & Zagora : protection sable pour appareils photo, chèche traditionnel et nuits fraîches.",
    },
    "medina-souk-bargaining-etiquette": {
      title: "Maîtriser les Souks : Négociation Polie & Artisanat Authentique",
      summary: "Comment négocier tapis berbères, cuir, épices et poteries avec respect, humour et courtoisie marocaine.",
    },
    "morocco-culinary-street-food-guide": {
      title: "Gastronomie & Street-Food au Maroc : Au-Delà du Tajine Classique",
      summary: "De la Tanjia marrakchie à la pastilla : que manger, où déguster en toute sécurité et spécialités locales.",
    },
    "morocco-family-travel-safety": {
      title: "Voyager au Maroc en Famille : Sécurité, Confort & Transport Privé",
      summary: "Pourquoi le Maroc enchante les enfants : dromadaires adaptés, minivans spacieux et chaleur humaine.",
    },
    "when-to-visit-morocco-weather-guide": {
      title: "Quand Visiter le Maroc : Saisons, Météo & Conseils Ramadan",
      summary: "Guide saisonnier : fleurs de printemps dans l'Atlas, douceur automnale au désert et brises côtières estivales.",
    },
  },
  ES: {
    "high-atlas-hiking-survival-guide": {
      title: "Guía de Senderismo en el Alto Atlas: Equipo, Rutas y Seguridad",
      summary: "Desde los valles de Imlil hasta la cima del Toubkal (4.167 m): bastones, altitud y qué llevar.",
    },
    "sahara-desert-packing-survival": {
      title: "Expedición al Sáhara: Qué Empacar y Etiqueta en las Dunas",
      summary: "Prepárate para Erg Chebbi y Zagora: protege tu cámara de la arena, el turbante Cheich y noches frías.",
    },
    "medina-souk-bargaining-etiquette": {
      title: "Dominar los Zocos: Regateo Amable y Secretos de Artesanía",
      summary: "Cómo negociar alfombras bereberes, cuero y especias con respeto, humor y hospitalidad marroquí.",
    },
    "morocco-culinary-street-food-guide": {
      title: "Gastronomía y Comida Callejera en Marruecos: Más Allá del Tajín",
      summary: "Desde la Tanjia de Marrakech hasta la pastela: qué probar y cómo comer seguro por la medina.",
    },
    "morocco-family-travel-safety": {
      title: "Viajar a Marruecos con Niños: Seguridad, Transporte y Comodidad",
      summary: "Por qué Marruecos encanta a las familias: paseos en camello seguros, minivans amplias y trato cercano.",
    },
    "when-to-visit-morocco-weather-guide": {
      title: "Cuándo Visitar Marruecos: Clima, Estaciones y Consejos de Ramadán",
      summary: "Guía por temporadas: primavera en el Atlas, luz dorada de otoño en el desierto y brisas de costa.",
    },
  },
  AR: {
    "high-atlas-hiking-survival-guide": {
      title: "دليل المشي في الأطلس الكبير: المعدات والمسارات والسلامة",
      summary: "من وادي إمليل إلى قمة توبقال (4,167م): نصائح التأقلم والأحذية المناسبة.",
    },
    "sahara-desert-packing-survival": {
      title: "رحلة الصحراء الكبرى: أساسيات الحقيبة وآداب الكثبان الرملية",
      summary: "استعدوا لمرزوكة وزاكورة: حماية الكاميرات من الرمال واللباس المناسب لبرودة الليل.",
    },
    "medina-souk-bargaining-etiquette": {
      title: "فن التسوق في الأسواق التقليدية: التفاوض اللطيف واكتشاف الحرفيين",
      summary: "كيف تشتري الزرابي الأمازيغية والجلود والتوابل بروح مرحة واحترام للتقاليد المغربية.",
    },
    "morocco-culinary-street-food-guide": {
      title: "المطبخ المغربي وأطباق الشارع: ما وراء الطاجين التقليدي",
      summary: "من الطنجية المراكشية إلى البسطيلة: ماذا تتذوق وكيف تختار أفضل المطاعم الشعبية.",
    },
    "morocco-family-travel-safety": {
      title: "السفر إلى المغرب مع العائلة: الأمان والراحة والسيارات الخاصة",
      summary: "لماذا يعشق الأطفال المغرب: رحلات مريحة بسيارات عائلية وضيافة دافئة في كل مكان.",
    },
    "when-to-visit-morocco-weather-guide": {
      title: "أفضل وقت لزيارة المغرب: الطقس، الفصول ونصائح شهر رمضان",
      summary: "دليل كل فصل من السنة: أزهار الربيع بالأطلس ودفء الخريف في الصحراء.",
    },
  },
};

export function localizeGuidebook(article: GuidebookArticle, lang: LanguageCode): GuidebookArticle {
  if (lang === "EN") return article;
  const full = getLoadedLocaleBundle(lang)?.guidebooks?.[article.slug];
  const tr = guidebookSummaryTranslations[lang]?.[article.slug];
  return {
    ...article,
    category: localizeCategory(article.category, lang) as GuidebookArticle["category"],
    readTime: localizeDuration(article.readTime, lang),
    title: full?.title || tr?.title || article.title,
    summary: full?.summary || tr?.summary || article.summary,
    introduction: full?.introduction || article.introduction,
    sections: full?.sections || article.sections,
    tipsTitle: full?.tipsTitle || article.tipsTitle,
    tips: full?.tips || article.tips,
    recommendedTours: article.recommendedTours?.map((rt) => ({
      ...rt,
      name: full?.recommendedTourNames?.[rt.slug] || rt.name,
    })),
  };
}
