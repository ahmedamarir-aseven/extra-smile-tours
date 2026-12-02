import type { Tour } from "@/data/tours";
import type { LanguageCode } from "./translations";

export interface FaqItem {
  question: string;
  answer: string;
}

type CategoryKey = "desert" | "mountain" | "transfer" | "adventure" | "circuit" | "daytrip";

function classifyTourFaqCategory(tour: Tour): CategoryKey {
  const slug = tour.slug.toLowerCase();
  const cat = tour.category.toLowerCase();

  if (cat.includes("transfer") || slug.includes("transfer")) return "transfer";
  if (cat.includes("desert") || slug.includes("merzouga") || slug.includes("zagora") || slug.includes("chigaga") || slug.includes("agafay")) {
    return "desert";
  }
  if (cat.includes("atlas") || cat.includes("trek") || slug.includes("toubkal") || slug.includes("imlil") || slug.includes("bouguemaz")) {
    return "mountain";
  }
  if (cat.includes("adventure") || cat.includes("wellness") || slug.includes("balloon") || slug.includes("quad") || slug.includes("buggy") || slug.includes("paragliding") || slug.includes("zipline") || slug.includes("jet-ski") || slug.includes("surf") || slug.includes("sandboarding") || slug.includes("cooking") || slug.includes("hammam") || slug.includes("fantasia")) {
    return "adventure";
  }
  if (cat.includes("circuit") || slug.includes("day") === false && /\d+day/.test(slug)) {
    return "circuit";
  }
  return "daytrip";
}

