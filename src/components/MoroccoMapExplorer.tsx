import { useState, useRef, useEffect } from "react";
import { Link } from "@tanstack/react-router";
import type L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useTranslation, type LanguageCode } from "@/services/i18n";

export const mapDestTranslations: Partial<
  Record<
    LanguageCode,
    Record<
      string,
      { name?: string; badge: string; region: string; bestTime: string; description: string; highlights: string[] }
    >
  >
> = {
  FR: {
    marrakech: { badge: "Point de départ", region: "Centre-Sud", bestTime: "Oct – Mai", description: "Souks, riads et place Jemaa el-Fnaa au pied de la Koutoubia. Le point de départ de la plupart des circuits.", highlights: ["Jemaa el-Fnaa", "Palais de la Bahia", "Jardin Majorelle", "Souks Artisanaux"] },
    agafay: { name: "Désert d'Agafay", badge: "Évasion journée", region: "Plaines du Haouz", bestTime: "Toute l'année", description: "Collines minérales blanches à 45 min de Marrakech : quad, méharée et dîner-spectacle sous les étoiles.", highlights: ["Camps Dômes de Luxe", "Quad & Buggy", "Dromadaire au Coucher du Soleil", "Dîner Nomade"] },
    atlas: { name: "Montagnes de l'Atlas", badge: "Sommets alpins", region: "Haut Atlas", bestTime: "Mar – Nov", description: "Le plus haut massif d'Afrique du Nord : cimes enneigées, vallées de noyers et villages berbères en terrasses.", highlights: ["Mont Toubkal (4 167 m)", "Cascades d'Ourika", "Col Tizi n'Tichka", "Vallées de Noyers"] },
    imlil: { badge: "Cœur du trekking", region: "Haut Atlas", bestTime: "Avr – Oct", description: "Village de pierre paisible aux portes du Mont Toubkal, réputé pour ses vergers de pommiers et gîtes berbères.", highlights: ["Camp de Base Toubkal", "Village d'Armed", "Kasbah du Toubkal", "Randonnées Muletières"] },
    essaouira: { badge: "Havre côtier", region: "Côte Atlantique", bestTime: "Toute l'année", description: "Brises atlantiques, remparts portugais du XVIIIe siècle, barques bleues et poissons grillés au port.", highlights: ["Skala du Port", "Remparts de la Médina", "Poissons Grillés au Port", "Forêts d'Arganiers"] },
    casablanca: { badge: "Métropole moderne", region: "Côte Atlantique", bestTime: "Toute l'année", description: "Cœur économique du Maroc, célèbre pour la monumentale Mosquée Hassan II bâtie sur les flots.", highlights: ["Mosquée Hassan II", "Boulevard de la Corniche", "Quartier Art Déco", "Médina des Habous"] },
    fes: { name: "Fès", badge: "Capitale impériale", region: "Nord Impérial", bestTime: "Oct – Mai", description: "La plus ancienne cité médiévale vivante : 9 000 ruelles, tanneries du XIe siècle et médersas historiques.", highlights: ["Tanneries Chouara", "Médersa Bou Inania", "Université Al-Qarawiyyin", "Bab Bou Jeloud"] },
    chefchaouen: { badge: "La Perle Bleue", region: "Montagnes du Rif", bestTime: "Mar – Juin, Sep – Nov", description: "Ville perchée féerique baignée de bleu cobalt et indigo au creux des montagnes du Rif.", highlights: ["Ruelles Indigo", "Coucher de Soleil Mosquée Espagnole", "Source Ras el-Maa", "Place Outa el-Hammam"] },
    aitbenhaddou: { name: "Aït Ben Haddou", badge: "Patrimoine UNESCO", region: "Vallée de l'Ounila", bestTime: "Oct – Avr", description: "Célèbre ksar en terre crue sur l'ancienne route caravanière, décor de Gladiator et Game of Thrones.", highlights: ["Ksar du XVIIe siècle", "Grenier Ancien", "Vallée de l'Ounila", "Architecture de Pisé"] },
    ouarzazate: { badge: "Porte du désert", region: "Drâa-Tafilalet", bestTime: "Oct – Avr", description: "L'« Hollywood du Maroc », porte des kasbahs méridionales, palmeraies et canyons sahariens.", highlights: ["Studios de Cinéma Atlas", "Kasbah de Taourirt", "Musée du Cinéma", "Oasis Solaire"] },
    dades: { name: "Vallée du Dadès", badge: "Vallée des Roses", region: "Gorges du Dadès", bestTime: "Mar – Mai, Sep – Nov", description: "Gorges rouges vertigineuses, virages en lacets de Tisdrine et distilleries d'eau de rose.", highlights: ["Lacets de Tisdrine", "Falaises Doigts de Singe", "Coopératives de Roses", "Ruines de Kasbahs"] },
    todra: { name: "Gorges du Todra", badge: "Canyon calcaire", region: "Haut Atlas Est", bestTime: "Sep – Mai", description: "Impressionnant canyon de 300 m sculpté par les eaux glaciaires, prisé des randonneurs et grimpeurs.", highlights: ["Parois de 300 m", "Balade dans la Rivière Todra", "Palmeraie de Tinghir", "Escalade"] },
    merzouga: { badge: "Dunes géantes du Sahara", region: "Sahara Erg Chebbi", bestTime: "Oct – Avr", description: "Le Sahara mythique du Maroc : dunes dorées de 150 m, caravanes à dromadaire et bivouacs étoilés.", highlights: ["Dunes d'Erg Chebbi", "Bivouacs Berbères de Luxe", "Caravanes Lever & Coucher de Soleil", "Musique Gnawa de Khamlia"] },
    zagora: { badge: "Ancienne étape caravanière", region: "Vallée du Drâa", bestTime: "Oct – Avr", description: "Célèbre pour le panneau « Tombouctou 52 jours », immense palmeraie du Drâa et dunes d'Erg Chigaga.", highlights: ["Panneau Tombouctou 52 Jours", "Oasis du Drâa", "Poterie de Tamegroute", "Expéditions Erg Chigaga"] },
  },
  ES: {
    marrakech: { badge: "Punto de partida", region: "Centro-Sur", bestTime: "Oct – May", description: "Zocos, riads y Jemaa el-Fnaa bajo la Koutoubia. Donde comienzan la mayoría de los viajes.", highlights: ["Jemaa el-Fnaa", "Palacio Bahía", "Jardín Majorelle", "Zocos Artesanales"] },
    agafay: { name: "Desierto de Agafay", badge: "Escapada de día", region: "Llanuras de Haouz", bestTime: "Todo el año", description: "Colinas minerales blancas a 45 minutos de Marrakech para quad, dromedarios y cenas glamping.", highlights: ["Jaimas Domo de Lujo", "Rutas Quad & Buggy", "Paseo en Camello", "Cena Nómada"] },
    atlas: { name: "Montañas del Atlas", badge: "Cumbres alpinas", region: "Alto Atlas", bestTime: "Mar – Nov", description: "La mayor cordillera del norte de África con picos nevados, nogales y aldeas bereberes.", highlights: ["Monte Toubkal (4.167 m)", "Cascadas del Ourika", "Puerto Tizi n'Tichka", "Valles de Nogales"] },
    imlil: { badge: "Centro de trekking", region: "Alto Atlas", bestTime: "Abr – Oct", description: "Aldea de piedra puerta al Toubkal, famosa por sus manzanos y casas rurales bereberes.", highlights: ["Campo Base Toubkal", "Aldea de Armed", "Kasbah du Toubkal", "Rutas con Mulas"] },
    essaouira: { badge: "Refugio costero", region: "Costa Atlántica", bestTime: "Todo el año", description: "Brisas atlánticas, murallas portuguesas del siglo XVIII, barcas azules y pescado fresco al puerto.", highlights: ["Skala du Port", "Murallas de la Medina", "Parrilla de Pescado", "Bosques de Argán"] },
    casablanca: { badge: "Metrópoli moderna", region: "Costa Atlántica", bestTime: "Todo el año", description: "Corazón económico de Marruecos, célebre por la imponente Mezquita Hassan II sobre el mar.", highlights: ["Mezquita Hassan II", "Paseo La Corniche", "Barrio Art Déco", "Medina de Habous"] },
    fes: { name: "Fez", badge: "Capital imperial", region: "Norte Imperial", bestTime: "Oct – May", description: "La ciudad medieval viva más antigua con 9.000 callejuelas, curtidurías y madrazas históricas.", highlights: ["Curtiduría Chouara", "Madraza Bou Inania", "Al-Qarawiyyin", "Bab Bou Jeloud"] },
    chefchaouen: { badge: "La Perla Azul", region: "Montañas del Rif", bestTime: "Mar – Jun, Sep – Nov", description: "Pueblo encantador teñido de azul cobalto y añil en lo alto de la cordillera del Rif.", highlights: ["Calles Añil", "Atardecer Mezquita Española", "Cascada Ras el-Maa", "Plaza Outa el-Hammam"] },
    aitbenhaddou: { badge: "Patrimonio UNESCO", region: "Valle del Ounila", bestTime: "Oct – Abr", description: "Icónica fortaleza de adobe de la ruta caravanera, escenario de Gladiator y Juego de Tronos.", highlights: ["Ksar del Siglo XVII", "Antiguo Granero", "Valle del Ounila", "Arquitectura de Tierra"] },
    ouarzazate: { badge: "Puerta del desierto", region: "Draa-Tafilalet", bestTime: "Oct – Abr", description: "El 'Hollywood de Marruecos', acceso a kasbahs sureñas, palmerales y cañones del Sáhara.", highlights: ["Estudios de Cine Atlas", "Kasbah Taourirt", "Museo del Cine", "Oasis Solar"] },
    dades: { badge: "Valle de las Rosas", region: "Gargantas del Dadès", bestTime: "Mar – May, Sep – Nov", description: "Imponentes cañones rojos, curvas de Tisdrine y destilerías de agua de rosas en primavera.", highlights: ["Curvas de Tisdrine", "Rocas Dedos de Mono", "Cooperativas de Rosas", "Ruinas de Kasbahs"] },
    todra: { badge: "Cañón calizo", region: "Alto Atlas Este", bestTime: "Sep – May", description: "Paredes verticales de 300 metros talladas por el río, paraíso para senderismo y escalada.", highlights: ["Paredes de 300 m", "Camino por el Río Todra", "Palmeral de Tinghir", "Escalada"] },
    merzouga: { badge: "Dunas gigantes del Sáhara", region: "Sáhara Erg Chebbi", bestTime: "Oct – Abr", description: "El icono del Sáhara marroquí: dunas doradas de 150 m, caravanas en camello y jaimas de lujo.", highlights: ["Dunas de Erg Chebbi", "Campamentos Bereberes de Lujo", "Alba & Ocaso en Camello", "Música Gnawa Khamlia"] },
    zagora: { badge: "Histórica etapa caravanera", region: "Valle del Draa", bestTime: "Oct – Abr", description: "Célebre por el cartel 'Tombuctú 52 Días', inmenso palmeral del Draa y dunas de Erg Chigaga.", highlights: ["Cartel Tombuctú 52 Días", "Oasis del Draa", "Cerámica de Tamegroute", "Expedición Erg Chigaga"] },
  },
  AR: {
    marrakech: { name: "مراكش", badge: "نقطة الانطلاق", region: "الوسط والجنوب", bestTime: "أكتوبر – مايو", description: "الأسواق العتيقة والرياضات وساحة جامع الفنا قرب الكتبية؛ نقطة بداية أغلب الرحلات بالمغرب.", highlights: ["جامع الفنا", "قصر الباهية", "حدائق ماجوريل", "الأسواق التقليدية"] },
    agafay: { name: "صحراء أكفاي", badge: "هروب ليوم واحد", region: "سهول الحوز", bestTime: "طوال السنة", description: "تلال صخرية بيضاء على بعد 45 دقيقة من مراكش، مثالية للكواد والجمال وعشاء المخيمات الفاخرة.", highlights: ["مخيمات قباب فاخرة", "جولات كواد وبوجي", "ركوب الجمال عند الغروب", "عشاء بدوي"] },
    atlas: { name: "جبال الأطلس", badge: "قمم شاهقة", region: "الأطلس الكبير", bestTime: "مارس – نوفمبر", description: "أعلى سلسلة جبلية بشمال إفريقيا بقممها الثلجية ووديان الجوز وقراها الأمازيغية المدرجة.", highlights: ["جبل توبقال (4,167م)", "شلالات أوريكا", "ممر تيزي نتيشكا", "وديان الجوز"] },
    imlil: { name: "إمليل", badge: "مركز المشي الجبلي", region: "الأطلس الكبير", bestTime: "أبريل – أكتوبر", description: "القرية الجبلية الهادئة عند بوابة توبقال، الشهيرة ببساتين التفاح والضيافة الأمازيغية.", highlights: ["مخيم قاعدة توبقال", "قرية أرمد", "قصبة توبقال", "رحلات البغال"] },
    essaouira: { name: "الصويرة", badge: "ملاذ ساحلي", region: "الساحل الأطلسي", bestTime: "طوال السنة", description: "نسائم الأطلسي والأسوار البرتغالية وقوارب الصيد الزرقاء وأشهى أطباق السمك الطازج بالميناء.", highlights: ["سقالة الميناء", "أسوار المدينة", "مشويات السمك بالميناء", "غابات الأركان"] },
    casablanca: { name: "الدار البيضاء", badge: "حاضرة حديثة", region: "الساحل الأطلسي", bestTime: "طوال السنة", description: "العاصمة الاقتصادية للمغرب، الشهيرة بمسجد الحسن الثاني العظيم المطل مباشرة على أمواج المحيط.", highlights: ["مسجد الحسن الثاني", "كورنيش عين الذئاب", "حي الآرت ديكو", "حي الحبوس"] },
    fes: { name: "فاس", badge: "العاصمة الإمبراطورية", region: "الشمال الإمبراطوري", bestTime: "أكتوبر – مايو", description: "أقدم مدينة عتيقة حية في العالم تضم أكثر من 9,000 زقاق ودار الدباغة والمدارس العتيقة.", highlights: ["دار الدباغة شوارة", "المدرسة البوعنانية", "جامعة القرويين", "باب بوجلود"] },
    chefchaouen: { name: "شفشاون", badge: "الجوهرة الزرقاء", region: "جبال الريف", bestTime: "مارس–يونيو، سبتمبر–نوفمبر", description: "مدينة جبلية ساحرة مكسوة بدرجات اللون الأزرق النيلي واللازوردي في أحضان جبال الريف.", highlights: ["الأزقة الزرقاء", "غروب المسجد الإسباني", "شلال رأس الماء", "ساحة وطاء الحمام"] },
    aitbenhaddou: { name: "آيت بن حدو", badge: "تراث اليونسكو", region: "وادي أونيلا", bestTime: "أكتوبر – أبريل", description: "القصر الطيني الأسطوري على طريق القوافل القديم، وموقع تصوير أشهر الأفلام العالمية.", highlights: ["قصر القرن السابع عشر", "المخزن الجماعي القديم", "وادي أونيلا", "العمارة الطينية"] },
    ouarzazate: { name: "ورزازات", badge: "بوابة الصحراء", region: "درعة تافيلالت", bestTime: "أكتوبر – أبريل", description: "هوليوود المغرب وبوابة القصبات الجنوبية والواحات الخضراء والمضايق الصحراوية الشاسعة.", highlights: ["استوديوهات أطلس للسينما", "قصبة تاوريرت", "متحف السينما", "محطة الطاقة الشمسية"] },
    dades: { name: "وادي دادس", badge: "وادي الورود", region: "مضايق دادس", bestTime: "مارس–مايو، سبتمبر–نوفمبر", description: "أخاديد حمراء شاهقة ومنعرجات تيسدرين الأسطورية ومقطرات ماء الورد في الربيع.", highlights: ["منعرجات تيسدرين", "صخور أصابع القردة", "تعاونيات الورد", "أطلال القصبات"] },
    todra: { name: "مضايق تودغى", badge: "أخدود صخري", region: "الأطلس الكبير الشرقي", bestTime: "سبتمبر – مايو", description: "مضيق صخري عمودي بارتفاع 300 متر نحتته المياه الجليدية، يعشقه المتسلقون والمشاة.", highlights: ["جدران صخرية 300م", "المشي في مجرى تودغى", "واحة نخيل تنغير", "تسلق الصخور"] },
    merzouga: { name: "مرزوكة", badge: "كثبان الصحراء الكبرى", region: "صحراء عرق الشبي", bestTime: "أكتوبر – أبريل", description: "أيقونة الصحراء المغربية: كثبان ذهبية بارتفاع 150م وقوافل الجمال ومخيمات فاخرة تحت النجوم.", highlights: ["كثبان عرق الشبي الكبرى", "مخيمات أمازيغية فاخرة", "شروق وغروب الجمال", "موسيقى كناوة خملية"] },
    zagora: { name: "زاكورة", badge: "محطة القوافل التاريخية", region: "وادي درعة", bestTime: "أكتوبر – أبريل", description: "تشتهر بلافتة «تمبكتو 52 يوماً» وواحات نخيل درعة الشاسعة وكثبان عرق شيكاكا.", highlights: ["لافتة تمبكتو 52 يوماً", "واحة درعة", "خزف تامكروت الأخضر", "رحلات عرق شيكاكا"] },
  },
};

