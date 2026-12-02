import { tours } from "@/data/tours";
import { guidebooks } from "@/data/guidebooks";
import { seoHubs, type SeoHubId } from "@/data/seoHubs";
import type { LanguageCode } from "./translations";
import {
  buildHreflangAlternates,
  HREFLANG_MAP,
  LOCALE_CODES,
  localizePathname,
  OG_LOCALE_MAP,
  SITE_ORIGIN,
  stripLocalePrefix,
} from "./localeUrl";
import { localizeGuidebook, localizeTour } from "./tourLocalization";
import { verifiedTripAdvisorReviews } from "@/data/tripadvisorReviews";
import { CONTACT_PHONE_SCHEMA } from "@/data/contactInfo";

export const DEFAULT_SEO_IMAGE = `${SITE_ORIGIN}/og-image.jpg`;

export function toAbsoluteSeoUrl(url?: string): string {
  if (!url) return DEFAULT_SEO_IMAGE;
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  if (url.startsWith("/")) return `${SITE_ORIGIN}${url}`;
  return `${SITE_ORIGIN}/${url}`;
}

export interface RouteSeoPayload {
  title: string;
  description: string;
  robots: string;
  canonical: string;
  alternates: { hreflang: string; href: string }[];
  ogType: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogLocale: string;
  ogLocaleAlternates: string[];
  jsonLdBlocks: unknown[];
}

interface StaticRouteMeta {
  title: string;
  description: string;
  ogTitle?: string;
  ogDescription?: string;
  breadcrumbName: string;
}

