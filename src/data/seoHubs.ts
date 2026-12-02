import type { LanguageCode } from "@/services/translations";
import type { FaqItem } from "@/services/tourFaqs";

export type SeoHubId =
  | "marrakech-desert-tours"
  | "merzouga-luxury-camp"
  | "atlas-mountains-day-trips"
  | "marrakech-airport-transfers";

export interface HubLocaleContent {
  seoTitle: string;
  seoDescription: string;
  breadcrumbName: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  badge: string;
  editorialHeading: string;
  editorialParagraphs: string[];
  highlightsHeading: string;
  highlights: string[];
  faqs: FaqItem[];
}

export interface SeoHubConfig {
  id: SeoHubId;
  path: `/${SeoHubId}`;
  tourSlugs: string[];
  heroImage: string;
  locales: Record<LanguageCode, HubLocaleContent>;
}

export const seoHubs: Record<SeoHubId, SeoHubConfig> = {
  "marrakech-desert-tours": {
    id: "marrakech-desert-tours",
    path: "/marrakech-desert-tours",
    heroImage:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/34/df/9e/c2/caption.jpg?w=1200&h=-1&s=1",
    tourSlugs: [
      "merzouga-3day",
      "marrakech-agafay",
      "marrakech-fes-3day",
      "zagora-2day",
      "merzouga-4day",
      "erg-chigaga-4day",
    ],
    locales: {
      EN: {
        seoTitle: "Private Marrakech Desert Tours: Sahara, Merzouga & Agafay — Extra Smile Travel",
        seoDescription:
          "Compare and book private desert tours from Marrakech: 3-day Merzouga Erg Chebbi circuits, 2-day Zagora escapes, wild Erg Chigaga 4x4 safaris, and Agafay sunset dinners.",
        breadcrumbName: "Marrakech Desert Tours",
        eyebrow: "Sahara & Stone Desert",
        title: "Private Desert Tours from Marrakech",
        subtitle:
          "From golden 150m dunes in Merzouga Erg Chebbi to 45-minute sunset camel & dinner escapes in Agafay.",
        badge: "100% Private Vehicles · Luxury Bivouacs",
        editorialHeading: "Which Marrakech desert experience matches your itinerary?",
        editorialParagraphs: [
          "Traveling from Marrakech into Morocco's deserts gives you two extraordinary yet very different experiences. If you have 3 or 4 days, crossing the High Atlas via Tizi n'Tichka to Erg Chebbi (Merzouga) or Erg Chigaga delivers monumental golden sand dunes, UNESCO Ait Benhaddou, Todra Gorges, and deep desert stargazing.",
          "Short on time? The white rocky ridges of the Agafay Desert lie just 45 minutes from Marrakech's medina, offering sunset camel rides, quad biking, and candlelit Berber dinners without long mountain drives. Every Extra Smile departure runs strictly private with modern A/C vehicles, hotel/riad pickup, and transparent direct pricing.",
        ],
        highlightsHeading: "Why Book Your Marrakech Desert Tour With Us",
        highlights: [
          "Private Toyota Prado 4x4 or Mercedes minivan directly from your Marrakech riad",
          "Curated Luxury & VIP ensuite Sahara camps with private hot showers",
          "Flexible scenic photo stops at Ait Benhaddou, Rose Valley & Todra Gorge",
          "Free 24h cancellation and direct WhatsApp concierge support",
        ],
        faqs: [
          {
            question: "Should I pick 3-day Merzouga Sahara or Agafay Desert from Marrakech?",
            answer:
              "Choose 3-day Merzouga if you want iconic towering golden sand dunes (Erg Chebbi) and have 3+ days. Pick Agafay if you only have an afternoon/evening in Marrakech and want camel rides, quad biking, and stargazing close to the city.",
          },
          {
            question: "Can my Marrakech to Merzouga tour finish in Fes instead of returning?",
            answer:
              "Yes! Our popular Marrakech to Fes 3-Day and 4-Day Sahara Desert tours drop you directly at your Fes riad with your luggage at no awkward transfer hassle.",
          },
          {
            question: "Are camel rides mandatory or can we reach camp by 4x4?",
            answer:
              "Camel riding at sunset is optional — if anyone prefers riding straight to the luxury desert camp in our private 4x4 vehicle, that is always included at no extra cost.",
          },
        ],
      },
      FR: {
        seoTitle: "Circuits Désert depuis Marrakech : Sahara, Merzouga & Agafay — Extra Smile Travel",
        seoDescription:
          "Comparez et réservez vos circuits privés dans le désert depuis Marrakech : Merzouga 3 jours, Zagora 2 jours, Erg Chigaga 4x4 et dîner-spectacle à Agafay.",
        breadcrumbName: "Circuits Désert Marrakech",
        eyebrow: "Sahara & Désert d'Agafay",
        title: "Circuits Privés Désert au Départ de Marrakech",
        subtitle:
          "Des dunes dorées de 150 m à Merzouga Erg Chebbi aux couchers de soleil à 45 minutes dans le désert d'Agafay.",
        badge: "Véhicules 100 % Privés · Bivouacs de Luxe",
        editorialHeading: "Quel désert choisir au départ de Marrakech ?",
        editorialParagraphs: [
          "Deux expériences complémentaires s'offrent à vous depuis Marrakech. Avec 3 ou 4 jours disponibles, franchissez le col du Tizi n'Tichka, visitez Aït Ben Haddou et dormez au cœur des grandes dunes dorées d'Erg Chebbi à Merzouga ou des étendues sauvages d'Erg Chigaga.",
          "Si votre séjour est court, le désert minéral d'Agafay à 45 minutes offre méharée au coucher du soleil, quad et dîner berbère aux chandelles sous les étoiles. Chaque départ Extra Smile inclut chauffeur privé francophone et bivouacs rigoureusement sélectionnés.",
        ],
        highlightsHeading: "Les engagements Extra Smile pour votre circuit désert",
        highlights: [
          "4x4 Toyota Prado ou minivan Mercedes privé depuis votre riad à Marrakech",
          "Bivouacs de luxe avec tente privée, lit king-size et douche chaude",
          "Arrêts libres à Aït Ben Haddou, Dadès et Gorges du Todra",
          "Annulation gratuite 24h et assistance WhatsApp 7j/7",
        ],
        faqs: [
          {
            question: "Choisir le Sahara de Merzouga 3 jours ou le désert d'Agafay ?",
            answer:
              "Merzouga offre les véritables grandes dunes de sable doré si vous disposez de 3 jours ou plus. Agafay est parfait pour vivre un dîner nomade, quad et dromadaire à seulement 45 minutes de Marrakech.",
          },
          {
            question: "Peut-on terminer le circuit désert à Fès plutôt qu'à Marrakech ?",
            answer:
              "Oui ! Nos circuits Marrakech à Fès 3 et 4 jours vous déposent directement à votre riad de Fès avec tous vos bagages.",
          },
          {
            question: "Le trajet à dromadaire est-il obligatoire pour rejoindre le bivouac ?",
            answer:
              "Non, nos 4x4 assurent gratuitement le transfert jusqu'au camp pour les voyageurs qui préfèrent éviter la méharée.",
          },
        ],
      },
      ES: {
        seoTitle: "Tours Desierto desde Marrakech: Sáhara, Merzouga y Agafay — Extra Smile Travel",
        seoDescription:
          "Reserva tours privados al desierto desde Marrakech: Merzouga Erg Chebbi 3 días, Zagora 2 días, expedición 4x4 Erg Chigaga y atardecer en Agafay.",
        breadcrumbName: "Tours Desierto Marrakech",
        eyebrow: "Sáhara y Desierto de Agafay",
        title: "Tours Privados al Desierto desde Marrakech",
        subtitle:
          "Desde dunas doradas de 150 m en Merzouga Erg Chebbi hasta cenas bajo las estrellas en Agafay a 45 minutos.",
        badge: "Vehículos 100 % Privados · Campamentos de Lujo",
        editorialHeading: "¿Qué desierto desde Marrakech se adapta a tu viaje?",
        editorialParagraphs: [
          "Desde Marrakech puedes descubrir dos escenarios únicos. Con 3 o 4 días disponibles, cruza el Alto Atlas, Aït Ben Haddou y las Gargantas del Todra hasta las dunas gigantes de Erg Chebbi en Merzouga o el desierto virgen de Erg Chigaga.",
          "Si dispones de menos tiempo, el desierto mineral de Agafay a 45 minutos ofrece camello al atardecer, quad y cena con música en vivo bajo las estrellas.",
        ],
        highlightsHeading: "Ventajas de reservar tu ruta al desierto con nosotros",
        highlights: [
          "4x4 Toyota Prado o minivan Mercedes privado desde la puerta de tu riad",
          "Jaimas de lujo en el Sáhara con cama king-size y ducha privada caliente",
          "Paradas flexibles en Aït Ben Haddou, Dadès y Gargantas del Todra",
          "Cancelación gratuita hasta 24h y soporte directo por WhatsApp",
        ],
        faqs: [
          {
            question: "¿Elijo Merzouga 3 días o el desierto de Agafay desde Marrakech?",
            answer:
              "Elige Merzouga si buscas auténticas dunas gigantes de arena dorada y tienes 3 o más días. Agafay es ideal si solo cuentas con una tarde en Marrakech.",
          },
          {
            question: "¿Puedo terminar el tour del Sáhara en Fez en lugar de volver a Marrakech?",
            answer:
              "Sí, nuestras rutas de Marrakech a Fez de 3 y 4 días finalizan directamente en tu riad de Fez.",
          },
          {
            question: "¿Es obligatorio llegar al campamento en camello?",
            answer:
              "No, quien prefiera ir en vehículo 4x4 hasta las jaimas puede hacerlo gratuitamente sin coste adicional.",
          },
        ],
      },
      AR: {
        seoTitle: "جولات الصحراء من مراكش: مرزوكة وأكفاي وزاكورة — Extra Smile Travel",
        seoDescription:
          "احجز جولات صحراوية خاصة من مراكش: رحلة 3 أيام إلى صحراء مرزوكة، يومان إلى زاكورة، سفاري عرق شيكاكا وعشاء غروب الشمس في صحراء أكفاي.",
        breadcrumbName: "جولات الصحراء من مراكش",
        eyebrow: "الصحراء الكبرى وأكفاي",
        title: "جولات خاصة إلى الصحراء انطلاقاً من مراكش",
        subtitle:
          "من كثبان عرق الشبي الذهبية بارتفاع 150م في مرزوكة إلى عشاء النجوم في أكفاي على بعد 45 دقيقة فقط.",
        badge: "سيارات خاصة 100% · مخيمات فاخرة",
        editorialHeading: "أي تجربة صحراوية من مراكش تناسب برنامج سفرك؟",
        editorialParagraphs: [
          "تتيح لك مراكش خيارين رائعين حسب وقتك: إذا كانت لديك 3 أو 4 أيام، فاعبر الأطلس الكبير وقصبة آيت بن حدو نحو كثبان عرق الشبي في مرزوكة أو عرق شيكاكا البكر.",
          "أما إذا كان وقتك ضيقاً، فإن صحراء أكفاي الصخرية تبعد 45 دقيقة فقط وتمنحك ركوب الجمال والكواد وعشاءً أمازيغياً فاخراً تحت النجوم بسيارة خاصة مباشرة من رياضك.",
        ],
        highlightsHeading: "لماذا تحجز رحلة الصحراء مع Extra Smile Travel",
        highlights: [
          "سيارة تويوتا برادو 4x4 أو مرسيدس خاصة من باب فندقك في مراكش",
          "مخيمات صحراوية فاخرة بخيام خاصة وحمام ومياه ساخنة",
          "توقفات مرنة للتصوير في آيت بن حدو ومضايق دادس وتودغى",
          "إلغاء مجاني حتى 24 ساعة ودعم فوري عبر واتساب",
        ],
        faqs: [
          {
            question: "هل أختار صحراء مرزوكة 3 أيام أم صحراء أكفاي؟",
            answer:
              "اختر مرزوكة إذا أردت رؤية الكثبان الرملية الذهبية الشاهقة ولديك 3 أيام على الأقل، بينما تناسبك أكفاي لقضاء مساء ساحر قريب من مراكش.",
          },
          {
            question: "هل يمكن إنهاء جولة الصحراء في فاس بدلاً من العودة لمراكش؟",
            answer:
              "نعم، برامج 3 و4 أيام من مراكش إلى فاس تنتهي بتوصيلك مباشرة إلى رياضك في فاس.",
          },
          {
            question: "هل ركوب الجمال إلزامي للوصول إلى المخيم؟",
            answer:
              "لا، يمكنك دائماً اختيار الوصول إلى المخيم الفاخر بسيارة 4x4 مجاناً.",
          },
        ],
      },
    },
  },
  "merzouga-luxury-camp": {
    id: "merzouga-luxury-camp",
    path: "/merzouga-luxury-camp",
    heroImage:
      "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4e/6b/d8/caption.jpg?w=1200&h=1200&s=1",
    tourSlugs: [
      "merzouga-3day",
      "merzouga-4day",
      "marrakech-fes-3day",
      "fes-marrakech-3day",
      "zagora-merzouga-4day",
      "morocco-kasbah-5day",
    ],
    locales: {
      EN: {
        seoTitle: "Merzouga Luxury Desert Camp & Erg Chebbi Private Tours — Extra Smile Travel",
        seoDescription:
          "Sleep in a private king-bed luxury Sahara camp with ensuite hot shower inside the golden dunes of Erg Chebbi, Merzouga. Sunset camel treks, sandboarding & private transport.",
        breadcrumbName: "Merzouga Luxury Camp",
        eyebrow: "Erg Chebbi Dunes · Merzouga",
        title: "Luxury Sahara Bivouacs in Merzouga",
        subtitle:
          "Private ensuite glamping tents deep inside Erg Chebbi dunes with king beds, hot showers, gourmet dinners, and Milky Way stargazing.",
        badge: "Private Ensuite Tents · Erg Chebbi",
        editorialHeading: "Inside our hand-picked Erg Chebbi luxury desert camps",
        editorialParagraphs: [
          "Your Sahara overnight stay transforms the entire desert journey. Rather than crowded roadside camps, Extra Smile Travel partners with boutique Erg Chebbi desert camps tucked silently beside towering 150m orange-gold dunes.",
          "Every Luxury & VIP tent features real wooden frames, plush orthopedic mattresses, carpeted Berber interiors, electricity charging sockets, private flushing toilets, and steaming hot showers — paired with candlelit multi-course dinners and traditional Gnawa fireside rhythms.",
        ],
        highlightsHeading: "What Every Merzouga Luxury Stay Includes",
        highlights: [
          "Private ensuite tent (or panoramic VIP Royal stargazing dome upgrade)",
          "Sunset & sunrise camel trek plus 4x4 luggage transfer to your tent door",
          "Complimentary sandboards at camp & dark-sky stargazing under Zero Light Pollution",
          "Authentic Moroccan dinner feast & fresh Sahara breakfast overlooking the dunes",
        ],
        faqs: [
          {
            question: "Do luxury tents in Merzouga have private bathrooms and hot showers?",
            answer:
              "Yes — all our Luxury and VIP tents at Erg Chebbi feature en-suite private bathrooms with flush toilets, sinks, towels, and hot water showers.",
          },
          {
            question: "Is there electricity and mobile signal at Erg Chebbi desert camps?",
            answer:
              "Yes, standard power sockets charge phones and cameras inside your tent, and 4G LTE reception covers most of Erg Chebbi dunes.",
          },
          {
            question: "What can we customize on a Merzouga luxury tour?",
            answer:
              "You can add quad/buggy dune rides, visit Khamlia Gnawa musicians and nomad tea families, upgrade to a VIP glass-roof stargazing suite, or choose 3-day to 5-day private pacing.",
          },
        ],
      },
      FR: {
        seoTitle: "Bivouac de Luxe à Merzouga & Dunes d'Erg Chebbi — Extra Smile Travel",
        seoDescription:
          "Dormez en tente de luxe avec salle d'eau privée et douche chaude au cœur des dunes dorées d'Erg Chebbi à Merzouga. Circuits privés tout compris.",
        breadcrumbName: "Bivouac Luxe Merzouga",
        eyebrow: "Dunes d'Erg Chebbi · Merzouga",
        title: "Bivouacs de Luxe au Sahara de Merzouga",
        subtitle:
          "Tentes privées grand confort au cœur d'Erg Chebbi avec lit king-size, douche chaude privative, dîner aux chandelles et Voie lactée.",
        badge: "Tentes Suite Privées · Erg Chebbi",
        editorialHeading: "L'art de dormir au cœur des grandes dunes d'Erg Chebbi",
        editorialParagraphs: [
          "Loin des campements de masse en bordure de route, nos bivouacs partenaires sont nichés au pied des grandes dunes dorées de 150 m d'Erg Chebbi pour vous offrir silence, beauté et confort hôtelier.",
          "Chaque tente suite dispose d'une véritable literie confortable, tapis berbères, prises électriques, toilettes privées et douche chaude, suivie d'un dîner traditionnel autour du feu et de percussions berbères sous la Voie lactée.",
        ],
        highlightsHeading: "Prestations incluses en bivouac de luxe à Merzouga",
        highlights: [
          "Tente suite avec salle de bain privée (option Dôme VIP étoilé disponible)",
          "Méharée lever et coucher de soleil + acheminement 4x4 des valises",
          "Planches de sandboard mises à disposition gratuitement au camp",
          "Dîner marocain aux chandelles et petit-déjeuner face aux dunes",
        ],
        faqs: [
          {
            question: "Les tentes de luxe à Merzouga disposent-elles de vraies douches chaudes ?",
            answer:
              "Oui, toutes nos tentes Luxe et VIP possèdent leur propre salle de bain intérieure avec eau chaude, WC et serviettes fournies.",
          },
          {
            question: "Y a-t-il de l'électricité pour recharger nos téléphones au camp ?",
            answer:
              "Oui, des prises électriques sont disponibles dans chaque tente et le réseau 4G capte sur la majorité des dunes.",
          },
          {
            question: "Peut-on ajouter du quad ou visiter les nomades à Merzouga ?",
            answer:
              "Oui ! Vous pouvez ajouter une balade en quad/buggy ou une journée complète 4x4 à la rencontre des nomades et musiciens Gnawa de Khamlia.",
          },
        ],
      },
      ES: {
        seoTitle: "Campamento de Lujo en Merzouga Erg Chebbi — Extra Smile Travel",
        seoDescription:
          "Alójate en una jaima de lujo con baño privado y ducha caliente en las dunas doradas de Erg Chebbi, Merzouga. Paseo en camello, sandboard y cena estrellada.",
        breadcrumbName: "Campamento Lujo Merzouga",
        eyebrow: "Dunas de Erg Chebbi · Merzouga",
        title: "Campamentos de Lujo en el Sáhara de Merzouga",
        subtitle:
          "Jaimas suite privadas en pleno Erg Chebbi con cama king-size, ducha privada caliente, cena gourmet y Vía Láctea.",
        badge: "Jaimas Suite Privadas · Erg Chebbi",
        editorialHeading: "Duerme con confort de hotel boutique entre dunas gigantes",
        editorialParagraphs: [
          "Seleccionamos campamentos íntimos alejados de las aglomeraciones, ubicados junto a las dunas doradas de hasta 150 metros en Erg Chebbi.",
          "Cada jaima de Lujo y VIP ofrece camas reales, alfombras bereberes, enchufes, aseo completo con ducha de agua caliente, cena marroquí con velas y tambores bereberes junto al fuego.",
        ],
        highlightsHeading: "Incluido en nuestros campamentos de lujo en Merzouga",
        highlights: [
          "Jaima suite con baño completo privado (opción Domo VIP Panorámico)",
          "Paseo en camello al ocaso y amanecer + entrega de maletas en 4x4",
          "Tablas de sandboard incluidas sin coste en el campamento",
          "Cena tradicional bajo las estrellas y desayuno frente a las dunas",
        ],
        faqs: [
          {
            question: "¿Las jaimas de lujo en Merzouga tienen baño privado y agua caliente?",
            answer:
              "Sí, todas las categorías Lujo y VIP cuentan con baño completo privado dentro de la jaima con ducha de agua caliente.",
          },
          {
            question: "¿Hay electricidad y cobertura móvil en el desierto de Erg Chebbi?",
            answer:
              "Sí, dispones de enchufes para cargar dispositivos en la jaima y buena señal 4G en la mayor parte de Erg Chebbi.",
          },
          {
            question: "¿Qué actividades extra se pueden hacer en Merzouga?",
            answer:
              "Ofrecemos rutas en quad o buggy por las dunas, visita en 4x4 a familias nómadas y música Gnawa en Khamlia.",
          },
        ],
      },
      AR: {
        seoTitle: "مخيمات صحراوية فاخرة في مرزوكة عرق الشبي — Extra Smile Travel",
        seoDescription:
          "أقم في خيمة فاخرة بحمام خاص ومياه ساخنة وسط كثبان عرق الشبي الذهبية في مرزوكة، مع ركوب الجمال والتزلج على الرمال وعشاء تحت النجوم.",
        breadcrumbName: "مخيمات مرزوكة الفاخرة",
        eyebrow: "كثبان عرق الشبي · مرزوكة",
        title: "مخيمات الصحراء الفاخرة في مرزوكة",
        subtitle:
          "أجنحة خيام فاخرة داخل كثبان عرق الشبي بأسرّة كبيرة وحمامات خاصة وعشاء على ضوء الشموع تحت درب التبانة.",
        badge: "خيام أجنحة خاصة · عرق الشبي",
        editorialHeading: "تجربة فندقية فاخرة وسط رمال عرق الشبي الذهبية",
        editorialParagraphs: [
          "بعيداً عن المخيمات المزدحمة، نختار لك مخيمات راقية تقع مباشرة بمحاذاة الكثبان الذهبية الشاهقة (150م) لتستمتع بالهدوء التام وجمال الطبيعة.",
          "تضم كل خيمة فاخرة أسرّة مريحة وسجاداً أمازيغياً ومقابس كهربائية وحماماً خاصاً بدُش ساخن، تليها أمسية عشاء شهي وموسيقى أمازيغية حول النار.",
        ],
        highlightsHeading: "ما تتضمنه كل إقامة فاخرة في مرزوكة",
        highlights: [
          "خيمة خاصة مع حمام داخلي ومياه ساخنة (مع خيار القبة الملكية VIP)",
          "جولتا جمال عند الغروب والشروق ونقل الحقائب بسيارة 4x4",
          "ألواح التزلج على الرمل متوفرة مجاناً في المخيم",
          "عشاء مغربي فاخر وفطور صباحي بإطلالة مباشرة على الكثبان",
        ],
        faqs: [
          {
            question: "هل تضم خيام مرزوكة الفاخرة حماماً خاصاً ومياهاً ساخنة؟",
            answer:
              "نعم، جميع خيام الفئة الفاخرة وVIP تحتوي على حمام داخلي خاص ومياه ساخنة ومناشف.",
          },
          {
            question: "هل توجد كهرباء وتغطية إنترنت في مخيمات عرق الشبي؟",
            answer:
              "نعم، تتوفر مقابس لشحن الهواتف والكاميرات داخل الخيمة وتغطي شبكة 4G معظم منطقة عرق الشبي.",
          },
          {
            question: "ما الأنشطة الإضافية المتاحة في مرزوكة؟",
            answer:
              "يمكنك إضافة جولة كواد أو بوجي بين الكثبان أو زيارة البدو الرحل والاستمتاع بموسيقى كناوة في خملية.",
          },
        ],
      },
    },
  },
  "atlas-mountains-day-trips": {
    id: "atlas-mountains-day-trips",
    path: "/atlas-mountains-day-trips",
    heroImage:
      "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/50/2a/54/image.jpg?w=1200&h=1200&s=1",
    tourSlugs: [
      "marrakech-ourika",
      "marrakech-imlil",
      "atlas-mountains-day",
      "marrakech-ozoud",
      "imlil-kasbah-toubkal",
      "toubkal-2day",
    ],
    locales: {
      EN: {
        seoTitle: "Atlas Mountains Day Trips & Imlil Treks from Marrakech — Extra Smile Travel",
        seoDescription:
          "Private High Atlas excursions from Marrakech: Ourika Valley waterfalls, Imlil & Mount Toubkal viewpoints, Three Valleys Berber loop, and 110m Ouzoud cascades.",
        breadcrumbName: "Atlas Mountains Day Trips",
        eyebrow: "High Atlas · Imlil & Ourika",
        title: "High Atlas & Waterfalls Escapes from Marrakech",
        subtitle:
          "Snow-dusted peaks, cool walnut valleys, Berber village mint tea, and towering waterfalls just 60–90 minutes from Marrakech.",
        badge: "Certified Mountain Guides · Doorstep Pickup",
        editorialHeading: "Fresh mountain air less than 90 minutes from Marrakech",
        editorialParagraphs: [
          "Leaving Marrakech's medina heat behind takes less than an hour as you climb into the terraced walnut orchards and mud-brick villages of the High Atlas foothills.",
          "Whether you pick the lush riverside cafés and Setti Fatma falls of Ourika Valley, a guided Berber village trek in Imlil beneath North Africa's tallest peak Jebel Toubkal (4,167m), the scenic Three Valleys & Kik Plateau circuit, or the roaring 110-meter Ouzoud cascades, every excursion is 100% private and adaptable to all walking paces.",
        ],
        highlightsHeading: "Highlights of Our Private High Atlas Trips",
        highlights: [
          "Morning pickup directly from your Marrakech riad or hotel",
          "Authorized local mountain guides who know Berber trails & families personally",
          "Flexible pace suitable for families, seniors, casual walkers, and hikers",
          "Authentic home-cooked mountain tagine lunches & argan oil co-op stops",
        ],
        faqs: [
          {
            question: "Which Atlas Mountains day trip is best for families with kids?",
            answer:
              "Ourika Valley, Ouzoud Waterfalls, and the Atlas Three Valleys loop are ideal for families, featuring gentle trail options, wild monkeys at Ouzoud, and optional camel rides.",
          },
          {
            question: "How far are Imlil and Ourika Valley from Marrakech?",
            answer:
              "Ourika Valley is around 60 minutes south of Marrakech, while Imlil (the gateway to Mount Toubkal) sits roughly 75–90 minutes away on scenic mountain roads.",
          },
          {
            question: "Do I need specialized hiking boots for an Atlas day trip?",
            answer:
              "Good sneakers with grippy soles suffice for valley walks, while sturdy hiking boots are recommended if you choose longer rocky waterfall or Toubkal refuge trails.",
          },
        ],
      },
      FR: {
        seoTitle: "Excursions Montagnes de l'Atlas & Vallées depuis Marrakech — Extra Smile Travel",
        seoDescription:
          "Excursions privées au Haut Atlas depuis Marrakech : vallée de l'Ourika, Imlil & Mont Toubkal, circuit des Trois Vallées berbères et cascades d'Ouzoud.",
        breadcrumbName: "Excursions Haut Atlas",
        eyebrow: "Haut Atlas · Imlil & Ourika",
        title: "Évasions Haut Atlas & Cascades depuis Marrakech",
        subtitle:
          "Sommets enneigés, vallées verdoyantes de noyers, thé chez l'habitant berbère et grandes cascades à moins d'1h30 de Marrakech.",
        badge: "Guides Certifiés · Départ Riad",
        editorialHeading: "Respirez l'air pur du Haut Atlas à 1h de Marrakech",
        editorialParagraphs: [
          "En moins d'une heure de route depuis Marrakech, l'animation de la médina laisse place aux vergers en terrasses, rivières fraîches et villages berbères accrochés aux pentes du Haut Atlas.",
          "Que vous choisissiez la vallée de l'Ourika et ses cascades, une randonnée à Imlil face au Mont Toubkal (4 167 m), le circuit panoramique des Trois Vallées ou les cascades géantes d'Ouzoud (110 m), chaque journée est 100 % privée et adaptée à votre rythme de marche.",
        ],
        highlightsHeading: "Atouts de nos excursions privées dans l'Atlas",
        highlights: [
          "Prise en charge matinale directement à votre hôtel ou riad à Marrakech",
          "Guides locaux diplômés natifs des vallées berbères",
          "Rythme modulable adapté aux familles, débutants ou marcheurs confirmés",
          "Déjeuners tajines authentiques au bord de l'eau ou chez l'habitant",
        ],
        faqs: [
          {
            question: "Quelle excursion dans l'Atlas convient le mieux aux familles ?",
            answer:
              "La vallée de l'Ourika, les cascades d'Ouzoud (avec les singes magots en liberté) et les Trois Vallées sont parfaites pour les enfants.",
          },
          {
            question: "À quelle distance se trouvent Imlil et l'Ourika depuis Marrakech ?",
            answer:
              "Comptez environ 1h pour la vallée de l'Ourika et 1h20 à 1h30 de belle route jusqu'à Imlil au pied du Toubkal.",
          },
          {
            question: "Faut-il des chaussures de randonnée techniques ?",
            answer:
              "De bonnes baskets antidérapantes suffisent pour les balades en vallée ; de vraies chaussures de rando sont recommandées pour les sentiers escarpés ou l'ascension du Toubkal.",
          },
        ],
      },
      ES: {
        seoTitle: "Excursiones al Alto Atlas y Cascadas desde Marrakech — Extra Smile Travel",
        seoDescription:
          "Excursiones privadas a las Montañas del Atlas desde Marrakech: Valle del Ourika, Imlil y Monte Toubkal, ruta Tres Valles bereberes y cascadas de Ouzoud.",
        breadcrumbName: "Excursiones Alto Atlas",
        eyebrow: "Alto Atlas · Imlil y Ourika",
        title: "Escapadas al Alto Atlas y Cascadas desde Marrakech",
        subtitle:
          "Cumbres nevadas, verdes valles de nogales, té bereber y espectaculares saltos de agua a menos de 90 minutos de Marrakech.",
        badge: "Guías de Montaña Oficiales · Recogida en Riad",
        editorialHeading: "Aire puro alpino a un paso del calor de Marrakech",
        editorialParagraphs: [
          "Dejar atrás el bullicio de la ciudad lleva apenas una hora ascendiendo hacia ríos cristalinos, nogales centenarios y poblados bereberes del Alto Atlas.",
          "Puedes optar por el fresco valle del Ourika, el pueblo alpinista de Imlil a los pies del Monte Toubkal (4.167 m), el circuito panorámico de Tres Valles o las cascadas de Ouzoud de 110 metros, siempre con chófer privado y ritmo libre.",
        ],
        highlightsHeading: "Ventajas de nuestras excursiones por el Atlas",
        highlights: [
          "Recogida puntual en tu hotel o riad de Marrakech",
          "Guías de montaña acreditados originarios de los valles bereberes",
          "Paso adaptable para familias con niños o senderistas exigentes",
          "Almuerzos tradicionales bereberes junto al río o en azoteas locales",
        ],
        faqs: [
          {
            question: "¿Qué excursión al Atlas es mejor para familias con niños?",
            answer:
              "El Valle del Ourika, las Cascadas de Ouzoud con monos salvajes y la ruta Tres Valles ofrecen caminatas sencillas muy entretenidas.",
          },
          {
            question: "¿A qué distancia están Ourika e Imlil de Marrakech?",
            answer:
              "Ourika se encuentra a unos 60 minutos y el valle de Imlil a 75–90 minutos por carretera panorámica.",
          },
          {
            question: "¿Hace falta calzado técnico de montaña?",
            answer:
              "Zapatillas cómodas con buena suela bastan para valles y miradores; botas de montaña solo si haces ascensión al Toubkal.",
          },
        ],
      },
      AR: {
        seoTitle: "رحلات جبال الأطلس والشلالات من مراكش — Extra Smile Travel",
        seoDescription:
          "رحلات خاصة إلى جبال الأطلس الكبير من مراكش: وادي أوريكا، قرية إمليل وجبل توبقال، جولة الوديان الثلاثة وشلالات أوزود بارتفاع 110م.",
        breadcrumbName: "رحلات جبال الأطلس",
        eyebrow: "الأطلس الكبير · إمليل وأوريكا",
        title: "رحلات جبال الأطلس والشلالات من مراكش",
        subtitle:
          "قمم ثلجية، وديان خضراء، شاي بالنعناع في البيوت الأمازيغية وشلالات ساحرة على بعد ساعة فقط من مراكش.",
        badge: "مرشدون جبليون معتمدون · استقبال من الرياض",
        editorialHeading: "هواء الجبال النقي على بعد أقل من 90 دقيقة من مراكش",
        editorialParagraphs: [
          "في أقل من ساعة من مغادرة مراكش، تستبدل أجواء المدينة بخرير المياه وبساتين الجوز والقرى الأمازيغية المتدرجة على سفوح الأطلس الكبير.",
          "يمكنك اختيار شلالات وادي أوريكا المنعشة، أو المشي في قرية إمليل عند بوابة قمة توبقال (4,167م)، أو جولة الوديان الثلاثة وهضبة كيك، أو شلالات أوزود الشاهقة برفقة خاصة بالكامل.",
        ],
        highlightsHeading: "مميزات جولات الأطلس الخاصة معنا",
        highlights: [
          "استقبال صباحي مباشر من فندقك أو رياضك في مراكش",
          "مرشدون جبليون مرخصون من أبناء القرى الأمازيغية",
          "وتيرة مرنة تناسب العائلات والأطفال ومحبي المشي الجبلي",
          "وجبات طاجين أمازيغية طازجة على ضفاف النهر أو الشرفات الجبلية",
        ],
        faqs: [
          {
            question: "ما أفضل رحلة إلى جبال الأطلس للعائلات والأطفال؟",
            answer:
              "وادي أوريكا وشلالات أوزود وجولة الوديان الثلاثة مثالية للعائلات لما توفره من مسارات سهلة ومناظر جميلة.",
          },
          {
            question: "كم تبعد إمليل وأوريكا عن مراكش؟",
            answer:
              "يبعد وادي أوريكا حوالي 60 دقيقة، بينما تقع إمليل على مسافة 75 إلى 90 دقيقة عبر طرق جبلية خلابة.",
          },
          {
            question: "هل أحتاج إلى أحذية تسلق متخصصة لرحلة يوم واحد؟",
            answer:
              "الأحذية الرياضية المريحة تكفي تماماً للوديان والشلالات، بينما يُنصح بأحذية المشي الجبلي فقط لصعود قمة توبقال.",
          },
        ],
      },
    },
  },
  "marrakech-airport-transfers": {
    id: "marrakech-airport-transfers",
    path: "/marrakech-airport-transfers",
    heroImage:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=1400&auto=format&fit=crop",
    tourSlugs: [
      "marrakech-airport-transfer",
      "intercity-private-transfer",
      "vip-mercedes-vclass-transfer",
    ],
    locales: {
      EN: {
        seoTitle: "Marrakech Airport (RAK) Private Transfers & Chauffeur Service — Extra Smile Travel",
        seoDescription:
          "Fixed-price private transfers from Marrakech Menara Airport (RAK) to Riads, Hotels, Palmeraie, Agadir, Casablanca & Essaouira. Live flight tracking & 45m free wait.",
        breadcrumbName: "Marrakech Airport Transfers",
        eyebrow: "RAK Airport · Intercity · VIP",
        title: "Marrakech Airport & Intercity Private Transfers",
        subtitle:
          "Meet & greet inside RAK arrivals, live flight tracking, 45 min free waiting, and door-to-door private chauffeurs across Morocco.",
        badge: "Fixed Vehicle Rate · Zero Meter Tricks",
        editorialHeading: "Stress-free airport arrivals and city-to-city chauffeurs",
        editorialParagraphs: [
          "Arriving at Marrakech Menara Airport (RAK) should feel effortless — no haggling with terminal taxi queues or guessing directions inside historic medina alleys. Your uniformed Extra Smile chauffeur tracks your flight live and waits right outside arrivals with your name sign.",
          "Need an intercity private transfer from Marrakech to Casablanca Airport (CMN), Essaouira, Agadir, Fes, or Rabat? Choose from modern A/C vans or our executive Mercedes-Benz V-Class VIP MPV with on-board Wi-Fi and luggage concierge.",
        ],
        highlightsHeading: "Every Extra Smile Transfer Guarantees",
        highlights: [
          "Fixed, honest price per private vehicle — never per seat",
          "45 minutes complimentary airport waiting time plus flight delay tracking",
          "Direct riad gate drop-off coordination with luggage assistance",
          "Licensed professional chauffeurs, child seats free on request & clean A/C fleet",
        ],
        faqs: [
          {
            question: "Can cars drop us right outside our Marrakech Medina Riad?",
            answer:
              "Yes — our driver drives to the closest accessible Medina gate/parking square to your riad and stays until riad staff or porters meet you safely.",
          },
          {
            question: "Are night arrivals at Marrakech Menara Airport covered?",
            answer:
              "Yes, our private airport transfer dispatch operates 24/7 including late-night and early-morning flights.",
          },
          {
            question: "How far ahead should we book a RAK airport pickup or intercity ride?",
            answer:
              "You can book months ahead or even same-day via WhatsApp — just send your flight number and hotel name.",
          },
        ],
      },
      FR: {
        seoTitle: "Transfert Privé Aéroport Marrakech (RAK) & Chauffeur Inter-Villes — Extra Smile Travel",
        seoDescription:
          "Transfert privé à prix fixe depuis l'aéroport Marrakech-Ménara (RAK) vers Riads, Hôtels, Casablanca, Essaouira, Agadir et Fès. Suivi de vol et 45 min d'attente.",
        breadcrumbName: "Transferts Aéroport Marrakech",
        eyebrow: "Aéroport RAK · Inter-Villes · VIP",
        title: "Transferts Privés Aéroport Marrakech & Inter-Villes",
        subtitle:
          "Accueil avec pancarte nominative à la sortie des bagages, suivi de vol en direct, 45 min d'attente offertes et chauffeurs privés partout au Maroc.",
        badge: "Tarif Fixe par Véhicule · Zéro Surprise",
        editorialHeading: "Une arrivée sereine sans négociation à l'aéroport de Marrakech",
        editorialParagraphs: [
          "À votre arrivée à l'aéroport Marrakech-Ménara (RAK), évitez l'attente et les négociations : votre chauffeur Extra Smile suit l'horaire réel de votre vol et vous accueille avec une pancarte nominative dès la sortie du terminal.",
          "Besoin d'un transfert privé longue distance entre Marrakech et Casablanca (CMN), Essaouira, Agadir, Rabat ou Fès ? Voyagez à bord de nos vans récents climatisés ou en Mercedes Classe V VIP avec Wi-Fi à bord.",
        ],
        highlightsHeading: "Nos garanties sur chaque transfert privé",
        highlights: [
          "Tarif fixe transparent par véhicule (jamais facturé par passager)",
          "45 minutes d'attente offertes en cas de retard aérien",
          "Coordination au plus près de votre riad avec aide aux bagages",
          "Service 24h/24, 7j/7 et sièges auto enfants offerts sur simple demande",
        ],
        faqs: [
          {
            question: "Comment rejoindre mon riad situé dans les ruelles piétonnes ?",
            answer:
              "Votre chauffeur vous dépose à la porte ou place carrossable la plus proche de votre riad et contacte l'établissement pour vous accueillir avec vos bagages.",
          },
          {
            question: "Assurez-vous les arrivées de nuit à l'aéroport RAK ?",
            answer:
              "Oui, nos chauffeurs opèrent 24h/24 et 7j/7 quel que soit l'horaire d'atterrissage de votre avion.",
          },
          {
            question: "Comment réserver mon transfert aéroport ?",
            answer:
              "Il suffit d'indiquer votre numéro de vol et le nom de votre riad ou hôtel lors de la demande.",
          },
        ],
      },
      ES: {
        seoTitle: "Traslado Privado Aeropuerto Marrakech (RAK) y Ciudades — Extra Smile Travel",
        seoDescription:
          "Traslados privados a precio fijo desde el aeropuerto Marrakech-Menara (RAK) a Riads, Hoteles, Casablanca, Essaouira, Agadir y Fez. Seguimiento de vuelo incluido.",
        breadcrumbName: "Traslados Aeropuerto Marrakech",
        eyebrow: "Aeropuerto RAK · Ciudades · VIP",
        title: "Traslados Privados Aeropuerto Marrakech y Ciudades",
        subtitle:
          "Bienvenida con cartel en llegadas, seguimiento de vuelo, 45 minutos de espera gratis y chófer privado puerta a puerta en todo Marruecos.",
        badge: "Tarifa Fija por Vehículo · Sin Regateos",
        editorialHeading: "Llegadas cómodas sin colas en el aeropuerto de Marrakech",
        editorialParagraphs: [
          "Aterrizar en Marrakech-Menara (RAK) sin esperas ni regateos: tu chófer profesional sigue tu vuelo en tiempo real y te espera fuera de recogida de equipajes con un cartel a tu nombre.",
          "¿Necesitas viajar cómodamente entre Marrakech y Casablanca (CMN), Essaouira, Agadir, Rabat o Fez? Reserva nuestras furgonetas climatizadas o nuestra Mercedes Clase V VIP con Wi-Fi.",
        ],
        highlightsHeading: "Ventajas de nuestros traslados privados",
        highlights: [
          "Tarifa fija transparente por vehículo completo, nunca compartido",
          "45 minutos de espera gratuita incluidos ante retrasos aéreos",
          "Coordinación directa hasta la puerta accesible más cercana a tu riad",
          "Operamos 24/7 con sillas infantiles gratuitas bajo solicitud",
        ],
        faqs: [
          {
            question: "¿El coche nos deja en la puerta de nuestro riad en la medina?",
            answer:
              "Te acercamos al acceso vehicular más próximo a tu riad y avisamos al personal del riad para acompañarte con tus maletas.",
          },
          {
            question: "¿Cubrís vuelos de madrugada o medianoche?",
            answer:
              "Sí, nuestro servicio de traslados en RAK y ciudades opera las 24 horas los 365 días del año.",
          },
          {
            question: "¿Cómo reservo el traslado desde el aeropuerto?",
            answer:
              "Indícanos tu número de vuelo, hora estimada y nombre de hotel o riad.",
          },
        ],
      },
      AR: {
        seoTitle: "توصيل خاص من مطار مراكش المنارة (RAK) وبين المدن — Extra Smile Travel",
        seoDescription:
          "توصيل خاص بسعر ثابت من مطار مراكش المنارة إلى الفنادق والرياضات والدار البيضاء والصويرة وأكادير وفاس، مع تتبع فوري للرحلة و45 دقيقة انتظار مجاني.",
        breadcrumbName: "توصيل مطار مراكش",
        eyebrow: "مطار مراكش · بين المدن · VIP",
        title: "توصيل خاص من مطار مراكش وبين المدن المغربية",
        subtitle:
          "استقبال بالاسم داخل صالة الوصول، متابعة دقيقة لحركة الطيران، 45 دقيقة انتظار مجاني وسائق خاص في جميع أنحاء المغرب.",
        badge: "سعر ثابت للسيارة · بدون أي رسوم خفية",
        editorialHeading: "وصول مريح وموثوق إلى مطار مراكش وتنقل سلس بين المدن",
        editorialParagraphs: [
          "لا داعي للمفاوضة أو الانتظار عند خروجك من مطار مراكش المنارة (RAK): يتابع سائقك موعد هبوط رحلتك لحظياً وينتظرك في قاعة الوصول حاملاً لافتة باسمك.",
          "كما نوفر نقلاً خاصاً من الباب إلى الباب بين مراكش ومطار الدار البيضاء والصويرة وأكادير والرباط وفاس بسيارات حديثة أو مرسيدس V-Class VIP مع واي فاي.",
        ],
        highlightsHeading: "مزايا خدمة التوصيل الخاص معنا",
        highlights: [
          "سعر ثابت وواضح للسيارة الخاصة بالكامل وليس للشخص الواحد",
          "45 دقيقة انتظار مجاني في المطار عند تأخر الرحلات",
          "تنسيق مباشر للوصول إلى أقرب نقطة من رياضك مع حمل الأمتعة",
          "خدمة متوفرة 24/7 ومقاعد أطفال مجانية عند الطلب",
        ],
        faqs: [
          {
            question: "هل تصل السيارة مباشرة إلى الرياض داخل المدينة العتيقة؟",
            answer:
              "يوصلُك السائق إلى أقرب بوابة أو ساحة تصلها السيارات بجانب رياضك وينسق مع موظفي الرياض لاستقبالك وحمل الحقائب.",
          },
          {
            question: "هل الخدمة متوفرة للرحلات الليلية أو الفجر؟",
            answer:
              "نعم، خدمة الاستقبال من مطار مراكش والتوصيل بين المدن تعمل على مدار 24 ساعة طوال أيام الأسبوع.",
          },
          {
            question: "ما المعلومات المطلوبة لحجز توصيل المطار؟",
            answer:
              "يكفي إرسال رقم رحلتك الجوية وموعد الهبوط واسم الفندق أو الرياض.",
          },
        ],
      },
    },
  },
};
