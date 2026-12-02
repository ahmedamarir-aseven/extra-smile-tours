export type GuidebookArticle = {
  slug: string;
  title: string;
  category: "Hiking & Mountain" | "Desert Expedition" | "Culture & Souks" | "Travel Essentials" | "Family & Safety";
  readTime: string;
  image: string;
  summary: string;
  introduction: string;
  sections: { heading: string; body: string }[];
  tipsTitle: string;
  tips: string[];
  recommendedTours?: { name: string; slug: string }[];
};

export const guidebooks: GuidebookArticle[] = [
  {
    slug: "high-atlas-hiking-survival-guide",
    title: "High Atlas Hiking Guide: Essential Gear, Trails & Mountain Safety",
    category: "Hiking & Mountain",
    readTime: "6 min read",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/50/2a/54/image.jpg?w=1200&h=1200&s=1",
    summary: "From day-walks in Imlil Valley to summiting Mount Toubkal (4,167m): trekking pole techniques, altitude acclimatization, and what to pack.",
    introduction: "The High Atlas Mountains are North Africa's premier trekking playground. Jagged peaks, terraced walnut groves, and centuries-old Berber villages offer breathtaking routes for both leisurely day hikers and serious mountaineers. However, mountain weather changes rapidly, and scree trails demand preparation.",
    sections: [
      {
        heading: "1. Footwear & Ankle Support on Atlas Scree",
        body: "Never attempt High Atlas trails in soft running shoes or fashion sneakers. Volcanic scree and steep gravel descents require sturdy hiking boots with deep vibram lugs and solid ankle protection to prevent rolling ankles on uneven mule paths."
      },
      {
        heading: "2. The Golden Rule of Trekking Poles",
        body: "Trekking poles are not optional on long Atlas ascents and descents. A pair of adjustable telescopic poles reduces impact on knees by up to 25% on downhill slopes and provides vital stability when crossing rocky mountain streams."
      },
      {
        heading: "3. Hydration & Acclimatization Above 2,500m",
        body: "The mountain air is dry, crisp, and thin. Dehydration speeds up altitude sickness. Drink a minimum of 3 to 4 liters of water daily, sip continuously rather than in gulps, and carry electrolyte hydration powders in your daypack."
      },
      {
        heading: "4. Layering for Extreme Mountain Temperature Swings",
        body: "Midday sun in the valleys can reach 26°C, but high passes like Tizi n'Tichka or Toubkal base camp (3,207m) routinely drop near freezing after sunset. Follow the 3-layer system: breathable merino base layer, insulating fleece, and a wind/waterproof shell jacket."
      },
      {
        heading: "5. Official Mountain Guides vs Independent Hiking",
        body: "Under Moroccan law, trekking past refuge check-posts towards Toubkal requires an authorized, badge-holding local mountain guide. Besides safety and route-finding, our guides provide deep historical insight into Berber culture and arrange fresh mountain meals."
      }
    ],
    tipsTitle: "High Atlas Hiker's Essential Checklist",
    tips: [
      "Sturdy, broken-in hiking boots (never wear brand-new unproven footwear)",
      "Two collapsible trekking poles with rubber and mud baskets",
      "UV400 polarized sunglasses and high-SPF mineral sunscreen",
      "Personal blister prevention kit (moleskin, Compeed patches, antiseptic tape)",
      "Headlamp with fresh spare batteries for pre-dawn summit pushes",
      "Cash in Moroccan Dirhams (credit cards do not work in remote mountain refuges)"
    ],
    recommendedTours: [
      { name: "Imlil Valley & Atlas Mountains Day Trip", slug: "marrakech-imlil" },
      { name: "Mount Toubkal 2-Day Trek Ascent", slug: "toubkal-2day" },
      { name: "Ourika Valley & Setti Fatma Waterfalls", slug: "marrakech-ourika" }
    ]
  },
  {
    slug: "sahara-desert-packing-survival",
    title: "Sahara Desert Expedition: Packing Essentials & Dune Etiquette",
    category: "Desert Expedition",
    readTime: "5 min read",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/34/df/9e/c2/caption.jpg?w=1200&h=-1&s=1",
    summary: "How to prepare for Erg Chebbi & Zagora: sand protection for cameras, the traditional Cheich wrap, and surviving desert night chills.",
    introduction: "Venturing into the golden dunes of the Moroccan Sahara is an unforgettable bucket-list experience. But the Sahara is an environment of stark contrasts: baking daytime sun followed by crisp, starry nights. Packing wisely transforms a good desert trip into a luxurious, comfortable adventure.",
    sections: [
      {
        heading: "1. The Traditional Cheich Turban is Not Just a Costume",
        body: "The indigo cotton Cheich turban worn by desert nomads is practical survival gear. When wrapped properly around your head and lower face, it prevents sunburn on your neck, keeps blowing sand out of your mouth and nose, and insulates against dry winds."
      },
      {
        heading: "2. Nighttime Thermal Drop in the Dunes",
        body: "Sand has virtually zero heat retention. As soon as the sun dips below the horizon, temperatures plummet rapidly. In spring and autumn, nights can drop to 8°C; in winter, frost is possible. Always pack a thermal fleece or warm jacket for the evening campfire and stargazing."
      },
      {
        heading: "3. Protecting Electronics & Camera Lenses From Fine Sand",
        body: "Saharan sand particles are microscopic and will easily destroy camera zoom mechanisms or phone charging ports. Keep phones and cameras in sealed zip-lock pouches when riding camels and never change lenses outdoors during breezy conditions."
      },
      {
        heading: "4. Camel Trekking Comfort & Riding Posture",
        body: "Camel saddles are padded with blankets, but the rolling motion can strain your inner thighs after an hour. Wear long, flexible cotton pants (avoid jeans with thick inner seams) and lean slightly back when the camel descends dunes."
      }
    ],
    tipsTitle: "Sahara Packing Master Checklist",
    tips: [
      "High-capacity power bank (desert tents have limited solar power outlets)",
      "Hydrating eye drops and moisturizing lip balm with SPF",
      "Slip-on sandals for camp relaxation + closed sneakers for camel riding",
      "Wet wipes or micellar water for quick face dust cleansing before bed",
      "Warm wool socks and beanie hat for sleeping in desert tents"
    ],
    recommendedTours: [
      { name: "3-Day Desert Tour Marrakech to Merzouga", slug: "merzouga-3day" },
      { name: "3-Day Marrakech to Fes via Desert", slug: "marrakech-fes-3day" },
      { name: "Agafay Desert Sunset & Camel Dinner", slug: "marrakech-agafay" }
    ]
  },
  {
    slug: "medina-souk-bargaining-etiquette",
    title: "Mastering the Souks: Polite Haggling & Artisan Shopping Secrets",
    category: "Culture & Souks",
    readTime: "5 min read",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4d/c5/ed/caption.jpg?w=1200&h=1200&s=1",
    summary: "How to negotiate rugs, leather, spices, and pottery with respect, good humor, and authentic Moroccan charm.",
    introduction: "The labyrinthine souks of Marrakech, Fes, and Essaouira are visual and sensory wonders. Bargaining in Morocco is not an aggressive confrontation; it is a respected social dance, an exchange of smiles, conversation, and often a glass of mint tea.",
    sections: [
      {
        heading: "1. The Philosophy of 'Good Humor' in Negotiation",
        body: "Never approach bargaining with anger or stress. Smile, compliment the craftsman's work, and ask about where the piece was made. If an artisan offers you mint tea, accepting it does not obligate you to buy—it is traditional hospitality."
      },
      {
        heading: "2. The Realistic Anchor Price Formula",
        body: "Merchants often quote an initial price 30% to 50% above what they expect to receive. A courteous counteroffer is typically around half of their initial quote, gradually meeting in the middle. If a price doesn't feel right, say 'Chukran' (Thank you) with a smile and walk away politely."
      },
      {
        heading: "3. Spotting Authentic Handwoven Berber Rugs vs Factory Synthetics",
        body: "Real Berber rugs (Beni Ourain, Azilal, Kilim) are woven from pure sheep's wool. A classic test: burn test a single tiny loose thread—wool smells like burnt hair and turns to ash, while synthetic nylon melts into a hard plastic bead."
      },
      {
        heading: "4. Buying Argan Oil & Spices: Cooperative vs Tourist Traps",
        body: "Pure culinary argan oil is pressed from roasted kernels and has a nutty aroma; cosmetic argan oil is cold-pressed from raw kernels and has a subtle, earthy smell. Always buy from authorized women's cooperatives where fair wages are guaranteed."
      }
    ],
    tipsTitle: "Souk Savvy Guidelines",
    tips: [
      "Carry cash in Moroccan Dirham (MAD) in small 20, 50, and 100 notes",
      "Decide on the maximum you are willing to pay before asking the price",
      "Never start serious bargaining unless you genuinely want the item",
      "Ask our private driver-guides for authentic artisan guild recommendations"
    ],
    recommendedTours: [
      { name: "Marrakech Monuments, Souks & Medina Walk", slug: "marrakech-walking" },
      { name: "Fes Medina Heritage & Leather Tanneries Tour", slug: "fez-city-tour" }
    ]
  },
  {
    slug: "morocco-culinary-street-food-guide",
    title: "Moroccan Food Safety & Must-Try Dishes: Beyond the Basic Tagine",
    category: "Travel Essentials",
    readTime: "5 min read",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4d/c5/f1/caption.jpg?w=1200&h=1200&s=1",
    summary: "From slow-cooked Tanjia Marrakchia to street-side pastilla: what to eat, where to eat, and how to avoid stomach upsets.",
    introduction: "Moroccan gastronomy is celebrated worldwide for its fragrant harmony of sweet and savory spices—cinnamon, saffron, cumin, coriander, and orange blossom water. Here is how to feast safely and discover the dishes that locals actually eat.",
    sections: [
      {
        heading: "1. The Legend of Marrakech Tanjia",
        body: "Unlike tagine (which is cooked on a stove by women at home), Tanjia is traditionally the bachelor dish of Marrakech. Marinated lamb or beef shanks, preserved lemons, garlic, cumin, and smen (aged butter) are sealed inside an amphora clay pot and slow-cooked for 6 hours in the hot ashes beneath a public hammam bath."
      },
      {
        heading: "2. Street Food Safety Rules",
        body: "Eat where the local crowd is thickest and where food turnover is rapid. Opt for piping hot skewers of kefta, grilled mechoui lamb, or freshly made msemen pancakes cooked right in front of you. Avoid pre-cut fruit platters or lukewarm buffet sauces."
      },
      {
        heading: "3. Water & Salads Wisdom",
        body: "Always drink bottled mineral water (such as Sidi Ali or Ain Saiss) with the cap sealed. In countryside stops, choose cooked vegetable salads (such as Zaalouk roasted eggplant or cooked carrot dip) over raw leafy salads."
      }
    ],
    tipsTitle: "Must-Try Culinary Delicacies",
    tips: [
      "Pastilla: Flaky pastry filled with shredded chicken, roasted almonds, and dusted with cinnamon",
      "Harira: Rich tomato, lentil, and chickpea soup served with sweet chebakia dates",
      "Freshly squeezed orange juice at street stands (ask for no added ice/water)",
      "Berber Tafarnout: Warm clay-oven bread dipped in pure culinary argan oil and wild thyme honey"
    ],
    recommendedTours: [
      { name: "Authentic Moroccan Cooking Class & Souk Tour", slug: "moroccan-cooking-class" },
      { name: "Guided Marrakech Medina & Secret Souks Walk", slug: "marrakech-walking" }
    ]
  },
  {
    slug: "morocco-family-travel-safety",
    title: "Traveling in Morocco with Kids: Safety, Transport & Family Comfort",
    category: "Family & Safety",
    readTime: "4 min read",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/65/8d/d2/3-days-desert-tour-from.jpg?w=1200&h=-1&s=1",
    summary: "Why Morocco is paradise for families: kid-friendly camel rides, private spacious minivans, and authentic local warmth.",
    introduction: "Moroccan culture deeply adores children. Traveling with your family across Morocco opens doors to spontaneous hospitality and genuine smiles everywhere you go. With private transportation and carefully paced days, it is one of the safest and most rewarding family journeys on earth.",
    sections: [
      {
        heading: "1. Private Transport is the Best Investment for Families",
        body: "Public buses or shared group tours with rigid timetables are difficult with kids. A private, air-conditioned Mercedes minivan with a dedicated Extra Smile chauffeur allows you to stop whenever your children need a restroom, snack, or stretch break."
      },
      {
        heading: "2. Pacing Multi-Day Road Trips",
        body: "Instead of rushing across the desert in marathon 8-hour drives, build in overnight stops at Ait Benhaddou or the Dades Gorges. Break driving days into manageable 2 to 3-hour scenic segments with stops at palm oases and fossil workshops."
      },
      {
        heading: "3. Accommodations: Family Suites in Traditional Riads",
        body: "Authentic riads feature enclosed interior courtyards with tranquil splash pools. Booking a family suite or interconnecting rooms provides privacy, quiet evenings, and delicious homemade breakfasts tailored to your children's preferences."
      }
    ],
    tipsTitle: "Family Travel Peace of Mind",
    tips: [
      "Request certified infant or booster seats in advance with our concierge",
      "Pack family motion sickness remedies for winding High Atlas mountain passes",
      "Book kid-friendly hands-on activities: pottery workshops in Fes and camel rides in Agafay",
      "Moroccan pharmacies are exceptionally well-stocked and pharmacists speak French and English"
    ],
    recommendedTours: [
      { name: "3-Day Desert Tour Marrakech to Merzouga", slug: "merzouga-3day" },
      { name: "Essaouira Atlantic Coast & Beach Day Trip", slug: "marrakech-essaouira" }
    ]
  },
  {
    slug: "when-to-visit-morocco-weather-guide",
    title: "Best Time to Visit Morocco: Weather, Seasons & Ramadan Insights",
    category: "Travel Essentials",
    readTime: "4 min read",
    image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/56/fb/15/caption.jpg?w=1200&h=-1&s=1",
    summary: "Month-by-month breakdown: spring wildflowers, autumn desert warmth, winter snow on the Atlas, and summer coastal breezes.",
    introduction: "Because of Morocco's diverse geography—stretching from the Atlantic ocean to 4,000-meter alpine peaks and the Sahara desert—the country offers great travel experiences year-round depending on the regions you explore.",
    sections: [
      {
        heading: "1. Spring (March to May): The Crown Season",
        body: "Wildflowers blanket the Atlas valleys, almond trees bloom, and temperatures in Marrakech and Fes hover comfortably between 22°C and 27°C. The Sahara is warm without the blistering heat of midsummer."
      },
      {
        heading: "2. Autumn (September to November): Golden Light & Desert Magic",
        body: "Autumn delivers clear skies and gentle breezes. It is the peak season for desert circuits, hot air balloon flights, and cultural walking tours across imperial medinas."
      },
      {
        heading: "3. Summer Escapes (June to August): Coastal Breezes & Mountain Valleys",
        body: "When interior Marrakech heats up, head to coastal Essaouira where ocean winds keep temperatures around 24°C, or ascend into the cool pine and walnut valleys of Imlil in the High Atlas."
      }
    ],
    tipsTitle: "Season Planning Quick Notes",
    tips: [
      "Visiting during Ramadan offers special festive evening atmospheres and evening feasts (Ftour)",
      "Pack warm clothing if visiting the desert between December and February",
      "Book your private tours at least 4 to 8 weeks in advance for peak spring and autumn weeks"
    ],
    recommendedTours: [
      { name: "Marrakech Sunrise Hot Air Balloon Ride", slug: "hot-air-balloon" },
      { name: "Essaouira Coast Full Day Escape", slug: "marrakech-essaouira" }
    ]
  }
];