const staticRouteMeta: Record<string, Record<LanguageCode, StaticRouteMeta>> = {
  "/": {
    EN: {
      title: "Extra Smile Travel — Private Morocco Tours & Sahara Journeys",
      description:
        "Private Morocco tours, Sahara desert camps, High Atlas treks & imperial city guides tailored from Marrakech since 2012. Book directly with local experts.",
      breadcrumbName: "Home",
    },
    FR: {
      title: "Extra Smile Travel — Circuits Privés au Maroc & Désert du Sahara",
      description:
        "Circuits privés sur mesure au Maroc, bivouacs de luxe dans le Sahara à Merzouga, treks dans le Haut Atlas et guides locaux à Marrakech depuis 2012.",
      breadcrumbName: "Accueil",
    },
    ES: {
      title: "Extra Smile Travel — Tours Privados en Marruecos y Desierto del Sáhara",
      description:
        "Viajes privados a medida por Marruecos, jaimas de lujo en el Sáhara de Merzouga, rutas por el Alto Atlas y ciudades imperiales desde Marrakech.",
      breadcrumbName: "Inicio",
    },
    AR: {
      title: "Extra Smile Travel — جولات خاصة في المغرب ورحلات الصحراء الكبرى",
      description:
        "رحلات سياحية خاصة ومصممة حسب الطلب في المغرب، مخيمات فاخرة بصحراء مرزوكة، تسلق الأطلس الكبير والمدن الإمبراطورية انطلاقاً من مراكش منذ 2012.",
      breadcrumbName: "الرئيسية",
    },
  },
  "/tours": {
    EN: {
      title: "Private Morocco Tours & Excursions — Extra Smile Travel",
      description:
        "Explore 65+ private Sahara desert tours, Marrakech day trips, High Atlas hikes, coastal escapes and VIP airport transfers with local Moroccan guides.",
      breadcrumbName: "Tours & Excursions",
    },
    FR: {
      title: "Circuits & Excursions Privées au Maroc — Extra Smile Travel",
      description:
        "Découvrez nos 65+ circuits privés au Maroc : Sahara Merzouga, désert d'Agafay, vallée de l'Ourika, Essaouira, villes impériales et transferts VIP.",
      breadcrumbName: "Circuits",
    },
    ES: {
      title: "Tours Privados y Excursiones en Marruecos — Extra Smile Travel",
      description:
        "Explora más de 65 tours privados por Marruecos: desierto del Sáhara Merzouga, Agafay, excursiones desde Marrakech, Alto Atlas, Essaouira y traslados.",
      breadcrumbName: "Tours",
    },
    AR: {
      title: "الجولات الخاصة والرحلات السياحية في المغرب — Extra Smile Travel",
      description:
        "اكتشف أكثر من 65 جولة خاصة في المغرب: صحراء مرزوكة، أكفاي، رحلات يوم واحد من مراكش، جبال الأطلس، الصويرة والتوصيل الخاص.",
      breadcrumbName: "الجولات",
    },
  },
  "/destinations": {
    EN: {
      title: "Morocco Destinations Guide — Extra Smile Travel",
      description:
        "Marrakech, Merzouga Sahara, Chefchaouen Blue Pearl, Fes, Essaouira, Imlil & Ait Ben Haddou. Discover when to visit each Moroccan region.",
      breadcrumbName: "Destinations",
    },
    FR: {
      title: "Destinations du Maroc : Où Partir — Extra Smile Travel",
      description:
        "Marrakech, désert de Merzouga, Chefchaouen la Perle Bleue, Fès, Essaouira, Haut Atlas & Aït Ben Haddou : le guide des régions du Maroc.",
      breadcrumbName: "Destinations",
    },
    ES: {
      title: "Destinos en Marruecos: Qué Visitar — Extra Smile Travel",
      description:
        "Marrakech, Sáhara de Merzouga, Chefchaouen la Perla Azul, Fez, Essaouira, Alto Atlas y Aït Ben Haddou: descubre cada región marroquí.",
      breadcrumbName: "Destinos",
    },
    AR: {
      title: "دليل الوجهات السياحية في المغرب — Extra Smile Travel",
      description:
        "مراكش، صحراء مرزوكة، شفشاون الجوهرة الزرقاء، فاس، الصويرة، جبال الأطلس وآيت بن حدو: دليلك لاكتشاف أجمل مدن ومناطق المغرب.",
      breadcrumbName: "الوجهات",
    },
  },
  "/build-your-trip": {
    EN: {
      title: "Build Your Custom Morocco Trip — Extra Smile Travel",
      description:
        "Design your bespoke private Morocco itinerary with instant guidance. Pick dates, riads, desert camps and pace with Marrakech specialists.",
      breadcrumbName: "Build Your Trip",
    },
    FR: {
      title: "Créer Votre Voyage Sur Mesure au Maroc — Extra Smile Travel",
      description:
        "Concevez votre circuit privé personnalisé au Maroc étape par étape : dates, riads de charme, bivouacs dans le Sahara et rythme libre.",
      breadcrumbName: "Voyage Sur Mesure",
    },
    ES: {
      title: "Diseña Tu Viaje a Medida por Marruecos — Extra Smile Travel",
      description:
        "Configura tu itinerario privado personalizado por Marruecos con asesoría experta desde Marrakech: fechas, riads, Sáhara y ritmo propio.",
      breadcrumbName: "Diseña Tu Viaje",
    },
    AR: {
      title: "صمم رحلتك الخاصة إلى المغرب حسب رغبتك — Extra Smile Travel",
      description:
        "خطط برنامج سفرك المخصص في المغرب بمساعدة خبرائنا في مراكش: اختر التواريخ، الرياضات، مخيمات الصحراء ومسارك الخاص.",
      breadcrumbName: "صمم رحلتك",
    },
  },
  "/about": {
    EN: {
      title: "About Us — Licensed Marrakech Tour Operator Since 2012",
      description:
        "Meet Extra Smile Travel: born in Marrakech, licensed across Morocco, 8,400+ happy travelers and 140+ five-star TripAdvisor reviews.",
      breadcrumbName: "About Us",
    },
    FR: {
      title: "À Propos — Agence Locale Agréée à Marrakech Depuis 2012",
      description:
        "Découvrez l'histoire d'Extra Smile Travel : agence marocaine agréée née à Marrakech, plus de 8 400 voyageurs ravis et guides certifiés.",
      breadcrumbName: "À Propos",
    },
    ES: {
      title: "Sobre Nosotros — Agencia Local en Marrakech Desde 2012",
      description:
        "Conoce Extra Smile Travel: operadores oficiales nacidos en Marrakech con más de 8.400 viajeros felices y cientos de reseñas 5 estrellas.",
      breadcrumbName: "Sobre Nosotros",
    },
    AR: {
      title: "من نحن — وكالة سياحية مرخصة في مراكش منذ 2012",
      description:
        "تعرّف على Extra Smile Travel: شركة سياحية مغربية مرخصة في مراكش بخبرة تزيد عن 12 عاماً وأكثر من 8,400 مسافر سعيد.",
      breadcrumbName: "من نحن",
    },
  },
  "/testimonials": {
    EN: {
      title: "Traveler Reviews & Stories — Extra Smile Travel",
      description:
        "Read verified 5-star stories and TripAdvisor reviews from travelers who explored Marrakech, Fes, the High Atlas and Merzouga with us.",
      breadcrumbName: "Testimonials",
    },
    FR: {
      title: "Avis Voyageurs & Témoignages — Extra Smile Travel",
      description:
        "Lisez les avis vérifiés 5 étoiles et récits de voyageurs ayant exploré Marrakech, l'Atlas et le Sahara avec nos chauffeurs-guides.",
      breadcrumbName: "Avis",
    },
    ES: {
      title: "Reseñas y Testimonios de Viajeros — Extra Smile Travel",
      description:
        "Lee reseñas verificadas de 5 estrellas y experiencias reales de viajeros en Marrakech, Fez, Alto Atlas y el desierto de Merzouga.",
      breadcrumbName: "Testimonios",
    },
    AR: {
      title: "تقييمات المسافرين وتجاربهم — Extra Smile Travel",
      description:
        "اطّلع على آراء وتقييمات 5 نجوم من مسافرين استكشفوا مراكش وفاس والأطلس الكبير وصحراء مرزوكة برفقة فريقنا.",
      breadcrumbName: "الآراء",
    },
  },
  "/blog": {
    EN: {
      title: "Morocco Travel Journal & Insider Guides — Extra Smile Travel",
      description:
        "Practical Morocco travel advice: High Atlas hiking gear, Sahara desert packing lists, souk bargaining etiquette, street food & best weather.",
      breadcrumbName: "Journal",
    },
    FR: {
      title: "Journal de Voyage & Guides Maroc — Extra Smile Travel",
      description:
        "Conseils d'initiés pour préparer votre voyage au Maroc : matériel rando Atlas, valise Sahara, négociation dans les souks, gastronomie et météo.",
      breadcrumbName: "Journal",
    },
    ES: {
      title: "Diario de Viaje y Guías de Marruecos — Extra Smile Travel",
      description:
        "Guías prácticas locales: equipo de senderismo en el Atlas, qué llevar al Sáhara, etiqueta de regateo en zocos, gastronomía y mejor clima.",
      breadcrumbName: "Diario",
    },
    AR: {
      title: "مدونة السفر وأدلة المغرب السياحية — Extra Smile Travel",
      description:
        "نصائح محلية موثوقة للسفر إلى المغرب: تجهيزات جبال الأطلس، حقيبة الصحراء، آداب التسوق في الأسواق التقليدية، الطعام المغربي والطقس.",
      breadcrumbName: "المدونة",
    },
  },
  "/contact": {
    EN: {
      title: "Contact & Private Booking Inquiry — Extra Smile Travel",
      description:
        "Message our Marrakech travel concierge via WhatsApp or email for fast custom tour quotes, private airport transfers and itinerary help.",
      breadcrumbName: "Contact",
    },
    FR: {
      title: "Contact & Demande de Devis Privé — Extra Smile Travel",
      description:
        "Contactez notre conciergerie basée à Marrakech par WhatsApp ou e-mail pour un devis rapide sur mesure et réponses sous quelques heures.",
      breadcrumbName: "Contact",
    },
    ES: {
      title: "Contacto y Presupuesto de Viaje Privado — Extra Smile Travel",
      description:
        "Contacta con nuestro equipo en Marrakech por WhatsApp o correo para solicitar presupuesto a medida y asistencia en español.",
      breadcrumbName: "Contacto",
    },
    AR: {
      title: "تواصل معنا لطلب عرض رحلة خاصة — Extra Smile Travel",
      description:
        "تواصل مع فريقنا في مراكش عبر واتساب أو البريد الإلكتروني للحصول على عرض سعر مخصص واستشارة سريعة لرحلتك في المغرب.",
      breadcrumbName: "اتصل بنا",
    },
  },
  "/privacy-policy": {
    EN: {
      title: "Privacy Policy & Cookie Settings — Extra Smile Travel",
      description:
        "How Extra Smile Travel collects, protects and handles personal booking information, consent preferences and privacy rights across Morocco.",
      breadcrumbName: "Privacy Policy",
    },
    FR: {
      title: "Politique de Confidentialité & Cookies — Extra Smile Travel",
      description:
        "Comment Extra Smile Travel protège vos données personnelles de réservation, vos choix de cookies et vos droits RGPD.",
      breadcrumbName: "Confidentialité",
    },
    ES: {
      title: "Política de Privacidad y Cookies — Extra Smile Travel",
      description:
        "Cómo Extra Smile Travel protege tus datos personales de reserva, preferencias de consentimiento y derechos de privacidad.",
      breadcrumbName: "Privacidad",
    },
    AR: {
      title: "سياسة الخصوصية وإعدادات ملفات الارتباط — Extra Smile Travel",
      description:
        "كيف تحمي Extra Smile Travel بياناتك الشخصية وتفضيلات ملفات الارتباط وحقوق الخصوصية الخاصة بحجوزاتك.",
      breadcrumbName: "سياسة الخصوصية",
    },
  },
  "/terms": {
    EN: {
      title: "Terms & Conditions — Extra Smile Travel",
      description:
        "Booking terms, transparent pricing, free 24-hour cancellation policy and private travel conditions with Extra Smile Travel Morocco.",
      breadcrumbName: "Terms & Conditions",
    },
    FR: {
      title: "Conditions Générales de Vente — Extra Smile Travel",
      description:
        "Conditions de réservation, transparence tarifaire et politique d'annulation flexible avec Extra Smile Travel Maroc.",
      breadcrumbName: "Conditions",
    },
    ES: {
      title: "Términos y Condiciones — Extra Smile Travel",
      description:
        "Condiciones de reserva, precios transparentes y política de cancelación flexible en viajes privados con Extra Smile Travel.",
      breadcrumbName: "Términos",
    },
    AR: {
      title: "الشروط والأحكام — Extra Smile Travel",
      description:
        "شروط الحجز والأسعار الشفافة وسياسة الإلغاء المرن للرحلات الخاصة مع Extra Smile Travel في المغرب.",
      breadcrumbName: "الشروط والأحكام",
    },
  },
  "/favorites": {
    EN: {
      title: "Saved Favorite Tours — Extra Smile Travel",
      description: "Review your saved Morocco tours, excursions and custom trip shortlist.",
      breadcrumbName: "Favorites",
    },
    FR: {
      title: "Circuits Favoris — Extra Smile Travel",
      description: "Retrouvez vos circuits et activités favoris au Maroc avant de réserver.",
      breadcrumbName: "Favoris",
    },
    ES: {
      title: "Tours Favoritos — Extra Smile Travel",
      description: "Revisa tus tours y excursiones guardadas en Marruecos antes de reservar.",
      breadcrumbName: "Favoritos",
    },
    AR: {
      title: "الجولات المفضلة — Extra Smile Travel",
      description: "راجع الجولات والأنشطة المحفوظة في قائمتك المفضلة قبل إرسال طلب الحجز.",
      breadcrumbName: "المفضلة",
    },
  },
};