function localizeMapDest(dest: MapDestination, lang: LanguageCode): MapDestination {
  if (lang === "EN") return dest;
  const tr = mapDestTranslations[lang]?.[dest.id];
  if (!tr) return dest;
  return {
    ...dest,
    name: tr.name || dest.name,
    badge: tr.badge,
    region: tr.region,
    bestTime: tr.bestTime,
    description: tr.description,
    highlights: tr.highlights,
  };
}
import {
  Compass,
  Sparkles,
  ArrowRight,
  Luggage,
  Calendar,
  CheckCircle2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  MapPin,
} from "lucide-react";

import destMarrakech from "@/assets/dest-marrakech.jpg";
import destChefchaouen from "@/assets/dest-chefchaouen.jpg";
import destMerzouga from "@/assets/dest-merzouga.jpg";
import destFes from "@/assets/dest-fes.jpg";
import destEssaouira from "@/assets/dest-essaouira.jpg";
import destAtlas from "@/assets/dest-atlas.jpg";
import aitbenhaddou from "@/assets/aitbenhaddou.jpg";
import tourRiad from "@/assets/tour-riad.jpg";
import tourAtlas from "@/assets/tour-atlas.jpg";

export type MapDestination = {
  id: string;
  name: string;
  badge: string;
  experiencesCount: number;
  description: string;
  image: string;
  region: string;
  bestTime: string;
  highlights: string[];
  lat: number;
  lng: number;
  isStartingPoint?: boolean;
  filterQuery: string;
};