const categoryFaqs: Record<CategoryKey, Record<LanguageCode, FaqItem[]>> = {
  desert: {
    EN: [
      {
        question: "What type of desert camp accommodation is included?",
        answer: "Standard packages include a comfortable traditional Berber tent, while Luxury and Royal VIP upgrades feature private ensuite tents with king-size beds, private hot showers, electricity, and flush toilets.",
      },
      {
        question: "How long is the camel trek and do we carry our main luggage?",
        answer: "The sunset camel ride lasts roughly 60 to 90 minutes into the dunes. Your main suitcases stay safely in our 4x4/minivan support vehicle and are delivered directly to your desert tent before you arrive.",
      },
      {
        question: "Is the desert hot or cold at night?",
        answer: "Daytime temperatures are warm and sunny, but desert temperatures drop sharply after sunset (especially from November to March). Warm layers, a windproof jacket, and comfortable closed shoes are recommended for evenings around the campfire.",
      },
    ],
    FR: [
      {
        question: "Quel type d'hébergement en bivouac est inclus ?",
        answer: "La formule Standard comprend une tente berbère confortable, tandis que les gammes Luxe et VIP offrent des tentes privées avec lit king-size, douche chaude privative, toilettes et électricité.",
      },
      {
        question: "Combien de temps dure la balade à dromadaire et où vont nos valises ?",
        answer: "La méharée au coucher du soleil dure environ 1h à 1h30. Vos bagages principaux restent en sécurité dans notre véhicule et sont acheminés directement à votre tente avant votre arrivée.",
      },
      {
        question: "Fait-il froid la nuit dans le désert ?",
        answer: "Les journées sont douces et ensoleillées, mais les nuits rafraîchissent vite après le coucher du soleil (surtout de novembre à mars). Prévoyez un pull chaud et des chaussures fermées pour le feu de camp.",
      },
    ],
    ES: [
      {
        question: "¿Qué tipo de campamento en el desierto está incluido?",
        answer: "La categoría Estándar ofrece jaimas bereberes tradicionales y cómodas, mientras que Lujo y VIP disponen de jaimas privadas con cama king-size, baño completo con ducha caliente y electricidad.",
      },
      {
        question: "¿Cuánto dura el paseo en camello y qué ocurre con el equipaje?",
        answer: "El recorrido al atardecer dura entre 60 y 90 minutos. Tus maletas viajan seguras en nuestro 4x4 y te esperan ya dentro de tu jaima al llegar al campamento.",
      },
      {
        question: "¿Hace frío por la noche en el desierto?",
        answer: "Los días son soleados, pero al caer el sol la temperatura baja rápido (especialmente de noviembre a marzo). Recomendamos llevar abrigo y calzado cerrado para la hoguera nocturna.",
      },
    ],
    AR: [
      {
        question: "ما نوع الإقامة المتوفرة في مخيم الصحراء؟",
        answer: "تشمل الباقة الأساسية خيمة أمازيغية مريحة، بينما توفر فئة الديلوكس والملكية خياماً خاصة فاخرة بأسرّة كبيرة وحمام خاص ومياه ساخنة وكهرباء.",
      },
      {
        question: "ما هي مدة ركوب الجمال وكيف تُنقل حقائب السفر؟",
        answer: "تستغرق جولة الجمال وقت الغروب ما بين 60 إلى 90 دقيقة، وتبقى حقائبكم الكبيرة بأمان في سيارة الدفع الرباعي ليتم توصيلها مباشرة إلى خيمتكم.",
      },
      {
        question: "هل يكون الجو بارداً في الصحراء ليلاً؟",
        answer: "النهار دافئ ومشمس، لكن الحرارة تنخفض سريعاً بعد الغروب خاصة بين نوفمبر ومارس؛ لذا ننصح بإحضار سترة دافئة وحذاء مريح للأمسية.",
      },
    ],
  },
  mountain: {
    EN: [
      {
        question: "Do I need a certified guide and what fitness level is required?",
        answer: "Every High Atlas trek is led by an officially licensed local mountain guide. Day walks in Imlil suit most moderate walkers, while Mount Toubkal climbs require steady uphill stamina (broken-in hiking boots recommended).",
      },
      {
        question: "Are mules or luggage support available for multi-day treks?",
        answer: "Yes. On multi-day Atlas treks and Toubkal ascents, local muleteers carry your overnight gear, food, and extra luggage between villages and refuges so you only carry a light daypack.",
      },
      {
        question: "Can vegetarian or allergy-friendly mountain meals be arranged?",
        answer: "Absolutely. Our mountain chefs and Berber host families prepare fresh vegetarian, vegan, gluten-free, or halal meals with advance notice.",
      },
    ],
    FR: [
      {
        question: "Un guide diplômé est-il inclus et quel niveau physique est conseillé ?",
        answer: "Chaque randonnée dans le Haut Atlas est encadrée par un guide de montagne officiel agréé. Les balades d'Imlil sont accessibles à tous, tandis que le Toubkal demande une bonne endurance et de bonnes chaussures de marche.",
      },
      {
        question: "Des mules sont-elles prévues pour porter les sacs ?",
        answer: "Oui, sur nos treks de plusieurs jours, nos muletiers transportent vos bagages, vivres et équipements entre villages et refuges ; vous ne marchez qu'avec un petit sac à dos léger.",
      },
      {
        question: "Peut-on adapter les repas en montagne (végétarien ou allergies) ?",
        answer: "Bien sûr. Nos cuisiniers et familles berbères préparent des plats frais végétariens, sans gluten ou adaptés à vos allergies sur simple demande.",
      },
    ],
    ES: [
      {
        question: "¿Incluye guía de montaña titulado y qué forma física se necesita?",
        answer: "Todas las rutas en el Alto Atlas cuentan con guía oficial de montaña. Las caminatas en Imlil son aptas para nivel moderado, mientras que el Toubkal exige buena resistencia y botas de montaña.",
      },
      {
        question: "¿Hay servicio de mulas para llevar las mochilas?",
        answer: "Sí, en trekkings de varios días las mulas transportan tu equipaje principal entre aldeas y refugios para que solo cargues una mochila ligera diaria.",
      },
      {
        question: "¿Se preparan comidas vegetarianas o sin alérgenos en la montaña?",
        answer: "Por supuesto. Nuestros cocineros y familias bereberes adaptan cada menú para dietas vegetarianas, veganas o celíacas avisando al reservar.",
      },
    ],
    AR: [
      {
        question: "هل تشمل الرحلة مرشداً جبلياً معتمداً وما المستوى البدني المطلوب؟",
        answer: "جميع جولات الأطلس الكبير يرافقها مرشد جبلي مرخص رسمياً. مسارات إمليل تناسب المشاة العاديين، بينما يتطلب صعود توبقال لياقة جيدة وأحذية مشي متينة.",
      },
      {
        question: "هل تتوفر بغال لحمل الحقائب خلال المسارات الطويلة؟",
        answer: "نعم، في رحلات عدة أيام يتولى المرافقون نقل الحقائب والمعدات بالبغال بين القرى والملاجئ لتستمتع بالمشي بحقيبة ظهر خفيفة فقط.",
      },
      {
        question: "هل يمكن توفير وجبات نباتية أو مخصصة للحساسية في الجبل؟",
        answer: "بكل تأكيد، يجهز طهاتنا والعائلات الأمازيغية وجبات طازجة نباتية أو خالية من الجلوتين حسب رغبتكم عند الحجز المسبق.",
      },
    ],
  },
  transfer: {
    EN: [
      {
        question: "Is the price per person or per private vehicle?",
        answer: "Every Extra Smile transfer quote covers the entire private air-conditioned vehicle, driver, highway tolls, fuel, and luggage assistance — never shared with strangers.",
      },
      {
        question: "What happens if my flight to Marrakech or Casablanca is delayed?",
        answer: "We monitor your incoming flight number in real time and include 45 minutes of complimentary waiting time after landing at no extra charge.",
      },
      {
        question: "Where will my driver meet me on arrival?",
        answer: "At airports, your chauffeur waits directly outside customs/baggage claim holding a personalized welcome sign. For riads inside pedestrian alleys, we coordinate exact porter meet-up at the nearest vehicle gate.",
      },
    ],
    FR: [
      {
        question: "Le tarif est-il par personne ou pour le véhicule privé ?",
        answer: "Chaque transfert Extra Smile s'entend pour le véhicule privé complet avec chauffeur bilingue, péages, carburant et port des bagages — jamais partagé.",
      },
      {
        question: "Que se passe-t-il si mon vol arrive en retard ?",
        answer: "Nous suivons votre numéro de vol en temps réel et offrons 45 minutes d'attente gratuite après l'atterrissage sans frais supplémentaires.",
      },
      {
        question: "Où mon chauffeur m'attendra-t-il exactement ?",
        answer: "À l'aéroport, votre chauffeur vous accueille dès la sortie des bagages avec une pancarte nominative. Pour les riads en ruelles piétonnes, nous coordonnons l'accès le plus proche.",
      },
    ],
    ES: [
      {
        question: "¿El precio es por persona o por vehículo privado completo?",
        answer: "Cada traslado de Extra Smile incluye el vehículo privado completo con aire acondicionado, chófer profesional, peajes, combustible y ayuda con el equipaje, sin compartir con desconocidos.",
      },
      {
        question: "¿Qué ocurre si mi vuelo llega con retraso?",
        answer: "Monitorizamos tu vuelo en directo e incluimos 45 minutos de espera gratuita tras el aterrizaje sin coste adicional.",
      },
      {
        question: "¿Dónde me esperará mi conductor exactamente?",
        answer: "En el aeropuerto te espera tras recoger tu equipaje con un cartel a tu nombre. En riads peatonales coordinamos la llegada justo hasta el acceso más cercano.",
      },
    ],
    AR: [
      {
        question: "هل السعر للشخص أم للسيارة الخاصة بالكامل؟",
        answer: "جميع أسعار التوصيل تشمل السيارة الخاصة المكيفة بالكامل مع السائق والوقود ورسوم الطريق السريع والمساعدة في الحقائب دون مشاركة مع غرباء.",
      },
      {
        question: "ماذا يحدث إذا تأخرت رحلتي الجوية؟",
        answer: "نحن نتابع رقم رحلتك لحظياً ونمنحك 45 دقيقة انتظار مجاني بعد هبوط الطائرة بدون أي رسوم إضافية.",
      },
      {
        question: "أين سيلتقي بي السائق بالضبط؟",
        answer: "في المطار ينتظرك السائق خارج صالة الأمتعة حاملاً لافتة باسمك، أما للرياضات داخل الأزقة فننسق أقرب بوابة وصول لسيارتك.",
      },
    ],
  },
  adventure: {
    EN: [
      {
        question: "Are hotel transfers and safety equipment included?",
        answer: "Yes, all Marrakech experiences include private round-trip hotel/riad transfers and certified safety gear (helmets, goggles, harnesses, life jackets, or spa amenities as applicable).",
      },
      {
        question: "Do beginners need prior experience?",
        answer: "No prior experience is required. Certified instructors provide a clear safety briefing before every balloon flight, quad/buggy ride, tandem paragliding, surf lesson, or cooking workshop.",
      },
      {
        question: "Can I reschedule or cancel if weather conditions change?",
        answer: "Yes. Outdoor aerial and ocean activities operate strictly in safe conditions; if weather requires adjusting times or dates, rescheduling or cancellation is free of charge.",
      },
    ],
    FR: [
      {
        question: "Les transferts hôtel et équipements de sécurité sont-ils compris ?",
        answer: "Oui, chaque activité inclut la prise en charge aller-retour depuis votre hébergement à Marrakech ainsi que tout l'équipement certifié (casque, lunettes, harnais, gilet ou linge de spa).",
      },
      {
        question: "Faut-il déjà avoir de l'expérience pour participer ?",
        answer: "Aucune expérience préalable n'est requise : nos moniteurs diplômés assurent un briefing complet avant chaque vol en montgolfière, balade quad/buggy, parapente, cours de surf ou atelier cuisine.",
      },
      {
        question: "Que se passe-t-il en cas de météo défavorable ?",
        answer: "Les activités aériennes ou nautiques ne partent qu'en conditions idéales : en cas d'imprévu météo, nous reportons ou annulons sans aucun frais.",
      },
    ],
    ES: [
      {
        question: "¿Están incluidos los traslados al hotel y el equipo de seguridad?",
        answer: "Sí, cada experiencia incluye recogida y regreso privados en Marrakech más todo el material homologado (casco, gafas, arnés, chaleco o set de spa).",
      },
      {
        question: "¿Se necesita experiencia previa?",
        answer: "No hace falta experiencia previa: monitores certificados realizan una explicación detallada antes del globo aerostático, quad, buggy, parapente, surf o taller culinario.",
      },
      {
        question: "¿Puedo reprogramar si cambia el tiempo?",
        answer: "Sí. Las actividades aéreas y marítimas operan solo con clima seguro; ante cualquier imprevisto meteorológico reprogramamos o cancelamos sin coste.",
      },
    ],
    AR: [
      {
        question: "هل يشمل النشاط النقل من الفندق ومعدات السلامة؟",
        answer: "نعم، جميع الأنشطة تشمل النقل الخاص ذهاباً وإياباً من فندقك في مراكش مع كافة معدات السلامة المعتمدة.",
      },
      {
        question: "هل أحتاج إلى خبرة مسبقة للمشاركة؟",
        answer: "لا تتطلب الأنشطة أي خبرة مسبقة، حيث يقدم المدربون المعتمدون شرحاً واضحاً قبل المنطاد أو الكواد أو الطيران المظلي أو ركوب الأمواج أو ورشة الطبخ.",
      },
      {
        question: "هل يمكن تعديل الموعد في حال تغير الطقس؟",
        answer: "نعم، نضع السلامة أولاً وفي حال تقلب الطقس للأنشطة الجوية والبحرية نوفر إعادة جدولة أو إلغاءً مجانياً بالكامل.",
      },
    ],
  },
  circuit: {
    EN: [
      {
        question: "Can we customize hotels, pickup city, or drop-off city?",
        answer: "Yes! Every multi-day Morocco circuit is 100% private. We can start or end in Marrakech, Casablanca, Fes, Tangier, or Agadir and upgrade you to boutique luxury riads or VIP desert camps.",
      },
      {
        question: "What vehicles do you use for long Morocco road trips?",
        answer: "You travel in a clean, late-model air-conditioned Toyota Land Cruiser Prado 4x4, Mercedes Vito, or luxury Mercedes V-Class minivan driven by a vetted multilingual Moroccan chauffeur-guide.",
      },
      {
        question: "How far in advance should we book multi-day private tours?",
        answer: "For spring (March–May) and autumn (September–November), booking 3 to 6 weeks ahead secures the top riads and luxury desert tents. Last-minute private departures are also accommodated whenever rooms permit.",
      },
    ],
    FR: [
      {
        question: "Peut-on adapter la ville de départ, d'arrivée ou le niveau des riads ?",
        answer: "Oui, chaque grand circuit est 100 % privé : nous pouvons démarrer ou terminer à Marrakech, Casablanca, Fès, Tanger ou Agadir et sélectionner vos riads de charme et bivouacs VIP.",
      },
      {
        question: "Quels véhicules utilisez-vous pour les grands circuits ?",
        answer: "Vous voyagez en 4x4 Toyota Prado récent ou minivan Mercedes V-Class/Vito grand confort climatisé, conduit par un chauffeur-guide francophone expérimenté.",
      },
      {
        question: "Quand réserver pour profiter des meilleures adresses ?",
        answer: "Pour le printemps et l'automne, réserver 3 à 6 semaines avant garantit nos meilleurs riads et tentes de luxe, mais les départs dernière minute restent possibles.",
      },
    ],
    ES: [
      {
        question: "¿Podemos adaptar la ciudad de inicio, fin o categoría de riads?",
        answer: "Sí, cada circuito por Marruecos es 100 % privado: podemos empezar o terminar en Marrakech, Casablanca, Fez, Tánger o Agadir y ajustar riads boutique y jaimas VIP.",
      },
      {
        question: "¿Qué vehículos utilizáis en rutas largas por el país?",
        answer: "Viajas en modernos 4x4 Toyota Prado o furgonetas Mercedes V-Class/Vito climatizadas con chófer-guía local multilingüe.",
      },
      {
        question: "¿Con cuánta antelación conviene reservar un circuito privado?",
        answer: "Para primavera y otoño recomendamos 3 a 6 semanas de antelación para garantizar los mejores riads, aunque también confirmamos reservas de última hora.",
      },
    ],
    AR: [
      {
        question: "هل يمكن تعديل مدينة الانطلاق أو الوصول أو مستوى الإقامة؟",
        answer: "نعم، كل جولة متعددة الأيام خاصة 100%: يمكنك البدء أو الانتهاء في مراكش أو الدار البيضاء أو فاس أو طنجة أو أكادير مع اختيار الرياضات الفاخرة.",
      },
      {
        question: "ما نوع السيارات المستخدمة في الرحلات الطويلة بالمغرب؟",
        answer: "تتنقل بسيارات حديثة ومكيفة مثل تويوتا برادو 4x4 أو مرسيدس V-Class مع سائق مرشد مغربي خبير ومتعدد اللغات.",
      },
      {
        question: "متى يُفضّل الحجز المسبق للجولات الكبرى؟",
        answer: "في مواسم الذروة (الربيع والخريف) يُستحسن الحجز قبل 3 إلى 6 أسابيع لضمان أفضل الرياضات والخيام، كما نقبل الحجوزات العاجلة عند توفر الغرف.",
      },
    ],
  },
  daytrip: {
    EN: [
      {
        question: "Is this day trip private or shared with other groups?",
        answer: "Extra Smile Travel operates 100% private day excursions: your vehicle, chauffeur, stops, and schedule are exclusively reserved for your travel party.",
      },
      {
        question: "Are baby seats, photo stops, and lunch breaks flexible?",
        answer: "Yes — infant/child booster seats are provided free on request, and your driver happily pauses for panoramic photos, coffee breaks, and hand-picked local restaurant recommendations.",
      },
      {
        question: "What is your cancellation and payment flexibility?",
        answer: "You can modify dates or cancel free of charge up to 24 hours before departure, with clear transparent pricing in EUR, USD, GBP, or MAD and no hidden commissions.",
      },
    ],
    FR: [
      {
        question: "Cette excursion est-elle 100 % privée ou partagée ?",
        answer: "Toutes nos excursions à la journée sont 100 % privées : véhicule, chauffeur et horaire sont exclusivement dédiés à votre groupe ou famille.",
      },
      {
        question: "Les sièges bébé, pauses photo et déjeuners sont-ils flexibles ?",
        answer: "Oui, les sièges auto enfants sont fournis gratuitement sur demande et votre chauffeur s'arrête volontiers pour vos pauses photo et bonnes adresses locales.",
      },
      {
        question: "Quelle est votre politique d'annulation ?",
        answer: "Modification ou annulation gratuite jusqu'à 24 heures avant le départ, avec tarifs transparents et sans frais cachés.",
      },
    ],
    ES: [
      {
        question: "¿Esta excursión de un día es privada o compartida?",
        answer: "Todas las excursiones con Extra Smile Travel son 100 % privadas: vehículo, chófer y horario son exclusivos para tu pareja, familia o grupo.",
      },
      {
        question: "¿Ofrecéis sillas infantiles y paradas flexibles para fotos?",
        answer: "Sí, facilitamos sillas para bebés o elevadores gratis bajo petición y paramos cuando gustes para fotos panorámicas o almuerzos recomendados.",
      },
      {
        question: "¿Cuál es la política de cancelación?",
        answer: "Cambios de fecha o cancelación gratuita hasta 24 horas antes de la salida, con precios transparentes y sin cargos ocultos.",
      },
    ],
    AR: [
      {
        question: "هل هذه الرحلة خاصة أم مشتركة مع مجموعات أخرى؟",
        answer: "جميع رحلات اليوم الواحد مع Extra Smile Travel خاصة 100%: السيارة والسائق والبرنامج مخصصون لك ولعائلتك فقط.",
      },
      {
        question: "هل تتوفر مقاعد الأطفال وحرية التوقف للتصوير والغداء؟",
        answer: "نعم، نوفر مقاعد الأطفال مجاناً عند الطلب، كما يتوقف السائق متى شئت للتصوير أو الاستراحة أو الغداء في أفضل المطاعم المحلية.",
      },
      {
        question: "ما هي سياسة الإلغاء والتعديل؟",
        answer: "يمكنك تعديل الموعد أو الإلغاء مجاناً حتى 24 ساعة قبل الانطلاق، مع أسعار شفافة دون أي رسوم مخفية.",
      },
    ],
  },
};

export function getEnrichedTourFaqs(
  rawTour: Tour,
  localizedExistingFaqs: FaqItem[] | undefined,
  lang: LanguageCode,
): FaqItem[] {
  const catKey = classifyTourFaqCategory(rawTour);
  const templateFaqs = categoryFaqs[catKey]?.[lang] || categoryFaqs[catKey].EN;

  if (localizedExistingFaqs && localizedExistingFaqs.length >= 3) {
    return localizedExistingFaqs;
  }

  const combined = [...(localizedExistingFaqs || []), ...templateFaqs];
  // Deduplicate by question text and cap cleanly at 4 rich FAQs
  const seen = new Set<string>();
  const unique: FaqItem[] = [];
  for (const item of combined) {
    if (!seen.has(item.question)) {
      seen.add(item.question);
      unique.push(item);
    }
    if (unique.length >= 4) break;
  }
  return unique;
}
