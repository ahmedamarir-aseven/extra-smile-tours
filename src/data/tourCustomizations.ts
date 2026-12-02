export interface CustomOptionItem {
  id: string;
  label: string;
  badge?: string;
  description?: string;
  priceNote?: string;
}

export interface CustomizationSection {
  id: string;
  title: string;
  subtitle?: string;
  type: "radio" | "checkbox" | "select";
  options: CustomOptionItem[];
  defaultValue?: string | string[];
}

export interface TourCustomizationConfig {
  sections: CustomizationSection[];
}

/**
 * Generates tailor-made customization options for each tour
 * based on category, slug, and tour type.
 */
export function getTourCustomizationConfig(tour?: {
  slug?: string;
  name?: string;
  category?: string;
  duration?: string;
}): TourCustomizationConfig {
  const category = tour?.category || "Day Trip";
  const slug = tour?.slug || "";
  const name = tour?.name?.toLowerCase() || "";
  const duration = tour?.duration?.toLowerCase() || "";

  const sections: CustomizationSection[] = [];

  const isDesertTour =
    category.includes("Desert") ||
    slug.includes("desert") ||
    slug.includes("agafay") ||
    slug.includes("merzouga") ||
    slug.includes("zagora") ||
    slug.includes("sahara") ||
    name.includes("desert") ||
    name.includes("merzouga") ||
    name.includes("agafay");

  const isMultiDayCircuit =
    category.includes("Circuit") ||
    duration.includes("day") && !duration.includes("1 day") && !duration.includes("half") ||
    slug.includes("3-day") ||
    slug.includes("4-day") ||
    slug.includes("5-day") ||
    slug.includes("7-day") ||
    slug.includes("imperial");

  const isMountainOrWaterfall =
    category.includes("Mountain") ||
    slug.includes("ourika") ||
    slug.includes("ozoud") ||
    slug.includes("ouzoud") ||
    slug.includes("atlas") ||
    slug.includes("imlil") ||
    slug.includes("toubkal") ||
    slug.includes("oukaimden");

  const isCoastal =
    category.includes("Coastal") ||
    slug.includes("essaouira") ||
    slug.includes("agadir") ||
    slug.includes("oualidia") ||
    name.includes("essaouira");

  const isCultureOrCity =
    category.includes("Culture") ||
    slug.includes("marrakech-souk") ||
    slug.includes("marrakech-monuments") ||
    slug.includes("fez") ||
    slug.includes("chefchaouen") ||
    name.includes("medina") ||
    name.includes("monument");

  const isTransfer =
    category.includes("Transfer") ||
    slug.includes("transfer") ||
    slug.includes("airport") ||
    name.includes("transfer");

  const isBalloonOrAdventure =
    slug.includes("balloon") ||
    slug.includes("quad") ||
    slug.includes("buggy") ||
    category.includes("Adventure");

  // 1. DESERT / CAMP CUSTOMIZATIONS
  if (isDesertTour) {
    if (isMultiDayCircuit || slug.includes("merzouga") || slug.includes("zagora")) {
      sections.push({
        id: "campStyle",
        title: "Sahara Desert Camp Accommodation",
        subtitle: "Choose your level of comfort in the sand dunes",
        type: "radio",
        defaultValue: "luxury",
        options: [
          {
            id: "luxury",
            label: "Luxury Desert Camp with Private Bathroom & Hot Shower",
            badge: "Most Popular",
            description: "Private ensuite tent with king-size bed, private flushing toilet, hot shower & electricity.",
            priceNote: "Included in Luxury Package",
          },
          {
            id: "vip-royal",
            label: "VIP Royal Stargazing Dome / Suite",
            badge: "VIP Upgrade",
            description: "Panoramic tent with glass ceiling for stargazing, private deck, air conditioning & premium amenities.",
            priceNote: "+€65 / person",
          },
          {
            id: "standard",
            label: "Standard Traditional Berber Camp",
            badge: "Budget Friendly",
            description: "Cozy traditional nomadic tents with shared bathroom facilities and authentic campfire ambience.",
            priceNote: "Base rate",
          },
        ],
      });
    } else if (slug.includes("agafay")) {
      sections.push({
        id: "agafayExperience",
        title: "Agafay Desert Experience Style",
        subtitle: "Select your preferred sunset camp setup",
        type: "radio",
        defaultValue: "sunset-dinner",
        options: [
          {
            id: "sunset-dinner",
            label: "Sunset Camel Trek + Candlelit Berber Dinner & Show",
            badge: "Best Seller",
            description: "Cheich turban dressing, 1h sunset camel ride, 3-course Moroccan feast and live campfire Gnawa music.",
            priceNote: "Included",
          },
          {
            id: "luxury-pool-dinner",
            label: "Luxury Desert Camp with Swimming Pool & Dinner",
            badge: "Deluxe",
            description: "Afternoon access to infinity pool overlooking rocky dunes, sunset cocktail and gourmet dinner.",
            priceNote: "+€30 / person",
          },
          {
            id: "sunset-only",
            label: "Sunset Camel Ride Only (Without Dinner)",
            badge: "Express",
            description: "Fast 3-4 hour desert escape for golden hour photos and mint tea in a nomadic tent.",
            priceNote: "Discounted rate",
          },
        ],
      });
    }

    sections.push({
      id: "desertActivities",
      title: "Desert Dune Activities & Add-ons",
      subtitle: "Customize your thrills in the desert",
      type: "checkbox",
      defaultValue: ["camel-trek"],
      options: [
        {
          id: "camel-trek",
          label: "Sunset Camel Trek with Nomad Cheich Scarf",
          badge: "Included",
          description: "Peaceful ride led by local camel guides for golden hour desert photos.",
        },
        {
          id: "quad-biking",
          label: "1-Hour Guided Quad Biking (ATV) in the Dunes",
          badge: "Popular Add-on",
          description: "Includes helmet, goggles, and professional instructor across open desert tracks.",
          priceNote: "+€35 / single quad",
        },
        {
          id: "buggy-tour",
          label: "1-Hour Desert Dune Buggy Adventure (2-Seater)",
          badge: "For Couples/Families",
          description: "High-power roll-cage buggy with guide across desert trails.",
          priceNote: "+€70 / buggy",
        },
        {
          id: "sandboarding",
          label: "Sandboarding Down High Dunes",
          badge: "Free On Request",
          description: "Glide down golden dunes like snowboarding — complimentary upon request.",
        },
      ],
    });
  }

  // 2. MOUNTAIN & DAY TRIPS
  if (isMountainOrWaterfall) {
    sections.push({
      id: "departureTime",
      title: "Preferred Morning Departure Time",
      subtitle: "Your private driver picks you up directly at your Riad door",
      type: "radio",
      defaultValue: "08:30",
      options: [
        {
          id: "08:30",
          label: "08:30 AM — Early Departure",
          badge: "Recommended",
          description: "Beat the tourist rush and enjoy quiet mountain paths and photography light.",
        },
        {
          id: "09:00",
          label: "09:00 AM — Classic Departure",
          badge: "Popular",
          description: "Relaxed breakfast at your riad before heading towards the High Atlas.",
        },
        {
          id: "09:30",
          label: "09:30 AM — Leisurely Morning",
          description: "Take your time sleeping in and start later at your own leisurely pace.",
        },
      ],
    });

    sections.push({
      id: "mountainOptions",
      title: "Mountain Highlights & Experiences",
      subtitle: "Tailor the day to your hiking and cultural interests",
      type: "checkbox",
      defaultValue: ["local-guide", "river-lunch"],
      options: [
        {
          id: "local-guide",
          label: "Local Certified Berber Mountain Guide",
          badge: "Included",
          description: "Friendly English-speaking local guide for navigating waterfall trails and Berber footpaths.",
        },
        {
          id: "river-lunch",
          label: "Traditional Riverside / Mountain View Tagine Lunch",
          badge: "Authentic",
          description: "Fresh Berber tagine, Moroccan salads, seasonal fruit, and mint tea with your feet near the stream.",
        },
        {
          id: "argan-visit",
          label: "Authentic Women's Argan Oil Cooperative Visit",
          badge: "Free Cultural Stop",
          description: "See traditional stone pressing and sample toasted culinary argan oil with fresh bread.",
        },
        {
          id: "camel-atlas",
          label: "Short Camel Ride in the Foothills (+€15)",
          description: "Scenic 30-minute camel trek with Atlas Mountain background.",
          priceNote: "+€15 / person",
        },
      ],
    });
  }

  // 3. COASTAL / ESSAOUIRA
  if (isCoastal) {
    sections.push({
      id: "coastalStops",
      title: "Essaouira Coastline Experiences",
      subtitle: "Customize your Atlantic escape",
      type: "checkbox",
      defaultValue: ["argan-goats", "seafood-port"],
      options: [
        {
          id: "argan-goats",
          label: "Famous Tree-Climbing Goats Photo Stop",
          badge: "Must-See",
          description: "Scenic roadside stop to photograph local goats perched in argan trees.",
        },
        {
          id: "seafood-port",
          label: "Seafood Harbor & Grilled Fish Lunch Reservation",
          badge: "Foodie Highlight",
          description: "We reserve a prime table at the historic ramparts or seafood grill stalls.",
        },
        {
          id: "beach-horse-camel",
          label: "Beach Horseback or Camel Ride (+€25)",
          description: "1-hour gentle gallop or stroll along Essaouira's vast sandy shores.",
          priceNote: "+€25 / person",
        },
        {
          id: "coastal-surf",
          label: "Surfing or Kitesurfing Taster Lesson",
          badge: "Active",
          description: "Equipment and certified local instructor for Essaouira's famous waves.",
          priceNote: "+€35 / person",
        },
      ],
    });
  }

  // 4. MULTI-DAY CIRCUITS & IMPERIAL CITIES
  if (isMultiDayCircuit) {
    sections.push({
      id: "hotelTier",
      title: "Riad & Hotel Accommodation Tier",
      subtitle: "Handpicked boutique properties with authentic Moroccan charm",
      type: "radio",
      defaultValue: "charming-boutique",
      options: [
        {
          id: "charming-boutique",
          label: "Charming Boutique Riads (4-Star Standard)",
          badge: "Standard Included",
          description: "Intimate authentic riads inside historic medinas with courtyard plunge pool and rooftop breakfast.",
        },
        {
          id: "luxury-heritage",
          label: "5-Star Luxury Heritage Palaces & Riads",
          badge: "VIP Upgrade",
          description: "Signature luxury accommodations (e.g., Palais Faraj Fez, luxury desert suites) with premium spa.",
          priceNote: "+€80 / person / night",
        },
      ],
    });

    sections.push({
      id: "roomSetup",
      title: "Room Configuration",
      subtitle: "How would you like your rooms arranged?",
      type: "select",
      defaultValue: "double-bed",
      options: [
        { id: "double-bed", label: "1 Double Room (1 King / Queen Bed)" },
        { id: "twin-beds", label: "Twin Room (2 Separate Single Beds)" },
        { id: "family-suite", label: "Family Suite (Double + Extra Beds for Children)" },
        { id: "two-rooms", label: "2 Separate Double/Twin Rooms" },
        { id: "single-occupancy", label: "Single Room (Solo Traveler)" },
      ],
    });
  }

  // 5. BALLOONING & ADVENTURE
  if (isBalloonOrAdventure && slug.includes("balloon")) {
    sections.push({
      id: "balloonFlightType",
      title: "Hot Air Balloon Flight Experience",
      subtitle: "Float over Marrakech countryside at sunrise",
      type: "radio",
      defaultValue: "classic-sunrise",
      options: [
        {
          id: "classic-sunrise",
          label: "Classic Sunrise Flight + Berber Tent Breakfast",
          badge: "Best Seller",
          description: "Shared 1-hour flight at dawn, hot mint tea & fresh breakfast under nomad tent, flight certificate.",
        },
        {
          id: "private-vip-basket",
          label: "Exclusive VIP Private Basket Flight",
          badge: "Romantic / Honeymoon",
          description: "Completely private balloon basket just for you two, champagne & gourmet breakfast in the sky.",
          priceNote: "VIP Quote",
        },
      ],
    });
  }

  // 6. CULTURAL / HISTORIC GUIDES
  if (isCultureOrCity) {
    sections.push({
      id: "cultureOptions",
      title: "Heritage & Medina Highlights",
      subtitle: "Tailor your cultural deep dive",
      type: "checkbox",
      defaultValue: ["official-guide"],
      options: [
        {
          id: "official-guide",
          label: "Official Licensed Heritage & History Guide",
          badge: "Included",
          description: "Certified municipal guide for palaces, Madrasa, Jewish Mellah, and secret medina alleys.",
        },
        {
          id: "souk-artisan",
          label: "Curated Artisan Souk Walk (Leather, Carpets, Spices)",
          badge: "Zero-pressure",
          description: "Direct contact with genuine craftsmen without commercial commission pressure.",
        },
        {
          id: "food-tasting",
          label: "Street Food & Pastry Tasting Walk (+€20)",
          badge: "Foodie Choice",
          description: "Sample fresh briouates, msemen, spiced olives, almond sweets, and freshly squeezed juices.",
          priceNote: "+€20 / person",
        },
      ],
    });
  }

  // 7. TRANSFERS
  if (isTransfer) {
    sections.push({
      id: "transferVehicle",
      title: "Transfer Vehicle Style",
      subtitle: "Direct non-stop private transfer with meet & greet",
      type: "radio",
      defaultValue: "private-minivan",
      options: [
        {
          id: "private-minivan",
          label: "Private Modern AC Minivan (1-6 Passengers)",
          badge: "Included",
          description: "Spacious luggage room, bottled water, modern air conditioning.",
        },
        {
          id: "vip-vclass",
          label: "VIP Mercedes V-Class Executive",
          badge: "VIP Upgrade",
          description: "Leather captain seats, onboard Wi-Fi, tinted panoramic windows, luxury styling.",
          priceNote: "+€35 upgrade",
        },
      ],
    });
  }

  // 8. UNIVERSAL PREFERENCES (ALWAYS INCLUDED ON EVERY TOUR)
  sections.push({
    id: "childSeats",
    title: "Complimentary Baby / Child Car Seats",
    subtitle: "We prioritize safety for young travelers",
    type: "select",
    defaultValue: "none",
    options: [
      { id: "none", label: "No child seats needed" },
      { id: "1-infant", label: "1 Baby / Infant Seat (0-2 years) — Free" },
      { id: "1-booster", label: "1 Child Booster Seat (3-8 years) — Free" },
      { id: "2-seats", label: "2 Child / Booster Seats — Free" },
    ],
  });

  sections.push({
    id: "dietary",
    title: "Dietary Preferences for Meals",
    subtitle: "We inform our restaurant and camp partners in advance",
    type: "select",
    defaultValue: "standard",
    options: [
      { id: "standard", label: "Standard (No dietary restrictions)" },
      { id: "vegetarian", label: "Vegetarian (Fresh vegetables, couscous, tagines)" },
      { id: "vegan", label: "Strict Vegan" },
      { id: "halal", label: "100% Halal (All Moroccan food is Halal)" },
      { id: "gluten-free", label: "Gluten-Free / Celiac Friendly" },
    ],
  });

  sections.push({
    id: "celebration",
    title: "Special Occasion or Celebration",
    subtitle: "Let us know so we can add a personal Moroccan surprise!",
    type: "select",
    defaultValue: "regular",
    options: [
      { id: "regular", label: "Standard Holiday / Vacation" },
      { id: "honeymoon", label: "Honeymoon / Romantic Getaway" },
      { id: "birthday", label: "Birthday Celebration" },
      { id: "anniversary", label: "Wedding Anniversary" },
      { id: "family-trip", label: "Family Holiday with Children" },
    ],
  });

  return { sections };
}
