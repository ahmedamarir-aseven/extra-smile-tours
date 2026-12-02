import type { LanguageCode } from "@/services/translations";

export const TRIPADVISOR_MAIN_URL =
  "https://www.tripadvisor.com/Attraction_Review-g293734-d18724906-Reviews-Extra_Smile_Tours-Marrakech_Marrakech_Safi.html";

export const TRIPADVISOR_WRITE_REVIEW_URL =
  "https://www.tripadvisor.com/UserReviewEdit-g293734-d18724906-Extra_Smile_Tours-Marrakech_Marrakech_Safi.html";

export const TRIPADVISOR_SUMMARY = {
  score: "4.9",
  totalReviews: 510,
  recommendedPct: 97,
  rankNumber: 89,
  totalActivities: 6364,
  breakdown: [
    { key: "excellent" as const, count: 471 },
    { key: "good" as const, count: 27 },
    { key: "average" as const, count: 8 },
    { key: "poor" as const, count: 2 },
    { key: "terrible" as const, count: 2 },
  ],
  subRatings: [
    { key: "guide" as const, score: "5.0" },
    { key: "value" as const, score: "4.9" },
    { key: "pickup" as const, score: "4.9" },
  ],
};

export type ReviewTopic = "atlas" | "agafay" | "family";
export type TripTypeKey = "family" | "couples" | "friends";

export interface LocalizedReviewText {
  title: string;
  body: string;
  experienceName: string;
  dateLabel: string;
  originalNote?: string;
}

export interface VerifiedTripAdvisorReview {
  id: string;
  author: string;
  authorInitial: string;
  authorLocation?: string;
  contributions?: number;
  rating: 5;
  topics: ReviewTopic[];
  tripType?: TripTypeKey;
  guidesMentioned: string[];
  originalLanguage: "EN" | "FR";
  reviewUrl: string;
  photos?: string[];
  locales: Record<LanguageCode, LocalizedReviewText>;
}

/**
 * Authentic, verbatim traveler reviews extracted directly from Extra Smile Tours'
 * official TripAdvisor listing (d18724906) and top-booked excursions (d27900503 / d18910134).
 */
