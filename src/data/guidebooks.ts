import hero from "@/assets/hero.jpg";
import desert from "@/assets/desert.jpg";
import experience from "@/assets/experience.jpg";
import atlas from "@/assets/atlas.jpg";
import essaouira from "@/assets/tour-essaouira.jpg";

export type GuidebookArticle = {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  image: string;
  summary: string;
  introduction: string;
  sections: { heading: string; body: string }[];
  tipsTitle: string;
  tips: string[];
};

export const guidebooks: GuidebookArticle[] = [
  {
    slug: "sahara-packing",
    title: "Packing for the Sahara Desert: What You Really Need",
    category: "Sahara Prep",
    readTime: "4 min read",
    image: desert,
    summary: "From daytime sun protection to nighttime campfire warmth, here is what to pack for the Erg Chebbi dunes.",
    introduction: "Preparing for a journey into the Erg Chebbi dunes is a balancing act. The desert is a place of extremes—blazing sun by day and a sudden, quiet chill by night. To travel comfortably, you need to think about sun protection, temperature shifts, and fine sand.",
    sections: [
      {
        heading: "1. Daytime Attire: Light, Loose & Breathable",
        body: "Moroccan sun in the dunes is intense. Instead of shorts and sleeveless tops that leave skin exposed to heat and dry winds, opt for loose linen or cotton trousers and long-sleeved shirts. Loose fabrics create a natural air pocket and protect your skin."
      },
      {
        heading: "2. Campfire Evenings: The Night Temperature Shift",
        body: "Once the sun dips beneath the dunes, sand cools rapidly. Winter desert nights (November to February) can drop towards freezing. Pack a fleece jacket, windbreaker, or warm knit sweater for the evening campfire and luxury tent stays."
      },
      {
        heading: "3. Footwear: Sand vs Rocky Trails",
        body: "For walking on sand dunes, comfortable slip-on shoes or sports sandals are ideal. However, for camel riding and walking along rocky paths around Kasbahs, closed-toe sneakers or light trail shoes are recommended."
      },
      {
        heading: "4. The Saharan Cheich Turban",
        body: "The traditional blue cheich turban is far more than a photo souvenir. Wrapped around your face, it protects your eyes, nose, and lips from windblown sand while shading your neck from direct heat."
      }
    ],
    tipsTitle: "Sahara Packing Checklist",
    tips: [
      "High-SPF sunscreen and hydrating lip balm",
      "Power bank for phone charging on camel treks",
      "Dust-proof bag or zip pouch for camera lenses",
      "Eye drops and moist wipes for sand dust"
    ]
  },
  {
    slug: "berber-etiquette",
    title: "Moroccan Hospitality & Berber Etiquette Guide",
    category: "Culture & Customs",
    readTime: "5 min read",
    image: experience,
    summary: "Essential cultural tips for sharing mint tea, visiting village homes, and respecting local customs in Morocco.",
    introduction: "Moroccans are world-renowned for their genuine warmth and hospitality. Stepping into a Berber village or sharing mint tea with a family in the High Atlas is often the highlight of any trip. Understanding local customs ensures your encounters are respectful and memorable.",
    sections: [
      {
        heading: "1. The Ritual of Moroccan Mint Tea ('Berber Whiskey')",
        body: "Accepting a glass of mint tea is an offering of friendship and welcome. It is polite to accept at least one glass. Tea is poured from height to create a frothy crown (rghwa), which seals in the aroma."
      },
      {
        heading: "2. Removing Shoes in Homes & Carpet Rooms",
        body: "When entering a traditional Moroccan home, riad salon, or carpeted room, look near the doorstep for shoes. Removing your shoes before stepping onto hand-woven rugs shows deep respect for your hosts."
      },
      {
        heading: "3. Communal Tagine Dining Etiquette",
        body: "If invited to eat from a communal tagine dish, eat from the section of the dish directly in front of you. It is traditional to use fresh bread with your right hand to scoop up meats and roasted vegetables."
      },
      {
        heading: "4. Dress Codes in Villages vs Imperial Cities",
        body: "While modern cities like Marrakech are cosmopolitan, rural mountain villages appreciate modest dress. Covering shoulders and knees is appreciated when walking through traditional villages."
      }
    ],
    tipsTitle: "Quick Respectful Travel Tips",
    tips: [
      "Always ask permission before taking close-up photographs of local people.",
      "Greet locals with 'Salam Alaykum' (Peace be upon you).",
      "Use your right hand when offering money, gifts, or sharing food.",
      "Carry small dirham coins for tips and artisan craft purchases."
    ]
  },
  {
    slug: "atlas-hiking-guide",
    title: "High Atlas Trekking Guide: Preparing for Mount Toubkal",
    category: "Mountain Hiking",
    readTime: "6 min read",
    image: atlas,
    summary: "Everything you need to know about climbing Jebel Toubkal (4,167m) and trekking through Atlas Valleys.",
    introduction: "The High Atlas range offers some of the finest mountain trekking in Africa. Rising above Marrakech, Mount Toubkal is the peak summit. Whether you choose a day walk in Imlil or a multi-day ascent, proper preparation guarantees a safe adventure.",
    sections: [
      {
        heading: "1. Choosing the Right Route & Pace",
        body: "The 2-day Toubkal summit route is active and direct, while the 3-day route via Azzaden Valley provides superior acclimatization and scenic diversity. Pick the itinerary matching your fitness."
      },
      {
        heading: "2. Gear Requirements: Trekking Poles & Boots",
        body: "Sturdy hiking boots with ankle support are essential for scree paths. Adjustable trekking poles dramatically reduce knee strain during the long descent from the summit."
      },
      {
        heading: "3. Hydration & Mountain Air",
        body: "High altitude dries the skin and causes rapid dehydration. Drink at least 3 liters of water daily and carry rehydration salts for long ascents."
      }
    ],
    tipsTitle: "Mountain Safety Checklist",
    tips: [
      "Hire certified local mountain guides registered with Toubkal National Park.",
      "Pack thermal layers as temperatures near 4,000m are cold year-round.",
      "Carry a headlamp for dawn summit pushes.",
      "Bring personal blister plasters and sun protection."
    ]
  },
  {
    slug: "essaouira-coastal-guide",
    title: "Exploring Essaouira: Ramparts, Seafood & Music",
    category: "Coastal Guide",
    readTime: "4 min read",
    image: essaouira,
    summary: "Uncover the relaxed seaside vibe, blue harbor boats, and rich musical heritage of Essaouira.",
    introduction: "Unlike the bustling pace of interior imperial cities, Essaouira flows with Atlantic sea breezes and creative artistic energy. Known historically as Mogador, this fortified port city offers sea ramparts, fresh sardine grills, and soulful Gnawa melodies.",
    sections: [
      {
        heading: "1. Walking the Skala Fortress Sea Walls",
        body: "Built by Portuguese engineers in the 18th century, the ocean ramparts lined with brass cannons offer panoramic views of Atlantic waves breaking against rocky islets."
      },
      {
        heading: "2. The Harbor Seafood Stalls",
        body: "Head down to the bustling blue-boat fishing harbor at lunch. Select fresh sea bass, sardines, prawns, or squid directly from local fishermen to be grilled over charcoals."
      },
      {
        heading: "3. Thuya Wood Artisans & Medina Galleries",
        body: "Essaouira is famous for fragrant Thuya wood carvings inlaid with mother-of-pearl and lemon wood. Explore quiet medina alleyways for unique handcrafted souvenirs."
      }
    ],
    tipsTitle: "Essaouira Insider Tips",
    tips: [
      "Pack a windbreaker sweater as Atlantic ocean winds blow strong in the afternoon.",
      "Visit in June for the world-famous Gnawa World Music Festival.",
      "Try local argan oil drizzled with honey over fresh warm bread."
    ]
  }
];