const localizedCategoryBreadcrumbs: Record<LanguageCode, { home: string; tours: string; blog: string }> = {
  EN: { home: "Home", tours: "Tours", blog: "Journal" },
  FR: { home: "Accueil", tours: "Circuits", blog: "Journal" },
  ES: { home: "Inicio", tours: "Tours", blog: "Diario" },
  AR: { home: "الرئيسية", tours: "الجولات", blog: "المدونة" },
};

function buildOrganizationSchema(lang: LanguageCode) {
  const descriptions: Record<LanguageCode, string> = {
    EN: "Private Morocco tours, Sahara desert camps, High Atlas treks & bespoke journeys from Marrakech.",
    FR: "Circuits privés au Maroc, bivouacs de luxe au Sahara, treks dans le Haut Atlas et voyages sur mesure depuis Marrakech.",
    ES: "Tours privados por Marruecos, campamentos en el Sáhara, rutas en el Alto Atlas y viajes a medida desde Marrakech.",
    AR: "جولات خاصة في المغرب، مخيمات الصحراء، تسلق الأطلس الكبير ورحلات مصممة حسب الطلب من مراكش.",
  };

  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Extra Smile Travel",
    url: `${SITE_ORIGIN}${localizePathname("/", lang)}`,
    logo: `${SITE_ORIGIN}/favicon.png`,
    image: DEFAULT_SEO_IMAGE,
    description: descriptions[lang],
    inLanguage: HREFLANG_MAP[lang],
    telephone: CONTACT_PHONE_SCHEMA,
    email: "contact@extrasmiletravel.com",
    priceRange: "€20 - €1200",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Gueliz, Marrakech",
      addressLocality: "Marrakech",
      postalCode: "40000",
      addressCountry: "MA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 31.6347,
      longitude: -8.0085,
    },
    hasMap: "https://maps.google.com/?q=31.6347,-8.0085",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "510",
      bestRating: "5",
      worstRating: "1",
    },
    areaServed: {
      "@type": "Country",
      name: "Morocco",
    },
    sameAs: [
      "https://www.instagram.com/extrasmiletours",
      "https://www.facebook.com/extrasmiletours",
      "https://www.tiktok.com/@extrasmiletours",
      "https://www.youtube.com/@extrasmiletours",
    ],
  };
}