export const mapDestinations: MapDestination[] = [
  {
    id: "marrakech",
    name: "Marrakech",
    badge: "Starting point",
    experiencesCount: 18,
    description: "Souks, riads and Jemaa el-Fnaa beneath the Koutoubia minaret. Where most Moroccan journeys start.",
    image: destMarrakech,
    region: "Central South",
    bestTime: "Oct – May",
    highlights: ["Jemaa el-Fnaa", "Bahia Palace", "Majorelle Garden", "Artisan Souks"],
    lat: 31.6295,
    lng: -7.9811,
    isStartingPoint: true,
    filterQuery: "marrakech",
  },
  {
    id: "agafay",
    name: "Agafay Desert",
    badge: "Day escape",
    experiencesCount: 6,
    description: "White stone desert hills just 45 minutes from Marrakech. Perfect for quad biking, camel treks, and luxury glamping dinners.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4b/13/11/caption.jpg?w=1200&h=-1&s=1",
    region: "Haouz Plains",
    bestTime: "Year-round",
    highlights: ["Luxury Dome Camps", "Quad & Buggy Safaris", "Sunset Camel Treks", "Nomad Dinner"],
    lat: 31.4636,
    lng: -8.1883,
    filterQuery: "agafay",
  },
  {
    id: "atlas",
    name: "Atlas Mountains",
    badge: "Alpine summit",
    experiencesCount: 9,
    description: "North Africa's highest mountain range with dramatic snow-capped peaks, walnut valleys, and terraced Berber villages.",
    image: destAtlas,
    region: "High Atlas",
    bestTime: "Mar – Nov",
    highlights: ["Mount Toubkal (4,167m)", "Ourika Waterfalls", "Tizi n'Tichka Pass", "Walnut Valleys"],
    lat: 31.1352,
    lng: -7.9197,
    filterQuery: "atlas",
  },
  {
    id: "imlil",
    name: "Imlil",
    badge: "Trekking hub",
    experiencesCount: 5,
    description: "The serene stone village gateway to Mount Toubkal, famed for authentic apple orchards and traditional Berber homestays.",
    image: tourAtlas,
    region: "High Atlas",
    bestTime: "Apr – Oct",
    highlights: ["Toubkal Basecamp", "Aroumd Village", "Kasbah du Toubkal", "Mule Treks"],
    lat: 31.1389,
    lng: -7.9189,
    filterQuery: "imlil",
  },
  {
    id: "essaouira",
    name: "Essaouira",
    badge: "Coastal haven",
    experiencesCount: 7,
    description: "Atlantic breezes, 18th-century Portuguese ramparts, blue wooden fishing boats, and world-class fresh seafood stalls.",
    image: destEssaouira,
    region: "Atlantic Coast",
    bestTime: "Year-round",
    highlights: ["Skala du Port", "Medina Ramparts", "Fresh Fish Grills", "Argan Oil Groves"],
    lat: 31.5085,
    lng: -9.7595,
    filterQuery: "essaouira",
  },
  {
    id: "casablanca",
    name: "Casablanca",
    badge: "Modern metropolis",
    experiencesCount: 4,
    description: "Morocco's economic heart, famous for the magnificent Hassan II Mosque rising directly over the Atlantic waves.",
    image: tourRiad,
    region: "Atlantic Coast",
    bestTime: "Year-round",
    highlights: ["Hassan II Mosque", "Corniche Boulevard", "Art Deco Quarter", "Habous Medina"],
    lat: 33.5731,
    lng: -7.5898,
    isStartingPoint: true,
    filterQuery: "casablanca",
  },
  {
    id: "fes",
    name: "Fes",
    badge: "Imperial capital",
    experiencesCount: 12,
    description: "The world's oldest medieval city with 9,000 labyrinth alleys, 11th-century leather tanneries, and historic madrasas.",
    image: destFes,
    region: "Imperial North",
    bestTime: "Oct – May",
    highlights: ["Chouara Tannery", "Bou Inania Madrasa", "Al-Qarawiyyin", "Bab Bou Jeloud"],
    lat: 34.0331,
    lng: -5.0003,
    isStartingPoint: true,
    filterQuery: "fes",
  },
  {
    id: "chefchaouen",
    name: "Chefchaouen",
    badge: "The Blue Pearl",
    experiencesCount: 8,
    description: "Enchanting hillside town bathed in striking cobalt and indigo blue, nestled high inside the dramatic Rif Mountains.",
    image: destChefchaouen,
    region: "Rif Mountains",
    bestTime: "Mar – Jun, Sep – Nov",
    highlights: ["Indigo Medina Alleys", "Spanish Mosque Sunset", "Ras el-Maa Waterfall", "Plaza Uta el-Hammam"],
    lat: 35.1688,
    lng: -5.2636,
    filterQuery: "chefchaouen",
  },
  {
    id: "aitbenhaddou",
    name: "Ait Ben Haddou",
    badge: "UNESCO Heritage",
    experiencesCount: 11,
    description: "World-renowned earthen clay ksar along the historic caravan route. Iconic filming location for Gladiator and Game of Thrones.",
    image: aitbenhaddou,
    region: "Ounila Valley",
    bestTime: "Oct – Apr",
    highlights: ["17th-Century Ksar", "Ancient Granary", "Ounila Valley", "Clay Architecture"],
    lat: 31.0470,
    lng: -7.1317,
    filterQuery: "ait ben haddou",
  },
  {
    id: "ouarzazate",
    name: "Ouarzazate",
    badge: "Desert doorway",
    experiencesCount: 8,
    description: "The 'Hollywood of Morocco' and gateway to southern kasbahs, lush palmeraies, and expansive Saharan canyons.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/65/8d/d2/3-days-desert-tour-from.jpg?w=1200&h=-1&s=1",
    region: "Draa-Tafilalet",
    bestTime: "Oct – Apr",
    highlights: ["Atlas Film Studios", "Taourirt Kasbah", "Cinema Museum", "Solar Oasis"],
    lat: 30.9189,
    lng: -6.8934,
    filterQuery: "ouarzazate",
  },
  {
    id: "dades",
    name: "Dades Valley",
    badge: "Valley of the Roses",
    experiencesCount: 7,
    description: "Towering red cliff gorges, twisting mountain switchbacks, and spring rosewater distilleries nestled in deep ravines.",
    image: destAtlas,
    region: "Dades Gorges",
    bestTime: "Mar – May, Sep – Nov",
    highlights: ["Tisdrine Switchbacks", "Monkey Fingers Cliffs", "Rose Valley Co-ops", "Kasbah Ruins"],
    lat: 31.3725,
    lng: -5.9922,
    filterQuery: "dades",
  },
  {
    id: "todra",
    name: "Todra Gorges",
    badge: "Limestone canyon",
    experiencesCount: 6,
    description: "Dramatic 300-meter-high sheer rock canyon carved by glacial rivers, beloved by climbers and hikers.",
    image: destMerzouga,
    region: "High Atlas East",
    bestTime: "Sep – May",
    highlights: ["300m Rock Walls", "Todra Riverbed Walk", "Tinghir Palm Grove", "Rock Climbing"],
    lat: 31.5878,
    lng: -5.5975,
    filterQuery: "todra",
  },
  {
    id: "merzouga",
    name: "Merzouga",
    badge: "Sahara giant dunes",
    experiencesCount: 14,
    description: "Morocco's iconic Sahara experience. 150-meter-high golden dunes of Erg Chebbi, sunset camel caravans, and luxury starry bivouacs.",
    image: destMerzouga,
    region: "Erg Chebbi Sahara",
    bestTime: "Oct – Apr",
    highlights: ["Erg Chebbi Big Dunes", "Luxury Berber Camps", "Sunset & Sunrise Caravans", "Gnawa Khamlia Music"],
    lat: 31.0991,
    lng: -4.0116,
    filterQuery: "merzouga",
  },
  {
    id: "zagora",
    name: "Zagora",
    badge: "Historic caravan post",
    experiencesCount: 6,
    description: "Famous for the historic sign 'Timbuktu 52 Days', vast Draa river palm groves, and sweeping dunes of Erg Chigaga.",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/5a/74/af/atlas-mountains-agafay.jpg?w=1200&h=1200&s=1",
    region: "Draa Valley",
    bestTime: "Oct – Apr",
    highlights: ["Timbuktu 52 Days Sign", "Draa Palm Oasis", "Tamegroute Pottery", "Erg Chigaga Expeditions"],
    lat: 30.3306,
    lng: -5.8384,
    filterQuery: "zagora",
  },
];