export const verifiedTripAdvisorReviews: VerifiedTripAdvisorReview[] = [
  {
    id: "ta-vladcornea-2023",
    author: "vladcornea",
    authorInitial: "V",
    rating: 5,
    topics: ["atlas", "agafay"],
    guidesMentioned: ["Omar Imzilen"],
    originalLanguage: "EN",
    reviewUrl: TRIPADVISOR_MAIN_URL,
    locales: {
      EN: {
        title: "Amazing experience",
        body: "We had a great day using these guys for exploring the Atlas mountains and a few villages along, finished in the desert near Agafay with a camel ride followed by a delicious tea in a beautiful olives garden. Everything went perfect, pick up was on time, driving was safe and not rushed, our guide Omar Imzilen was very helpful and funny as well, he gave us a complete guide on Moroccan history and the Berbers' way of life. Oh, not to mention that the food with his family which was included in the price was delicious — couscous and tagine were the best we had in Marrakech so far, with home-grown organic vegetables and chicken. We had a perfect start on our holiday thanks to Extra Smile Tours, I highly recommend this company!",
        experienceName: "Atlas Mountains, Berber Villages & Agafay Desert Camel Ride",
        dateLabel: "Written March 13, 2023",
      },
      FR: {
        title: "Expérience incroyable",
        body: "Nous avons passé une journée formidable avec cette équipe pour explorer les montagnes de l'Atlas et plusieurs villages, puis terminé dans le désert d'Agafay par une balade à dos de chameau suivie d'un délicieux thé dans une belle oliveraie. Tout était parfait : prise en charge à l'heure, conduite sûre sans jamais nous presser. Notre guide Omar Imzilen était très serviable et drôle, partageant l'histoire du Maroc et le mode de vie berbère. Sans oublier le repas inclus chez sa famille : le couscous et le tajine étaient les meilleurs de notre séjour à Marrakech.",
        experienceName: "Montagnes de l'Atlas, Villages Berbères & Désert d'Agafay",
        dateLabel: "Avis rédigé le 13 mars 2023",
        originalNote: "Original en anglais sur Tripadvisor",
      },
      ES: {
        title: "Experiencia increíble",
        body: "Pasamos un día fantástico explorando las montañas del Atlas y varios pueblos bereberes, terminando cerca del desierto de Agafay con un paseo en camello y un té delicioso en un olivar. Todo salió perfecto: recogida puntual, conducción segura y sin prisas. Nuestro guía Omar Imzilen nos explicó con humor toda la historia de Marruecos y la vida bereber. El cuscús y tajín caseros incluidos en casa de su familia fueron los mejores de todo nuestro viaje.",
        experienceName: "Montañas del Atlas, Aldeas Bereberes y Desierto de Agafay",
        dateLabel: "Escrita el 13 de marzo de 2023",
        originalNote: "Original en inglés en Tripadvisor",
      },
      AR: {
        title: "تجربة رائعة بكل المقاييس",
        body: "قضينا يوماً مذهلاً لاستكشاف جبال الأطلس والقرى الأمازيغية، ثم اختتمنا الرحلة في صحراء أكفاي بركوب الجمال وشرب الشاي المغربي وسط بستان زيتون جميل. كل شيء كان مثالياً: الالتزام بالموعد، والقيادة الآمنة، ومرشدنا عمر إمزيلن الذي أمتعنا بمعلوماته الغنية عن تاريخ المغرب وثقافة الأمازيغ. أما وجبة الغداء مع عائلته من الكسكس والطاجين فكانت الألذ طوال رحلتنا في مراكش.",
        experienceName: "جبال الأطلس والقرى الأمازيغية وركوب الجمال بأكفاي",
        dateLabel: "كُتب في 13 مارس 2023",
        originalNote: "النص الأصلي بالإنجليزية على Tripadvisor",
      },
    },
  },
  {
    id: "ta-cleaddie-2023",
    author: "Cleaddie",
    authorInitial: "C",
    rating: 5,
    topics: ["atlas", "agafay", "family"],
    tripType: "family",
    guidesMentioned: ["Ibrahim"],
    originalLanguage: "EN",
    reviewUrl: TRIPADVISOR_MAIN_URL,
    locales: {
      EN: {
        title: "Excellent day trip to ride camels, see the Atlas Mountains and probably the best Moroccan meal you'll have!",
        body: "Overall, our experience with Ibrahim was excellent and a really great value! We ended up doing the camel ride earlier in the day, since it was the hottest day on record in a while. Perhaps the biggest highlight of the tour was the traditional Moroccan feast we had at Ibrahim's home in Imlil up near the Atlas Mountains. After the meal, we hiked off the food up the mountain to see the waterfall. We were dropped off near our hotel at the end of the day. We were with our college-bound twins and we all agree that it was one of the best day trips we took across our entire trip across Morocco, Spain and Portugal. Highly recommend!",
        experienceName: "Atlas Mountains, Imlil Valley & Agafay Camel Ride",
        dateLabel: "Written July 16, 2023",
      },
      FR: {
        title: "Excursion exceptionnelle : chameaux, Haut Atlas et probablement le meilleur repas marocain du séjour !",
        body: "Notre expérience avec Ibrahim a été excellente et d'un rapport qualité-prix remarquable. Nous avons adapté l'horaire de la balade à dos de chameau pour éviter la chaleur, puis le grand moment de la journée a été le festin marocain traditionnel chez Ibrahim à Imlil dans l'Atlas, suivi d'une belle randonnée jusqu'à la cascade. Nos jumeaux sont unanimes : c'est l'une des meilleures excursions de tout notre voyage entre le Maroc, l'Espagne et le Portugal.",
        experienceName: "Haut Atlas, Vallée d'Imlil & Balade à Chameau",
        dateLabel: "Avis rédigé le 16 juillet 2023",
        originalNote: "Original en anglais sur Tripadvisor",
      },
      ES: {
        title: "Excelente excursión en camello, Alto Atlas y probablemente la mejor comida marroquí que probarás",
        body: "Nuestra experiencia con Ibrahim fue excelente y de gran valor. Adaptamos el paseo en camello por el calor y el gran momento del día fue el festín tradicional marroquí en casa de Ibrahim en Imlil, en pleno Alto Atlas, seguido de una caminata hasta la cascada. Viajamos con nuestros mellizos y todos coincidimos en que fue una de las mejores excursiones de todo nuestro recorrido por Marruecos, España y Portugal.",
        experienceName: "Alto Atlas, Valle de Imlil y Paseo en Camello",
        dateLabel: "Escrita el 16 de julio de 2023",
        originalNote: "Original en inglés en Tripadvisor",
      },
      AR: {
        title: "رحلة رائعة لركوب الجمال وجبال الأطلس وأشهى وجبة مغربية",
        body: "كانت تجربتنا مع المرشد إبراهيم ممتازة وقيمة حقيقية مقابل السعر. قمنا بتقديم جولة الجمال مبكراً لتفادي حرارة منتصف اليوم، وكان أبرز ما في الرحلة الوليمة المغربية التقليدية في منزل عائلة إبراهيم بإمليل في جبال الأطلس، تلاها مسير نحو الشلال. أجمعنا نحن وأبناؤنا التوأم أنها من أجمل الرحلات اليومية خلال عطلتنا عبر المغرب وإسبانيا والبرتغال.",
        experienceName: "جبال الأطلس وإمليل وركوب الجمال",
        dateLabel: "كُتب في 16 يوليو 2023",
        originalNote: "النص الأصلي بالإنجليزية على Tripadvisor",
      },
    },
  },
  {
    id: "ta-r1085814418",
    author: "Amy A",
    authorInitial: "A",
    authorLocation: "Bath, United Kingdom",
    contributions: 8,
    rating: 5,
    topics: ["atlas", "family"],
    tripType: "family",
    guidesMentioned: ["Badhr", "Aziz"],
    originalLanguage: "EN",
    reviewUrl:
      "https://www.tripadvisor.com/ShowUserReviews-g293734-d27900503-r1085814418-Marrakesh_Atlas_Mountains_Ourika_Valley_Waterfalls_and_Lunch-Marrakech_Marrake.html",
    locales: {
      EN: {
        title: "Great Waterfall Hike and Lunch!",
        body: "I came with my boyfriend and his family, and we had a great trip! Our driver was Badhr and he was very welcoming and told us a lot about the area as we were driving through! We had the opportunity to stop and learn about how Argan oil is made and try out some of the products. Our guide for the hike was Aziz and he was great at making sure everyone was okay and enjoying the trip! We were with a great small group of people who were very friendly! It took around 1 hour 30 to complete the hike, with plenty of opportunities to take photos. Very good value for money for a lovely experience in Marrakech. Would definitely recommend this if you're in the area!",
        experienceName: "Marrakesh Atlas Mountains, Ourika Valley, Waterfalls and Lunch",
        dateLabel: "Visited Nov 2026 • Written Nov 17, 2026",
      },
      FR: {
        title: "Superbe randonnée aux cascades et déjeuner délicieux !",
        body: "Nous sommes venus en famille et avons passé une merveilleuse journée ! Notre chauffeur Badhr était très accueillant et nous a expliqué plein de choses sur la région pendant le trajet. Nous avons visité une coopérative d'huile d'argan puis notre guide Aziz a encadré la randonnée de 1h30 avec beaucoup d'attention envers chacun dans notre petit groupe. Excellent rapport qualité-prix, je recommande vivement !",
        experienceName: "Montagnes de l'Atlas, Vallée de l'Ourika, Cascades et Déjeuner",
        dateLabel: "Visité en nov. 2026 • Écrit le 17 nov. 2026",
        originalNote: "Original en anglais sur Tripadvisor",
      },
      ES: {
        title: "¡Gran caminata a las cascadas y excelente almuerzo!",
        body: "Vine con mi pareja y su familia y fue una excursión estupenda. Nuestro conductor Badhr nos dio mucha información sobre la región durante el trayecto, paramos en una cooperativa de aceite de argán y nuestro guía Aziz estuvo muy pendiente de todo nuestro grupo pequeño durante la ruta de 1h30 hasta las cascadas de Ourika. Muy buena relación calidad-precio.",
        experienceName: "Montañas del Atlas, Valle de Ourika, Cascadas y Almuerzo",
        dateLabel: "Visitado nov 2026 • Escrita el 17 nov 2026",
        originalNote: "Original en inglés en Tripadvisor",
      },
      AR: {
        title: "مسير رائع للشلالات ووجبة غداء لذيذة!",
        body: "قمت بالرحلة برفقة العائلة وكانت رائعة! سائقنا بدر كان مضيافاً وشاركنا الكثير عن المنطقة خلال الطريق، كما توقفنا للتعرف على صناعة زيت الأركان. مرشدنا عزيز خلال مسير الشلالات الذي استغرق ساعة ونصف حرص على راحة جميع أفراد مجموعتنا الصغيرة. قيمة ممتازة وأنصح بها بشدة.",
        experienceName: "جبال الأطلس ووادي أوريكا والشلالات مع الغداء",
        dateLabel: "تاريخ الزيارة: نوفمبر 2026",
        originalNote: "النص الأصلي بالإنجليزية على Tripadvisor",
      },
    },
  },
  {
    id: "ta-r1085968620",
    author: "Marc G",
    authorInitial: "M",
    contributions: 1,
    rating: 5,
    topics: ["atlas", "family"],
    tripType: "family",
    guidesMentioned: ["Yassin Amelndem", "Said"],
    originalLanguage: "FR",
    reviewUrl:
      "https://www.tripadvisor.com/ShowUserReviews-g293734-d27900503-r1085968620-Marrakesh_Atlas_Mountains_Ourika_Valley_Waterfalls_and_Lunch-Marrakech_Marrake.html",
    locales: {
      EN: {
        title: "A magnificent experience in the Ourika Valley!",
        body: "We had an exceptional day discovering the Atlas Mountains and the magnificent waterfalls of the Ourika Valley. A big thank you to Yassin Amelndem and the guide Said for their warm welcome, their kindness, their professionalism and their explanations throughout the excursion. Everything was perfectly organized: the landscapes were magnificent, the atmosphere very pleasant, and the lunch delicious. We particularly appreciated their availability and their attention. We highly recommend this activity to all those who wish to discover the beauty of Morocco in a friendly and authentic atmosphere. Thanks again to Yassin and Said for this wonderful day! We will keep very beautiful memories of this experience.",
        experienceName: "Marrakesh Atlas Mountains, Ourika Valley, Waterfalls and Lunch",
        dateLabel: "Visited Nov 2026 • Written Nov 18, 2026",
        originalNote: "Translated from French on Tripadvisor",
      },
      FR: {
        title: "Une expérience magnifique dans la vallée de l'Ourika !",
        body: "Nous avons passé une journée exceptionnelle à découvrir les montagnes de l'Atlas et les magnifiques cascades de la vallée de l'Ourika. Un grand merci à Yassin Amelndem et au guide Said pour leur accueil chaleureux, leur gentillesse, leur professionnalisme et leurs explications tout au long de l'excursion. Tout était parfaitement organisé : paysages superbes, ambiance très agréable et déjeuner délicieux. Nous recommandons vivement cette activité pour découvrir le Maroc de façon conviviale et authentique.",
        experienceName: "Montagnes de l'Atlas, Vallée de l'Ourika, Cascades et Déjeuner",
        dateLabel: "Visité en nov. 2026 • Écrit le 18 nov. 2026",
      },
      ES: {
        title: "¡Una experiencia magnífica en el Valle de Ourika!",
        body: "Pasamos un día excepcional descubriendo el Atlas y las cascadas del Valle de Ourika. Muchas gracias a Yassin Amelndem y al guía Said por su cálida bienvenida, amabilidad, profesionalismo y explicaciones durante toda la excursión. Paisajes increíbles, ambiente muy agradable y un almuerzo delicioso.",
        experienceName: "Montañas del Atlas, Valle de Ourika, Cascadas y Almuerzo",
        dateLabel: "Visitado nov 2026 • Escrita el 18 nov 2026",
        originalNote: "Traducido del francés en Tripadvisor",
      },
      AR: {
        title: "تجربة رائعة في وادي أوريكا!",
        body: "قضينا يوماً استثنائياً في استكشاف جبال الأطلس وشلالات وادي أوريكا الخلابة. كل الشكر لياسين والمرشد سعيد على حفاوة الاستقبال ولطفهم واحترافيتهم وشروحاتهم القيمة طوال الجولة. التنظيم كان مثالياً، المناظر مدهشة والغداء شهي جداً.",
        experienceName: "جبال الأطلس ووادي أوريكا والشلالات مع الغداء",
        dateLabel: "تاريخ الزيارة: نوفمبر 2026",
        originalNote: "مترجم عن الفرنسية على Tripadvisor",
      },
    },
  },
  {
    id: "ta-r1086882412",
    author: "Stephane_PANIER",
    authorInitial: "S",
    authorLocation: "Arras, France",
    contributions: 10,
    rating: 5,
    topics: ["atlas", "family"],
    tripType: "family",
    guidesMentioned: ["Nour", "Samir"],
    originalLanguage: "FR",
    reviewUrl:
      "https://www.tripadvisor.com/ShowUserReviews-g293734-d27900503-r1086882412-Marrakesh_Atlas_Mountains_Ourika_Valley_Waterfalls_and_Lunch-Marrakech_Marrake.html",
    locales: {
      EN: {
        title: "Essential visit outside of Marrakech",
        body: "Superb outing to take to discover a Morocco different from that of Marrakech. The service was perfect from the pickup to the tours. Explanations in French and English. A big thank you for their kindness and availability to Nour and Samir, who accompanied my 80-year-old mother-in-law by giving her his arm all the way to the first waterfall.",
        experienceName: "Marrakesh Atlas Mountains, Ourika Valley, Waterfalls and Lunch",
        dateLabel: "Visited Nov 2026 • Written Nov 27, 2026",
        originalNote: "Translated from French on Tripadvisor",
      },
      FR: {
        title: "Visite incontournable hors de Marrakech",
        body: "Superbe sortie pour découvrir un autre Maroc que celui de Marrakech. Le service a été parfait de la prise en charge jusqu'aux visites, avec des explications en français et en anglais. Un immense merci pour leur gentillesse et leur disponibilité à Nour et Samir, qui ont accompagné ma belle-mère de 80 ans en lui donnant le bras jusqu'à la première cascade.",
        experienceName: "Montagnes de l'Atlas, Vallée de l'Ourika, Cascades et Déjeuner",
        dateLabel: "Visité en nov. 2026 • Écrit le 27 nov. 2026",
      },
      ES: {
        title: "Visita imprescindible a las afueras de Marrakech",
        body: "Magnífica salida para descubrir un Marruecos diferente al de Marrakech. Servicio impecable desde la recogida con explicaciones en francés e inglés. Muchísimas gracias a Nour y Samir por su amabilidad al acompañar del brazo a mi suegra de 80 años hasta la primera cascada.",
        experienceName: "Montañas del Atlas, Valle de Ourika, Cascadas y Almuerzo",
        dateLabel: "Visitado nov 2026 • Escrita el 27 nov 2026",
        originalNote: "Traducido del francés en Tripadvisor",
      },
      AR: {
        title: "زيارة لا غنى عنها خارج مراكش",
        body: "جولة رائعة لاكتشاف وجه مختلف للمغرب خارج مراكش. الخدمة كانت مثالية منذ الاستقبال مع شروحات بالفرنسية والإنجليزية. شكر كبير لنور وسمير على لطفهما ومساعدتهما لحماتي البالغة 80 عاماً طوال الطريق وصولاً إلى الشلال الأول.",
        experienceName: "جبال الأطلس ووادي أوريكا والشلالات مع الغداء",
        dateLabel: "تاريخ الزيارة: نوفمبر 2026",
        originalNote: "مترجم عن الفرنسية على Tripadvisor",
      },
    },
  },
  {
    id: "ta-r1086840984",
    author: "Mandy K",
    authorInitial: "M",
    contributions: 5,
    rating: 5,
    topics: ["atlas"],
    tripType: "couples",
    guidesMentioned: ["Nouk", "Samir"],
    originalLanguage: "EN",
    reviewUrl:
      "https://www.tripadvisor.com/ShowUserReviews-g293734-d27900503-r1086840984-Marrakesh_Atlas_Mountains_Ourika_Valley_Waterfalls_and_Lunch-Marrakech_Marrake.html",
    photos: [
      "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/50/2a/52/image.jpg?w=200&h=200&s=1",
      "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/50/2a/53/image.jpg?w=200&h=200&s=1",
      "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/50/2a/54/image.jpg?w=200&h=200&s=1",
      "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/50/2a/56/image.jpg?w=200&h=200&s=1",
    ],
    locales: {
      EN: {
        title: "Perfect!",
        body: "We had a great trip today! Our driver Nouk brought us to all places, and Samir was a great guide during the hike. Both explained a lot, both in French and English, which made it an unforgettable experience to us. Thank you so much for this perfect day!",
        experienceName: "Marrakesh Atlas Mountains, Ourika Valley, Waterfalls and Lunch",
        dateLabel: "Visited Nov 2026 • Written Nov 26, 2026",
      },
      FR: {
        title: "Parfait !",
        body: "Nous avons passé une superbe journée aujourd'hui ! Notre chauffeur Nouk nous a conduits sur tous les sites et Samir a été un excellent guide durant la randonnée. Tous deux ont donné beaucoup d'explications en français et en anglais, rendant cette journée inoubliable.",
        experienceName: "Montagnes de l'Atlas, Vallée de l'Ourika, Cascades et Déjeuner",
        dateLabel: "Visité en nov. 2026 • Écrit le 26 nov. 2026",
        originalNote: "Original en anglais sur Tripadvisor",
      },
      ES: {
        title: "¡Perfecto!",
        body: "¡Tuvimos una excursión fantástica hoy! Nuestro conductor Nouk nos llevó a cada parada y Samir fue un guía estupendo en la caminata. Ambos explicaron mucho tanto en francés como en inglés, haciendo el día inolvidable.",
        experienceName: "Montañas del Atlas, Valle de Ourika, Cascadas y Almuerzo",
        dateLabel: "Visitado nov 2026 • Escrita el 26 nov 2026",
        originalNote: "Original en inglés en Tripadvisor",
      },
      AR: {
        title: "يوم مثالي!",
        body: "رحلة رائعة اليوم! أوصلنا السائق نوك لجميع المحطات وكان سمير مرشداً ممتازاً خلال المسير الجبلي. كلاهما قدما شروحات وافية بالفرنسية والإنجليزية مما جعل التجربة لا تُنسى.",
        experienceName: "جبال الأطلس ووادي أوريكا والشلالات مع الغداء",
        dateLabel: "تاريخ الزيارة: نوفمبر 2026",
        originalNote: "النص الأصلي بالإنجليزية على Tripadvisor",
      },
    },
  },
  {
    id: "ta-ljs85-2026",
    author: "LJS85",
    authorInitial: "L",
    rating: 5,
    topics: ["atlas", "agafay", "family"],
    tripType: "family",
    guidesMentioned: ["Youseff"],
    originalLanguage: "EN",
    reviewUrl: TRIPADVISOR_MAIN_URL,
    locales: {
      EN: {
        title: "Atlas mountains, waterfalls, Berber village and camel ride",
        body: "We travelled as a family of 5 (kids aged 11, 9 and 6). This was one of the highlights of our holiday. The trek to the waterfalls took about 90 mins altogether, with some steep steps, but perfectly doable with children. The scenery was great and the lunch was very tasty. A great day out and very good value for money. Youseff was a great host.",
        experienceName: "Atlas Mountains, Waterfalls, Berber Village & Camel Ride",
        dateLabel: "Written April 12, 2026",
      },
      FR: {
        title: "Haut Atlas, cascades, village berbère et balade à chameau",
        body: "Nous avons voyagé en famille de 5 (enfants de 11, 9 et 6 ans). Ce fut l'un des temps forts de nos vacances. La marche vers les cascades dure environ 90 minutes, avec quelques marches raides mais tout à fait faisables avec des enfants. Superbes paysages, déjeuner savoureux et excellent rapport qualité-prix avec Youseff.",
        experienceName: "Haut Atlas, Cascades, Village Berbère & Chameau",
        dateLabel: "Avis rédigé le 12 avril 2026",
        originalNote: "Original en anglais sur Tripadvisor",
      },
      ES: {
        title: "Montañas del Atlas, cascadas, pueblo bereber y paseo en camello",
        body: "Viajamos en familia de 5 personas con niños de 11, 9 y 6 años y fue de lo mejor de nuestras vacaciones. La caminata a las cascadas dura unos 90 minutos y es perfectamente apta para niños. Paisajes preciosos, comida muy rica y gran atención de Youseff.",
        experienceName: "Atlas, Cascadas, Pueblo Bereber y Camellos",
        dateLabel: "Escrita el 12 de abril de 2026",
        originalNote: "Original en inglés en Tripadvisor",
      },
      AR: {
        title: "جبال الأطلس والشلالات والقرية الأمازيغية وركوب الجمال",
        body: "سافرنا كعائلة من 5 أفراد مع أطفال بأعمار 11 و9 و6 سنوات، وكانت من أجمل محطات عطلتنا. استغرق المسير للشلالات حوالي 90 دقيقة وهو مناسب جداً للعائلات. المناظر خلابة والغداء لذيذ، وكان يوسف مضيفاً رائعاً.",
        experienceName: "جبال الأطلس والشلالات وركوب الجمال",
        dateLabel: "كُتب في 12 أبريل 2026",
        originalNote: "النص الأصلي بالإنجليزية على Tripadvisor",
      },
    },
  },
  {
    id: "ta-r1086811520",
    author: "Lewis F",
    authorInitial: "L",
    contributions: 2,
    rating: 5,
    topics: ["atlas"],
    tripType: "friends",
    guidesMentioned: ["Yassine", "Mustpha", "Mohamed"],
    originalLanguage: "EN",
    reviewUrl:
      "https://www.tripadvisor.com/ShowUserReviews-g293734-d27900503-r1086811520-Marrakesh_Atlas_Mountains_Ourika_Valley_Waterfalls_and_Lunch-Marrakech_Marrake.html",
    locales: {
      EN: {
        title: "Fun tour with outdoor walk",
        body: "We had a really good experience on this tour. Our guide Yassine was friendly and made the tour interesting and meaningful. Mustpha and Mohamed also took us safely to our destinations. Would definitely recommend this tour if you want to explore the local areas.",
        experienceName: "Marrakesh Atlas Mountains, Ourika Valley, Waterfalls and Lunch",
        dateLabel: "Visited Nov 2026 • Written Nov 26, 2026",
      },
      FR: {
        title: "Excursion conviviale et belle marche en plein air",
        body: "Très belle expérience lors de ce circuit. Notre guide Yassine était chaleureux et a rendu la visite passionnante, tandis que Mustpha et Mohamed ont assuré un transport sûr tout au long de la journée. Nous recommandons sans hésiter pour explorer la région locale.",
        experienceName: "Montagnes de l'Atlas, Vallée de l'Ourika, Cascades et Déjeuner",
        dateLabel: "Visité en nov. 2026 • Écrit le 26 nov. 2026",
        originalNote: "Original en anglais sur Tripadvisor",
      },
      ES: {
        title: "Excursión amena con caminata al aire libre",
        body: "Tuvimos una muy buena experiencia. Nuestro guía Yassine fue muy amable e hizo la visita interesante, y Mustpha junto a Mohamed nos llevaron seguros a cada destino. Muy recomendable para conocer los alrededores.",
        experienceName: "Montañas del Atlas, Valle de Ourika, Cascadas y Almuerzo",
        dateLabel: "Visitado nov 2026 • Escrita el 26 nov 2026",
        originalNote: "Original en inglés en Tripadvisor",
      },
      AR: {
        title: "جولة ممتعة مع مسير في الطبيعة",
        body: "تجربة جميلة جداً، كان مرشدنا ياسين ودوداً وقدم شرحاً ممتعاً، كما أوصلنا مصطفى ومحمد بأمان إلى كل المحطات. أنصح بهذه الجولة لاستكشاف المنطقة.",
        experienceName: "جبال الأطلس ووادي أوريكا والشلالات مع الغداء",
        dateLabel: "تاريخ الزيارة: نوفمبر 2026",
        originalNote: "النص الأصلي بالإنجليزية على Tripadvisor",
      },
    },
  },
  {
    id: "ta-paulal-2023",
    author: "H7886SCpaulal",
    authorInitial: "P",
    rating: 5,
    topics: ["atlas", "family"],
    tripType: "family",
    guidesMentioned: ["Jamal"],
    originalLanguage: "EN",
    reviewUrl: TRIPADVISOR_MAIN_URL,
    locales: {
      EN: {
        title: "Excellent experience with Jamal",
        body: "We enjoyed a lot the tour with Jamal, our guide. It was a perfect experience, a very beautiful trip and an excellent lunch. He was so courteous with all of us. Thank you so much. Martha and Paula (mother and daughter) and friends.",
        experienceName: "Atlas Mountains & Berber Villages Day Trip",
        dateLabel: "Written June 1, 2023",
      },
      FR: {
        title: "Excellente expérience avec Jamal",
        body: "Nous avons adoré l'excursion avec notre guide Jamal : un itinéraire magnifique, un excellent déjeuner et une grande courtoisie envers tout notre groupe. Merci infiniment de la part de Martha, Paula et nos amis.",
        experienceName: "Excursion Haut Atlas & Villages Berbères",
        dateLabel: "Avis rédigé le 1er juin 2023",
        originalNote: "Original en anglais sur Tripadvisor",
      },
      ES: {
        title: "Excelente experiencia con Jamal",
        body: "Disfrutamos muchísimo la excursión con nuestro guía Jamal. Fue una experiencia perfecta, una ruta preciosa y un almuerzo excelente, siempre muy atento con todas nosotras. Gracias de parte de Martha, Paula y amigas.",
        experienceName: "Excursión Alto Atlas y Pueblos Bereberes",
        dateLabel: "Escrita el 1 de junio de 2023",
        originalNote: "Original en inglés en Tripadvisor",
      },
      AR: {
        title: "تجربة ممتازة مع المرشد جمال",
        body: "استمتعنا كثيراً بالجولة مع مرشدنا جمال، رحلة جميلة للغاية وغداء رائع وتعامل راقٍ ولطيف مع جميع أفراد مجموعتنا.",
        experienceName: "رحلة جبال الأطلس والقرى الأمازيغية",
        dateLabel: "كُتب في 1 يونيو 2023",
        originalNote: "النص الأصلي بالإنجليزية على Tripadvisor",
      },
    },
  },
  {
    id: "ta-sonjab-2026",
    author: "sonjabF2683XN",
    authorInitial: "S",
    rating: 5,
    topics: ["agafay"],
    guidesMentioned: ["Ibrahim"],
    originalLanguage: "EN",
    reviewUrl: TRIPADVISOR_MAIN_URL,
    locales: {
      EN: {
        title: "Quads, camels, dinner and show Agafay desert",
        body: "Great communication. Ibrahim was great. All very well organised. Great day and evening. Would highly recommend!",
        experienceName: "Agafay Desert Quad Biking, Camel Ride & Sunset Dinner Show",
        dateLabel: "Written March 24, 2026",
      },
      FR: {
        title: "Quads, chameaux, dîner et spectacle dans le désert d'Agafay",
        body: "Excellente communication. Ibrahim était formidable et tout était parfaitement organisé du matin jusqu'au dîner-spectacle du soir. Je recommande vivement !",
        experienceName: "Désert d'Agafay : Quad, Chameaux & Dîner-Spectacle",
        dateLabel: "Avis rédigé le 24 mars 2026",
        originalNote: "Original en anglais sur Tripadvisor",
      },
      ES: {
        title: "Quads, camellos, cena y espectáculo en el desierto de Agafay",
        body: "Comunicación excelente. Ibrahim fue genial y todo estuvo muy bien organizado durante todo el día y la cena espectáculo por la noche. ¡Totalmente recomendable!",
        experienceName: "Desierto de Agafay: Quads, Camellos y Cena Espectáculo",
        dateLabel: "Escrita el 24 de marzo de 2026",
        originalNote: "Original en inglés en Tripadvisor",
      },
      AR: {
        title: "دراجات رباعية وجمال وعشاء وعرض فني في صحراء أكفاي",
        body: "تواصل رائع وتنظيم ممتاز طوال اليوم والمساء مع إبراهيم. تجربة متكاملة في صحراء أكفاي أنصح بها بقوة.",
        experienceName: "صحراء أكفاي: كواد وجمال وعشاء مع عرض فني",
        dateLabel: "كُتب في 24 مارس 2026",
        originalNote: "النص الأصلي بالإنجليزية على Tripadvisor",
      },
    },
  },
  {
    id: "ta-r1086998197",
    author: "Try it with N",
    authorInitial: "T",
    contributions: 1,
    rating: 5,
    topics: ["atlas"],
    guidesMentioned: ["Hussain Abdul"],
    originalLanguage: "EN",
    reviewUrl:
      "https://www.tripadvisor.com/ShowUserReviews-g293734-d27900503-r1086998197-Marrakesh_Atlas_Mountains_Ourika_Valley_Waterfalls_and_Lunch-Marrakech_Marrake.html",
    locales: {
      EN: {
        title: "Highly recommend",
        body: "Amazing guide! He was very patient, and so helpful in getting us to the waterfall. Would highly recommend Hussain Abdul!",
        experienceName: "Marrakesh Atlas Mountains, Ourika Valley, Waterfalls and Lunch",
        dateLabel: "Written November 28, 2026",
      },
      FR: {
        title: "Je recommande vivement",
        body: "Guide extraordinaire ! Très patient et d'une grande aide pour nous accompagner jusqu'à la cascade. Je recommande vivement Hussain Abdul !",
        experienceName: "Montagnes de l'Atlas, Vallée de l'Ourika, Cascades et Déjeuner",
        dateLabel: "Avis rédigé le 28 novembre 2026",
        originalNote: "Original en anglais sur Tripadvisor",
      },
      ES: {
        title: "Muy recomendable",
        body: "¡Un guía increíble! Muy paciente y atento ayudándonos a subir hasta la cascada. ¡Recomiendo totalmente a Hussain Abdul!",
        experienceName: "Montañas del Atlas, Valle de Ourika, Cascadas y Almuerzo",
        dateLabel: "Escrita el 28 de noviembre de 2026",
        originalNote: "Original en inglés en Tripadvisor",
      },
      AR: {
        title: "أنصح به بشدة",
        body: "مرشد مذهل! كان صبوراً جداً ومتعاوناً في مساعدتنا للوصول إلى الشلال. أوصي بشدة بالمرشد حسين عبدول!",
        experienceName: "جبال الأطلس ووادي أوريكا والشلالات مع الغداء",
        dateLabel: "كُتب في 28 نوفمبر 2026",
        originalNote: "النص الأصلي بالإنجليزية على Tripadvisor",
      },
    },
  },
];