export function getLocalizedRouteSeo(
  pathname: string,
  lang: LanguageCode,
  isNotFound = false,
): RouteSeoPayload {
  const internalPath = stripLocalePrefix(pathname);
  const cleanInternal = internalPath === "/" ? "/" : internalPath.replace(/\/+$/, "");
  const canonicalPath = localizePathname(cleanInternal, lang);
  const canonical = `${SITE_ORIGIN}${canonicalPath}`;
  const { alternates, xDefault } = buildHreflangAlternates(cleanInternal, SITE_ORIGIN);
  const fullAlternates = [
    ...alternates.map((a) => ({ hreflang: a.hreflang, href: a.href })),
    { hreflang: "x-default", href: xDefault },
  ];
  const ogLocale = OG_LOCALE_MAP[lang];
  const ogLocaleAlternates = LOCALE_CODES.filter((c) => c !== lang).map((c) => OG_LOCALE_MAP[c]);
  const crumbs = localizedCategoryBreadcrumbs[lang];
  const homeUrl = `${SITE_ORIGIN}${localizePathname("/", lang)}`;

  if (isNotFound) {
    const nfMeta = {
      EN: {
        title: "Page Not Found — Extra Smile Travel",
        description: "The requested page could not be found on Extra Smile Travel.",
      },
      FR: {
        title: "Page Introuvable — Extra Smile Travel",
        description: "La page demandée est introuvable sur Extra Smile Travel.",
      },
      ES: {
        title: "Página No Encontrada — Extra Smile Travel",
        description: "La página solicitada no se encuentra disponible en Extra Smile Travel.",
      },
      AR: {
        title: "الصفحة غير موجودة — Extra Smile Travel",
        description: "الصفحة المطلوبة غير متوفرة حالياً على موقع Extra Smile Travel.",
      },
    }[lang];

    return {
      title: nfMeta.title,
      description: nfMeta.description,
      robots: "noindex, nofollow",
      canonical,
      alternates: [],
      ogType: "website",
      ogTitle: nfMeta.title,
      ogDescription: nfMeta.description,
      ogImage: DEFAULT_SEO_IMAGE,
      ogLocale,
      ogLocaleAlternates,
      jsonLdBlocks: [],
    };
  }

  // 1. Dynamic Tour Detail Page: /tours/$slug
  if (cleanInternal.startsWith("/tours/")) {
    const slug = cleanInternal.slice("/tours/".length);
    const rawTour = tours.find((t) => t.slug === slug);
    if (rawTour) {
      const tour = localizeTour(rawTour, lang);
      const imageUrl = toAbsoluteSeoUrl(rawTour.image);
      const numericPrice = parseFloat((rawTour.from || "35").replace(/[^\d.]/g, "")) || 35;
      const tourTitle = `${tour.name} — Extra Smile Travel`;
      const tourDesc = tour.blurb || tour.oneLiner || staticRouteMeta["/"][lang].description;

      const jsonLdBlocks: unknown[] = [
        {
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: tour.name,
          description: tourDesc,
          touristType: ["Couples", "Families", "Solo travelers", "Small private groups"],
          image: imageUrl,
          inLanguage: HREFLANG_MAP[lang],
          url: canonical,
          provider: {
            "@type": "TravelAgency",
            name: "Extra Smile Travel",
            url: SITE_ORIGIN,
            telephone: CONTACT_PHONE_SCHEMA,
          },
          offers: {
            "@type": "Offer",
            priceCurrency: "EUR",
            price: numericPrice,
            priceValidUntil: `${new Date().getFullYear() + 1}-12-31`,
            availability: "https://schema.org/InStock",
            url: canonical,
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "510",
            bestRating: "5",
            worstRating: "1",
          },
          itinerary: (tour.itinerary || []).map((step, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: step.activity,
            description: step.description,
          })),
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: crumbs.home, item: homeUrl },
            {
              "@type": "ListItem",
              position: 2,
              name: crumbs.tours,
              item: `${SITE_ORIGIN}${localizePathname("/tours", lang)}`,
            },
            { "@type": "ListItem", position: 3, name: tour.name, item: canonical },
          ],
        },
      ];

      if (tour.faqs && tour.faqs.length > 0) {
        jsonLdBlocks.push({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: HREFLANG_MAP[lang],
          mainEntity: tour.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        });
      }

      return {
        title: tourTitle,
        description: tourDesc,
        robots: "index, follow",
        canonical,
        alternates: fullAlternates,
        ogType: "product",
        ogTitle: tour.name,
        ogDescription: tour.oneLiner || tourDesc,
        ogImage: imageUrl,
        ogLocale,
        ogLocaleAlternates,
        jsonLdBlocks,
      };
    }
  }

  // 2. Dynamic Blog / Guidebook Article Page: /blog/$slug
  if (cleanInternal.startsWith("/blog/")) {
    const slug = cleanInternal.slice("/blog/".length);
    const rawArticle = guidebooks.find((g) => g.slug === slug);
    if (rawArticle) {
      const article = localizeGuidebook(rawArticle, lang);
      const imageUrl = toAbsoluteSeoUrl(rawArticle.image);
      const articleTitle = `${article.title} — Extra Smile Travel`;

      const jsonLdBlocks: unknown[] = [
        {
          "@context": "https://schema.org",
          "@type": "Article",
          headline: article.title,
          description: article.summary,
          image: imageUrl,
          articleSection: article.category,
          inLanguage: HREFLANG_MAP[lang],
          mainEntityOfPage: canonical,
          author: {
            "@type": "Organization",
            name: "Extra Smile Travel",
            url: SITE_ORIGIN,
          },
          publisher: {
            "@type": "Organization",
            name: "Extra Smile Travel",
            logo: {
              "@type": "ImageObject",
              url: `${SITE_ORIGIN}/favicon.png`,
            },
          },
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: crumbs.home, item: homeUrl },
            {
              "@type": "ListItem",
              position: 2,
              name: crumbs.blog,
              item: `${SITE_ORIGIN}${localizePathname("/blog", lang)}`,
            },
            { "@type": "ListItem", position: 3, name: article.title, item: canonical },
          ],
        },
      ];

      return {
        title: articleTitle,
        description: article.summary,
        robots: "index, follow",
        canonical,
        alternates: fullAlternates,
        ogType: "article",
        ogTitle: article.title,
        ogDescription: article.summary,
        ogImage: imageUrl,
        ogLocale,
        ogLocaleAlternates,
        jsonLdBlocks,
      };
    }
  }

  // 2.5 Commercial Hub Pages
  const hubKey = cleanInternal.replace(/^\/+/, "") as SeoHubId;
  if (hubKey in seoHubs) {
    const hub = seoHubs[hubKey];
    const hubContent = hub.locales[lang] || hub.locales.EN;
    const imageUrl = toAbsoluteSeoUrl(hub.heroImage);
    const jsonLdBlocks: unknown[] = [
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: hubContent.title,
        description: hubContent.seoDescription,
        inLanguage: HREFLANG_MAP[lang],
        url: canonical,
        primaryImageOfPage: imageUrl,
      },
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: crumbs.home, item: homeUrl },
          { "@type": "ListItem", position: 2, name: hubContent.breadcrumbName, item: canonical },
        ],
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        inLanguage: HREFLANG_MAP[lang],
        mainEntity: hubContent.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ];

    return {
      title: hubContent.seoTitle,
      description: hubContent.seoDescription,
      robots: "index, follow",
      canonical,
      alternates: fullAlternates,
      ogType: "website",
      ogTitle: hubContent.title,
      ogDescription: hubContent.seoDescription,
      ogImage: imageUrl,
      ogLocale,
      ogLocaleAlternates,
      jsonLdBlocks,
    };
  }

  // 3. Static Routes
  const staticEntry = staticRouteMeta[cleanInternal]?.[lang] || staticRouteMeta["/"][lang];
  const jsonLdBlocks: unknown[] = [];

  if (cleanInternal === "/") {
    jsonLdBlocks.push(buildOrganizationSchema(lang));
    jsonLdBlocks.push({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Extra Smile Travel",
      url: homeUrl,
      inLanguage: HREFLANG_MAP[lang],
    });
  } else {
    jsonLdBlocks.push({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: crumbs.home, item: homeUrl },
        { "@type": "ListItem", position: 2, name: staticEntry.breadcrumbName, item: canonical },
      ],
    });
    if (cleanInternal === "/testimonials") {
      jsonLdBlocks.push({
        ...buildOrganizationSchema(lang),
        review: verifiedTripAdvisorReviews.slice(0, 6).map((rev) => {
          const localized = rev.locales[lang] || rev.locales.EN;
          return {
            "@type": "Review",
            author: { "@type": "Person", name: rev.author },
            name: localized.title,
            reviewBody: localized.body,
            reviewRating: {
              "@type": "Rating",
              ratingValue: String(rev.rating),
              bestRating: "5",
              worstRating: "1",
            },
          };
        }),
      });
    }
  }

  return {
    title: staticEntry.title,
    description: staticEntry.description,
    robots: cleanInternal === "/favorites" ? "noindex, follow" : "index, follow",
    canonical,
    alternates: fullAlternates,
    ogType: "website",
    ogTitle: staticEntry.ogTitle || staticEntry.title,
    ogDescription: staticEntry.ogDescription || staticEntry.description,
    ogImage: DEFAULT_SEO_IMAGE,
    ogLocale,
    ogLocaleAlternates,
    jsonLdBlocks,
  };
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/**
 * Generates clean SEO `<head>` HTML fragment used during static SSR pre-rendering.
 */