export function MoroccoMapExplorer() {
  const { t, language } = useTranslation();
  const [activeId, setActiveId] = useState<string>("marrakech");

  const mapUi = {
    EN: {
      eyebrow: "Explore The Map",
      title: "See where everything is",
      subtitle: "Every destination on one live map of Morocco. Select a place to see what you can do there, or add it to your custom trip.",
      cta: "Build Your Trip",
      layerTerrain: "Layer: Terrain Relief",
      layerOsm: "Layer: OpenStreetMap",
      bestTime: "Best time:",
      experiences: "experiences",
      topHighlights: "Top Highlights",
      viewDest: "View destination",
      addTrip: "Add to my trip",
    },
    FR: {
      eyebrow: "Explorer la Carte",
      title: "Visualisez chaque étape au Maroc",
      subtitle: "Chaque destination sur une carte interactive du Maroc. Sélectionnez une étape ou ajoutez-la à votre itinéraire.",
      cta: "Créer Votre Voyage",
      layerTerrain: "Vue : Relief",
      layerOsm: "Vue : OpenStreetMap",
      bestTime: "Idéal :",
      experiences: "expériences",
      topHighlights: "Points Forts",
      viewDest: "Voir la destination",
      addTrip: "Ajouter au voyage",
    },
    ES: {
      eyebrow: "Explorar el Mapa",
      title: "Descubre dónde está cada lugar",
      subtitle: "Cada destino en un mapa interactivo de Marruecos. Elige un lugar para ver qué hacer o añádelo a tu ruta.",
      cta: "Diseñar Mi Viaje",
      layerTerrain: "Capa: Relieve",
      layerOsm: "Capa: OpenStreetMap",
      bestTime: "Mejor época:",
      experiences: "experiencias",
      topHighlights: "Imprescindibles",
      viewDest: "Ver destino",
      addTrip: "Añadir al viaje",
    },
    AR: {
      eyebrow: "استكشف الخريطة",
      title: "اكتشف مواقع الوجهات السياحية",
      subtitle: "جميع وجهات المغرب على خريطة تفاعلية واحدة. اختر أي مدينة لاستكشاف أبرز أنشطتها أو إضافتها لرحلتك.",
      cta: "صمم رحلتك",
      layerTerrain: "العرض: التضاريس",
      layerOsm: "العرض: الخريطة",
      bestTime: "أفضل وقت:",
      experiences: "تجارب",
      topHighlights: "أبرز المعالم",
      viewDest: "عرض الوجهة",
      addTrip: "أضف لرحلتي",
    },
  }[language] || {
    eyebrow: "Explore The Map",
    title: "See where everything is",
    subtitle: "Every destination on one live map of Morocco. Select a place to see what you can do there, or add it to your custom trip.",
    cta: t.nav.buildYourTrip,
    layerTerrain: "Layer: Terrain Relief",
    layerOsm: "Layer: OpenStreetMap",
    bestTime: "Best time:",
    experiences: "experiences",
    topHighlights: "Top Highlights",
    viewDest: "View destination",
    addTrip: "Add to my trip",
  };
  const [tileStyle, setTileStyle] = useState<"terrain" | "osm">("terrain");

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const leafletRef = useRef<typeof import("leaflet") | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [key: string]: L.Marker }>({});
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const pillsContainerRef = useRef<HTMLDivElement>(null);

  const rawActiveDest =
    mapDestinations.find((d) => d.id === activeId) || mapDestinations[0];
  const activeDest = localizeMapDest(rawActiveDest, language);

  // Helper to create custom marker HTML
  const createMarkerHtml = (dest: MapDestination, isActive: boolean) => {
    return `
      <div class="morocco-map-marker group relative ${isActive ? "z-30" : "z-10"}">
        ${
          isActive
            ? `<div class="absolute -inset-2.5 rounded-full bg-amber-500/30 animate-ping"></div>
               <div class="absolute -inset-1.5 rounded-full bg-amber-500/40"></div>`
            : ""
        }
        <div class="relative flex items-center justify-center transition-all duration-300 ${
          isActive
            ? "h-4 w-4 rounded-full bg-amber-500 border-2 border-stone-900 shadow-md scale-110"
            : "h-3.5 w-3.5 rounded-full bg-white border-2 border-slate-800 shadow-xs hover:scale-125"
        }">
          <div class="${isActive ? "h-1.5 w-1.5 rounded-full bg-stone-950" : "h-1 w-1 rounded-full bg-slate-800"}"></div>
        </div>
        <div class="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none">
          <span class="inline-block px-1.5 py-0.5 rounded text-[11px] font-semibold leading-tight shadow-2xs backdrop-blur-xs transition-colors ${
            isActive
              ? "bg-stone-900/90 text-amber-300 border border-amber-400/40 font-bold"
              : "bg-white/85 text-slate-900 border border-slate-300/80"
          }">
            ${dest.name}
          </span>
        </div>
      </div>
    `;
  };

  // Initialize Leaflet Map asynchronously (SSR-safe dynamic import)
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // Prevent duplicate init

    let cancelled = false;
    let map: L.Map | null = null;

    void import("leaflet").then((leafletModule) => {
      if (cancelled || !mapContainerRef.current || mapInstanceRef.current) return;
      const Leaflet = leafletModule.default ?? leafletModule;
      leafletRef.current = Leaflet;

      // Center Morocco: 31.7917, -7.0926
      map = Leaflet.map(mapContainerRef.current, {
        center: [31.7917, -7.0926],
        zoom: 6.2,
        minZoom: 5,
        maxZoom: 13,
        zoomControl: false, // We provide modern branded controls
        attributionControl: true,
        scrollWheelZoom: true,
      });

      // Reliable, free high-resolution terrain tiles with NO API key required
      const tileUrl =
        tileStyle === "terrain"
          ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}"
          : "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

      const tileLayer = Leaflet.tileLayer(tileUrl, {
        maxZoom: 18,
        attribution:
          tileStyle === "terrain"
            ? 'Terrain: © <a href="https://www.esri.com/">Esri</a> &mdash; USGS, FAO, NPS | © OpenStreetMap'
            : '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      tileLayerRef.current = tileLayer;

      // Add Markers for each destination
      mapDestinations.forEach((dest) => {
        const isInitialActive = dest.id === "marrakech";
        const icon = Leaflet.divIcon({
          className: "custom-leaflet-pin",
          html: createMarkerHtml(dest, isInitialActive),
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });

        const marker = Leaflet.marker([dest.lat, dest.lng], { icon }).addTo(map!);

        marker.on("click", () => {
          handleSelectDestination(dest);
        });

        markersRef.current[dest.id] = marker;
      });

      mapInstanceRef.current = map;
    });

    return () => {
      cancelled = true;
      if (map) {
        map.remove();
      }
      mapInstanceRef.current = null;
    };
  }, []);

  // Update tile style when switched
  useEffect(() => {
    if (!mapInstanceRef.current || !tileLayerRef.current) return;
    const tileUrl =
      tileStyle === "terrain"
        ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}"
        : "https://tile.openstreetmap.org/{z}/{x}/{y}.png";

    tileLayerRef.current.setUrl(tileUrl);
  }, [tileStyle]);

  // Update pin icons when activeId changes
  useEffect(() => {
    const Leaflet = leafletRef.current;
    if (!Leaflet) return;
    mapDestinations.forEach((dest) => {
      const marker = markersRef.current[dest.id];
      if (marker) {
        const isActive = dest.id === activeId;
        const icon = Leaflet.divIcon({
          className: "custom-leaflet-pin",
          html: createMarkerHtml(dest, isActive),
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });
        marker.setIcon(icon);
        if (isActive) {
          marker.setZIndexOffset(1000);
        } else {
          marker.setZIndexOffset(0);
        }
      }
    });
  }, [activeId]);

  const handleSelectDestination = (dest: MapDestination) => {
    setActiveId(dest.id);

    if (mapInstanceRef.current) {
      // Smooth animated pan & zoom to the selected destination
      mapInstanceRef.current.flyTo([dest.lat, dest.lng], 8.5, {
        duration: 1.2,
        easeLinearity: 0.25,
      });
    }

    // Scroll active pill into view smoothly
    const pillElement = document.getElementById(`map-pill-${dest.id}`);
    if (pillElement && pillsContainerRef.current) {
      pillElement.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  };

  const handleZoomIn = () => {
    mapInstanceRef.current?.zoomIn();
  };

  const handleZoomOut = () => {
    mapInstanceRef.current?.zoomOut();
  };

  const handleReset = () => {
    mapInstanceRef.current?.flyTo([31.7917, -7.0926], 6.2, {
      duration: 1.2,
    });
    setActiveId("marrakech");
  };

  return (
    <section className="relative bg-[#FAF8F5] py-16 sm:py-20 lg:py-28 overflow-hidden border-b border-stone-200/70">
      {/* Decorative ambient subtle background glows */}
      <div className="pointer-events-none absolute -top-24 right-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        {/* Top Header */}
        <div data-scroll-fade className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-stone-200/80 shadow-xs mb-3">
              <Compass className="h-3.5 w-3.5 text-primary-deep" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-ink/85">
                {mapUi.eyebrow}
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.18] text-ink tracking-tight">
              {mapUi.title}
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-ink/70 font-light max-w-2xl leading-relaxed">
              {mapUi.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/build-your-trip"
              className="inline-flex items-center gap-2 rounded-full border border-stone-300 hover:border-ink bg-white px-5 py-2.5 text-xs font-semibold tracking-wider uppercase text-ink transition-all hover:bg-stone-50 shadow-xs group"
            >
              <span>{mapUi.cta}</span>
              <ArrowRight className="h-3.5 w-3.5 text-primary group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Main Map + Card Bento Grid */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch mb-8 sm:mb-10">
          {/* REAL LEAFLET MAP CANVAS (8 cols) - Isolated stacking context so it never overlaps navbar */}
          <div className="lg:col-span-8 rounded-[2rem] bg-stone-100 border border-stone-200/90 shadow-sm relative overflow-hidden isolate z-0 flex flex-col justify-between min-h-[460px] sm:min-h-[520px] lg:min-h-[580px]">
            {/* Custom Modern Map Controls (Top-Right) */}
            <div className="absolute top-4 right-4 z-20 flex flex-col items-center bg-white/95 backdrop-blur-md rounded-2xl border border-stone-200 shadow-sm overflow-hidden p-1 space-y-1">
              <button
                type="button"
                onClick={handleZoomIn}
                aria-label="Zoom in"
                className="h-8 w-8 rounded-xl flex items-center justify-center text-ink hover:bg-stone-100 transition-colors cursor-pointer"
                title="Zoom in"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                aria-label="Zoom out"
                className="h-8 w-8 rounded-xl flex items-center justify-center text-ink hover:bg-stone-100 transition-colors cursor-pointer"
                title="Zoom out"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label="Reset map view"
                className="h-8 w-8 rounded-xl flex items-center justify-center text-ink hover:bg-stone-100 transition-colors cursor-pointer"
                title="Reset view to Morocco"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Layer Toggle (Top-Left) */}
            <div className="absolute top-4 left-4 z-20 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTileStyle(tileStyle === "terrain" ? "osm" : "terrain")}
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium bg-white/90 text-ink/75 border border-stone-200 hover:bg-white backdrop-blur-md shadow-xs cursor-pointer transition-colors"
              >
                <span>{tileStyle === "terrain" ? mapUi.layerTerrain : mapUi.layerOsm}</span>
              </button>
            </div>

            {/* Leaflet DOM Node Container */}
            <div
              ref={mapContainerRef}
              className="w-full h-full flex-1 z-0 min-h-[440px] sm:min-h-[500px]"
            />
          </div>

          {/* ACTIVE DESTINATION CARD (4 cols) */}
          <div className="lg:col-span-4 rounded-[2rem] bg-white border border-stone-200 shadow-sm overflow-hidden flex flex-col justify-between p-6 sm:p-7 relative transition-all duration-300">
            {/* Top Image Card */}
            <div>
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden mb-5 group shadow-xs">
                <img
                  src={activeDest.image}
                  alt={activeDest.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                {/* Top badges on photo */}
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-ink text-[11px] font-semibold tracking-wide shadow-xs">
                    {activeDest.region}
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 text-white">
                  <span className="text-[11px] font-medium text-white/85 flex items-center gap-1">
                    <Calendar className="h-3 w-3 text-primary" />
                    <span>{mapUi.bestTime} {activeDest.bestTime}</span>
                  </span>
                </div>
              </div>

              {/* Title & Metadata Row */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-3 text-xs font-medium text-ink/75">
                  <span className="inline-flex items-center gap-1.5 text-primary-deep font-semibold">
                    <Luggage className="h-3.5 w-3.5" />
                    <span>{activeDest.badge}</span>
                  </span>
                  <span className="text-stone-300">•</span>
                  <span className="inline-flex items-center gap-1 text-ink/80">
                    <Sparkles className="h-3.5 w-3.5 text-primary" />
                    <span>{activeDest.experiencesCount} {mapUi.experiences}</span>
                  </span>
                </div>

                <h3 className="font-display text-2xl sm:text-3xl font-medium text-ink tracking-tight">
                  {activeDest.name}
                </h3>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-sm text-ink/75 font-light leading-relaxed mb-5">
                {activeDest.description}
              </p>

              {/* Highlights Chips */}
              <div className="space-y-2 mb-6">
                <span className="text-[11px] uppercase tracking-wider font-semibold text-ink/60 block">
                  {mapUi.topHighlights}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeDest.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1 text-[11px] bg-[#FAF8F5] text-ink/85 px-2.5 py-1 rounded-lg border border-stone-200/80 font-medium"
                    >
                      <CheckCircle2 className="h-3 w-3 text-primary-deep" />
                      <span>{h}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-stone-200/70 flex flex-col sm:flex-row items-center gap-2.5">
              <Link
                to={`/tours`}
                search={{ search: activeDest.filterQuery }}
                className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-ink hover:bg-ink/90 text-white font-semibold px-4 py-3 text-xs tracking-wider uppercase transition-all shadow-xs"
              >
                <span>{mapUi.viewDest}</span>
              </Link>

              <Link
                to="/build-your-trip"
                className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-primary hover:bg-primary-deep text-ink font-semibold px-4 py-3 text-xs tracking-wider uppercase transition-all shadow-xs"
              >
                <Compass className="h-3.5 w-3.5" />
                <span>{mapUi.addTrip}</span>
              </Link>
            </div>
          </div>
        </div>

        {/* BOTTOM DESTINATION PILLS BAR (Matching Screenshot) */}
        <div
          ref={pillsContainerRef}
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 pt-1"
        >
          {mapDestinations.map((rawDest) => {
            const dest = localizeMapDest(rawDest, language);
            const isSelected = activeId === dest.id;
            return (
              <button
                key={dest.id}
                id={`map-pill-${dest.id}`}
                type="button"
                onClick={() => handleSelectDestination(rawDest)}
                className={`shrink-0 rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? "bg-ink text-white shadow-sm ring-2 ring-primary/40"
                    : "bg-white text-ink/80 hover:text-ink hover:bg-stone-50 border border-stone-200/80 shadow-2xs"
                }`}
              >
                {dest.name}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
