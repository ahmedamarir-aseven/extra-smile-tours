export type LanguageCode = "EN" | "FR" | "ES" | "AR";

export interface TranslationDictionary {
  nav: {
    tours: string;
    destinations: string;
    about: string;
    reviews: string;
    journal: string;
    contact: string;
    tripBuilder: string;
    buildYourTrip: string;
    bookNow: string;
    language: string;
    currency: string;
  };
  common: {
    from: string;
    day: string;
    days: string;
    guests: string;
    duration: string;
    category: string;
    instantQuote: string;
    whatsappBooking: string;
    viewDetails: string;
    exploreTours: string;
    tailorMade: string;
    overnight: string;
    licensedGuide: string;
    privateTransport: string;
    priceOnRequest: string;
    perPerson: string;
    totalEstimated: string;
    selectPartySize: string;
    home: string;
    readMore: string;
    readLess: string;
    viewAll: string;
    allCategories: string;
    backToHome: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
  };
  trustBadges: {
    badge1Title: string;
    badge1Desc: string;
    badge2Title: string;
    badge2Desc: string;
    badge3Title: string;
    badge3Desc: string;
    badge4Title: string;
    badge4Desc: string;
  };
  home: {
    featuredEyebrow: string;
    featuredTitleLine1: string;
    featuredTitleLine2: string;
    featuredCta: string;
    privateLabel: string;
    circuitLabel: string;
    activitiesEyebrow: string;
    activitiesTitle: string;
    activitiesSubtitle: string;
    activitiesViewAll: string;
    activityCats: {
      all: string;
      desert: string;
      mountain: string;
      culture: string;
      coastal: string;
      adventure: string;
    };
    exploreActivity: string;
    showLess: string;
    checkRestPrefix: string;
    checkRestSuffix: string;
    combineTitle: string;
    combineSubtitle: string;
    combineCta: string;
    builderEyebrow: string;
    builderTitleLine1: string;
    builderTitleLine2: string;
    builderBody: string;
    builderCta: string;
    builderNote: string;
    builderFeat1Title: string;
    builderFeat1Desc: string;
    builderFeat2Title: string;
    builderFeat2Desc: string;
    builderFeat3Title: string;
    builderFeat3Desc: string;
    builderFeat4Title: string;
    builderFeat4Desc: string;
    journalEyebrow: string;
    journalTitle: string;
    journalSubtitle: string;
    journalCta: string;
    readGuide: string;
    finalCtaEyebrow: string;
    finalCtaTitle: string;
    finalCtaSubtitle: string;
    finalCtaPrimary: string;
    finalCtaWhatsapp: string;
  };
  coverflow: {
    eyebrow: string;
    title: string;
    subtitle: string;
    exploreCta: string;
    dragHint: string;
  };
  deserts: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    tabCards: string;
    tabCompare: string;
    tabQuiz: string;
    agafayTag: string;
    agafayBadge: string;
    agafayTitle: string;
    agafayDesc: string;
    saharaTag: string;
    saharaBadge: string;
    saharaTitle: string;
    saharaDesc: string;
    exploreAgafay: string;
    exploreSahara: string;
    whatsappBtn: string;
  };
  tripAdvisor: {
    eyebrow: string;
    title: string;
    excellent: string;
    basedOn: string;
    verifiedReviews: string;
    readAllBtn: string;
    writeReview: string;
    contributions: string;
  };
  calculator: {
    title: string;
    subtitle: string;
    adults: string;
    children: string;
    vehicleType: string;
    comfortOption: string;
    standard: string;
    deluxe: string;
    luxury: string;
    bookThisConfiguration: string;
  };
  footer: {
    promiseTitle: string;
    promiseBody: string;
    usefulLinksTitle: string;
    linkWhy: string;
    linkTours: string;
    linkDestinations: string;
    linkReviews: string;
    linkJournal: string;
    linkBuilder: string;
    linkContact: string;
    contactTitle: string;
    emailLabel: string;
    phoneLabel: string;
    operatorLocation: string;
    brandTagline: string;
    quickLinks: string;
    destinations: string;
    contactUs: string;
    rightsReserved: string;
    privacyPolicy: string;
    termsOfService: string;
    registeredNote: string;
  };
  toursPage: {
    badgeSuffix: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allDurations: string;
    day1: string;
    days2: string;
    days3to5: string;
    days6plus: string;
    sortFeatured: string;
    sortShortest: string;
    sortLongest: string;
    popularBadge: string;
    allCategories: string;
    clearFilters: string;
    noResults: string;
    showMore: string;
    showingCount: string;
  };
  tourDetail: {
    dailyDepartures: string;
    highlightsTitle: string;
    galleryTitle: string;
    galleryBadge: string;
    itineraryTitle: string;
    routeStopsTitle: string;
    inclusionsTitle: string;
    exclusionsTitle: string;
    faqTitle: string;
    sendEnquiry: string;
    bookWhatsapp: string;
    trust1: string;
    trust2: string;
    trust3: string;
    questionsTitle: string;
    questionsSubtitle: string;
    customBannerBadge: string;
    customBannerTitle: string;
    customBannerDesc: string;
    customBannerBtn: string;
    similarEyebrow: string;
    similarTitle: string;
    viewAllTours: string;
    printItinerary: string;
  };
  destinationsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bestLabel: string;
    viewDestinationPrefix: string;
    viewDestinationSuffix: string;
    aiEyebrow: string;
    aiTitle: string;
    aiBody: string;
    aiPrimaryCta: string;
    aiSecondaryCta: string;
  };
  aboutPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    rootsEyebrow: string;
    rootsTitle: string;
    rootsBody: string;
    promiseEyebrow: string;
    promiseTitleLine1: string;
    promiseTitleLine2: string;
    values: Array<{ title: string; desc: string }>;
    ctaAi: string;
    ctaTeam: string;
  };
  testimonialsPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ratingBadge: string;
  };
  blogPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filterTopics: string;
    allGuides: string;
    readFullGuide: string;
    exploreGuide: string;
    backToGuides: string;
    recommendedToursTitle: string;
    recommendedToursHeading: string;
    moreGuidesTitle: string;
  };
  contactPage: {
    eyebrow: string;
    title: string;
    subtitle: string;
    getInTouch: string;
    heading: string;
    body: string;
    aiTitle: string;
    aiBody: string;
    aiLink: string;
    officeTitle: string;
    phoneTitle: string;
    phoneAvailability: string;
    emailTitle: string;
    selectedTourLabel: string;
    customOptionDefault: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    datesLabel: string;
    travelersLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    submitBtn: string;
    submittingBtn: string;
    whatsappBtn: string;
    receivedBadge: string;
    thankYouPrefix: string;
    sendAnother: string;
    sendViaWhatsapp: string;
  };
  legal: {
    privacyBadge: string;
    privacyTitle: string;
    privacySubtitle: string;
    privacyCardTitle: string;
    privacyEffective: string;
    termsBadge: string;
    termsTitle: string;
    termsSubtitle: string;
    termsCardTitle: string;
    termsCardSubtitle: string;
  };
}

