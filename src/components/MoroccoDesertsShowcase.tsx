import { useEffect, useRef, useState } from "react";
import { scrollToElementTop } from "@/lib/scroll";
import { Link } from "@tanstack/react-router";
import { buildWhatsAppUrl } from "@/data/contactInfo";
import {
  Compass,
  Clock,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Car,
  Mountain,
  Tent,
  Star,
  SlidersHorizontal,
  MessageCircle,
  ShieldCheck,
  Calendar,
  Layers,
} from "lucide-react";
import { useTranslation } from "@/services/i18n";
// High-resolution dedicated authentic imagery for Agafay Stone Desert and Erg Chebbi Sahara
const camelImg = "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4b/13/11/caption.jpg?w=1200&h=-1&s=1";
const saharaImg = "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/34/df/9e/c2/caption.jpg?w=1200&h=-1&s=1";

interface QuizAnswers {
  time: "short" | "long" | null;
  pace: "relaxed" | "adventure" | null;
  scenery: "stone" | "sand" | null;
}

export function MoroccoDesertsShowcase() {
  const { t, language } = useTranslation();
  const [activeTab, setActiveTab] = useState<"cards" | "compare" | "quiz">("cards");
  const [activeHighlight, setActiveHighlight] = useState<"both" | "agafay" | "sahara">("both");
  const showcaseRef = useRef<HTMLElement>(null);
  const hasMountedShowcaseRef = useRef(false);

  useEffect(() => {
    if (!hasMountedShowcaseRef.current) {
      hasMountedShowcaseRef.current = true;
      return;
    }
    scrollToElementTop(showcaseRef.current);
  }, [activeTab]);

  const dUi = {
    EN: {
      viewing: "Viewing:",
      bothBtn: "Both Deserts",
      agafayBtn: "Agafay (Quick & Chic)",
      saharaBtn: "Sahara (Deep & Epic)",
      driveTime: "Drive Time",
      tripLength: "Trip Length",
      landscape: "Landscape",
      experience: "Experience",
      highlightsTitle: "Signature Highlights:",
      perPerson: "/ person",
      agafayDrive: "45 min each way",
      agafayLen: "Half-Day or 1 Night",
      agafayLand: "Rocky clay ridges (no sand)",
      agafayExp: "Sunset dinner & campfires",
      agafayH1Bold: "Zero mountain fatigue:",
      agafayH1: "Be dining under the stars 45 minutes after leaving your riad.",
      agafayH2Bold: "Sunset camel ride & tea:",
      agafayH2: "Wear traditional cheich scarves as the sun dips behind snowy Atlas peaks.",
      agafayH3Bold: "Chic bohemian camps:",
      agafayH3: "Candlelit tagine feasts, live Gnawa music, and campfire fire dancers.",
      agafayH4Bold: "Thrill rides:",
      agafayH4: "Add quad biking or buggy safaris across rolling dry stone riverbeds.",
      agafayBestTitle: "Ideal if you have 1 to 3 days in Marrakech:",
      agafayBestBody: "Enjoy romantic desert vibes, quad adventures, and sleeping under desert stars without committing 3 days to long driving.",
      agafayFromLabel: "Day Trips from",
      saharaDrive: "8–9 hrs (split into 3 days)",
      saharaLen: "3 Days / 2 Nights Min.",
      saharaLand: "Towering 150m sand waves",
      saharaExp: "Deep nomadic expedition",
      saharaH1Bold: "The real postcard desert:",
      saharaH1: "Erg Chebbi dunes reach up to 150m high with silky golden-orange sand.",
      saharaH2Bold: "Epic scenic road trip:",
      saharaH2: "Cross High Atlas Tizi n'Tichka pass (2,260m), UNESCO Aït Ben Haddou & Todra Gorge.",
      saharaH3Bold: "Luxury desert bivouacs:",
      saharaH3: "Sleep in private king-bed ensuite tents deep inside the dunes.",
      saharaH4Bold: "Astronomy-grade dark sky:",
      saharaH4: "Zero light pollution reveals the full spiral of the Milky Way.",
      saharaBestTitle: "Ideal if you have 4+ days in Morocco:",
      saharaBestBody: "A once-in-a-lifetime bucket-list pilgrimage. The long journey is celebrated as one of North Africa's most scenic road trips.",
      saharaFromLabel: "3-Day Circuit from",
      cmpEyebrow: "Direct Breakdown",
      cmpTitle: "The Honest Comparison: Agafay vs The Sahara",
      cmpSub: "We believe in total transparency. Both deserts are breathtaking, but they serve completely different travel styles.",
      cmpMetric: "Comparison Metric",
      cmpAgafayCol: "Agafay Desert",
      cmpSaharaCol: "The Great Sahara (Merzouga)",
      cmpRows: [
        ["Distance & Travel Time", "45 minutes from Marrakech (smooth paved road)", "8–9 hours (split across 3 days with stops)"],
        ["Landscape & Terrain", "Stone & dry clay dunes (Reg) with High Atlas mountain backdrop", "Vast golden-orange sand sea (Erg Chebbi) with 150m towering dunes"],
        ["Minimum Time Needed", "Half-day (afternoon & sunset dinner) or 1 night", "3 full days / 2 nights (or 4 days for relaxed pace)"],
        ["What You See En Route", "Quiet Haouz plains and olive groves just outside the city", "Tizi n'Tichka Pass (2,260m), UNESCO Aït Ben Haddou, Dadès & Todra Gorges"],
        ["Accommodation Style", "Chic nomadic lodges with desert infinity pools & cocktail terraces", "Authentic deep-desert luxury bivouacs with king beds & private hot showers"],
        ["Night Sky & Stargazing", "Beautiful starry skies with faint Marrakech glow on the far northern horizon", "Bortle Class 1 pitch-black sky; brilliant, unfiltered view of the Milky Way"],
        ["Family & Senior Friendly", "10/10 Easy: No mountain switchbacks or travel exhaustion", "Rewarding Adventure: Requires winding mountain pass driving"],
      ],
      cmpDirectLink: "Direct Tour Link",
      cmpAgafayLink: "Agafay Sunset & Dinner Tour",
      cmpSaharaLink: "Merzouga 3-Day Sahara Tour",
      qEyebrow: "Smart Decision Helper",
      qTitle: "Which Moroccan Desert Fits Your Trip?",
      qSub: "Answer three quick questions below to see our personalized recommendation.",
      q1: "How many total days do you have in Morocco?",
      q1aTitle: "1 to 4 Days (Short Stay)",
      q1aSub: "Visiting Marrakech, maybe a quick coastal day trip. Limited transit time.",
      q1bTitle: "5 to 10+ Days (Extended Stay)",
      q1bSub: "Plenty of time to explore mountains, gorges, kasbahs, and multiple regions.",
      q2: "What is your tolerance for scenic driving?",
      q2aTitle: "Under 1 Hour (Easy & Chill)",
      q2aSub: "Prefer spending maximum time relaxing, dining, or by a desert pool.",
      q2bTitle: "Up for an Epic Road Trip",
      q2bSub: "I love dramatic mountain views, UNESCO stops, canyon hikes, and cross-country road trips.",
      q3: "What is your visual expectation of the desert?",
      q3aTitle: "Nomadic Camp & Atlas Silhouette",
      q3aSub: "Moonscape mineral hills, campfire dinner, candlelit pool & starlight is enough.",
      q3bTitle: "Towering Golden Sand Dunes",
      q3bSub: "True golden dunes like Lawrence of Arabia and the iconic Sahara postcards.",
      qVerdictBadge: "Our Verdict for Your Trip",
      qVerdictPrefix: "You should choose:",
      qVerdictAgafayName: "Agafay Stone Desert",
      qVerdictSaharaName: "The Great Sahara (Merzouga)",
      qVerdictAgafayDesc: "Given your schedule and travel preferences, Agafay gives you the starlit desert dinner, camel trek, and nomadic thrill without sacrificing full days to mountain driving. You will be comfortably back in Marrakech for breakfast.",
      qVerdictSaharaDesc: "You have the time and adventurous spirit for Morocco's premier bucket-list experience! Crossing the High Atlas to see Erg Chebbi's towering 150m golden sand sea is an unforgettable, life-affirming journey.",
      qBookAgafay: "Book Agafay Tour",
      qBookSahara: "Book 3-Day Sahara",
      qCustomizeBoth: "Customize Both",
      bottomNote: "Want to experience both? Many travelers do a sunset dinner in Agafay on arrival, then embark on their private Sahara expedition later.",
      bottomLink: "Craft your custom desert circuit with our local team.",
    },
    FR: {
      viewing: "Affichage :",
      bothBtn: "Les Deux Déserts",
      agafayBtn: "Agafay (Proche & Chic)",
      saharaBtn: "Sahara (Grand & Mythique)",
      driveTime: "Temps de Route",
      tripLength: "Durée",
      landscape: "Paysage",
      experience: "Expérience",
      highlightsTitle: "Points Forts Signatures :",
      perPerson: "/ pers.",
      agafayDrive: "45 min par trajet",
      agafayLen: "Demi-journée ou 1 nuit",
      agafayLand: "Crêtes minérales (sans sable)",
      agafayExp: "Dîner coucher de soleil & feu de camp",
      agafayH1Bold: "Zéro fatigue routière :",
      agafayH1: "Dînez sous les étoiles 45 minutes seulement après avoir quitté votre riad.",
      agafayH2Bold: "Méharée au coucher du soleil & thé :",
      agafayH2: "Portez le chèche bleu traditionnel face aux sommets enneigés de l'Atlas.",
      agafayH3Bold: "Camps bohèmes chics :",
      agafayH3: "Tajines aux chandelles, musique Gnawa live et spectacle de feu.",
      agafayH4Bold: "Sensations fortes :",
      agafayH4: "Ajoutez quad ou buggy sur les oueds secs et crêtes désertiques.",
      agafayBestTitle: "Idéal si vous avez 1 à 3 jours à Marrakech :",
      agafayBestBody: "Vivez l'atmosphère romantique du désert et la nuit sous les étoiles sans consacrer 3 journées à la route.",
      agafayFromLabel: "Excursions dès",
      saharaDrive: "8–9 h (réparties sur 3 jours)",
      saharaLen: "3 Jours / 2 Nuits min.",
      saharaLand: "Dunes dorées de 150 m",
      saharaExp: "Grande expédition nomade",
      saharaH1Bold: "Le vrai désert de carte postale :",
      saharaH1: "Les dunes d'Erg Chebbi culminent à 150 m dans un sable doré soyeux.",
      saharaH2Bold: "Road-trip légendaire :",
      saharaH2: "Col du Tizi n'Tichka (2 260 m), Aït Ben Haddou UNESCO et Gorges du Todra.",
      saharaH3Bold: "Bivouacs de luxe au cœur des dunes :",
      saharaH3: "Tentes privées avec lit king-size et salle de bain chaude.",
      saharaH4Bold: "Ciel pur d'astronomie :",
      saharaH4: "Zéro pollution lumineuse pour contempler la Voie lactée à l'œil nu.",
      saharaBestTitle: "Idéal si vous avez 4 jours ou plus au Maroc :",
      saharaBestBody: "Le voyage d'une vie en Afrique du Nord à travers les plus spectaculaires routes panoramiques du Sud.",
      saharaFromLabel: "Circuit 3 Jours dès",
      cmpEyebrow: "Comparatif Détaillé",
      cmpTitle: "Comparaison Transparente : Agafay vs Le Sahara",
      cmpSub: "Ces deux déserts sont sublimes, mais ils répondent à deux envies et durées de séjour très différentes.",
      cmpMetric: "Critère",
      cmpAgafayCol: "Désert d'Agafay",
      cmpSaharaCol: "Grand Sahara (Merzouga)",
      cmpRows: [
        ["Distance & Temps de Route", "45 minutes depuis Marrakech (route goudronnée)", "8–9 heures (fractionnées sur 3 jours avec visites)"],
        ["Relief & Paysage", "Dunes de pierre et d'argile (Reg) face au Haut Atlas", "Mer de sable doré (Erg Chebbi) avec dunes géantes de 150 m"],
        ["Temps Minimum Requis", "Demi-journée (fin d'après-midi & dîner) ou 1 nuit", "3 jours complets / 2 nuits (ou 4 jours à rythme doux)"],
        ["Sites Découverts en Route", "Plaines paisibles du Haouz et oliveraies", "Col Tizi n'Tichka, Aït Ben Haddou UNESCO, Gorges Dadès & Todra"],
        ["Style d'Hébergement", "Lodges nomades chics avec piscines désertiques", "Bivouacs de luxe isolés avec douches privées chaudes"],
        ["Ciel Étoilé la Nuit", "Beau ciel étoilé avec faible lueur lointaine de Marrakech", "Ciel noir absolu (Bortle 1) et Voie lactée éclatante"],
        ["Accessibilité Familles & Seniors", "10/10 Facile : aucun col sinueux ni longue route", "Grande Aventure : traversée panoramique des cols de l'Atlas"],
      ],
      cmpDirectLink: "Voir l'Expérience",
      cmpAgafayLink: "Soirée Coucher de Soleil à Agafay",
      cmpSaharaLink: "Circuit Sahara Merzouga 3 Jours",
      qEyebrow: "Assistant de Choix",
      qTitle: "Quel Désert Marocain Correspond à Votre Voyage ?",
      qSub: "Répondez à ces trois questions pour obtenir notre recommandation personnalisée.",
      q1: "Combien de jours passez-vous au total au Maroc ?",
      q1aTitle: "1 à 4 Jours (Court Séjour)",
      q1aSub: "Séjour centré sur Marrakech et courtes escapades alentour.",
      q1bTitle: "5 à 10+ Jours (Séjour Étendu)",
      q1bSub: "Assez de temps pour traverser l'Atlas, les gorges et le Grand Sud.",
      q2: "Quel temps de trajet êtes-vous prêt(e) à apprécier ?",
      q2aTitle: "Moins d'1 Heure (Détente)",
      q2aSub: "Je privilégie la détente au camp, le dîner et la piscine.",
      q2bTitle: "Prêt(e) pour un Grand Road Trip",
      q2bSub: "J'adore les cols de montagne, les kasbahs UNESCO et les canyons.",
      q3: "Quel paysage désertique imaginez-vous ?",
      q3aTitle: "Camp Nomade & Silhouette de l'Atlas",
      q3aSub: "Collines minérales lunaires, feu de camp et ciel étoilé me ravissent.",
      q3bTitle: "Grandes Dunes de Sable Doré",
      q3bSub: "De véritables vagues de sable géantes façon Sahara de carte postale.",
      qVerdictBadge: "Notre Recommandation pour Vous",
      qVerdictPrefix: "Le choix idéal :",
      qVerdictAgafayName: "Le Désert de Pierre d'Agafay",
      qVerdictSaharaName: "Le Grand Sahara (Merzouga)",
      qVerdictAgafayDesc: "D'après vos disponibilités et préférences, Agafay vous offre le dîner sous les étoiles, la balade à dromadaire et l'ambiance nomade tout en rentrant tranquillement à Marrakech.",
      qVerdictSaharaDesc: "Vous avez le temps et l'esprit d'aventure pour le grand voyage mythique du Maroc : franchir l'Atlas jusqu'aux dunes dorées de 150 m d'Erg Chebbi !",
      qBookAgafay: "Réserver Agafay",
      qBookSahara: "Réserver Merzouga 3 Jours",
      qCustomizeBoth: "Combiner les Deux",
      bottomNote: "Envie de vivre les deux ? Beaucoup de voyageurs profitent d'un dîner à Agafay au début puis partent au Sahara ensuite.",
      bottomLink: "Composez votre circuit désert sur mesure avec notre équipe locale.",
    },
    ES: {
      viewing: "Mostrando:",
      bothBtn: "Ambos Desiertos",
      agafayBtn: "Agafay (Cerca & Chic)",
      saharaBtn: "Sáhara (Profundo & Épico)",
      driveTime: "Tiempo de Viaje",
      tripLength: "Duración",
      landscape: "Paisaje",
      experience: "Experiencia",
      highlightsTitle: "Lo Más Destacado:",
      perPerson: "/ pers.",
      agafayDrive: "45 min por trayecto",
      agafayLen: "Medio Día o 1 Noche",
      agafayLand: "Crestas rocosas (sin arena)",
      agafayExp: "Cena al atardecer y hoguera",
      agafayH1Bold: "Cero fatiga de viaje:",
      agafayH1: "Cena bajo las estrellas a solo 45 minutos de salir de tu riad.",
      agafayH2Bold: "Camello al atardecer y té:",
      agafayH2: "Ponte el turbante cheich mientras el sol cae tras el nevado Atlas.",
      agafayH3Bold: "Campamentos bohemios chic:",
      agafayH3: "Tajines con velas, música Gnawa en vivo y espectáculo nocturno.",
      agafayH4Bold: "Aventura sobre ruedas:",
      agafayH4: "Añade rutas en quad o buggy por cauces secos del desierto.",
      agafayBestTitle: "Ideal si dispones de 1 a 3 días en Marrakech:",
      agafayBestBody: "Disfruta el romanticismo del desierto y sus estrellas sin dedicar tres días completos a desplazamientos.",
      agafayFromLabel: "Excursiones desde",
      saharaDrive: "8–9 h (divididas en 3 días)",
      saharaLen: "Mín. 3 Días / 2 Noches",
      saharaLand: "Olas de arena de 150 m",
      saharaExp: "Gran expedición nómada",
      saharaH1Bold: "El auténtico desierto de postal:",
      saharaH1: "Las dunas de Erg Chebbi alcanzan 150 m de fina arena dorada.",
      saharaH2Bold: "Ruta escénica legendaria:",
      saharaH2: "Cruza el Tizi n'Tichka (2.260 m), Aït Ben Haddou UNESCO y Gargantas del Todra.",
      saharaH3Bold: "Jaimas de lujo entre dunas:",
      saharaH3: "Duerme en amplias tiendas privadas con baño y ducha caliente.",
      saharaH4Bold: "Cielo oscuro astronómico:",
      saharaH4: "Cero contaminación lumínica para contemplar toda la Vía Láctea.",
      saharaBestTitle: "Ideal si tienes 4 o más días en Marruecos:",
      saharaBestBody: "Un viaje soñado en la vida por una de las carreteras panorámicas más bellas del norte de África.",
      saharaFromLabel: "Circuito 3 Días desde",
      cmpEyebrow: "Comparativa Clara",
      cmpTitle: "Comparación Honesta: Agafay vs El Sáhara",
      cmpSub: "Creemos en la máxima transparencia: ambos desiertos enamoran, pero responden a tiempos y estilos muy distintos.",
      cmpMetric: "Criterio",
      cmpAgafayCol: "Desierto de Agafay",
      cmpSaharaCol: "El Gran Sáhara (Merzouga)",
      cmpRows: [
        ["Distancia y Tiempo", "45 minutos desde Marrakech (carretera asfaltada)", "8–9 horas (repartidas en 3 días con paradas)"],
        ["Paisaje y Terreno", "Colinas de piedra y arcilla (Reg) frente al Alto Atlas", "Inmenso mar de arena dorada (Erg Chebbi) hasta 150 m"],
        ["Tiempo Mínimo Necesario", "Medio día (tarde y cena) o 1 noche", "3 días completos / 2 noches (o 4 días más pausado)"],
        ["Qué Ves en el Camino", "Tranquilas llanuras del Haouz y olivares", "Puerto Tizi n'Tichka, Aït Ben Haddou UNESCO, Dadès y Todra"],
        ["Tipo de Alojamiento", "Lodges bohemios con piscinas infinitas en el desierto", "Campamentos de lujo remotos con baño privado caliente"],
        ["Cielo Nocturno y Estrellas", "Bonito cielo estrellado con leve halo lejano de Marrakech", "Cielo oscuro Bortle Clase 1: Vía Láctea deslumbrante"],
        ["Apto para Familias y Mayores", "10/10 Fácil: sin curvas de montaña ni cansancio", "Aventura Gratificante: requiere cruzar puertos del Atlas"],
      ],
      cmpDirectLink: "Enlace al Tour",
      cmpAgafayLink: "Tour Agafay Atardecer y Cena",
      cmpSaharaLink: "Tour Sáhara Merzouga 3 Días",
      qEyebrow: "Asistente de Decisión",
      qTitle: "¿Qué Desierto Marroquí Encaja Mejor Contigo?",
      qSub: "Responde estas tres preguntas breves para ver nuestra recomendación.",
      q1: "¿Cuántos días totales tienes en Marruecos?",
      q1aTitle: "1 a 4 Días (Estancia Corta)",
      q1aSub: "Base en Marrakech y escapadas cortas con poco tiempo de ruta.",
      q1bTitle: "5 a 10+ Días (Estancia Amplia)",
      q1bSub: "Tiempo ideal para cruzar montañas, cañones, kasbahs y el sur.",
      q2: "¿Qué nivel de carretera prefieres?",
      q2aTitle: "Menos de 1 Hora (Cómodo)",
      q2aSub: "Prefiero dedicar casi todo el tiempo al relax, cena o piscina.",
      q2bTitle: "Me Encanta un Gran Viaje en Ruta",
      q2bSub: "Disfruto paisajes alpinos, visitas UNESCO y travesías por el país.",
      q3: "¿Cómo imaginas tu fotografía del desierto?",
      q3aTitle: "Jaima Nómada y Silueta del Atlas",
      q3aSub: "Colinas minerales lunares, hoguera, piscina y cielo estrellado.",
      q3bTitle: "Grandes Dunas de Arena Dorada",
      q3bSub: "Verdaderas olas gigantes de arena dorada como las postales del Sáhara.",
      qVerdictBadge: "Nuestra Recomendación",
      qVerdictPrefix: "Te conviene elegir:",
      qVerdictAgafayName: "Desierto de Piedra de Agafay",
      qVerdictSaharaName: "El Gran Sáhara (Merzouga)",
      qVerdictAgafayDesc: "Por tu agenda y preferencias, Agafay te da cena bajo las estrellas, paseo en camello y encanto nómada sin sacrificar varios días de carretera.",
      qVerdictSaharaDesc: "¡Tienes el tiempo y el espíritu viajero para la gran joya del sur! Cruzar el Alto Atlas hasta las dunas doradas de 150 m en Erg Chebbi será inolvidable.",
      qBookAgafay: "Reservar Agafay",
      qBookSahara: "Reservar Sáhara 3 Días",
      qCustomizeBoth: "Personalizar Ambos",
      bottomNote: "¿Quieres vivir ambos? Muchos viajeros cenan en Agafay al llegar y días después salen hacia el Gran Sáhara.",
      bottomLink: "Diseña tu circuito de desierto a medida con nuestro equipo.",
    },
    AR: {
      viewing: "العرض:",
      bothBtn: "الصحراوان معاً",
      agafayBtn: "أكفاي (قريبة وأنيقة)",
      saharaBtn: "الصحراء الكبرى (أسطورية)",
      driveTime: "مدة الطريق",
      tripLength: "المدة",
      landscape: "التضاريس",
      experience: "التجربة",
      highlightsTitle: "أبرز المزايا:",
      perPerson: "/ شخص",
      agafayDrive: "45 دقيقة فقط",
      agafayLen: "نصف يوم أو ليلة واحدة",
      agafayLand: "تلال صخرية بيضاء (بدون رمال)",
      agafayExp: "عشاء الغروب وسهرة نار",
      agafayH1Bold: "بدون عناء سفر:",
      agafayH1: "استمتع بعشاء تحت النجوم بعد 45 دقيقة فقط من مغادرة رياضك بمراكش.",
      agafayH2Bold: "ركوب الجمال والشاي عند الغروب:",
      agafayH2: "ارتدِ الشاش التقليدي بينما تغرب الشمس خلف قمم الأطلس الثلجية.",
      agafayH3Bold: "مخيمات بوهيمية فاخرة:",
      agafayH3: "أطباق الطاجين على ضوء الشموع، موسيقى كناوة وعروض النار.",
      agafayH4Bold: "أنشطة الإثارة:",
      agafayH4: "أضف جولة كواد أو بوجي عبر المسارات الصخرية الجافة.",
      agafayBestTitle: "مثالية إذا كانت إقامتك بمراكش من 1 إلى 3 أيام:",
      agafayBestBody: "عِش أجواء الصحراء الرومانسية وتحت النجوم دون قضاء 3 أيام كاملة في السفر.",
      agafayFromLabel: "رحلات تبدأ من",
      saharaDrive: "8–9 ساعات (موزعة على 3 أيام)",
      saharaLen: "3 أيام / ليلتان على الأقل",
      saharaLand: "كثبان رملية شاهقة بارتفاع 150م",
      saharaExp: "رحلة استكشاف صحراوية عميقة",
      saharaH1Bold: "صحراء البطاقات البريدية الحقيقية:",
      saharaH1: "كثبان عرق الشبي الذهبية بارتفاع يصل إلى 150 متراً.",
      saharaH2Bold: "طريق بانورامي أسطوري:",
      saharaH2: "عبور ممر تيزي نتيشكا (2,260م)، قصبة آيت بن حدو ومضايق تودغى.",
      saharaH3Bold: "مخيمات فاخرة وسط الرمال:",
      saharaH3: "خيام خاصة فسيحة بأسرّة مريحة وحمامات ومياه ساخنة.",
      saharaH4Bold: "سماء فلكية صافية:",
      saharaH4: "انعدام التلوث الضوئي يتيح رؤية مجرة درب التبانة بوضوح.",
      saharaBestTitle: "مثالية إذا كانت زيارتك للمغرب 4 أيام أو أكثر:",
      saharaBestBody: "رحلة العمر عبر واحد من أجمل الطرق الجبلية والصحراوية في شمال إفريقيا.",
      saharaFromLabel: "جولة 3 أيام من",
      cmpEyebrow: "مقارنة شاملة",
      cmpTitle: "مقارنة صريحة: صحراء أكفاي أم الصحراء الكبرى؟",
      cmpSub: "نؤمن بالشفافية التامة: كلتا الوجهتين مذهلتان لكنهما تناسبان جدولين مختلفين.",
      cmpMetric: "معيار المقارنة",
      cmpAgafayCol: "صحراء أكفاي",
      cmpSaharaCol: "الصحراء الكبرى (مرزوكة)",
      cmpRows: [
        ["المسافة ووقت السفر", "45 دقيقة من مراكش عبر طريق معبد", "8–9 ساعات موزعة على 3 أيام مع محطات"],
        ["المشهد والتضاريس", "تلال صخرية وطينية بمواجهة جبال الأطلس", "بحر رمال ذهبي (عرق الشبي) بكثبان 150م"],
        ["أقل وقت تحتاجه", "نصف يوم (عصر وعشاء) أو ليلة واحدة", "3 أيام كاملة / ليلتان (أو 4 أيام بهدوء)"],
        ["ماذا تشاهد في الطريق", "سهول الحوز الهادئة وبساتين الزيتون", "تيزي نتيشكا، آيت بن حدو، مضايق دادس وتودغى"],
        ["نمط الإقامة", "مخيمات عصرية أنيقة مع مسابح صحراوية", "مخيمات فاخرة داخل الكثبان بحمامات خاصة"],
        ["السماء والنجوم ليلاً", "سماء مرصعة بالنجوم مع توهج خفيف لمراكش", "سماء حالكة السواد ومجرة درب التبانة بوضوح تام"],
        ["ملاءمة العائلات وكبار السن", "10/10 سهلة: بدون طرق جبلية متعرجة", "مغامرة رائعة تتطلب عبور الممرات الجبلية"],
      ],
      cmpDirectLink: "رابط الرحلة",
      cmpAgafayLink: "رحلة غروب وعشاء أكفاي",
      cmpSaharaLink: "جولة صحراء مرزوكة 3 أيام",
      qEyebrow: "مساعد القرار الذكي",
      qTitle: "أي صحراء مغربية تناسب رحلتك؟",
      qSub: "أجب عن الأسئلة الثلاثة التالية لتحصل على توصيتنا الشخصية.",
      q1: "كم عدد أيام رحلتك الإجمالية في المغرب؟",
      q1aTitle: "من 1 إلى 4 أيام (إقامة قصيرة)",
      q1aSub: "تركيز على مراكش ورحلات قصيرة قريبة.",
      q1bTitle: "5 إلى 10+ أيام (رحلة ممتدة)",
      q1bSub: "وقت كافٍ لاستكشاف الجبال والمضايق والجنوب الشرقي.",
      q2: "ما مدى تقبلك لمسافات القيادة البانورامية؟",
      q2aTitle: "أقل من ساعة (مريحة وهادئة)",
      q2aSub: "أفضل قضاء الوقت في الاسترخاء والعشاء والمسبح.",
      q2bTitle: "مستعد لمغامرة طريق أسطورية",
      q2bSub: "أعشق المناظر الجبلية والقصبات والمضايق والرحلات البرية.",
      q3: "ما الصورة التي تتخيلها للصحراء؟",
      q3aTitle: "مخيم بدوي وإطلالة جبال الأطلس",
      q3aSub: "تلال صخرية ساحرة ونار المخيم والنجوم تكفي تماماً.",
      q3bTitle: "كثبان رملية ذهبية شاهقة",
      q3bSub: "كثبان رملية عالية تشبه بطاقات الصحراء الكبرى الكلاسيكية.",
      qVerdictBadge: "توصيتنا لرحلتك",
      qVerdictPrefix: "ننصحك باختيار:",
      qVerdictAgafayName: "صحراء أكفاي الصخرية",
      qVerdictSaharaName: "الصحراء الكبرى (مرزوكة)",
      qVerdictAgafayDesc: "بحسب وقتك وتفضيلاتك، تمنحك أكفاي العشاء تحت النجوم وركوب الجمال دون استهلاك أيام كاملة في الطريق.",
      qVerdictSaharaDesc: "لديك الوقت وروح المغامرة لخوض التجربة الأسطورية الأولى في المغرب عبر جبال الأطلس إلى كثبان عرق الشبي الذهبية!",
      qBookAgafay: "احجز جولة أكفاي",
      qBookSahara: "احجز جولة مرزوكة 3 أيام",
      qCustomizeBoth: "صمم الاثنتين معاً",
      bottomNote: "هل تريد تجربة الاثنتين؟ الكثير من المسافرين يستمتعون بعشاء في أكفاي عند الوصول ثم ينطلقون لاحقاً في رحلة الصحراء الكبرى.",
      bottomLink: "صمم برنامجك الصحراوي الخاص مع فريقنا المحلي.",
    },
  }[language];

  // Quiz state
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers>({
    time: "short",
    pace: "relaxed",
    scenery: "stone",
  });

  // Calculate recommendation based on quiz
  const getRecommendation = () => {
    let agafayScore = 0;
    let saharaScore = 0;

    if (quizAnswers.time === "short") agafayScore += 2;
    else if (quizAnswers.time === "long") saharaScore += 2;

    if (quizAnswers.pace === "relaxed") agafayScore += 1;
    else if (quizAnswers.pace === "adventure") saharaScore += 1;

    if (quizAnswers.scenery === "stone") agafayScore += 1;
    else if (quizAnswers.scenery === "sand") saharaScore += 2;

    return agafayScore >= saharaScore ? "agafay" : "sahara";
  };

  const recommendation = getRecommendation();

  return (
    <section
      ref={showcaseRef}
      className="relative bg-[#FAF8F4] border-y border-[#E7E1D4] py-20 sm:py-24 lg:py-32 overflow-hidden"
    >
      {/* Decorative ambient background glows */}
      <div className="pointer-events-none absolute -top-40 -left-20 h-96 w-96 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 h-96 w-96 rounded-full bg-primary/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6">
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-stone-200 shadow-2xs text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-stone-700 mb-4">
            <Compass className="h-3.5 w-3.5 text-primary" />
            <span>{t.deserts.eyebrow}</span>
          </div>

          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-medium text-stone-900 tracking-tight leading-[1.12]">
            {t.deserts.titleLine1}{" "}
            <span className="italic font-normal text-primary">{t.deserts.titleLine2}</span>
          </h2>

          <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-stone-600 font-light leading-relaxed max-w-2xl mx-auto">
            {t.deserts.subtitle}
          </p>

          {/* Interactive Navigation Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setActiveTab("cards")}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === "cards"
                  ? "bg-stone-900 text-white shadow-sm"
                  : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              <Layers className="h-4 w-4" />
              <span>{t.deserts.tabCards}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("compare")}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === "compare"
                  ? "bg-stone-900 text-white shadow-sm"
                  : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>{t.deserts.tabCompare}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("quiz")}
              className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeTab === "quiz"
                  ? "bg-stone-900 text-white shadow-sm"
                  : "bg-white text-stone-600 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              <Sparkles className="h-4 w-4 text-primary" />
              <span>{t.deserts.tabQuiz}</span>
            </button>
          </div>
        </div>

        {/* TAB 1: VISUAL DUEL CARDS */}
        {activeTab === "cards" && (
          <div className="space-y-8 animate-fade-in">
            {/* Quick Filter toggle: All / Agafay / Sahara */}
            <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-stone-200/60">
              <div className="text-xs uppercase tracking-wider font-semibold text-stone-500">
                {dUi.viewing} <span className="text-stone-900 font-bold capitalize">{activeHighlight === "both" ? dUi.bothBtn : activeHighlight === "agafay" ? "Agafay" : "Sahara"}</span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 bg-stone-100/80 p-1 rounded-2xl sm:rounded-full border border-stone-200">
                <button
                  type="button"
                  onClick={() => setActiveHighlight("both")}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    activeHighlight === "both" ? "bg-white text-stone-900 shadow-2xs" : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {dUi.bothBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveHighlight("agafay")}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    activeHighlight === "agafay" ? "bg-white text-stone-900 shadow-2xs" : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {dUi.agafayBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveHighlight("sahara")}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                    activeHighlight === "sahara" ? "bg-white text-stone-900 shadow-2xs" : "text-stone-600 hover:text-stone-900"
                  }`}
                >
                  {dUi.saharaBtn}
                </button>
              </div>
            </div>

            {/* Side-by-side Bento Cards */}
            <div className="grid lg:grid-cols-2 gap-8 items-stretch">
              {/* CARD 1: AGAFAY STONE DESERT */}
              {(activeHighlight === "both" || activeHighlight === "agafay") && (
                <div
                  className={`group relative rounded-[2.5rem] bg-white border border-stone-200/90 shadow-soft overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-stone-300 ${
                    activeHighlight === "agafay" ? "ring-2 ring-stone-900" : ""
                  }`}
                >
                  {/* Visual Image Header */}
                  <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-stone-900">
                    <img
                      src={camelImg}
                      alt="Camel caravan at sunset in Agafay stone desert"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-semibold text-amber-300 uppercase tracking-wider border border-white/10">
                        <Clock className="w-3.5 h-3.5" />
                        {t.deserts.agafayTag}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[11px] font-bold text-stone-800 uppercase tracking-wider">
                        {t.deserts.agafayBadge}
                      </span>
                    </div>

                    {/* Bottom Title Overlay */}
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <div className="text-xs uppercase tracking-widest text-amber-200 font-semibold mb-1">
                        {t.deserts.agafayTag}
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-white">
                        {t.deserts.agafayTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-300 font-light mt-1 line-clamp-2">
                        {t.deserts.agafayDesc}
                      </p>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    {/* Quick Specs Grid */}
                    <div className="grid grid-cols-2 gap-3 py-1 border-b border-stone-100">
                      <div className="rounded-xl bg-[#F8F7F4] p-3">
                        <div className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">{dUi.driveTime}</div>
                        <div className="text-sm font-bold text-stone-900 mt-0.5">{dUi.agafayDrive}</div>
                      </div>
                      <div className="rounded-xl bg-[#F8F7F4] p-3">
                        <div className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">{dUi.tripLength}</div>
                        <div className="text-sm font-bold text-stone-900 mt-0.5">{dUi.agafayLen}</div>
                      </div>
                      <div className="rounded-xl bg-[#F8F7F4] p-3">
                        <div className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">{dUi.landscape}</div>
                        <div className="text-sm font-bold text-stone-900 mt-0.5">{dUi.agafayLand}</div>
                      </div>
                      <div className="rounded-xl bg-[#F8F7F4] p-3">
                        <div className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">{dUi.experience}</div>
                        <div className="text-sm font-bold text-stone-900 mt-0.5">{dUi.agafayExp}</div>
                      </div>
                    </div>

                    {/* Why Choose Agafay */}
                    <div className="space-y-3">
                      <div className="text-xs uppercase tracking-wider font-bold text-stone-900">
                        {dUi.highlightsTitle}
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-stone-700">
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span><strong>{dUi.agafayH1Bold}</strong> {dUi.agafayH1}</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span><strong>{dUi.agafayH2Bold}</strong> {dUi.agafayH2}</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span><strong>{dUi.agafayH3Bold}</strong> {dUi.agafayH3}</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span><strong>{dUi.agafayH4Bold}</strong> {dUi.agafayH4}</span>
                        </li>
                      </ul>
                    </div>

                    {/* Best For Callout */}
                    <div className="rounded-2xl bg-amber-50/70 border border-amber-200/60 p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
                        <Sparkles className="w-4 h-4 text-amber-700" />
                        <span>{dUi.agafayBestTitle}</span>
                      </div>
                      <p className="mt-1 text-xs text-amber-800 leading-relaxed font-light">
                        {dUi.agafayBestBody}
                      </p>
                    </div>

                    {/* Price & CTA */}
                    <div className="pt-4 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">{dUi.agafayFromLabel}</div>
                        <div className="text-xl sm:text-2xl font-bold text-stone-900">
                          €35 <span className="text-xs font-normal text-stone-500">{dUi.perPerson}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={buildWhatsAppUrl("Hello Extra Smile! I'm interested in an Agafay desert trip.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-11 w-11 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center transition-all"
                          title="Ask about Agafay on WhatsApp"
                        >
                          <MessageCircle className="w-5 h-5" />
                        </a>
                        <Link
                          to="/tours/marrakech-agafay"
                          className="inline-flex items-center gap-2 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold tracking-wider uppercase px-5 sm:px-6 py-3 transition-all hover:-translate-y-0.5 shadow-sm"
                        >
                          <span>{t.deserts.exploreAgafay}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* CARD 2: THE GREAT SAHARA (ERG CHEBBI) */}
              {(activeHighlight === "both" || activeHighlight === "sahara") && (
                <div
                  className={`group relative rounded-[2.5rem] bg-white border border-stone-200/90 shadow-soft overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:border-stone-300 ${
                    activeHighlight === "sahara" ? "ring-2 ring-stone-900" : ""
                  }`}
                >
                  {/* Visual Image Header */}
                  <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-stone-900">
                    <img
                      src={saharaImg}
                      alt="Caravan in towering golden Sahara dunes of Erg Chebbi"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute top-5 left-5 right-5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-semibold text-amber-300 uppercase tracking-wider border border-white/10">
                        <Mountain className="w-3.5 h-3.5" />
                        {t.deserts.saharaBadge}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary backdrop-blur-md text-[11px] font-bold text-stone-950 uppercase tracking-wider">
                        {t.deserts.saharaTag}
                      </span>
                    </div>

                    {/* Bottom Title Overlay */}
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <div className="text-xs uppercase tracking-widest text-primary font-semibold mb-1">
                        {t.deserts.saharaTag}
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-medium tracking-tight text-white">
                        {t.deserts.saharaTitle}
                      </h3>
                      <p className="text-xs sm:text-sm text-stone-300 font-light mt-1 line-clamp-2">
                        {t.deserts.saharaDesc}
                      </p>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6">
                    {/* Quick Specs Grid */}
                    <div className="grid grid-cols-2 gap-3 py-1 border-b border-stone-100">
                      <div className="rounded-xl bg-[#F8F7F4] p-3">
                        <div className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">{dUi.driveTime}</div>
                        <div className="text-sm font-bold text-stone-900 mt-0.5">{dUi.saharaDrive}</div>
                      </div>
                      <div className="rounded-xl bg-[#F8F7F4] p-3">
                        <div className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">{dUi.tripLength}</div>
                        <div className="text-sm font-bold text-stone-900 mt-0.5">{dUi.saharaLen}</div>
                      </div>
                      <div className="rounded-xl bg-[#F8F7F4] p-3">
                        <div className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">{dUi.landscape}</div>
                        <div className="text-sm font-bold text-stone-900 mt-0.5">{dUi.saharaLand}</div>
                      </div>
                      <div className="rounded-xl bg-[#F8F7F4] p-3">
                        <div className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">{dUi.experience}</div>
                        <div className="text-sm font-bold text-stone-900 mt-0.5">{dUi.saharaExp}</div>
                      </div>
                    </div>

                    {/* Why Choose Sahara */}
                    <div className="space-y-3">
                      <div className="text-xs uppercase tracking-wider font-bold text-stone-900">
                        {dUi.highlightsTitle}
                      </div>
                      <ul className="space-y-2 text-xs sm:text-sm text-stone-700">
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span><strong>{dUi.saharaH1Bold}</strong> {dUi.saharaH1}</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span><strong>{dUi.saharaH2Bold}</strong> {dUi.saharaH2}</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span><strong>{dUi.saharaH3Bold}</strong> {dUi.saharaH3}</span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span><strong>{dUi.saharaH4Bold}</strong> {dUi.saharaH4}</span>
                        </li>
                      </ul>
                    </div>

                    {/* Best For Callout */}
                    <div className="rounded-2xl bg-stone-900 text-white p-4">
                      <div className="flex items-center gap-2 text-xs font-bold text-primary">
                        <Star className="w-4 h-4 fill-primary text-primary" />
                        <span>{dUi.saharaBestTitle}</span>
                      </div>
                      <p className="mt-1 text-xs text-stone-300 leading-relaxed font-light">
                        {dUi.saharaBestBody}
                      </p>
                    </div>

                    {/* Price & CTA */}
                    <div className="pt-4 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="text-[11px] uppercase tracking-wider text-stone-500 font-medium">{dUi.saharaFromLabel}</div>
                        <div className="text-xl sm:text-2xl font-bold text-stone-900">
                          €360 <span className="text-xs font-normal text-stone-500">{dUi.perPerson}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href={buildWhatsAppUrl("Hello Extra Smile! I'm interested in the 3-Day Sahara Merzouga tour.")}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-11 w-11 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 flex items-center justify-center transition-all"
                          title="Ask about Sahara on WhatsApp"
                        >
                          <MessageCircle className="w-5 h-5" />
                        </a>
                        <Link
                          to="/tours/merzouga-3day"
                          className="inline-flex items-center gap-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-bold tracking-wider uppercase px-5 sm:px-6 py-3 transition-all hover:-translate-y-0.5 shadow-sm"
                        >
                          <span>{t.deserts.exploreSahara}</span>
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: SIDE-BY-SIDE SPECS COMPARISON TABLE */}
        {activeTab === "compare" && (
          <div className="animate-fade-in bg-white rounded-[2.5rem] border border-stone-200/90 shadow-soft p-6 sm:p-10 overflow-hidden">
            <div className="max-w-2xl mb-8">
              <span className="text-xs uppercase tracking-widest text-primary font-bold">{dUi.cmpEyebrow}</span>
              <h3 className="font-display text-2xl sm:text-3xl font-medium text-stone-900 mt-1">
                {dUi.cmpTitle}
              </h3>
              <p className="text-sm text-stone-600 font-light mt-2">
                {dUi.cmpSub}
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[620px]">
                <thead>
                  <tr className="border-b border-stone-200">
                    <th className="py-4 px-4 text-xs uppercase tracking-wider text-stone-500 font-semibold w-1/3">
                      {dUi.cmpMetric}
                    </th>
                    <th className="py-4 px-4 text-sm font-bold text-stone-900 w-1/3 bg-stone-50 rounded-t-xl">
                      {dUi.cmpAgafayCol}
                    </th>
                    <th className="py-4 px-4 text-sm font-bold text-amber-900 w-1/3 bg-amber-50/70 rounded-t-xl">
                      {dUi.cmpSaharaCol}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-xs sm:text-sm">
                  {dUi.cmpRows.map((row, idx) => {
                    const Icons = [Clock, Mountain, Calendar, Car, Tent, Sparkles, ShieldCheck];
                    const IconComp = Icons[idx] || Clock;
                    return (
                      <tr key={idx}>
                        <td className="py-4 px-4 font-semibold text-stone-800 flex items-center gap-2">
                          <IconComp className="w-4 h-4 text-stone-400" />
                          {row[0]}
                        </td>
                        <td className="py-4 px-4 text-stone-700 bg-stone-50/50">
                          {row[1]}
                        </td>
                        <td className="py-4 px-4 text-stone-700 bg-amber-50/30">
                          {row[2]}
                        </td>
                      </tr>
                    );
                  })}

                  <tr>
                    <td className="py-4 px-4 font-semibold text-stone-800 flex items-center gap-2">
                      <ArrowRight className="w-4 h-4 text-stone-400" />
                      {dUi.cmpDirectLink}
                    </td>
                    <td className="py-4 px-4 bg-stone-50/50">
                      <Link
                        to="/tours/marrakech-agafay"
                        className="inline-flex items-center gap-1.5 font-bold text-stone-900 hover:text-primary transition-colors"
                      >
                        <span>{dUi.cmpAgafayLink}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                    <td className="py-4 px-4 bg-amber-50/30">
                      <Link
                        to="/tours/merzouga-3day"
                        className="inline-flex items-center gap-1.5 font-bold text-amber-900 hover:text-amber-700 transition-colors"
                      >
                        <span>{dUi.cmpSaharaLink}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: "WHICH ONE FITS YOU?" INTERACTIVE MATCH QUIZ */}
        {activeTab === "quiz" && (
          <div className="animate-fade-in bg-white rounded-[2.5rem] border border-stone-200/90 shadow-soft p-6 sm:p-10 lg:p-12">
            <div className="max-w-3xl mx-auto text-center mb-10">
              <span className="text-xs uppercase tracking-widest text-primary font-bold">{dUi.qEyebrow}</span>
              <h3 className="font-display text-2xl sm:text-4xl font-medium text-stone-900 mt-1">
                {dUi.qTitle}
              </h3>
              <p className="text-sm sm:text-base text-stone-600 font-light mt-2">
                {dUi.qSub}
              </p>
            </div>

            <div className="max-w-3xl mx-auto space-y-8">
              {/* Question 1: Time */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-stone-900">
                  <span className="h-6 w-6 rounded-full bg-stone-900 text-white flex items-center justify-center text-xs">1</span>
                  <span>{dUi.q1}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setQuizAnswers((prev) => ({ ...prev, time: "short" }))}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      quizAnswers.time === "short"
                        ? "bg-stone-900 text-white border-stone-900 shadow-md"
                        : "bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200"
                    }`}
                  >
                    <div className="font-bold text-sm">{dUi.q1aTitle}</div>
                    <div className={`text-xs mt-1 font-light ${quizAnswers.time === "short" ? "text-stone-300" : "text-stone-500"}`}>
                      {dUi.q1aSub}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setQuizAnswers((prev) => ({ ...prev, time: "long" }))}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      quizAnswers.time === "long"
                        ? "bg-stone-900 text-white border-stone-900 shadow-md"
                        : "bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200"
                    }`}
                  >
                    <div className="font-bold text-sm">{dUi.q1bTitle}</div>
                    <div className={`text-xs mt-1 font-light ${quizAnswers.time === "long" ? "text-stone-300" : "text-stone-500"}`}>
                      {dUi.q1bSub}
                    </div>
                  </button>
                </div>
              </div>

              {/* Question 2: Pace */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-stone-900">
                  <span className="h-6 w-6 rounded-full bg-stone-900 text-white flex items-center justify-center text-xs">2</span>
                  <span>{dUi.q2}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setQuizAnswers((prev) => ({ ...prev, pace: "relaxed" }))}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      quizAnswers.pace === "relaxed"
                        ? "bg-stone-900 text-white border-stone-900 shadow-md"
                        : "bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200"
                    }`}
                  >
                    <div className="font-bold text-sm">{dUi.q2aTitle}</div>
                    <div className={`text-xs mt-1 font-light ${quizAnswers.pace === "relaxed" ? "text-stone-300" : "text-stone-500"}`}>
                      {dUi.q2aSub}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setQuizAnswers((prev) => ({ ...prev, pace: "adventure" }))}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      quizAnswers.pace === "adventure"
                        ? "bg-stone-900 text-white border-stone-900 shadow-md"
                        : "bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200"
                    }`}
                  >
                    <div className="font-bold text-sm">{dUi.q2bTitle}</div>
                    <div className={`text-xs mt-1 font-light ${quizAnswers.pace === "adventure" ? "text-stone-300" : "text-stone-500"}`}>
                      {dUi.q2bSub}
                    </div>
                  </button>
                </div>
              </div>

              {/* Question 3: Visual Expectation */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-stone-900">
                  <span className="h-6 w-6 rounded-full bg-stone-900 text-white flex items-center justify-center text-xs">3</span>
                  <span>{dUi.q3}</span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setQuizAnswers((prev) => ({ ...prev, scenery: "stone" }))}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      quizAnswers.scenery === "stone"
                        ? "bg-stone-900 text-white border-stone-900 shadow-md"
                        : "bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200"
                    }`}
                  >
                    <div className="font-bold text-sm">{dUi.q3aTitle}</div>
                    <div className={`text-xs mt-1 font-light ${quizAnswers.scenery === "stone" ? "text-stone-300" : "text-stone-500"}`}>
                      {dUi.q3aSub}
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setQuizAnswers((prev) => ({ ...prev, scenery: "sand" }))}
                    className={`p-4 rounded-2xl border text-left transition-all ${
                      quizAnswers.scenery === "sand"
                        ? "bg-stone-900 text-white border-stone-900 shadow-md"
                        : "bg-stone-50 hover:bg-stone-100 text-stone-800 border-stone-200"
                    }`}
                  >
                    <div className="font-bold text-sm">{dUi.q3bTitle}</div>
                    <div className={`text-xs mt-1 font-light ${quizAnswers.scenery === "sand" ? "text-stone-300" : "text-stone-500"}`}>
                      {dUi.q3bSub}
                    </div>
                  </button>
                </div>
              </div>

              {/* Recommendation Verdict Box */}
              <div className="mt-10 p-6 sm:p-8 rounded-[2rem] bg-gradient-to-br from-stone-900 via-stone-850 to-stone-950 text-white border border-white/10 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-xl">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-primary text-xs font-bold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5" />
                      {dUi.qVerdictBadge}
                    </span>

                    <h4 className="font-display text-2xl sm:text-3xl font-medium text-white">
                      {recommendation === "agafay" ? (
                        <>{dUi.qVerdictPrefix} <span className="text-amber-300">{dUi.qVerdictAgafayName}</span></>
                      ) : (
                        <>{dUi.qVerdictPrefix} <span className="text-primary">{dUi.qVerdictSaharaName}</span></>
                      )}
                    </h4>

                    <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                      {recommendation === "agafay" ? dUi.qVerdictAgafayDesc : dUi.qVerdictSaharaDesc}
                    </p>
                  </div>

                  <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-2">
                    <Link
                      to={recommendation === "agafay" ? "/tours/marrakech-agafay" : "/tours/merzouga-3day"}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 py-3 text-xs uppercase tracking-wider transition-all shadow-md"
                    >
                      <span>{recommendation === "agafay" ? dUi.qBookAgafay : dUi.qBookSahara}</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/build-your-trip"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold px-6 py-3 text-xs uppercase tracking-wider transition-all border border-white/20"
                    >
                      <span>{dUi.qCustomizeBoth}</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* BOTTOM HELPFUL NOTE / COMBINE BOTH */}
        <div className="mt-12 sm:mt-16 text-center max-w-2xl mx-auto">
          <p className="text-xs sm:text-sm text-stone-500 font-light">
            {dUi.bottomNote}{" "}
            <Link to="/build-your-trip" className="font-semibold text-stone-900 underline decoration-primary underline-offset-4 hover:text-primary">
              {dUi.bottomLink}
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