export function renderSeoHeadTagsHtml(seo: RouteSeoPayload): string {
  const isNoIndex = seo.robots.includes("noindex");
  const lines: string[] = [
    `<title>${escapeHtmlText(seo.title)}</title>`,
    `<meta name="description" content="${escapeHtmlAttr(seo.description)}" />`,
    `<meta name="robots" content="${escapeHtmlAttr(seo.robots)}" />`,
    ...(!isNoIndex && seo.canonical
      ? [`<link rel="canonical" href="${escapeHtmlAttr(seo.canonical)}" />`]
      : []),
    ...seo.alternates.map(
      (alt) =>
        `<link rel="alternate" hreflang="${escapeHtmlAttr(alt.hreflang)}" href="${escapeHtmlAttr(alt.href)}" />`,
    ),
    `<meta property="og:type" content="${escapeHtmlAttr(seo.ogType)}" />`,
    `<meta property="og:url" content="${escapeHtmlAttr(seo.canonical)}" />`,
    `<meta property="og:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`,
    `<meta property="og:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`,
    `<meta property="og:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    `<meta property="og:site_name" content="Extra Smile Travel" />`,
    `<meta property="og:locale" content="${escapeHtmlAttr(seo.ogLocale)}" />`,
    ...seo.ogLocaleAlternates.map(
      (loc) => `<meta property="og:locale:alternate" content="${escapeHtmlAttr(loc)}" />`,
    ),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:url" content="${escapeHtmlAttr(seo.canonical)}" />`,
    `<meta name="twitter:title" content="${escapeHtmlAttr(seo.ogTitle)}" />`,
    `<meta name="twitter:description" content="${escapeHtmlAttr(seo.ogDescription)}" />`,
    `<meta name="twitter:image" content="${escapeHtmlAttr(seo.ogImage)}" />`,
    ...seo.jsonLdBlocks.map(
      (block) =>
        `<script type="application/ld+json" data-route-seo="true">${JSON.stringify(block).replace(/</g, "\\u003c")}</script>`,
    ),
  ];

  return lines.join("\n    ");
}
