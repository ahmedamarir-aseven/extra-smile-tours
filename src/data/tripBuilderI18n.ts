import type { LanguageCode } from "@/services/i18n";

export interface TripBuilderCopy {
  heroEyebrow: string;
  heroTitle: string;
  heroTitleResults: string;
  heroTitleChat: string;
  heroSubtitle: string;
  heroSubtitleResults: string;
  heroSubtitleChat: string;
  modeQuick: string;
  modeCustom: string;
  modeChat: string;
  liveBadge: string;

  // Quick 3-step wizard
  stepDuration: string;
  stepTravelers: string;
  stepInterests: string;
  stepDurationQuestion: string;
  stepTravelersQuestion: string;
  stepInterestsQuestion: string;
  stepInterestsHint: string;
  customDaysLabel: string;
  customDaysHint: string;
  dayUnit: string;
  daysUnit: string;
  exactDaysLabel: string;
  backBtn: string;
  continueBtn: string;
  createItineraryBtn: string;
  oneDayOption: string;
  custom6PlusOption: string;
  startingRegionLabel: string;

  travelersOptions: Record<
    "solo" | "couple" | "friends" | "family",
    { label: string; sub: string; paceNote: string }
  >;

  // Quick results view
  yourAdventurePrefix: string;
  modifyAnswers: string;
  destinationsHeading: string;
  featuredToursHeading: string;
  featuredToursSub: string;
  exactMatchBadge: string;
  viewDetails: string;
  dayLabel: string;
  dayByDayHeading: string;
  dayByDaySub: string;
  overnightLabel: string;
  hospitalityTitle: string;
  viewPackageLink: string;
  likeItineraryTitle: string;
  likeItinerarySub: string;
  sendReservationBtn: string;
  sendWhatsAppBtn: string;
  customizeStepBtn: string;
  fromLabel: string;

  // Bottom 5-tab custom step-by-step planner
  plannerEyebrow: string;
  plannerTitle: string;
  plannerSubtitle: string;
  tabs: {
    destinations: string;
    experiences: string;
    durationStyle: string;
    itinerary: string;
    request: string;
  };
  whereToGoTitle: string;
  whereToGoSub: string;
  regions: {
    all: string;
    marrakech: string;
    atlas: string;
    desert: string;
    coast: string;
    north: string;
  };
  addStopBtn: string;
  selectedStopBtn: string;
  noStopsTitle: string;
  noStopsSub: string;
  nextPrefix: string;
  mapTitle: string;
  yourTripLabel: string;
  placesLabel: string;
  driveHoursUnit: string;
  perPersonLabel: string;
  clearMapTip: string;

  // Tab 2 Experiences
  experiencesTitle: string;
  experiencesSub: string;
  expCategories: {
    all: string;
    adventure: string;
    nature: string;
    culture: string;
    desert: string;
    wellness: string;
  };
  selectExperienceBtn: string;
  selectedExperienceBtn: string;

  // Tab 3 Duration & Style
  durationStyleTitle: string;
  durationStyleSub: string;
  presetDurationsTitle: string;
  departureDateLabel: string;
  travelersCountLabel: string;
  travelStyleLabel: string;
  stylePrivate: string;
  styleSmallGroup: string;
  paceLabel: string;
  paceOptions: Record<"relaxed" | "balanced" | "active", { label: string; desc: string }>;
  accomLabel: string;
  accomTiers: Record<"self" | "standard" | "riad" | "luxury", { label: string; desc: string }>;
  finishAtLabel: string;
  finishRoundTrip: string;
  finishLastStop: string;

  // Tab 4 Itinerary
  myAdventureTitle: string;
  stopOrderTitle: string;
  bestOrderBtn: string;
  addPlaceLabel: string;
  remainingFreeDays: string;
  roadTransferLabel: string;
  freeDayLabel: string;
  addActivityBtn: string;
  moveToDayLabel: string;
  costEstimateTitle: string;
  sampleRatesBadge: string;
  transportLabel: string;
  activitiesLabel: string;
  accommodationLabel: string;
  estimatedTotalLabel: string;
  estimateDisclaimer: string;
  resetPlannerBtn: string;

  // Tab 5 Request & Booking Modal
  requestTitle: string;
  requestSub: string;
  nameLabel: string;
  emailLabel: string;
  phoneLabel: string;
  notesLabel: string;
  notesPlaceholder: string;
  submittingBtn: string;
  successTitle: string;
  successSub: string;
  sendAnotherBtn: string;
  stickyViewItinerary: string;
  securityNote: string;
}