export const translations: Record<LanguageCode, TranslationDictionary> = {
  EN: {
    nav: {
      tours: "Tours & Activities",
      destinations: "Destinations",
      about: "About Us",
      reviews: "Reviews",
      journal: "Journal",
      contact: "Contact",
      tripBuilder: "Trip Builder",
      buildYourTrip: "Build Your Trip",
      bookNow: "Inquire Now",
      language: "Language",
      currency: "Currency",
    },
    common: {
      from: "from",
      day: "day",
      days: "days",
      guests: "guests",
      duration: "Duration",
      category: "Category",
      instantQuote: "Get Instant Quote",
      whatsappBooking: "Chat on WhatsApp",
      viewDetails: "View Full Itinerary",
      exploreTours: "Explore All Tours",
      tailorMade: "Tailor-Made Trip",
      overnight: "Overnight",
      licensedGuide: "Official Certified Local Guide",
      privateTransport: "Private Climate-Controlled Transport",
      priceOnRequest: "Price on inquiry",
      perPerson: "per person",
      totalEstimated: "Estimated Total",
      selectPartySize: "Select number of travelers",
      home: "Home",
      readMore: "Read more",
      readLess: "Read less",
      viewAll: "View all",
      allCategories: "All Categories",
      backToHome: "Return to Homepage",
    },
    hero: {
      eyebrow: "Kingdom of Morocco · Marrakech · Sahara · Atlas",
      titleLine1: "Discover the timeless",
      titleLine2: "soul of Morocco.",
      subtitle:
        "Private Sahara expeditions, ancient kasbah trails, and High Atlas escapes tailored around your pace.",
      primaryCta: "Explore Journeys",
      secondaryCta: "Design Your Trip",
    },
    trustBadges: {
      badge1Title: "Licensed Operator",
      badge1Desc: "Moroccan Ministry of Tourism Authorized",
      badge2Title: "5.0 Top Rated",
      badge2Desc: "Excellence on TripAdvisor & Google Reviews",
      badge3Title: "100% Private Circuits",
      badge3Desc: "Dedicated VIP Fleet & Experienced Chauffeurs",
      badge4Title: "Zero Prepayment Risk",
      badge4Desc: "Free 24h/48h cancellation & flexible changes",
    },
    home: {
      featuredEyebrow: "Multi-Day Signature Circuits",
      featuredTitleLine1: "Routes worth",
      featuredTitleLine2: "remembering",
      featuredCta: "View all tours",
      privateLabel: "100% Private",
      circuitLabel: "Circuit",
      activitiesEyebrow: "Browse by activity",
      activitiesTitle: "Things to do in Morocco",
      activitiesSubtitle:
        "From starlit Sahara glamping and high-altitude Atlas treks to sunrise hot air ballooning and centuries-old medina discoveries — craft your Moroccan moments.",
      activitiesViewAll: "View all journeys",
      activityCats: {
        all: "All Activities",
        desert: "Desert & Dunes",
        mountain: "Mountain & Valleys",
        culture: "Culture & Souks",
        coastal: "Ocean & Coast",
        adventure: "Air & Adventure",
      },
      exploreActivity: "Explore Activity",
      showLess: "Show less",
      checkRestPrefix: "Check the rest (",
      checkRestSuffix: " more)",
      combineTitle: "Want to combine multiple activities in one custom trip?",
      combineSubtitle:
        "Use our AI Trip Architect or let our local team curate an itinerary matching your exact travel dates.",
      combineCta: "Build Custom Trip",
      builderEyebrow: "Custom Trip Builder",
      builderTitleLine1: "Can't find your exact route?",
      builderTitleLine2: "Let's design your dream journey.",
      builderBody:
        "Tell us your destination, days, and interests. Our intelligent travel architect tailors the best combination of private tours, hidden medina walks, and luxury desert camps in under 60 seconds.",
      builderCta: "Build Your Custom Trip",
      builderNote: "100% private · Free custom quote",
      builderFeat1Title: "Any Moroccan City",
      builderFeat1Desc: "From Marrakech to Sahara & Chefchaouen",
      builderFeat2Title: "Any Group Size",
      builderFeat2Desc: "Solo, couples, families & private groups",
      builderFeat3Title: "Flexible Days",
      builderFeat3Desc: "From 1-day escapes to 14-day circuits",
      builderFeat4Title: "Private & Licensed",
      builderFeat4Desc: "Dedicated driver, guide & 24/7 WhatsApp concierge",
      journalEyebrow: "Travel Journal & Guides",
      journalTitle: "Stories, guides & insider tips",
      journalSubtitle:
        "Practical advice, packing checklists, cultural etiquette, and reflections from our local Moroccan team.",
      journalCta: "Explore All Guides",
      readGuide: "Read Guide",
      finalCtaEyebrow: "Ready when you are",
      finalCtaTitle: "Your Morocco is waiting",
      finalCtaSubtitle:
        "Tell us your dates and your dreams — we'll send a hand-drafted, personalized itinerary within 24 hours.",
      finalCtaPrimary: "Start planning",
      finalCtaWhatsapp: "Chat on WhatsApp",
    },
    coverflow: {
      eyebrow: "Explore by Region",
      title: "Moroccan Destinations",
      subtitle: "From golden Sahara dunes to coastal ramparts and imperial medinas.",
      exploreCta: "Explore Region",
      dragHint: "Drag or click to explore destinations",
    },
    deserts: {
      eyebrow: "Which Moroccan Desert Fits You?",
      titleLine1: "Agafay Stone Desert vs.",
      titleLine2: "Merzouga Sahara Dunes",
      subtitle:
        "Short on time near Marrakech, or dreaming of towering golden sand dunes? Compare Morocco's two signature desert experiences.",
      tabCards: "Side-by-Side Overview",
      tabCompare: "Detailed Comparison",
      tabQuiz: "60-Second Matcher Quiz",
      agafayTag: "45 Min From Marrakech",
      agafayBadge: "Best for Day & 1-Night",
      agafayTitle: "Agafay Rocky Desert",
      agafayDesc:
        "Dramatic white lunar stone hills set against snow-dusted High Atlas peaks. Ideal for sunset camel rides, quad biking, and starlit nomad dinners without a long drive.",
      saharaTag: "Erg Chebbi · Southern Morocco",
      saharaBadge: "Iconic 3-4 Day Expedition",
      saharaTitle: "Merzouga Sahara Dunes",
      saharaDesc:
        "Towering 150-meter golden sand dunes rising out of ancient caravan routes. Cross the High Atlas and Aït Ben Haddou to sleep in luxury desert tents under endless stars.",
      exploreAgafay: "Explore Agafay Tours",
      exploreSahara: "Explore Merzouga Tours",
      whatsappBtn: "Ask Local Expert",
    },
    tripAdvisor: {
      eyebrow: "Verified Traveler Reviews",
      title: "Loved by thousands of guests",
      excellent: "EXCELLENT",
      basedOn: "Based on verified reviews on",
      verifiedReviews: "Verified Traveler",
      readAllBtn: "Read All Reviews on Tripadvisor",
      writeReview: "Write a review",
      contributions: "contributions",
    },
    calculator: {
      title: "Private Tour Price Calculator",
      subtitle: "Instant transparent estimate based on party size & travel comfort tier.",
      adults: "Adults (12+ yrs)",
      children: "Children (2-11 yrs)",
      vehicleType: "Private Vehicle Included",
      comfortOption: "Accommodation & Experience Tier",
      standard: "Authentic Comfort (Handpicked Riads & 3-4 Stars)",
      deluxe: "Superior Charm (Boutique Riads & Desert Camp)",
      luxury: "Royal Signature (5-Star Luxury Palaces & VIP Domes)",
      bookThisConfiguration: "Reserve / Inquire With This Selection",
    },
    footer: {
      promiseTitle: "Our Promise",
      promiseBody:
        "At Extra Smile Travel, we welcome you like family. Your safety, comfort, and authentic joy are our top priorities, and we're thrilled to create an unforgettable journey with you!",
      usefulLinksTitle: "Useful Links",
      linkWhy: "Why we're different",
      linkTours: "Bespoke Morocco Tours",
      linkDestinations: "Destinations & Sahara",
      linkReviews: "Traveler Stories",
      linkJournal: "Travel Journal & Tips",
      linkBuilder: "Build Your Trip (AI Planner)",
      linkContact: "Plan Your Journey",
      contactTitle: "Contact Info",
      emailLabel: "Email:",
      phoneLabel: "Phone:",
      operatorLocation: "Marrakech, Morocco · Licensed Moroccan Operator",
      brandTagline:
        "Authentic private journeys and immersive desert circuits across Morocco with authorized local guides and private VIP vehicles.",
      quickLinks: "Quick Links",
      destinations: "Top Destinations",
      contactUs: "Contact & Concierge",
      rightsReserved: "All rights reserved.",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms & Conditions",
      registeredNote: "Licensed Moroccan Operator · Registered in Marrakech",
    },
    toursPage: {
      badgeSuffix: "Hand-crafted Experiences",
      title: "Find your perfect journey",
      subtitle:
        "From day trips to the Atlas Mountains to multi-day Sahara desert adventures — every journey is customized with an extra smile.",
      searchPlaceholder: "Search destinations, tours...",
      allDurations: "All",
      day1: "1 Day",
      days2: "2 Days",
      days3to5: "3-5 Days",
      days6plus: "6+ Days",
      sortFeatured: "Featured",
      sortShortest: "Duration: Shortest",
      sortLongest: "Duration: Longest",
      popularBadge: "Popular",
      allCategories: "All",
      clearFilters: "Clear filters",
      noResults: "No tours match your filters. Try clearing filters or ask our AI Trip Builder.",
      showMore: "Show all in group",
      showingCount: "Showing",
    },
    tourDetail: {
      dailyDepartures: "Daily Departures",
      highlightsTitle: "Experience Highlights",
      galleryTitle: "Live Moments From This Route",
      galleryBadge: "Authentic Traveler Photos",
      itineraryTitle: "Detailed Itinerary",
      routeStopsTitle: "Scenic Route Milestones",
      inclusionsTitle: "What's Included",
      exclusionsTitle: "What's Excluded",
      faqTitle: "Frequently Asked Questions",
      sendEnquiry: "Send Reservation Inquiry",
      bookWhatsapp: "Send via WhatsApp",
      trust1: "100% Private tour — No stranger groups",
      trust2: "Free cancellation up to 24 hours prior",
      trust3: "Direct WhatsApp coordination with your guide",
      questionsTitle: "Have questions or special requests?",
      questionsSubtitle: "Speak directly with our local Marrakech concierge on WhatsApp.",
      customBannerBadge: "Custom Tailor-Made Itinerary",
      customBannerTitle: "Want to customize this tour or combine routes?",
      customBannerDesc:
        "Chat with Smily, our AI Travel Concierge, to add luxury desert bivouacs, adjust dates, or design a fully bespoke Moroccan circuit.",
      customBannerBtn: "Customize with Smily",
      similarEyebrow: "Recommendations",
      similarTitle: "Similar Experiences",
      viewAllTours: "View all tours",
      printItinerary: "Print / Save Itinerary",
    },
    destinationsPage: {
      eyebrow: "Moroccan Destinations",
      title: "Destinations & Regions by Category",
      subtitle:
        "From Atlantic coastal cities and the golden Sahara to Marrakech and High Atlas summits — explore the places that define Morocco.",
      bestLabel: "Best:",
      viewDestinationPrefix: "View",
      viewDestinationSuffix: "Tours",
      aiEyebrow: "AI Trip Architect",
      aiTitle: "Can't decide which Moroccan regions to combine?",
      aiBody:
        "Chat with Smily, our AI Travel Concierge, to design a seamless circuit across the desert, mountains, and imperial cities in seconds.",
      aiPrimaryCta: "Build Custom Trip with Smily",
      aiSecondaryCta: "Explore All Private Tours",
    },
    aboutPage: {
      eyebrow: "Our Story",
      title: "A family at the edge of the desert",
      subtitle: "Twelve years, one promise: travel that makes you smile from the inside out.",
      rootsEyebrow: "Our Roots",
      rootsTitle:
        "Extra Smile Travel began in 2012 in a tiny riad off Derb Sidi Bouloukat in Marrakech.",
      rootsBody:
        "Our founder Hassan welcomed two lost backpackers, brewed fresh mint tea, and ended up driving them across the country in his old Land Cruiser. Today, we're a licensed team of local guides, drivers, cooks, and storytellers from Marrakech, Merzouga, Fes, and the High Atlas.",
      promiseEyebrow: "Our Promise",
      promiseTitleLine1: "Small team,",
      promiseTitleLine2: "unmatched heart",
      values: [
        { title: "Locally owned, locally led", desc: "100% Moroccan team, paid fair wages, all year round." },
        { title: "Carbon-aware journeys", desc: "We optimize routes and respect local mountain ecosystems." },
        { title: "Zero tourist traps", desc: "We never push you into forced shops or souvenir stops. Guaranteed." },
        { title: "100% Tailor-made", desc: "Every itinerary is a draft until you say it's completely perfect." },
      ],
      ctaAi: "Design with Smily AI",
      ctaTeam: "Meet the team in Marrakech",
    },
    testimonialsPage: {
      eyebrow: "Voices from the road",
      title: "8,400+ Smiles & Unforgettable Journeys",
      subtitle: "Genuine reviews from travelers across the world who explored Morocco with Extra Smile Travel.",
      ratingBadge: "4.9 / 5.0 TripAdvisor Rating",
    },
    blogPage: {
      eyebrow: "Practical Travel Journal",
      title: "Morocco Travel Guides & Expert Tips",
      subtitle:
        "Mountain hiking safety, desert packing checklists, souk etiquette, and insider advice from our licensed local guides.",
      filterTopics: "Filter Topics:",
      allGuides: "All Guides",
      readFullGuide: "Read Full Guide",
      exploreGuide: "Explore Guide",
      backToGuides: "All Morocco Travel Guides",
      recommendedToursTitle: "Recommended Private Tours",
      recommendedToursHeading: "Experience this route with our local Marrakech guides",
      moreGuidesTitle: "More Morocco Travel Guides",
    },
    contactPage: {
      eyebrow: "Plan Your Journey",
      title: "Tell us your dream Morocco trip",
      subtitle: "A local Marrakech travel specialist will reply within 24 hours with a custom itinerary.",
      getInTouch: "Get in Touch",
      heading: "We'd love to hear from you",
      body: "Whether it's a 3-day desert escape or a two-week grand Morocco odyssey, we'll design it around your exact pace. No rigid templates, zero pressure.",
      aiTitle: "Want instant itinerary suggestions?",
      aiBody: "Chat with Smily, our AI Travel Concierge, to draft an itinerary in real-time or build a custom route step-by-step.",
      aiLink: "Launch AI Trip Architect with Smily",
      officeTitle: "Visit our riad office",
      phoneTitle: "Call or WhatsApp",
      phoneAvailability: "Available 24/7",
      emailTitle: "Write to us",
      selectedTourLabel: "Selected Tour or Activity",
      customOptionDefault: "Custom Tailor-made Journey (Specify details below)",
      nameLabel: "Your Name *",
      emailLabel: "Email Address *",
      phoneLabel: "WhatsApp or Phone Number *",
      datesLabel: "Travel Dates (Approx / Exact) *",
      travelersLabel: "Number of Travelers",
      notesLabel: "Special Wishes & Questions",
      notesPlaceholder: "Tell us what excites you: hotel pickup location, luxury desert camp upgrade, dietary requirements...",
      submitBtn: "Send Reservation Inquiry",
      submittingBtn: "Sending inquiry...",
      whatsappBtn: "Send via WhatsApp",
      receivedBadge: "Request Received",
      thankYouPrefix: "Shukran,",
      sendAnother: "Send another inquiry",
      sendViaWhatsapp: "Also send via WhatsApp",
    },
    legal: {
      privacyBadge: "Legal & Trust",
      privacyTitle: "Privacy Policy",
      privacySubtitle: "How Extra Smile Travel protects and manages your personal travel information.",
      privacyCardTitle: "Data Privacy Commitment",
      privacyEffective: "Effective Date: December 2026",
      termsBadge: "Booking Agreement",
      termsTitle: "Terms & Conditions",
      termsSubtitle: "Clear, honest booking and cancellation terms for our private Morocco journeys.",
      termsCardTitle: "Booking & Travel Conditions",
      termsCardSubtitle: "Extra Smile Travel — Licensed Moroccan Travel Agency",
    },
  },

  FR: {
    nav: {
      tours: "Circuits & Activités",
      destinations: "Destinations",
      about: "À Propos",
      reviews: "Avis Clients",
      journal: "Blog & Guide",
      contact: "Contact",
      tripBuilder: "Sur-Mesure",
      buildYourTrip: "Créer Votre Voyage",
      bookNow: "Réserver",
      language: "Langue",
      currency: "Devise",
    },
    common: {
      from: "dès",
      day: "jour",
      days: "jours",
      guests: "voyageurs",
      duration: "Durée",
      category: "Catégorie",
      instantQuote: "Devis Immédiat",
      whatsappBooking: "Discuter sur WhatsApp",
      viewDetails: "Voir l'Itinéraire Complet",
      exploreTours: "Découvrir Nos Circuits",
      tailorMade: "Sur-Mesure",
      overnight: "Nuitée",
      licensedGuide: "Guide Local Officiel Agréé",
      privateTransport: "Transport Privé Climatisé VIP",
      priceOnRequest: "Tarif sur demande",
      perPerson: "par personne",
      totalEstimated: "Total Estimé",
      selectPartySize: "Sélectionnez le nombre de personnes",
      home: "Accueil",
      readMore: "Lire la suite",
      readLess: "Réduire",
      viewAll: "Tout voir",
      allCategories: "Toutes les Catégories",
      backToHome: "Retour à l'Accueil",
    },
    hero: {
      eyebrow: "Royaume du Maroc · Marrakech · Sahara · Atlas",
      titleLine1: "Découvrez l'âme",
      titleLine2: "éternelle du Maroc.",
      subtitle:
        "Expéditions privées dans le Sahara, kasbahs millénaires et évasions dans le Haut Atlas à votre rythme.",
      primaryCta: "Explorer les Circuits",
      secondaryCta: "Créer Mon Voyage",
    },
    trustBadges: {
      badge1Title: "Opérateur Agréé",
      badge1Desc: "Autorisé par le Ministère du Tourisme",
      badge2Title: "Noté 5.0 / 5",
      badge2Desc: "Excellence sur TripAdvisor & Google",
      badge3Title: "100% Circuits Privés",
      badge3Desc: "Flotte VIP dédiée & chauffeurs experts",
      badge4Title: "Zéro Risque d'Acompte",
      badge4Desc: "Annulation gratuite 24h/48h & flexibilité",
    },
    home: {
      featuredEyebrow: "Circuits Signatures Multi-Jours",
      featuredTitleLine1: "Des routes",
      featuredTitleLine2: "inoubliables",
      featuredCta: "Voir tous les circuits",
      privateLabel: "100% Privé",
      circuitLabel: "Circuit",
      activitiesEyebrow: "Explorer par activité",
      activitiesTitle: "À faire au Maroc",
      activitiesSubtitle:
        "Du bivouac étoilé dans le Sahara aux treks dans l'Atlas, en passant par la montgolfière au lever du soleil et les médinas impériales.",
      activitiesViewAll: "Voir toutes les expériences",
      activityCats: {
        all: "Toutes les Activités",
        desert: "Désert & Dunes",
        mountain: "Montagnes & Vallées",
        culture: "Culture & Souks",
        coastal: "Océan & Côtes",
        adventure: "Air & Aventure",
      },
      exploreActivity: "Découvrir l'activité",
      showLess: "Voir moins",
      checkRestPrefix: "Voir le reste (",
      checkRestSuffix: " de plus)",
      combineTitle: "Envie de combiner plusieurs activités dans un voyage sur mesure ?",
      combineSubtitle:
        "Utilisez notre créateur de voyage IA ou laissez notre équipe locale concevoir votre itinéraire selon vos dates.",
      combineCta: "Voyage Sur-Mesure",
      builderEyebrow: "Architecte de Voyage",
      builderTitleLine1: "Vous ne trouvez pas votre itinéraire idéal ?",
      builderTitleLine2: "Concevons votre voyage de rêve.",
      builderBody:
        "Indiquez-nous vos destinations, durées et envies. Notre assistant intelligent assemble la combinaison parfaite de circuits privés et camps de luxe en moins de 60 secondes.",
      builderCta: "Créer Mon Itinéraire",
      builderNote: "100% privé · Devis gratuit",
      builderFeat1Title: "Toute Ville du Maroc",
      builderFeat1Desc: "De Marrakech au Sahara & Chefchaouen",
      builderFeat2Title: "Tout Groupe",
      builderFeat2Desc: "Solo, couples, familles & groupes privés",
      builderFeat3Title: "Durée Flexible",
      builderFeat3Desc: "D'une journée à 14 jours de circuit",
      builderFeat4Title: "Privé & Officiel",
      builderFeat4Desc: "Chauffeur dédié, guide & conciergerie 24/7",
      journalEyebrow: "Carnet de Voyage & Guides",
      journalTitle: "Récits, guides & conseils d'experts",
      journalSubtitle:
        "Conseils pratiques, listes de bagages, étiquette locale et astuces de nos guides marocains certifiés.",
      journalCta: "Tous les Guides",
      readGuide: "Lire le Guide",
      finalCtaEyebrow: "Quand vous êtes prêt",
      finalCtaTitle: "Votre Maroc vous attend",
      finalCtaSubtitle:
        "Partagez vos dates et vos envies — nous vous envoyons un itinéraire personnalisé sous 24 heures.",
      finalCtaPrimary: "Commencer à planifier",
      finalCtaWhatsapp: "Discuter sur WhatsApp",
    },
    coverflow: {
      eyebrow: "Explorer par Région",
      title: "Destinations Marocaines",
      subtitle: "Des dunes dorées du Sahara aux remparts atlantiques et médinas impériales.",
      exploreCta: "Explorer la Région",
      dragHint: "Glissez ou cliquez pour explorer",
    },
    deserts: {
      eyebrow: "Quel Désert Marocain Vous Correspond ?",
      titleLine1: "Désert d'Agafay vs.",
      titleLine2: "Dunes du Sahara Merzouga",
      subtitle:
        "Peu de temps près de Marrakech ou rêve de grandes dunes dorées ? Comparez les deux expériences désertiques emblématiques du Maroc.",
      tabCards: "Comparaison Visuelle",
      tabCompare: "Tableau Détaillé",
      tabQuiz: "Quiz en 60 Secondes",
      agafayTag: "45 Min de Marrakech",
      agafayBadge: "Idéal Journée & 1 Nuit",
      agafayTitle: "Désert de Pierre d'Agafay",
      agafayDesc:
        "Collines minérales lunaires face aux sommets enneigés du Haut Atlas. Idéal pour balades à dromadaire au coucher du soleil, quad et dîners étoilés.",
      saharaTag: "Erg Chebbi · Sud Marocain",
      saharaBadge: "Expédition 3-4 Jours",
      saharaTitle: "Dunes du Sahara Merzouga",
      saharaDesc:
        "Dunes dorées de 150 mètres au cœur des routes caravanières. Traversez le Haut Atlas et Aït Ben Haddou jusqu'aux bivouacs de luxe sous les étoiles.",
      exploreAgafay: "Circuits à Agafay",
      exploreSahara: "Circuits à Merzouga",
      whatsappBtn: "Conseil d'un Expert",
    },
    tripAdvisor: {
      eyebrow: "Avis Voyageurs Vérifiés",
      title: "Plébiscité par des milliers de voyageurs",
      excellent: "EXCELLENT",
      basedOn: "Basé sur les avis vérifiés sur",
      verifiedReviews: "Voyageur Vérifié",
      readAllBtn: "Voir Tous les Avis sur Tripadvisor",
      writeReview: "Rédiger un avis",
      contributions: "contributions",
    },
    calculator: {
      title: "Calculateur de Prix Circuit Privé",
      subtitle: "Estimation immédiate et transparente selon le nombre de personnes et la formule choisie.",
      adults: "Adultes (12+ ans)",
      children: "Enfants (2-11 ans)",
      vehicleType: "Véhicule Privé Inclus",
      comfortOption: "Formule d'Hébergement & Expérience",
      standard: "Confort Authentique (Riads de charme & 3-4 Étoiles)",
      deluxe: "Charme Supérieur (Riads de prestige & Bivouac désert)",
      luxury: "Signature Royale (Palais 5 Étoiles & Dômes VIP)",
      bookThisConfiguration: "Demander ce devis personnalisé",
    },
    footer: {
      promiseTitle: "Notre Promesse",
      promiseBody:
        "Chez Extra Smile Travel, nous vous accueillons comme en famille. Votre sécurité, votre confort et votre joie authentique sont nos priorités absolues pour un séjour inoubliable.",
      usefulLinksTitle: "Liens Utiles",
      linkWhy: "Pourquoi nous choisir",
      linkTours: "Circuits Privés au Maroc",
      linkDestinations: "Destinations & Sahara",
      linkReviews: "Avis Voyageurs",
      linkJournal: "Blog & Conseils Voyage",
      linkBuilder: "Créateur de Voyage IA",
      linkContact: "Planifier Votre Voyage",
      contactTitle: "Informations Contact",
      emailLabel: "E-mail :",
      phoneLabel: "Téléphone :",
      operatorLocation: "Marrakech, Maroc · Agence Officielle Agréée",
      brandTagline:
        "Circuits privés authentiques et excursions d'exception au Maroc avec chauffeurs dédiés et guides officiels.",
      quickLinks: "Accès Rapide",
      destinations: "Destinations Clés",
      contactUs: "Contact & Conciergerie",
      rightsReserved: "Tous droits réservés.",
      privacyPolicy: "Politique de Confidentialité",
      termsOfService: "Conditions Générales",
      registeredNote: "Opérateur Marocain Agréé · Basé à Marrakech",
    },
    toursPage: {
      badgeSuffix: "Expériences Sur-Mesure",
      title: "Trouvez votre voyage idéal",
      subtitle:
        "Des excursions d'une journée dans l'Atlas aux expéditions multi-jours dans le Sahara — chaque voyage est façonné avec le sourire.",
      searchPlaceholder: "Rechercher une destination, un tour...",
      allDurations: "Toutes",
      day1: "1 Jour",
      days2: "2 Jours",
      days3to5: "3-5 Jours",
      days6plus: "6+ Jours",
      sortFeatured: "En Vedette",
      sortShortest: "Durée : Courte",
      sortLongest: "Durée : Longue",
      popularBadge: "Populaire",
      allCategories: "Toutes",
      clearFilters: "Réinitialiser",
      noResults: "Aucun circuit ne correspond à ces filtres. Essayez d'élargir votre recherche.",
      showMore: "Voir tout le groupe",
      showingCount: "Affichage de",
    },
    tourDetail: {
      dailyDepartures: "Départs Quotidiens",
      highlightsTitle: "Points Forts de l'Expérience",
      galleryTitle: "Moments Vécus sur cet Itinéraire",
      galleryBadge: "Photos Authentiques de Voyageurs",
      itineraryTitle: "Itinéraire Détaillé",
      routeStopsTitle: "Étapes Panoramiques",
      inclusionsTitle: "Ce qui est Inclus",
      exclusionsTitle: "Non Inclus",
      faqTitle: "Questions Fréquentes",
      sendEnquiry: "Envoyer une Demande de Réservation",
      bookWhatsapp: "Envoyer via WhatsApp",
      trust1: "Circuit 100% Privé — Aucun inconnu dans le groupe",
      trust2: "Annulation gratuite jusqu'à 24h avant",
      trust3: "Coordination directe WhatsApp avec votre guide",
      questionsTitle: "Des questions ou demandes spéciales ?",
      questionsSubtitle: "Parlez directement avec notre conciergerie locale à Marrakech.",
      customBannerBadge: "Itinéraire Sur-Mesure",
      customBannerTitle: "Envie de personnaliser ou combiner des circuits ?",
      customBannerDesc:
        "Discutez avec Smily, notre concierge IA, pour ajouter un bivouac de luxe, ajuster vos dates ou concevoir un circuit unique.",
      customBannerBtn: "Personnaliser avec Smily",
      similarEyebrow: "Recommandations",
      similarTitle: "Expériences Similaires",
      viewAllTours: "Voir tous les tours",
      printItinerary: "Imprimer / Enregistrer",
    },
    destinationsPage: {
      eyebrow: "Destinations Marocaines",
      title: "Destinations & Régions par Catégorie",
      subtitle:
        "Des cités côtières atlantiques aux dunes dorées du Sahara et sommets du Haut Atlas — explorez les joyaux du Maroc.",
      bestLabel: "Idéal :",
      viewDestinationPrefix: "Voir les tours",
      viewDestinationSuffix: "",
      aiEyebrow: "Architecte Voyage IA",
      aiTitle: "Indécis sur les régions à combiner ?",
      aiBody:
        "Discutez avec Smily pour concevoir en quelques secondes un itinéraire fluide entre désert, montagnes et villes impériales.",
      aiPrimaryCta: "Créer avec Smily IA",
      aiSecondaryCta: "Explorer Tous les Circuits",
    },
    aboutPage: {
      eyebrow: "Notre Histoire",
      title: "Une famille aux portes du désert",
      subtitle: "Douze ans d'expérience, une promesse : voyager avec le sourire du cœur.",
      rootsEyebrow: "Nos Racines",
      rootsTitle: "Extra Smile Travel est né en 2012 dans un petit riad du Derb Sidi Bouloukat à Marrakech.",
      rootsBody:
        "Notre fondateur Hassan a accueilli deux voyageurs autour d'un thé à la menthe et les a guidés à travers le pays. Aujourd'hui, nous sommes une équipe officielle de guides, chauffeurs et conteurs passionnés de Marrakech, Merzouga, Fès et du Haut Atlas.",
      promiseEyebrow: "Notre Engagement",
      promiseTitleLine1: "Une équipe soudée,",
      promiseTitleLine2: "un accueil sincère",
      values: [
        { title: "Agence locale indépendante", desc: "Équipe 100% marocaine rémunérée justement toute l'année." },
        { title: "Voyages responsables", desc: "Nous optimisons les itinéraires et respectons les vallées berbères." },
        { title: "Zéro piège à touristes", desc: "Aucun arrêt commercial forcé. Authenticité garantie." },
        { title: "100% Sur-mesure", desc: "Chaque programme est ajustable selon vos envies." },
      ],
      ctaAi: "Planifier avec Smily IA",
      ctaTeam: "Rencontrer l'équipe à Marrakech",
    },
    testimonialsPage: {
      eyebrow: "Voix de Voyageurs",
      title: "8 400+ Sourires et Souvenirs Précieux",
      subtitle: "Témoignages authentiques de voyageurs du monde entier ayant exploré le Maroc avec Extra Smile Travel.",
      ratingBadge: "Note 4.9 / 5.0 sur TripAdvisor",
    },
    blogPage: {
      eyebrow: "Journal & Conseils Pratiques",
      title: "Guides de Voyage au Maroc & Astuces",
      subtitle:
        "Sécurité en randonnée dans l'Atlas, valise pour le Sahara, négociation dans les souks et conseils de guides certifiés.",
      filterTopics: "Thèmes :",
      allGuides: "Tous les Guides",
      readFullGuide: "Lire le Guide",
      exploreGuide: "Explorer l'Article",
      backToGuides: "Tous les Guides de Voyage",
      recommendedToursTitle: "Circuits Privés Recommandés",
      recommendedToursHeading: "Vivez cet itinéraire avec nos guides locaux de Marrakech",
      moreGuidesTitle: "Autres Guides du Maroc",
    },
    contactPage: {
      eyebrow: "Planifiez Votre Voyage",
      title: "Parlez-nous de votre Maroc idéal",
      subtitle: "Un spécialiste basé à Marrakech vous répond sous 24h avec une proposition personnalisée.",
      getInTouch: "Contactez-Nous",
      heading: "Échangeons sur votre projet",
      body: "Qu'il s'agisse d'une escapade de 3 jours dans le désert ou d'un grand tour de deux semaines, nous adaptons tout à votre rythme.",
      aiTitle: "Besoin d'idées immédiates ?",
      aiBody: "Discutez avec Smily pour composer un itinéraire personnalisé étape par étape en temps réel.",
      aiLink: "Lancer l'Architecte IA Smily",
      officeTitle: "Notre bureau à Marrakech",
      phoneTitle: "Appel ou WhatsApp",
      phoneAvailability: "Disponible 24h/24 et 7j/7",
      emailTitle: "Écrivez-nous",
      selectedTourLabel: "Circuit ou Activité Sélectionné(e)",
      customOptionDefault: "Voyage Sur-Mesure (Précisez ci-dessous)",
      nameLabel: "Nom Complet *",
      emailLabel: "Adresse E-mail *",
      phoneLabel: "WhatsApp ou Téléphone *",
      datesLabel: "Dates de Voyage (Approx / Exactes) *",
      travelersLabel: "Nombre de Voyageurs",
      notesLabel: "Souhaits Particuliers & Questions",
      notesPlaceholder: "Précisez votre hôtel de prise en charge, niveau de bivouac désert, allergies alimentaires...",
      submitBtn: "Envoyer une Demande de Réservation",
      submittingBtn: "Envoi en cours...",
      whatsappBtn: "Envoyer via WhatsApp",
      receivedBadge: "Demande Reçue",
      thankYouPrefix: "Shukran,",
      sendAnother: "Nouvelle demande",
      sendViaWhatsapp: "Envoyer aussi par WhatsApp",
    },
    legal: {
      privacyBadge: "Confidentialité & Confiance",
      privacyTitle: "Politique de Confidentialité",
      privacySubtitle: "Comment Extra Smile Travel protège et gère vos données de voyage.",
      privacyCardTitle: "Engagement de Protection des Données",
      privacyEffective: "Date d'effet : Décembre 2026",
      termsBadge: "Accord de Réservation",
      termsTitle: "Conditions Générales",
      termsSubtitle: "Conditions transparentes de réservation et d'annulation pour nos circuits privés au Maroc.",
      termsCardTitle: "Conditions de Réservation et Voyage",
      termsCardSubtitle: "Extra Smile Travel — Agence de Voyages Officielle Agréée",
    },
  },

  ES: {
    nav: {
      tours: "Tours y Actividades",
      destinations: "Destinos",
      about: "Nosotros",
      reviews: "Opiniones",
      journal: "Blog de Viaje",
      contact: "Contacto",
      tripBuilder: "A Medida",
      buildYourTrip: "Diseña tu Viaje",
      bookNow: "Reservar Ahora",
      language: "Idioma",
      currency: "Moneda",
    },
    common: {
      from: "desde",
      day: "día",
      days: "días",
      guests: "viajeros",
      duration: "Duración",
      category: "Categoría",
      instantQuote: "Presupuesto Rápido",
      whatsappBooking: "Consultar por WhatsApp",
      viewDetails: "Ver Itinerario Completo",
      exploreTours: "Explorar Todos los Tours",
      tailorMade: "Viaje a Medida",
      overnight: "Alojamiento",
      licensedGuide: "Guía Local Oficial Certificado",
      privateTransport: "Transporte Privado Climatizado",
      priceOnRequest: "Precio bajo consulta",
      perPerson: "por persona",
      totalEstimated: "Total Estimado",
      selectPartySize: "Seleccione número de viajeros",
      home: "Inicio",
      readMore: "Leer más",
      readLess: "Leer menos",
      viewAll: "Ver todo",
      allCategories: "Todas las Categorías",
      backToHome: "Volver al Inicio",
    },
    hero: {
      eyebrow: "Reino de Marruecos · Marrakech · Sahara · Atlas",
      titleLine1: "Descubre el alma",
      titleLine2: "eterna de Marruecos.",
      subtitle:
        "Expediciones privadas al Sahara, rutas por antiguas kasbahs y escapadas al Alto Atlas a tu propio ritmo.",
      primaryCta: "Explorar Viajes",
      secondaryCta: "Diseñar Mi Viaje",
    },
    trustBadges: {
      badge1Title: "Operador Autorizado",
      badge1Desc: "Certificado por el Ministerio de Turismo",
      badge2Title: "Valoración 5.0 / 5",
      badge2Desc: "Excelencia en TripAdvisor y Google",
      badge3Title: "Tours 100% Privados",
      badge3Desc: "Flota VIP dedicada y chóferes expertos",
      badge4Title: "Cero Riesgo de Reserva",
      badge4Desc: "Cancelación gratuita 24h/48h y cambios flexibles",
    },
    home: {
      featuredEyebrow: "Circuitos Exclusivos Multi-Día",
      featuredTitleLine1: "Rutas dignas",
      featuredTitleLine2: "de recordar",
      featuredCta: "Ver todos los tours",
      privateLabel: "100% Privado",
      circuitLabel: "Circuito",
      activitiesEyebrow: "Explorar por actividad",
      activitiesTitle: "Qué hacer en Marruecos",
      activitiesSubtitle:
        "Desde campamentos de lujo en el Sahara y rutas por el Alto Atlas hasta vuelos en globo al amanecer y medinas milenarias.",
      activitiesViewAll: "Ver todos los viajes",
      activityCats: {
        all: "Todas las Actividades",
        desert: "Desierto y Dunas",
        mountain: "Montañas y Valles",
        culture: "Cultura y Zocos",
        coastal: "Océano y Costa",
        adventure: "Aire y Aventura",
      },
      exploreActivity: "Explorar Actividad",
      showLess: "Mostrar menos",
      checkRestPrefix: "Ver el resto (",
      checkRestSuffix: " más)",
      combineTitle: "¿Quieres combinar varias actividades en un viaje a medida?",
      combineSubtitle:
        "Usa nuestro Arquitecto de Viajes IA o deja que nuestro equipo local diseñe un itinerario para tus fechas exactas.",
      combineCta: "Crear Viaje a Medida",
      builderEyebrow: "Diseñador a Medida",
      builderTitleLine1: "¿No encuentras tu ruta exacta?",
      builderTitleLine2: "Diseñemos el viaje de tus sueños.",
      builderBody:
        "Indícanos tu destino, días e intereses. Nuestro asistente inteligente crea la combinación ideal de tours privados, medinas históricas y campamentos de lujo en 60 segundos.",
      builderCta: "Diseña tu Viaje",
      builderNote: "100% privado · Presupuesto gratuito",
      builderFeat1Title: "Cualquier Ciudad",
      builderFeat1Desc: "De Marrakech al Sahara y Chefchaouen",
      builderFeat2Title: "Cualquier Grupo",
      builderFeat2Desc: "Viajeros solos, parejas, familias y grupos",
      builderFeat3Title: "Días Flexibles",
      builderFeat3Desc: "Desde escapadas de 1 día hasta rutas de 14 días",
      builderFeat4Title: "Privado y Oficial",
      builderFeat4Desc: "Chófer dedicado, guía y soporte WhatsApp 24/7",
      journalEyebrow: "Diario de Viaje y Guías",
      journalTitle: "Historias, guías y consejos locales",
      journalSubtitle:
        "Consejos prácticos, listas de equipaje, etiqueta en los zocos y secretos de nuestros guías locales marroquíes.",
      journalCta: "Ver Todas las Guías",
      readGuide: "Leer Guía",
      finalCtaEyebrow: "Cuando estés listo",
      finalCtaTitle: "Tu Marruecos te espera",
      finalCtaSubtitle:
        "Cuéntanos tus fechas y sueños — te enviaremos un itinerario personalizado en menos de 24 horas.",
      finalCtaPrimary: "Empezar a planificar",
      finalCtaWhatsapp: "Chatear en WhatsApp",
    },
    coverflow: {
      eyebrow: "Explorar por Región",
      title: "Destinos de Marruecos",
      subtitle: "Desde las dunas doradas del Sahara hasta murallas atlánticas y ciudades imperiales.",
      exploreCta: "Explorar Región",
      dragHint: "Arrastra o haz clic para explorar",
    },
    deserts: {
      eyebrow: "¿Qué Desierto de Marruecos es Para Ti?",
      titleLine1: "Desierto de Agafay vs.",
      titleLine2: "Dunas del Sahara Merzouga",
      subtitle:
        "¿Poco tiempo cerca de Marrakech o sueñas con inmensas dunas doradas? Compara las dos experiencias emblemáticas del desierto marroquí.",
      tabCards: "Comparativa Visual",
      tabCompare: "Tabla Detallada",
      tabQuiz: "Test de 60 Segundos",
      agafayTag: "A 45 Min de Marrakech",
      agafayBadge: "Ideal 1 Día / 1 Noche",
      agafayTitle: "Desierto de Piedra de Agafay",
      agafayDesc:
        "Colinas lunares de piedra blanca frente a los picos nevados del Alto Atlas. Ideal para paseos en camello al atardecer, quads y cenas bajo las estrellas.",
      saharaTag: "Erg Chebbi · Sur de Marruecos",
      saharaBadge: "Expedición 3-4 Días",
      saharaTitle: "Dunas del Sahara de Merzouga",
      saharaDesc:
        "Imponentes dunas doradas de 150 metros sobre antiguas rutas caravaneras. Cruza el Alto Atlas y Aït Ben Haddou hacia campamentos de lujo.",
      exploreAgafay: "Ver Tours a Agafay",
      exploreSahara: "Ver Tours a Merzouga",
      whatsappBtn: "Consultar con Experto",
    },
    tripAdvisor: {
      eyebrow: "Reseñas Verificadas",
      title: "Elegido por miles de viajeros",
      excellent: "EXCELENTE",
      basedOn: "Basado en opiniones verificadas en",
      verifiedReviews: "Viajero Verificado",
      readAllBtn: "Ver Todas las Reseñas en Tripadvisor",
      writeReview: "Escribir una opinión",
      contributions: "aportaciones",
    },
    calculator: {
      title: "Calculadora de Precios — Tour Privado",
      subtitle: "Estimación transparente según el número de viajeros y categoría de viaje deseada.",
      adults: "Adultos (12+ años)",
      children: "Niños (2-11 años)",
      vehicleType: "Vehículo Privado Incluido",
      comfortOption: "Categoría de Alojamiento y Experiencia",
      standard: "Confort Auténtico (Riads tradicionales & 3-4 Estrellas)",
      deluxe: "Encanto Superior (Riads boutique & Campamento desierto)",
      luxury: "Firma Real (Palacios 5 Estrellas & Domos VIP Sahara)",
      bookThisConfiguration: "Solicitar Reserva con esta Selección",
    },
    footer: {
      promiseTitle: "Nuestra Promesa",
      promiseBody:
        "En Extra Smile Travel te recibimos como en familia. Tu seguridad, comodidad y alegría auténtica son nuestra prioridad para crear un viaje inolvidable por Marruecos.",
      usefulLinksTitle: "Enlaces Útiles",
      linkWhy: "Por qué somos diferentes",
      linkTours: "Tours Privados en Marruecos",
      linkDestinations: "Destinos y Sahara",
      linkReviews: "Opiniones de Viajeros",
      linkJournal: "Blog y Consejos",
      linkBuilder: "Diseña tu Viaje con IA",
      linkContact: "Planifica tu Viaje",
      contactTitle: "Información de Contacto",
      emailLabel: "Correo:",
      phoneLabel: "Teléfono:",
      operatorLocation: "Marrakech, Marruecos · Operador Oficial Autorizado",
      brandTagline:
        "Viajes privados y circuitos exclusivos por Marruecos con chóferes dedicados y guías turísticos oficiales.",
      quickLinks: "Enlaces Rápidos",
      destinations: "Destinos Destacados",
      contactUs: "Contacto y Asistencia",
      rightsReserved: "Todos los derechos reservados.",
      privacyPolicy: "Política de Privacidad",
      termsOfService: "Términos y Condiciones",
      registeredNote: "Operador Marroquí Autorizado · Sede en Marrakech",
    },
    toursPage: {
      badgeSuffix: "Experiencias a Medida",
      title: "Encuentra tu viaje perfecto",
      subtitle:
        "Desde excursiones de un día al Atlas hasta grandes rutas por el Sahara — cada viaje está hecho con una sonrisa extra.",
      searchPlaceholder: "Buscar destinos, tours...",
      allDurations: "Todos",
      day1: "1 Día",
      days2: "2 Días",
      days3to5: "3-5 Días",
      days6plus: "6+ Días",
      sortFeatured: "Destacados",
      sortShortest: "Duración: Menor",
      sortLongest: "Duración: Mayor",
      popularBadge: "Popular",
      allCategories: "Todas",
      clearFilters: "Limpiar filtros",
      noResults: "No hay tours que coincidan con tus filtros.",
      showMore: "Ver todo el grupo",
      showingCount: "Mostrando",
    },
    tourDetail: {
      dailyDepartures: "Salidas Diarias",
      highlightsTitle: "Lo Más Destacado",
      galleryTitle: "Momentos Reales en Esta Ruta",
      galleryBadge: "Fotos Auténticas de Viajeros",
      itineraryTitle: "Itinerario Detallado",
      routeStopsTitle: "Paradas Panorámicas",
      inclusionsTitle: "Qué Incluye",
      exclusionsTitle: "Qué No Incluye",
      faqTitle: "Preguntas Frecuentes",
      sendEnquiry: "Enviar Solicitud de Reserva",
      bookWhatsapp: "Enviar por WhatsApp",
      trust1: "Tour 100% Privado — Sin grupos con desconocidos",
      trust2: "Cancelación gratuita hasta 24 horas antes",
      trust3: "Coordinación directa por WhatsApp con tu guía",
      questionsTitle: "¿Tienes preguntas o peticiones especiales?",
      questionsSubtitle: "Habla directamente con nuestro equipo local en Marrakech por WhatsApp.",
      customBannerBadge: "Itinerario a Medida",
      customBannerTitle: "¿Quieres personalizar este tour o combinar rutas?",
      customBannerDesc:
        "Chatea con Smily, nuestro asistente IA, para añadir campamentos de lujo en el desierto o adaptar tus fechas.",
      customBannerBtn: "Personalizar con Smily",
      similarEyebrow: "Recomendaciones",
      similarTitle: "Experiencias Similares",
      viewAllTours: "Ver todos los tours",
      printItinerary: "Imprimir / Guardar",
    },
    destinationsPage: {
      eyebrow: "Destinos de Marruecos",
      title: "Destinos y Regiones por Categoría",
      subtitle:
        "Desde ciudades costeras en el Atlántico y el Sahara dorado hasta Marrakech y las cumbres del Alto Atlas.",
      bestLabel: "Ideal:",
      viewDestinationPrefix: "Ver tours en",
      viewDestinationSuffix: "",
      aiEyebrow: "Arquitecto de Viajes IA",
      aiTitle: "¿No sabes qué regiones de Marruecos combinar?",
      aiBody:
        "Chatea con Smily para diseñar en segundos un circuito fluido entre desierto, montañas y ciudades imperiales.",
      aiPrimaryCta: "Crear Viaje con Smily",
      aiSecondaryCta: "Explorar Todos los Tours",
    },
    aboutPage: {
      eyebrow: "Nuestra Historia",
      title: "Una familia al borde del desierto",
      subtitle: "Doce años, una promesa: viajes que te hacen sonreír desde el corazón.",
      rootsEyebrow: "Nuestras Raíces",
      rootsTitle: "Extra Smile Travel nació en 2012 en un pequeño riad de Derb Sidi Bouloukat en Marrakech.",
      rootsBody:
        "Nuestro fundador Hassan recibió a dos viajeros con un té a la menta y terminó guiándolos por todo el país. Hoy somos un equipo autorizado de guías, conductores, cocineros y narradores de Marrakech, Merzouga, Fez y el Alto Atlas.",
      promiseEyebrow: "Nuestra Promesa",
      promiseTitleLine1: "Equipo cercano,",
      promiseTitleLine2: "corazón inmenso",
      values: [
        { title: "Agencia 100% local", desc: "Equipo marroquí con salarios justos durante todo el año." },
        { title: "Turismo responsable", desc: "Optimizamos rutas cuidando los valles del Atlas y el desierto." },
        { title: "Cero trampas turísticas", desc: "Sin paradas comerciales forzadas. Autenticidad garantizada." },
        { title: "100% A Medida", desc: "Cada itinerario es flexible hasta que sea perfecto para ti." },
      ],
      ctaAi: "Diseñar con Smily IA",
      ctaTeam: "Conoce al equipo en Marrakech",
    },
    testimonialsPage: {
      eyebrow: "Voces del Camino",
      title: "Más de 8.400 Sonrisas y Viajes Inolvidables",
      subtitle: "Reseñas reales de viajeros de todo el mundo que exploraron Marruecos con Extra Smile Travel.",
      ratingBadge: "Calificación 4.9 / 5.0 en TripAdvisor",
    },
    blogPage: {
      eyebrow: "Diario de Viaje Práctico",
      title: "Guías de Viaje por Marruecos y Consejos",
      subtitle:
        "Seguridad en senderismo por el Atlas, equipaje para el Sahara, etiqueta en zocos y consejos de guías oficiales.",
      filterTopics: "Filtrar Temas:",
      allGuides: "Todas las Guías",
      readFullGuide: "Leer Guía Completa",
      exploreGuide: "Explorar Guía",
      backToGuides: "Todas las Guías de Marruecos",
      recommendedToursTitle: "Tours Privados Recomendados",
      recommendedToursHeading: "Vive esta ruta con nuestros guías locales en Marrakech",
      moreGuidesTitle: "Más Guías de Marruecos",
    },
    contactPage: {
      eyebrow: "Planifica Tu Viaje",
      title: "Cuéntanos tu viaje ideal a Marruecos",
      subtitle: "Un especialista en Marrakech te responderá en menos de 24 horas con un itinerario a medida.",
      getInTouch: "Contáctanos",
      heading: "Nos encantará escucharte",
      body: "Ya sea una escapada de 3 días al desierto o una gran ruta de dos semanas, diseñamos todo a tu ritmo sin presiones.",
      aiTitle: "¿Quieres sugerencias al instante?",
      aiBody: "Chatea con Smily para diseñar un itinerario en tiempo real paso a paso.",
      aiLink: "Abrir Diseñador IA Smily",
      officeTitle: "Visita nuestra oficina en Marrakech",
      phoneTitle: "Llama o WhatsApp",
      phoneAvailability: "Disponible 24/7",
      emailTitle: "Escríbenos",
      selectedTourLabel: "Tour o Actividad Seleccionada",
      customOptionDefault: "Viaje a Medida Personalizado (Especificar abajo)",
      nameLabel: "Tu Nombre *",
      emailLabel: "Correo Electrónico *",
      phoneLabel: "WhatsApp o Teléfono *",
      datesLabel: "Fechas de Viaje (Aprox / Exactas) *",
      travelersLabel: "Número de Viajeros",
      notesLabel: "Peticiones Especiales y Dudas",
      notesPlaceholder: "Cuéntanos tu hotel de recogida, categoría de campamento en el desierto, dieta...",
      submitBtn: "Enviar Solicitud de Reserva",
      submittingBtn: "Enviando consulta...",
      whatsappBtn: "Enviar por WhatsApp",
      receivedBadge: "Solicitud Recibida",
      thankYouPrefix: "Shukran,",
      sendAnother: "Enviar otra consulta",
      sendViaWhatsapp: "Enviar también por WhatsApp",
    },
    legal: {
      privacyBadge: "Privacidad y Confianza",
      privacyTitle: "Política de Privacidad",
      privacySubtitle: "Cómo Extra Smile Travel protege y gestiona tu información personal de viaje.",
      privacyCardTitle: "Compromiso de Privacidad de Datos",
      privacyEffective: "Fecha de vigencia: Diciembre 2026",
      termsBadge: "Acuerdo de Reserva",
      termsTitle: "Términos y Condiciones",
      termsSubtitle: "Políticas claras de reserva y cancelación para nuestros viajes privados por Marruecos.",
      termsCardTitle: "Condiciones de Reserva y Viaje",
      termsCardSubtitle: "Extra Smile Travel — Agencia de Viajes Marroquí Autorizada",
    },
  },

  AR: {
    nav: {
      tours: "الجولات والأنشطة",
      destinations: "الوجهات",
      about: "من نحن",
      reviews: "آراء العملاء",
      journal: "دليل السفر",
      contact: "اتصل بنا",
      tripBuilder: "صمم رحلتك",
      buildYourTrip: "صمم رحلتك",
      bookNow: "احجز الآن",
      language: "اللغة",
      currency: "العملة",
    },
    common: {
      from: "ابتداءً من",
      day: "يوم",
      days: "أيام",
      guests: "مسافرين",
      duration: "المدة",
      category: "التصنيف",
      instantQuote: "عرض سعر فوري",
      whatsappBooking: "تواصل عبر واتساب",
      viewDetails: "تفاصيل البرنامج الكامل",
      exploreTours: "استكشف كل الرحلات",
      tailorMade: "رحلة مخصصة",
      overnight: "المبيت",
      licensedGuide: "مرشد سياحي محلي معتمد",
      privateTransport: "نقل سياحي خاص ومكيف",
      priceOnRequest: "السعر عند الطلب",
      perPerson: "للشخص الواحد",
      totalEstimated: "المجموع التقديري",
      selectPartySize: "اختر عدد المسافرين",
      home: "الرئيسية",
      readMore: "اقرأ المزيد",
      readLess: "أقل",
      viewAll: "عرض الكل",
      allCategories: "جميع الفئات",
      backToHome: "العودة إلى الرئيسية",
    },
    hero: {
      eyebrow: "المملكة المغربية · مراكش · الصحراء · الأطلس",
      titleLine1: "اكتشف الروح",
      titleLine2: "الأصيلة للمغرب.",
      subtitle: "رحلات صحراوية خاصة، قصبات تاريخية، واستكشاف جبال الأطلس الكبير وفق إيقاعكم الخاص.",
      primaryCta: "استكشف الرحلات",
      secondaryCta: "صمم رحلتك",
    },
    trustBadges: {
      badge1Title: "وكالة مرخصة رسمياً",
      badge1Desc: "معتمدة من وزارة السياحة المغربية",
      badge2Title: "تقييم 5.0 / 5",
      badge2Desc: "تميز على TripAdvisor و Google",
      badge3Title: "رحلات خاصة 100%",
      badge3Desc: "سيارات VIP حديثة وسائقون محترفون",
      badge4Title: "مرونة تامة بالحجز",
      badge4Desc: "إلغاء مجاني قبل 24/48 ساعة",
    },
    home: {
      featuredEyebrow: "برامج سياحية متعددة الأيام",
      featuredTitleLine1: "مسارات تستحق",
      featuredTitleLine2: "أن تُخلد في الذاكرة",
      featuredCta: "عرض جميع الرحلات",
      privateLabel: "خاصة 100%",
      circuitLabel: "جولة",
      activitiesEyebrow: "تصفح حسب النشاط",
      activitiesTitle: "تجارب لا تُفوت في المغرب",
      activitiesSubtitle:
        "من المخيمات الصحراوية الفاخرة تحت النجوم ورحلات جبال الأطلس إلى المنطاد عند الشروق واستكشاف المدن العتيقة.",
      activitiesViewAll: "استكشف كل الرحلات",
      activityCats: {
        all: "كل الأنشطة",
        desert: "الصحراء والكثبان",
        mountain: "الجبال والوديان",
        culture: "الثقافة والأسواق",
        coastal: "الساحل والمحيط",
        adventure: "المغامرة والطيران",
      },
      exploreActivity: "اكتشف النشاط",
      showLess: "عرض أقل",
      checkRestPrefix: "عرض البقية (",
      checkRestSuffix: " إضافية)",
      combineTitle: "هل ترغب في الجمع بين عدة أنشطة في رحلة مخصصة؟",
      combineSubtitle: "استخدم مخطط الرحلات الذكي أو دع فريقنا المحلي يصمم برنامجاً يناسب تواريخكم بدقة.",
      combineCta: "صمم رحلة مخصصة",
      builderEyebrow: "مهندس الرحلات المخصصة",
      builderTitleLine1: "لم تجد المسار المطابق لرغبتك؟",
      builderTitleLine2: "لنصمم رحلة أحلامك معاً.",
      builderBody:
        "أخبرنا بوجهتك وعدد الأيام واهتماماتك، ليقوم مخطط الرحلات الذكي باقتراح أفضل توليفة من الجولات الخاصة والمخيمات الصحراوية في 60 ثانية.",
      builderCta: "صمم رحلتك الآن",
      builderNote: "رحلات خاصة 100% · عرض سعر مجاني",
      builderFeat1Title: "أي مدينة مغربية",
      builderFeat1Desc: "من مراكش إلى الصحراء وشفشاون",
      builderFeat2Title: "أي عدد مسافرين",
      builderFeat2Desc: "أفراد، أزواج، عائلات ومجموعات خاصة",
      builderFeat3Title: "مدة مرنة",
      builderFeat3Desc: "من يوم واحد إلى جولات 14 يوماً",
      builderFeat4Title: "خاص ومرخص",
      builderFeat4Desc: "سائق خاص، مرشد ودعم واتساب 24/7",
      journalEyebrow: "دليل ونصائح السفر",
      journalTitle: "قصص، أدلة ونصائح محلية",
      journalSubtitle: "إرشادات عملية وقوائم سفر ونصائح من مرشدينا المحليين المعتمدين في المغرب.",
      journalCta: "استكشف كل الأدلة",
      readGuide: "اقرأ الدليل",
      finalCtaEyebrow: "نحن جاهزون لخدمتكم",
      finalCtaTitle: "المغرب في انتظاركم",
      finalCtaSubtitle: "شاركونا تواريخكم وأحلامكم — وسنرسل لكم برنامجاً مخصصاً خلال 24 ساعة.",
      finalCtaPrimary: "ابدأ التخطيط الآن",
      finalCtaWhatsapp: "تواصل عبر واتساب",
    },
    coverflow: {
      eyebrow: "اكتشف حسب المنطقة",
      title: "الوجهات المغربية",
      subtitle: "من كثبان الصحراء الذهبية إلى أسوار المحيط الأطلسي والمدن الإمبراطورية.",
      exploreCta: "استكشف المنطقة",
      dragHint: "اسحب أو انقر لاستكشاف الوجهات",
    },
    deserts: {
      eyebrow: "أي صحراء تناسب رحلتكم؟",
      titleLine1: "صحراء أكفاي الصخرية مقابل",
      titleLine2: "كثبان مرزوكة الذهبية",
      subtitle: "وقتك محدود قرب مراكش أم تحلم بالكثبان الذهبية الشاهقة؟ قارن بين أبرز تجربتين صحراويتين في المغرب.",
      tabCards: "مقارنة سريعة",
      tabCompare: "مقارنة تفصيلية",
      tabQuiz: "اختبار في 60 ثانية",
      agafayTag: "45 دقيقة من مراكش",
      agafayBadge: "مثالية ليوم واحد أو ليلة",
      agafayTitle: "صحراء أكفاي الصخرية",
      agafayDesc: "تلال صخرية ساحرة مطلة على قمم الأطلس المغطاة بالثلوج. مثالية لركوب الجمال والكواد وعشاء فاخر تحت النجوم.",
      saharaTag: "عرق الشبي · جنوب المغرب",
      saharaBadge: "رحلة 3-4 أيام",
      saharaTitle: "كثبان صحراء مرزوكة",
      saharaDesc: "كثبان رملية ذهبية بارتفاع 150 متراً. اعبروا جبال الأطلس وقصبة آيت بن حدو نحو مخيمات فاخرة تحت سماء الصحراء.",
      exploreAgafay: "اكتشف رحلات أكفاي",
      exploreSahara: "اكتشف رحلات مرزوكة",
      whatsappBtn: "اسأل خبيراً محلياً",
    },
    tripAdvisor: {
      eyebrow: "تقييمات مسافرين حقيقية",
      title: "ثقة آلاف الضيوف من حول العالم",
      excellent: "ممتاز",
      basedOn: "بناءً على تقييمات موثقة على",
      verifiedReviews: "مسافر موثق",
      readAllBtn: "اقرأ كل التقييمات على Tripadvisor",
      writeReview: "اكتب تقييماً",
      contributions: "مشاركات",
    },
    calculator: {
      title: "حاسبة أسعار الجولات السياحية الخاصة",
      subtitle: "تقدير دقيق وشفاف لتكلفة رحلتكم بناءً على عدد الأشخاص ومستوى الإقامة.",
      adults: "البالغين (12+ سنة)",
      children: "الأطفال (2-11 سنة)",
      vehicleType: "سيارة سياحية خاصة مشمولة",
      comfortOption: "مستوى الإقامة والتجربة",
      standard: "راحة أصيلة (رياض تقليدي وفنادق 3-4 نجوم)",
      deluxe: "سحر متميز (رياض بوتيك ومخيم صحراوي راقٍ)",
      luxury: "ملكي فاخر (قصور 5 نجوم وخيام VIP في الرمال)",
      bookThisConfiguration: "احجز أو استفسر عن هذا البرنامج",
    },
    footer: {
      promiseTitle: "وعدنا لكم",
      promiseBody: "في إكسترا سمايل ترافل نرحب بكم كأفراد عائلتنا. سلامتكم وراحتكم وسعادتكم هي أولويتنا القصوى لصناعة ذكريات لا تُنسى في المغرب.",
      usefulLinksTitle: "روابط مفيدة",
      linkWhy: "لماذا نحن مميزون",
      linkTours: "جولات خاصة في المغرب",
      linkDestinations: "الوجهات والصحراء",
      linkReviews: "تجارب المسافرين",
      linkJournal: "دليل ونصائح السفر",
      linkBuilder: "صمم رحلتك بالذكاء الاصطناعي",
      linkContact: "خطط لرحلتك",
      contactTitle: "معلومات التواصل",
      emailLabel: "البريد الإلكتروني:",
      phoneLabel: "الهاتف:",
      operatorLocation: "مراكش، المغرب · وكالة سياحية معتمدة",
      brandTagline: "رحلات خاصة أصيلة وجولات صحراوية استثنائية في المغرب برفقة سائقين محترفين ومرشدين سياحيين معتمدين.",
      quickLinks: "روابط سريعة",
      destinations: "أبرز الوجهات",
      contactUs: "التواصل والاستفسارات",
      rightsReserved: "جميع الحقوق محفوظة.",
      privacyPolicy: "سياسة الخصوصية",
      termsOfService: "الشروط والأحكام",
      registeredNote: "وكالة سياحية مغربية مرخصة · مراكش",
    },
    toursPage: {
      badgeSuffix: "تجربة مصممة بعناية",
      title: "اعثر على رحلتك المثالية",
      subtitle: "من رحلات اليوم الواحد إلى جبال الأطلس حتى مغامرات الصحراء الكبرى — كل رحلة تُصمم بابتسامة إضافية.",
      searchPlaceholder: "ابحث عن وجهة أو جولة...",
      allDurations: "الكل",
      day1: "يوم واحد",
      days2: "يومان",
      days3to5: "3-5 أيام",
      days6plus: "6+ أيام",
      sortFeatured: "المميزة",
      sortShortest: "المدة: الأقصر",
      sortLongest: "المدة: الأطول",
      popularBadge: "شائع",
      allCategories: "الكل",
      clearFilters: "مسح الفلاتر",
      noResults: "لا توجد رحلات تطابق بحثكم حالياً.",
      showMore: "عرض كامل المجموعة",
      showingCount: "عرض",
    },
    tourDetail: {
      dailyDepartures: "رحلات يومية",
      highlightsTitle: "أبرز مميزات التجربة",
      galleryTitle: "لحظات حية من هذه الرحلة",
      galleryBadge: "صور حقيقية للمسافرين",
      itineraryTitle: "تفاصيل البرنامج اليومي",
      routeStopsTitle: "محطات المسار السياحية",
      inclusionsTitle: "ما يشمله البرنامج",
      exclusionsTitle: "غير مشمول",
      faqTitle: "الأسئلة الشائعة",
      sendEnquiry: "إرسال طلب الحجز أو الاستفسار",
      bookWhatsapp: "إرسال عبر واتساب",
      trust1: "جولة خاصة 100% — بدون مجموعات غريبة",
      trust2: "إلغاء مجاني حتى 24 ساعة قبل الموعد",
      trust3: "تنسيق مباشر عبر واتساب مع المرشد",
      questionsTitle: "هل لديكم أسئلة أو طلبات خاصة؟",
      questionsSubtitle: "تحدثوا مباشرة مع فريقنا المحلي في مراكش عبر واتساب.",
      customBannerBadge: "برنامج مخصص بالكامل",
      customBannerTitle: "هل تريدون تعديل هذا المسار أو دمج رحلات أخرى؟",
      customBannerDesc: "تحدثوا مع Smily لإضافة مخيمات فاخرة في الصحراء أو تعديل التواريخ وفق رغبتكم.",
      customBannerBtn: "تخصيص مع Smily",
      similarEyebrow: "توصيات",
      similarTitle: "تجارب مشابهة",
      viewAllTours: "عرض كل الجولات",
      printItinerary: "طباعة / حفظ البرنامج",
    },
    destinationsPage: {
      eyebrow: "الوجهات المغربية",
      title: "الوجهات والمناطق حسب التصنيف",
      subtitle: "من المدن الساحلية على المحيط الأطلسي والصحراء الذهبية إلى مراكش وقمم جبال الأطلس الكبير.",
      bestLabel: "الأفضل:",
      viewDestinationPrefix: "عرض جولات",
      viewDestinationSuffix: "",
      aiEyebrow: "مهندس الرحلات الذكي",
      aiTitle: "هل تحتارون بين المناطق المغربية التي يمكن دمجها؟",
      aiBody: "تحدثوا مع Smily لتصميم برنامج متكامل بين الصحراء والجبال والمدن الإمبراطورية في ثوانٍ.",
      aiPrimaryCta: "صمم رحلة مع Smily",
      aiSecondaryCta: "استكشف كل الجولات",
    },
    aboutPage: {
      eyebrow: "قصتنا",
      title: "عائلة على مشارف الصحراء",
      subtitle: "اثنا عشر عاماً، وعد واحد: سفر يمنحكم ابتسامة حقيقية من القلب.",
      rootsEyebrow: "جذورنا",
      rootsTitle: "انطلقت Extra Smile Travel عام 2012 من رياض صغير في مراكش.",
      rootsBody: "رحب مؤسسنا حسن بمسافرين مع كأس شاي بالنعناع وقادهم لاكتشاف المغرب. اليوم نحن فريق مرخص من المرشدين والسائقين المحترفين من مراكش ومرزوكة وفاس والأطلس الكبير.",
      promiseEyebrow: "وعدنا",
      promiseTitleLine1: "فريق محلي،",
      promiseTitleLine2: "شغف لا حدود له",
      values: [
        { title: "إدارة محلية مستقلة", desc: "فريق مغربي 100% يعمل وفق أعلى معايير الضيافة." },
        { title: "سياحة مسؤولة", desc: "نحترم البيئة الجبلية والمجتمعات القروية المحلية." },
        { title: "بلا محطات تسوق إجبارية", desc: "تجربة أصيلة خالية تماماً من الضغوط التجارية." },
        { title: "تخصيص 100%", desc: "كل برنامج مرن حتى يناسب ذوقكم بالكامل." },
      ],
      ctaAi: "صمم مع Smily",
      ctaTeam: "تواصل مع فريقنا بمراكش",
    },
    testimonialsPage: {
      eyebrow: "أصوات المسافرين",
      title: "أكثر من 8,400 ابتسامة ورحلة لا تُنسى",
      subtitle: "تجارب حقيقية لمسافرين من حول العالم استكشفوا المغرب مع Extra Smile Travel.",
      ratingBadge: "تقييم 4.9 / 5.0 على TripAdvisor",
    },
    blogPage: {
      eyebrow: "دليل السفر العملي",
      title: "أدلة السفر في المغرب ونصائح الخبراء",
      subtitle: "سلامة المشي في الأطلس، قائمة تجهيز الصحراء، آداب التسوق في الأسواق التقليدية ونصائح مرشدينا.",
      filterTopics: "تصفية المواضيع:",
      allGuides: "كل الأدلة",
      readFullGuide: "اقرأ الدليل الكامل",
      exploreGuide: "تصفح المقال",
      backToGuides: "كل أدلة السفر للمغرب",
      recommendedToursTitle: "رحلات خاصة مقترحة",
      recommendedToursHeading: "عش هذه التجربة مع مرشدينا المحليين في مراكش",
      moreGuidesTitle: "المزيد من أدلة السفر",
    },
    contactPage: {
      eyebrow: "خطط لرحلتك",
      title: "شاركنا تفاصيل رحلتك المثالية في المغرب",
      subtitle: "سيتواصل معك مستشار رحلات محلي من مراكش خلال 24 ساعة ببرنامج مخصص.",
      getInTouch: "تواصل معنا",
      heading: "يسعدنا سماع خططكم",
      body: "سواء كانت رحلة 3 أيام إلى الصحراء أو جولة شاملة لأسبوعين، نصمم كل تفصيل على مقاسكم.",
      aiTitle: "هل تريدون مقترحات فورية؟",
      aiBody: "تحدثوا مع Smily لتصميم برنامج سفر خطوة بخطوة في الوقت الفعلي.",
      aiLink: "فتح مهندس الرحلات الذكي Smily",
      officeTitle: "مكتبنا في مراكش",
      phoneTitle: "اتصال أو واتساب",
      phoneAvailability: "متاح 24/7",
      emailTitle: "راسلونا",
      selectedTourLabel: "الجولة أو النشاط المختار",
      customOptionDefault: "رحلة مخصصة بالكامل (حدد التفاصيل أدناه)",
      nameLabel: "الاسم الكامل *",
      emailLabel: "البريد الإلكتروني *",
      phoneLabel: "رقم الواتساب أو الهاتف *",
      datesLabel: "تواريخ السفر *",
      travelersLabel: "عدد المسافرين",
      notesLabel: "ملاحظات وطلبات خاصة",
      notesPlaceholder: "أخبرنا بفندق الإقامة، ترقية المخيم الصحراوي، أو أي متطلبات خاصة...",
      submitBtn: "إرسال طلب الحجز أو الاستفسار",
      submittingBtn: "جاري الإرسال...",
      whatsappBtn: "إرسال عبر واتساب",
      receivedBadge: "تم استلام الطلب",
      thankYouPrefix: "شكراً لكم،",
      sendAnother: "إرسال استفسار آخر",
      sendViaWhatsapp: "إرسال أيضاً عبر واتساب",
    },
    legal: {
      privacyBadge: "الخصوصية والثقة",
      privacyTitle: "سياسة الخصوصية",
      privacySubtitle: "كيف تحمي Extra Smile Travel بياناتكم الشخصية وتنظم رحلاتكم.",
      privacyCardTitle: "التزامنا بحماية البيانات",
      privacyEffective: "تاريخ التحديث: ديسمبر 2026",
      termsBadge: "شروط الحجز",
      termsTitle: "الشروط والأحكام",
      termsSubtitle: "سياسات واضحة وشفافة للحجز والإلغاء في رحلاتنا الخاصة بالمغرب.",
      termsCardTitle: "شروط الحجز والسفر",
      termsCardSubtitle: "Extra Smile Travel — وكالة سياحية مغربية مرخصة",
    },
  },
};