export const tripBuilderTranslations: Record<LanguageCode, TripBuilderCopy> = {
  EN: {
    heroEyebrow: "Bespoke Morocco Architect",
    heroTitle: "Design Your Moroccan Journey",
    heroTitleResults: "Your Tailored Morocco Itinerary",
    heroTitleChat: "AI Travel Concierge",
    heroSubtitle: "Private vehicle, licensed local guides, and boutique riads. Get a structured itinerary in 3 quick clicks or design every stop on our live map.",
    heroSubtitleResults: "Organized day-by-day route matched to your trip duration, traveler pace, and preferred regions.",
    heroSubtitleChat: "Chat directly with Smily for instant route recommendations tailored to your group.",
    modeQuick: "Quick 3-Step Itinerary",
    modeCustom: "Custom Map Builder",
    modeChat: "AI Concierge Chat",
    liveBadge: "Live",

    stepDuration: "Duration",
    stepTravelers: "Travelers",
    stepInterests: "Interests",
    stepDurationQuestion: "How long is your trip?",
    stepTravelersQuestion: "Who is traveling?",
    stepInterestsQuestion: "What kind of experiences inspire you?",
    stepInterestsHint: "Pick one or more themes to shape your matched tours & daily rhythm.",
    customDaysLabel: "Number of days",
    customDaysHint: "Choose any trip length from 1 to 14 days",
    dayUnit: "day",
    daysUnit: "days",
    exactDaysLabel: "Exact days",
    backBtn: "Back",
    continueBtn: "Continue",
    createItineraryBtn: "Create My Itinerary",
    oneDayOption: "1 Day",
    custom6PlusOption: "Custom (6+ days)",
    startingRegionLabel: "Starting or main region (optional)",

    travelersOptions: {
      solo: {
        label: "Solo",
        sub: "Flexible private discovery",
        paceNote: "Tailored for an independent traveler: immersive local encounters, boutique riads, and unhurried photography time.",
      },
      couple: {
        label: "Couple",
        sub: "Romantic riads & sunsets",
        paceNote: "At a couple's rhythm: sunset camel rides, candlelit riad terraces, and scenic coastal or atlas escapes.",
      },
      friends: {
        label: "Friends",
        sub: "Shared adventure & energy",
        paceNote: "Designed for friends: dynamic dunes, medina street food evenings, and panoramic mountain trails.",
      },
      family: {
        label: "Family",
        sub: "Comfort & multi-age pacing",
        paceNote: "Crafted for families: comfortable private drives, engaging cultural crafts, and relaxed afternoon stops.",
      },
    },

    yourAdventurePrefix: "Day Morocco Adventure",
    modifyAnswers: "Modify Answers",
    destinationsHeading: "Your Trip Destinations",
    featuredToursHeading: "Recommended Tours & Circuits Matching Your Duration",
    featuredToursSub: "Catalog packages aligned with your trip length and destination route",
    exactMatchBadge: "Exact Duration Match",
    viewDetails: "View Tour Details",
    dayLabel: "DAY",
    dayByDayHeading: "Day by day",
    dayByDaySub: "Chronological stage-by-stage schedule with location-matched tours and overnight stays",
    overnightLabel: "Overnight",
    hospitalityTitle: "Included Private Hospitality",
    viewPackageLink: "View Full Package",
    likeItineraryTitle: "Love this itinerary? Let's make it happen!",
    likeItinerarySub: "Our Marrakech team can customize every riad, timing, and private transfer to fit your dates.",
    sendReservationBtn: "Send Reservation Inquiry",
    sendWhatsAppBtn: "Send via WhatsApp",
    customizeStepBtn: "Customize Every Stop",
    fromLabel: "from",

    plannerEyebrow: "Interactive Route Architect",
    plannerTitle: "Prefer choosing every stop yourself?",
    plannerSubtitle: "Pick your destinations on the map, select activities, and review driving times and cost estimates.",
    tabs: {
      destinations: "Destinations",
      experiences: "Experiences",
      durationStyle: "Duration & Style",
      itinerary: "Your Itinerary",
      request: "Request Quote",
    },
    whereToGoTitle: "Where do you want to go?",
    whereToGoSub: "Select cities and desert gateways to build your route map.",
    regions: {
      all: "All",
      marrakech: "Marrakech & Around",
      atlas: "Atlas & Waterfalls",
      desert: "Desert & South",
      coast: "Atlantic Coast",
      north: "Fes & the North",
    },
    addStopBtn: "Add stop",
    selectedStopBtn: "Selected",
    noStopsTitle: "Select at least 1 destination to map your route",
    noStopsSub: "Tap any destination card or click directly on a pin on the map.",
    nextPrefix: "Next",
    mapTitle: "Route Map",
    yourTripLabel: "Your trip",
    placesLabel: "stops",
    driveHoursUnit: "h drive",
    perPersonLabel: "per person",
    clearMapTip: "Tip: Click any pin on the map to add or remove it from your trip.",

    experiencesTitle: "What do you want to experience?",
    experiencesSub: "Showing excursions & guided activities matched to your selected stops.",
    expCategories: {
      all: "All",
      adventure: "Adventure",
      nature: "Nature",
      culture: "Culture",
      desert: "Desert",
      wellness: "Food & Wellness",
    },
    selectExperienceBtn: "Add activity",
    selectedExperienceBtn: "Added",

    durationStyleTitle: "How many days, and what travel style?",
    durationStyleSub: "Adjust your pace, accommodation tier, and trip finish city.",
    presetDurationsTitle: "Duration presets",
    departureDateLabel: "Approximate departure date (optional)",
    travelersCountLabel: "Number of travelers",
    travelStyleLabel: "Travel style",
    stylePrivate: "Private Chauffeur Vehicle",
    styleSmallGroup: "Small Group Tour",
    paceLabel: "Daily pace",
    paceOptions: {
      relaxed: { label: "Relaxed", desc: "Max ~4 hrs driving per day, extra time in riads & medinas" },
      balanced: { label: "Balanced", desc: "Max ~6 hrs scenic driving on transit legs, curated highlights" },
      active: { label: "Active", desc: "Full exploration days covering diverse landscapes & summits" },
    },
    accomLabel: "Accommodation level",
    accomTiers: {
      self: { label: "Book Myself", desc: "Private driver & guides only" },
      standard: { label: "Standard", desc: "Clean 3★ riads & standard camp" },
      riad: { label: "Comfort Riads", desc: "Boutique riads & luxury en-suite camp" },
      luxury: { label: "Luxury Collection", desc: "5★ signature palaces & royal camps" },
    },
    finishAtLabel: "Where should the route end?",
    finishRoundTrip: "Round-trip back to start city",
    finishLastStop: "Finish at last selected destination",

    myAdventureTitle: "My Custom Morocco Adventure",
    stopOrderTitle: "Stop Sequence",
    bestOrderBtn: "Best Route Order",
    addPlaceLabel: "Add another stop:",
    remainingFreeDays: "Extra leisure days placed smoothly across your key stops:",
    roadTransferLabel: "Scenic Drive",
    freeDayLabel: "Leisure & Exploration Day",
    addActivityBtn: "Add activity",
    moveToDayLabel: "Move to Day",
    costEstimateTitle: "Estimated Trip Breakdown",
    sampleRatesBadge: "Indicative private rates",
    transportLabel: "Private Transport & Chauffeur",
    activitiesLabel: "Selected Activities",
    accommodationLabel: "Estimated Riads & Camp",
    estimatedTotalLabel: "Estimated Total",
    estimateDisclaimer: "Indicative private estimate based on seasonal Moroccan riad & 4x4 rates. Final exact quote confirmed via WhatsApp or email.",
    resetPlannerBtn: "Reset Planner",

    requestTitle: "Request Your Tailored Proposal",
    requestSub: "Send your custom route map & selected experiences to our Marrakech travel designers.",
    nameLabel: "Full Name",
    emailLabel: "Email Address",
    phoneLabel: "WhatsApp / Phone",
    notesLabel: "Special Requests (optional)",
    notesPlaceholder: "Flight arrival details, dietary needs, celebrations, preferred riad style...",
    submittingBtn: "Sending Inquiry...",
    successTitle: "Custom Trip Request Received!",
    successSub: "Thank you. Our Marrakech team is reviewing your route and will reply shortly with availability and your tailored quote.",
    sendAnotherBtn: "Send Another Request",
    stickyViewItinerary: "View Itinerary",
    securityNote: "256-bit encrypted inquiry delivery · Fast reply via WhatsApp or email.",
  },

  FR: {
    heroEyebrow: "Architecte de Voyage sur Mesure",
    heroTitle: "Créez votre voyage au Maroc",
    heroTitleResults: "Votre itinéraire sur mesure",
    heroTitleChat: "Concierge IA Maroc",
    heroSubtitle: "Chauffeur privé, guides officiels et riads de charme. Obtenez un programme organisé en 3 clics ou composez chaque étape sur la carte.",
    heroSubtitleResults: "Parcours structuré jour après jour, calé sur votre durée, votre rythme et vos étapes.",
    heroSubtitleChat: "Discutez avec Smily pour recevoir des conseils personnalisés et des circuits adaptés.",
    modeQuick: "Itinéraire Express (3 étapes)",
    modeCustom: "Créateur Carte & Étapes",
    modeChat: "Concierge Chat IA",
    liveBadge: "Live",

    stepDuration: "Durée",
    stepTravelers: "Voyageurs",
    stepInterests: "Envies",
    stepDurationQuestion: "Combien de temps partez-vous ?",
    stepTravelersQuestion: "Qui voyage ?",
    stepInterestsQuestion: "Qu'est-ce qui vous fait rêver ?",
    stepInterestsHint: "Sélectionnez un ou plusieurs thèmes pour adapter les visites et le rythme.",
    customDaysLabel: "Nombre de jours",
    customDaysHint: "Choisissez librement de 1 à 14 jours",
    dayUnit: "jour",
    daysUnit: "jours",
    exactDaysLabel: "Durée exacte",
    backBtn: "Retour",
    continueBtn: "Continuer",
    createItineraryBtn: "Créer mon itinéraire",
    oneDayOption: "1 jour",
    custom6PlusOption: "Sur mesure (6+ jours)",
    startingRegionLabel: "Ville de départ ou région principale",

    travelersOptions: {
      solo: {
        label: "Solo",
        sub: "Liberté & rencontres locales",
        paceNote: "Au rythme d’un voyageur solo : immersions authentiques, riads calmes et arrêts photo à la carte.",
      },
      couple: {
        label: "En couple",
        sub: "Riads intimes & couchers de soleil",
        paceNote: "Au rythme d’un couple : couchers de soleil dans les dunes, belles tables et parenthèses de sérénité.",
      },
      friends: {
        label: "Entre amis",
        sub: "Aventure & découvertes actives",
        paceNote: "Pensé pour un groupe d'amis : bivouac saharien, balades en médina et panoramas de l'Atlas.",
      },
      family: {
        label: "En famille",
        sub: "Confort & rythme doux",
        paceNote: "Conçu pour la famille : trajets confortables, ateliers ludiques et étapes adaptées à tous les âges.",
      },
    },

    yourAdventurePrefix: "Votre aventure au Maroc",
    modifyAnswers: "Modifier mes réponses",
    destinationsHeading: "Les destinations de votre voyage",
    featuredToursHeading: "Circuits & Excursions correspondant à votre durée",
    featuredToursSub: "Programmes Extra Smile Travel alignés avec votre nombre de jours et votre région",
    exactMatchBadge: "Durée exacte correspondante",
    viewDetails: "Voir le circuit",
    dayLabel: "JOUR",
    dayByDayHeading: "Jour après jour",
    dayByDaySub: "Itinéraire chronologique avec activités ciblées par région et hébergements",
    overnightLabel: "Nuit",
    hospitalityTitle: "Hospitalité Privée Incluse",
    viewPackageLink: "Voir le circuit complet",
    likeItineraryTitle: "Cet itinéraire vous plaît ? Concrétisons-le !",
    likeItinerarySub: "Notre équipe à Marrakech ajuste chaque riad, horaire et transfert selon vos vols.",
    sendReservationBtn: "Envoyer une demande",
    sendWhatsAppBtn: "Envoyer via WhatsApp",
    customizeStepBtn: "Personnaliser étape par étape",
    fromLabel: "dès",

    plannerEyebrow: "Planificateur Interactif",
    plannerTitle: "Vous préférez choisir chaque étape ?",
    plannerSubtitle: "Sélectionnez vos villes sur la carte, ajoutez vos activités et visualisez distances et budget.",
    tabs: {
      destinations: "Destinations",
      experiences: "Expériences",
      durationStyle: "Durée & style",
      itinerary: "Votre itinéraire",
      request: "Demande de devis",
    },
    whereToGoTitle: "Où voulez-vous aller ?",
    whereToGoSub: "Ajoutez vos destinations préférées pour tracer votre circuit au Maroc.",
    regions: {
      all: "Tout",
      marrakech: "Marrakech & alentours",
      atlas: "Atlas & cascades",
      desert: "Désert & sud",
      coast: "Côte atlantique",
      north: "Fès & le nord",
    },
    addStopBtn: "Ajouter",
    selectedStopBtn: "Sélectionné",
    noStopsTitle: "Choisissez au moins 1 destination pour tracer l'itinéraire",
    noStopsSub: "Cliquez sur une carte ville ou directement sur un point de la carte.",
    nextPrefix: "Suivant",
    mapTitle: "Carte de l’itinéraire",
    yourTripLabel: "Votre voyage",
    placesLabel: "lieux",
    driveHoursUnit: "h de route",
    perPersonLabel: "par personne",
    clearMapTip: "Astuce : cliquez sur un repère de la carte pour ajouter ou retirer une étape.",

    experiencesTitle: "Que voulez-vous vivre sur place ?",
    experiencesSub: "Excursions et visites filtrées selon les étapes sélectionnées.",
    expCategories: {
      all: "Tout",
      adventure: "Aventure",
      nature: "Nature",
      culture: "Culture",
      desert: "Désert",
      wellness: "Gastronomie & Spa",
    },
    selectExperienceBtn: "Ajouter",
    selectedExperienceBtn: "Ajouté",

    durationStyleTitle: "Combien de jours et quel style de voyage ?",
    durationStyleSub: "Ajustez le rythme, le niveau d'hébergement et la ville d'arrivée.",
    presetDurationsTitle: "Durées suggérées",
    departureDateLabel: "Date de départ souhaitée (facultatif)",
    travelersCountLabel: "Nombre de voyageurs",
    travelStyleLabel: "Formule de voyage",
    stylePrivate: "Véhicule Privé avec Chauffeur",
    styleSmallGroup: "Petit Groupe",
    paceLabel: "Rythme des journées",
    paceOptions: {
      relaxed: { label: "Tranquille", desc: "Env. 4 h de route max/jour, pauses longues en riad" },
      balanced: { label: "Équilibré", desc: "Env. 6 h de route max lors des liaisons panoramiques" },
      active: { label: "Soutenu", desc: "Journées complètes pour explorer un maximum de sites" },
    },
    accomLabel: "Gamme d'hébergement",
    accomTiers: {
      self: { label: "Je réserve moi-même", desc: "Transport privé & guides uniquement" },
      standard: { label: "Standard", desc: "Riads 3★ & camp confortable" },
      riad: { label: "Riads Confort", desc: "Riads de charme & bivouac de luxe" },
      luxury: { label: "Collection Luxe", desc: "Palais 5★ & camps royaux privés" },
    },
    finishAtLabel: "Fin du parcours",
    finishRoundTrip: "Aller-retour vers la ville de départ",
    finishLastStop: "Terminer à la dernière étape",

    myAdventureTitle: "Mon aventure sur mesure au Maroc",
    stopOrderTitle: "Ordre des étapes",
    bestOrderBtn: "Meilleur ordre",
    addPlaceLabel: "Ajouter une étape :",
    remainingFreeDays: "Journées libres ajoutées dans les villes principales :",
    roadTransferLabel: "Route panoramique",
    freeDayLabel: "Journée libre & découverte",
    addActivityBtn: "Ajouter une activité",
    moveToDayLabel: "Déplacer au Jour",
    costEstimateTitle: "Coût estimé du voyage",
    sampleRatesBadge: "Tarifs privés indicatifs",
    transportLabel: "Transport privé & Chauffeur",
    activitiesLabel: "Activités & excursions",
    accommodationLabel: "Hébergement & bivouac",
    estimatedTotalLabel: "Total estimé",
    estimateDisclaimer: "Estimation indicative selon la saison. Devis précis et personnalisé confirmé par WhatsApp ou e-mail.",
    resetPlannerBtn: "Réinitialiser",

    requestTitle: "Demander mon devis sur mesure",
    requestSub: "Envoyez votre itinéraire et vos choix d'activités à notre équipe basée à Marrakech.",
    nameLabel: "Nom complet",
    emailLabel: "Adresse e-mail",
    phoneLabel: "Numéro WhatsApp / Téléphone",
    notesLabel: "Précisions ou envies (facultatif)",
    notesPlaceholder: "Horaires de vol, régime alimentaire, occasion spéciale, préférences d'hôtels...",
    submittingBtn: "Envoi en cours...",
    successTitle: "Demande bien envoyée !",
    successSub: "Merci. Notre équipe analyse votre itinéraire et revient vers vous rapidement avec les disponibilités.",
    sendAnotherBtn: "Envoyer une autre demande",
    stickyViewItinerary: "Votre itinéraire",
    securityNote: "Envoi sécurisé · Réponse rapide sur WhatsApp ou par e-mail.",
  },

  ES: {
    heroEyebrow: "Diseñador de Viajes a Medida",
    heroTitle: "Diseña Tu Viaje por Marruecos",
    heroTitleResults: "Tu Itinerario Personalizado",
    heroTitleChat: "Conserje de Viajes IA",
    heroSubtitle: "Vehículo privado, guías oficiales y riads boutique. Obtén tu ruta organizada en 3 clics o elige cada parada en el mapa.",
    heroSubtitleResults: "Programa cronológico adaptado a tus días, ritmo de viaje y regiones favoritas.",
    heroSubtitleChat: "Chatea con Smily para recibir ideas y rutas adaptadas a tu grupo.",
    modeQuick: "Itinerario Rápido (3 pasos)",
    modeCustom: "Creador por Mapa",
    modeChat: "Chat Conserje IA",
    liveBadge: "Live",

    stepDuration: "Duración",
    stepTravelers: "Viajeros",
    stepInterests: "Intereses",
    stepDurationQuestion: "¿Cuántos días dura tu viaje?",
    stepTravelersQuestion: "¿Quién viaja?",
    stepInterestsQuestion: "¿Qué experiencias te atraen más?",
    stepInterestsHint: "Elige uno o varios temas para ajustar excursiones y ritmo.",
    customDaysLabel: "Número de días",
    customDaysHint: "Elige libremente entre 1 y 14 días",
    dayUnit: "día",
    daysUnit: "días",
    exactDaysLabel: "Días exactos",
    backBtn: "Atrás",
    continueBtn: "Continuar",
    createItineraryBtn: "Crear Mi Itinerario",
    oneDayOption: "1 día",
    custom6PlusOption: "A medida (6+ días)",
    startingRegionLabel: "Ciudad inicial o región principal",

    travelersOptions: {
      solo: {
        label: "Solo",
        sub: "Exploración libre y privada",
        paceNote: "Pensado para viajeros en solitario: inmersión auténtica, riads tranquilos y ritmo propio.",
      },
      couple: {
        label: "En pareja",
        sub: "Riads con encanto y atardeceres",
        paceNote: "Al ritmo de pareja: atardeceres en el desierto, cenas románticas y paseos sin prisas.",
      },
      friends: {
        label: "Con amigos",
        sub: "Aventura y gastronomía",
        paceNote: "Ideal entre amigos: jaimas en el Sahara, rutas gastronómicas y senderos del Atlas.",
      },
      family: {
        label: "En familia",
        sub: "Comodidad para todas las edades",
        paceNote: "Diseñado para familias: traslados cómodos y actividades variadas para todos.",
      },
    },

    yourAdventurePrefix: "Aventura por Marruecos",
    modifyAnswers: "Cambiar Respuestas",
    destinationsHeading: "Destinos de Tu Viaje",
    featuredToursHeading: "Tours y Circuitos Recomendados para Tu Duración",
    featuredToursSub: "Rutas privadas de nuestro catálogo alineadas con tus días y región",
    exactMatchBadge: "Duración Exacta",
    viewDetails: "Ver Detalles del Tour",
    dayLabel: "DÍA",
    dayByDayHeading: "Día a día",
    dayByDaySub: "Ruta cronológica con actividades por región y alojamientos",
    overnightLabel: "Noche en",
    hospitalityTitle: "Hospitalidad Privada Incluida",
    viewPackageLink: "Ver Circuito Completo",
    likeItineraryTitle: "¿Te gusta este itinerario? ¡Hagámoslo realidad!",
    likeItinerarySub: "Nuestro equipo en Marrakech adapta cada riad, horario y traslado a tus vuelos.",
    sendReservationBtn: "Enviar Solicitud de Reserva",
    sendWhatsAppBtn: "Enviar por WhatsApp",
    customizeStepBtn: "Personalizar Cada Etapa",
    fromLabel: "desde",

    plannerEyebrow: "Planificador Interactivo",
    plannerTitle: "¿Prefieres elegir cada parada tú mismo?",
    plannerSubtitle: "Marca ciudades en el mapa, añade experiencias y consulta horas de ruta y presupuesto.",
    tabs: {
      destinations: "Destinos",
      experiences: "Experiencias",
      durationStyle: "Duración y Estilo",
      itinerary: "Tu Itinerario",
      request: "Solicitar Presupuesto",
    },
    whereToGoTitle: "¿A dónde quieres ir?",
    whereToGoSub: "Selecciona ciudades y oasis en el mapa para trazar tu ruta.",
    regions: {
      all: "Todo",
      marrakech: "Marrakech y alrededores",
      atlas: "Atlas y cascadas",
      desert: "Desierto y sur",
      coast: "Costa atlántica",
      north: "Fez y el norte",
    },
    addStopBtn: "Añadir",
    selectedStopBtn: "Seleccionado",
    noStopsTitle: "Elige al menos 1 destino para mostrar tu ruta",
    noStopsSub: "Pulsa una tarjeta de destino o haz clic sobre un punto del mapa.",
    nextPrefix: "Siguiente",
    mapTitle: "Mapa de la Ruta",
    yourTripLabel: "Tu viaje",
    placesLabel: "paradas",
    driveHoursUnit: "h en ruta",
    perPersonLabel: "por persona",
    clearMapTip: "Consejo: haz clic en cualquier marcador del mapa para añadir o quitar una ciudad.",

    experiencesTitle: "¿Qué te gustaría hacer en cada destino?",
    experiencesSub: "Excursiones y actividades filtradas según tus paradas seleccionadas.",
    expCategories: {
      all: "Todo",
      adventure: "Aventura",
      nature: "Naturaleza",
      culture: "Cultura",
      desert: "Desierto",
      wellness: "Cocina y Spa",
    },
    selectExperienceBtn: "Añadir",
    selectedExperienceBtn: "Añadido",

    durationStyleTitle: "¿Cuántos días y qué estilo prefieres?",
    durationStyleSub: "Define duración, ritmo, categoría de riads y fin del recorrido.",
    presetDurationsTitle: "Duraciones rápidas",
    departureDateLabel: "Fecha aproximada de salida (opcional)",
    travelersCountLabel: "Número de viajeros",
    travelStyleLabel: "Tipo de viaje",
    stylePrivate: "Vehículo Privado con Chófer",
    styleSmallGroup: "Grupo Reducido",
    paceLabel: "Ritmo diario",
    paceOptions: {
      relaxed: { label: "Tranquilo", desc: "Máx. ~4 h de ruta/día y más descanso en riads" },
      balanced: { label: "Equilibrado", desc: "Máx. ~6 h en tramos de enlace panorámicos" },
      active: { label: "Activo", desc: "Jornadas completas explorando valles, medinas y dunas" },
    },
    accomLabel: "Nivel de alojamiento",
    accomTiers: {
      self: { label: "Reservo por mi cuenta", desc: "Solo transporte privado y guías" },
      standard: { label: "Estándar", desc: "Riads 3★ y campamento estándar" },
      riad: { label: "Riads Confort", desc: "Riads boutique y jaimas de lujo" },
      luxury: { label: "Colección Lujo", desc: "Palacios 5★ y campamentos reales" },
    },
    finishAtLabel: "Final del recorrido",
    finishRoundTrip: "Ida y vuelta al punto de inicio",
    finishLastStop: "Finalizar en la última parada",

    myAdventureTitle: "Mi Aventura por Marruecos",
    stopOrderTitle: "Orden de paradas",
    bestOrderBtn: "Mejor Ruta",
    addPlaceLabel: "Añadir parada:",
    remainingFreeDays: "Días libres repartidos en destinos principales:",
    roadTransferLabel: "Ruta panorámica",
    freeDayLabel: "Día libre",
    addActivityBtn: "Añadir actividad",
    moveToDayLabel: "Mover al Día",
    costEstimateTitle: "Presupuesto Estimado",
    sampleRatesBadge: "Tarifas privadas orientativas",
    transportLabel: "Transporte Privado y Chófer",
    activitiesLabel: "Actividades Seleccionadas",
    accommodationLabel: "Riads y Campamento",
    estimatedTotalLabel: "Total Estimado",
    estimateDisclaimer: "Estimación orientativa según temporada. Presupuesto exacto confirmado por WhatsApp o correo.",
    resetPlannerBtn: "Reiniciar",

    requestTitle: "Solicitar Mi Presupuesto",
    requestSub: "Envía tu ruta del mapa y actividades a nuestro equipo en Marrakech.",
    nameLabel: "Nombre completo",
    emailLabel: "Correo electrónico",
    phoneLabel: "WhatsApp / Teléfono",
    notesLabel: "Peticiones especiales (opcional)",
    notesPlaceholder: "Horarios de vuelo, dieta, celebración especial...",
    submittingBtn: "Enviando...",
    successTitle: "¡Solicitud enviada!",
    successSub: "Gracias. Nuestro equipo de Marrakech revisará tu ruta y responderá pronto.",
    sendAnotherBtn: "Enviar otra solicitud",
    stickyViewItinerary: "Ver Itinerario",
    securityNote: "Envío cifrado · Respuesta rápida por WhatsApp o correo.",
  },

  AR: {
    heroEyebrow: "مخطط الرحلات المغربية المخصصة",
    heroTitle: "صمّم رحلتك الخاصة في المغرب",
    heroTitleResults: "برنامج رحلتك المنظم",
    heroTitleChat: "مستشار السفر الذكي",
    heroSubtitle: "سيارة خاصة، مرشدون معتمدون، ورياضات فاخرة. احصل على برنامج منظم في 3 خطوات أو اختر كل محطة بنفسك على الخريطة.",
    heroSubtitleResults: "جدول زمني متسلسل يومياً متوافق مع عدد أيامك واهتماماتك.",
    heroSubtitleChat: "تحدث مع مستشارنا الذكي لاقتراح مسار يناسب مجموعتك.",
    modeQuick: "برنامج سريع (3 خطوات)",
    modeCustom: "مخطط الخريطة والمحطات",
    modeChat: "المحادثة الفورية",
    liveBadge: "مباشر",

    stepDuration: "المدة",
    stepTravelers: "المسافرون",
    stepInterests: "الاهتمامات",
    stepDurationQuestion: "كم عدد أيام رحلتك؟",
    stepTravelersQuestion: "من يسافر معك؟",
    stepInterestsQuestion: "ما التجارب التي تفضّلها؟",
    stepInterestsHint: "اختر موضوعاً أو أكثر لتخصيص الأنشطة والجولات.",
    customDaysLabel: "عدد الأيام",
    customDaysHint: "اختر بحرية من يوم واحد إلى 14 يوماً",
    dayUnit: "يوم",
    daysUnit: "أيام",
    exactDaysLabel: "عدد الأيام بالضبط",
    backBtn: "رجوع",
    continueBtn: "متابعة",
    createItineraryBtn: "إنشاء برنامجي الآن",
    oneDayOption: "يوم واحد",
    custom6PlusOption: "مخصص (6+ أيام)",
    startingRegionLabel: "نقطة الانطلاق أو الوجهة الرئيسية",

    travelersOptions: {
      solo: {
        label: "مسافر منفرد",
        sub: "استكشاف مرن ومستقل",
        paceNote: "مصمم للمسافر المنفرد: تجارب محلية أصيلة وإقامة هادئة في الرياض.",
      },
      couple: {
        label: "زوجان",
        sub: "رياضات هادئة وغروب ساحر",
        paceNote: "على إيقاع ثنائي: غروب شمس في الصحراء وعشاء على الشرفات التقليدية.",
      },
      friends: {
        label: "أصدقاء",
        sub: "مغامرة واكتشاف نشيط",
        paceNote: "مناسب للأصدقاء: مخيمات صحراوية وأسواق تقليدية ومسارات جبلية.",
      },
      family: {
        label: "عائلة",
        sub: "راحة وإيقاع يناسب الجميع",
        paceNote: "مصمم للعائلات: تنقل مريح وأنشطة ثقافية ممتعة لجميع الأعمار.",
      },
    },

    yourAdventurePrefix: "مغامرتك في المغرب",
    modifyAnswers: "تعديل الاختيارات",
    destinationsHeading: "وجهات رحلتك",
    featuredToursHeading: "الجولات المتوافقة مع مدة رحلتك",
    featuredToursSub: "برامج حقيقية من جولاتنا متطابقة مع عدد أيامك ومسارك",
    exactMatchBadge: "تطابق تام للمدة",
    viewDetails: "عرض تفاصيل الجولة",
    dayLabel: "اليوم",
    dayByDayHeading: "البرنامج يوماً بيوم",
    dayByDaySub: "جدول مرتب جغرافياً مع الأنشطة الملائمة لكل منطقة وأماكن المبيت",
    overnightLabel: "المبيت",
    hospitalityTitle: "الخدمات المشمولة",
    viewPackageLink: "عرض البرنامج الكامل",
    likeItineraryTitle: "هل أعجبك هذا البرنامج؟ لننفذه معاً!",
    likeItinerarySub: "فريقنا في مراكش يضبط كل التفاصيل والإقامات حسب مواعيد طيرانك.",
    sendReservationBtn: "إرسال طلب الحجز",
    sendWhatsAppBtn: "إرسال عبر واتساب",
    customizeStepBtn: "تخصيص كل محطة على الخريطة",
    fromLabel: "ابتداءً من",

    plannerEyebrow: "المخطط التفاعلي على الخريطة",
    plannerTitle: "تفضّل اختيار كل محطة بنفسك؟",
    plannerSubtitle: "حدد المدن على خريطة المغرب وأضف الأنشطة لمعرفة المسافات والتكلفة التقديرية.",
    tabs: {
      destinations: "الوجهات",
      experiences: "التجارب",
      durationStyle: "المدة والأسلوب",
      itinerary: "برنامجي",
      request: "طلب عرض سعر",
    },
    whereToGoTitle: "إلى أين تريد الذهاب؟",
    whereToGoSub: "اختر المدن والصحراء لبناء مسار رحلتك على الخريطة.",
    regions: {
      all: "الكل",
      marrakech: "مراكش ونواحيها",
      atlas: "الأطلس والشلالات",
      desert: "الصحراء والجنوب",
      coast: "الساحل الأطلسي",
      north: "فاس والشمال",
    },
    addStopBtn: "إضافة",
    selectedStopBtn: "مختارة",
    noStopsTitle: "اختر وجهة واحدة على الأقل لرسم المسار",
    noStopsSub: "اضغط على أي مدينة أو مباشرة على الخريطة.",
    nextPrefix: "التالي",
    mapTitle: "خريطة المسار",
    yourTripLabel: "رحلتك",
    placesLabel: "محطات",
    driveHoursUnit: "ساعات قيادة",
    perPersonLabel: "للفرد",
    clearMapTip: "نصيحة: يمكنك الضغط مباشرة على النقاط في الخريطة للإضافة أو الإزالة.",

    experiencesTitle: "ما التجارب التي ترغب في إضافتها؟",
    experiencesSub: "أنشطة وجولات مصفاة حسب الوجهات التي اخترتها.",
    expCategories: {
      all: "الكل",
      adventure: "مغامرة",
      nature: "طبيعة",
      culture: "ثقافة",
      desert: "صحراء",
      wellness: "طبخ واسترخاء",
    },
    selectExperienceBtn: "إضافة النشاط",
    selectedExperienceBtn: "تمت الإضافة",

    durationStyleTitle: "حدد المدة وأسلوب الرحلة",
    durationStyleSub: "اختر عدد الأيام، مستوى الرياضات، ومكان انتهاء الرحلة.",
    presetDurationsTitle: "مدد مقترحة",
    departureDateLabel: "تاريخ الوصول التقريبي (اختياري)",
    travelersCountLabel: "عدد المسافرين",
    travelStyleLabel: "نوع الجولة",
    stylePrivate: "سيارة خاصة مع سائق",
    styleSmallGroup: "مجموعة صغيرة",
    paceLabel: "إيقاع الرحلة",
    paceOptions: {
      relaxed: { label: "هادئ", desc: "بحد أقصى 4 ساعات قيادة يومياً مع وقت أطول للراحة" },
      balanced: { label: "متوازن", desc: "توازن مثالي بين المسافات والاستكشاف" },
      active: { label: "نشيط", desc: "استكشاف مكثف لمختلف الجبال والمدن والصحراء" },
    },
    accomLabel: "مستوى الإقامة",
    accomTiers: {
      self: { label: "أحجز بنفسي", desc: "نقل خاص وإرشاد سياحي فقط" },
      standard: { label: "قياسي", desc: "رياضات 3 نجوم ومخيم مريح" },
      riad: { label: "رياضات راقية", desc: "رياضات تقليدية فاخرة ومخيم صحراوي مميز" },
      luxury: { label: "فاخر جداً", desc: "قصور 5 نجوم ومخيمات ملكية" },
    },
    finishAtLabel: "نهاية الرحلة",
    finishRoundTrip: "العودة إلى مدينة الانطلاق",
    finishLastStop: "الانتهاء عند آخر وجهة مختارة",

    myAdventureTitle: "رحلتي المخصصة في المغرب",
    stopOrderTitle: "ترتيب المحطات",
    bestOrderBtn: "أفضل مسار",
    addPlaceLabel: "أضف وجهة:",
    remainingFreeDays: "أيام حرة موزعة بسلاسة على المحطات الرئيسية:",
    roadTransferLabel: "انتقال عبر الطريق السياحي",
    freeDayLabel: "يوم حر للاستكشاف",
    addActivityBtn: "إضافة نشاط",
    moveToDayLabel: "نقل لليوم",
    costEstimateTitle: "التكلفة التقديرية للرحلة",
    sampleRatesBadge: "أسعار تقريبية للجولات الخاصة",
    transportLabel: "النقل الخاص والسائق",
    activitiesLabel: "الأنشطة المختارة",
    accommodationLabel: "الإقامة والمخيمات",
    estimatedTotalLabel: "الإجمالي التقديري",
    estimateDisclaimer: "تقدير أولي حسب الموسم. يتم تأكيد العرض النهائي الدقيق عبر واتساب أو البريد.",
    resetPlannerBtn: "إعادة ضبط",

    requestTitle: "أرسل طلب رحلتك المخصصة",
    requestSub: "أرسل خط السير والأنشطة المختارة لفريقنا في مراكش.",
    nameLabel: "الاسم الكامل",
    emailLabel: "البريد الإلكتروني",
    phoneLabel: "واتساب / الهاتف",
    notesLabel: "ملاحظات إضافية (اختياري)",
    notesPlaceholder: "موعد الطيران، تفضيلات الغرف، احتفالات خاصة...",
    submittingBtn: "جاري الإرسال...",
    successTitle: "تم استلام طلبك بنجاح!",
    successSub: "شكراً لك، يراجع فريقنا مسار رحلتك وسيتواصل معك قريباً.",
    sendAnotherBtn: "إرسال طلب آخر",
    stickyViewItinerary: "عرض برنامجي",
    securityNote: "إرسال آمن ومشفر · استجابة سريعة عبر واتساب أو البريد.",
  },
};
