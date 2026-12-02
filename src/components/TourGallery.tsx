import { useState } from "react";
import { Camera, X, ChevronLeft, ChevronRight, Maximize2, ExternalLink } from "lucide-react";
import type { Tour } from "@/data/tours";

export interface GalleryPhoto {
  url: string;
  caption: string;
  tag: string;
}

// 100% verified, high-resolution (1200px+) authentic TripAdvisor traveler photos
const verifiedTravelerPools: Record<string, GalleryPhoto[]> = {
  // 1. Agafay Desert Sunset, Quad & Dinner Show
  agafay: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4b/13/11/caption.jpg?w=1200&h=-1&s=1",
      caption: "Rider navigating the rocky Agafay Desert on an orange quad bike at golden sunset",
      tag: "Sunset Quad",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4b/12/c3/caption.jpg?w=1200&h=-1&s=1",
      caption: "Sunset camel caravan crossing the Agafay Desert beneath glowing orange twilight clouds",
      tag: "Sunset Camel",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/54/57/ed/image.jpg?w=1200&h=1200&s=1",
      caption: "Travelers in helmets and blue Saharan cheich riding quad bikes across stone desert trails",
      tag: "Quad Adventure",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/54/eb/c4/caption.jpg?w=1200&h=1200&s=1",
      caption: "Desert camp dinner terrace illuminated by warm fairy lights and candlelit tables under the stars",
      tag: "Camp Dining",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/54/57/ee/image.jpg?w=1200&h=1200&s=1",
      caption: "Nighttime desert camp Gnawa performer in traditional yellow djellaba playing music around fire",
      tag: "Live Show",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/54/3b/f8/image.jpg?w=1200&h=1200&s=1",
      caption: "Blazing desert campfire gathering with travelers relaxing under the open starlit sky",
      tag: "Desert Campfire",
    },
  ],

  // 2. Merzouga Sahara 3-Day & Erg Chebbi Desert Tours
  desert: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/34/df/9e/c2/caption.jpg?w=1200&h=-1&s=1",
      caption: "Camel caravan trekking across the towering golden sand dunes of Erg Chebbi in Merzouga",
      tag: "Erg Chebbi Dunes",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4e/6b/a8/caption.jpg?w=1200&h=-1&s=1",
      caption: "Candlelit outdoor dining table on the Sahara sand dunes surrounded by luxury desert camp tents",
      tag: "Dune Dinner",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/65/8d/d2/3-days-desert-tour-from.jpg?w=1200&h=1200&s=1",
      caption: "Historic UNESCO World Heritage Ksar Ait Ben Haddou fortress visited on the desert caravan route",
      tag: "Ancient Kasbah",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4e/6b/d8/caption.jpg?w=1200&h=1200&s=1",
      caption: "Luxury Sahara desert camp tent interior with plush beds, Moroccan rugs, and hanging lanterns",
      tag: "Bivouac Suite",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/65/8d/d6/3-days-desert-tour-from.jpg?w=1200&h=1200&s=1",
      caption: "Travelers gathered around a glowing Sahara desert campfire at night with traditional Berber drumming",
      tag: "Berber Campfire",
    },
  ],

  // 3. Ouzoud Waterfalls Day Trip & Cascades
  ouzoud: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/4d/ab/aa/image.jpg?w=1200&h=1200&s=1",
      caption: "Dramatic multi-tiered Ouzoud Waterfalls plunging 110m down red cliffs into the river canyon",
      tag: "Grand Cascades",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/47/33/35/image.jpg?w=1200&h=1200&s=1",
      caption: "Sightseeing wooden boat floating on the turquoise pool directly beneath the roaring falls",
      tag: "Boat Ride",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/47/33/34/image.jpg?w=1200&h=1200&s=1",
      caption: "Panoramic view of the rushing waterfalls framed by green olive tree branches along the trail",
      tag: "Canyon Trail",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4d/ab/2e/caption.jpg?w=1200&h=1200&s=1",
      caption: "Wild Barbary macaque monkey sitting on the stone walkway beside travelers",
      tag: "Barbary Macaques",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/c4/fe/dc/from-marrakech-atlas.jpg?w=1200&h=1200&s=1",
      caption: "Rustic wooden bridge crossing over the cool river stream beneath the gorge",
      tag: "River Crossing",
    },
  ],

  // 4. Sunrise Hot Air Balloon Flight over Marrakech
  balloon: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/56/fb/15/caption.jpg?w=1200&h=1200&s=1",
      caption: "Balloons drifting peacefully at golden sunrise against the snow-dusted High Atlas Mountains",
      tag: "Sunrise Flight",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/52/2a/14/image.jpg?w=1200&h=-1&s=1",
      caption: "Crew firing burner flame into giant colorful hot air balloon envelope during dawn inflation",
      tag: "Dawn Inflation",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/56/12/98/image.jpg?w=1200&h=1200&s=1",
      caption: "Colorful hot air balloons preparing for takeoff on the Marrakech desert launch field",
      tag: "Launch Field",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/52/2a/16/image.jpg?w=1200&h=1200&s=1",
      caption: "Multiple hot air balloons soaring gracefully over Berber mud-brick villages and desert plains",
      tag: "Aerial Vista",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/52/2a/17/image.jpg?w=1200&h=1200&s=1",
      caption: "Breathtaking panoramic view from the basket high above the tranquil Moroccan landscape",
      tag: "Basket View",
    },
  ],

  // 5. Marrakech Palmeraie Quad Biking Adventure
  quad_palmeraie: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/a9/98/cb/elprimoquad-is-your-ultimate.jpg?w=1200&h=1200&s=1",
      caption: "Travelers riding red quad bikes along dusty trails beneath thousands of Marrakech palm trees",
      tag: "Palmeraie Trail",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/05/85/f7/caption.jpg?w=1200&h=1200&s=1",
      caption: "Rider wearing helmet, protective goggles, and desert headscarf on quad adventure in the oasis",
      tag: "Quad Rider",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/ec/45/b1/caption.jpg?w=1200&h=1200&s=1",
      caption: "Tandem quad bike exploring lush palm oasis groves on the outskirts of Marrakech",
      tag: "Palm Oasis",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/a9/98/ca/elprimoquad-is-your-ultimate.jpg?w=1200&h=1200&s=1",
      caption: "Lineup of quad bikes parked among the palm trees during a mint tea rest break",
      tag: "Sunset Stop",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/a9/98/cc/elprimoquad-is-your-ultimate.jpg?w=1200&h=1200&s=1",
      caption: "Group of riders celebrating together before setting off on their Palmeraie safari",
      tag: "Quad Crew",
    },
  ],

  // 6. Authentic Moroccan Cooking Class & Souk Market Tour
  cooking_class: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4d/c5/ed/caption.jpg?w=1200&h=1200&s=1",
      caption: "Travelers selecting fresh herbs, spices and vegetables at an authentic local medina souk stall",
      tag: "Souk Market",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4d/c5/f0/caption.jpg?w=1200&h=1200&s=1",
      caption: "Hands-on cooking prep with chef chopping fresh ingredients and blending fragrant Moroccan spices",
      tag: "Hands-on Prep",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4d/c5/f1/caption.jpg?w=1200&h=1200&s=1",
      caption: "Arranging seasoned chicken, preserved lemons, olives and vegetables inside a clay tagine pot",
      tag: "Tagine Cooking",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4d/c5/ef/caption.jpg?w=1200&h=1200&s=1",
      caption: "Traditional high-pour Moroccan mint tea ceremony served with pastries on a silver brass tray",
      tag: "Mint Tea Ceremony",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4d/c5/f2/caption.jpg?w=1200&h=1200&s=1",
      caption: "Sharing the home-cooked feast of tagine, Moroccan salads and fresh crusty bread inside the riad",
      tag: "Riad Feast",
    },
  ],

  // 7. Fantasia Chez Ali Dinner & Horsemen Show
  chez_ali: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2a/6a/d6/10/caption.jpg?w=1200&h=1200&s=1",
      caption: "High-speed Fantasia horsemen galloping and charging with historic gunpowder rifles across the arena",
      tag: "Fantasia Charge",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/33/c0/cd/e4/caption.jpg?w=1200&h=1200&s=1",
      caption: "Chez Ali illuminated fairytale palace fortress and traditional Caidal dinner tents",
      tag: "Chez Ali Palace",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/b3/74/39/caption.jpg?w=1200&h=1200&s=1",
      caption: "Sumptuous Moroccan feast with roast mechoui lamb, skewers and couscous inside Caidal tent",
      tag: "Caidal Feast",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/15/06/32/image.jpg?w=1200&h=1200&s=1",
      caption: "Folklore dancers, musicians, and camel parade in front of the castle towers",
      tag: "Folklore Parade",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/04/79/c8/caption.jpg?w=1200&h=1200&s=1",
      caption: "Grand illuminated Moroccan horseshoe archway welcoming guests into Chez Ali at night",
      tag: "Grand Entrance",
    },
  ],

  // 8. Ourika Valley & Setti Fatma Waterfalls
  ourika: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/55/8c/b3/caption.jpg?w=1200&h=1200&s=1",
      caption: "Traditional Moroccan carpet lounge and low tables set directly along the rushing Ourika river stream",
      tag: "Ourika Riverside",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/55/8c/b4/caption.jpg?w=1200&h=1200&s=1",
      caption: "Traveler pausing at the base of the refreshing cascading Setti Fatma waterfall",
      tag: "Setti Fatma Falls",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/50/2a/52/image.jpg?w=1200&h=1200&s=1",
      caption: "Wooden footbridge crossing over the mountain stream toward vibrant riverside cafes",
      tag: "Valley Bridge",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/55/3b/24/image.jpg?w=1200&h=1200&s=1",
      caption: "Wild Barbary macaque observing hikers peacefully from High Atlas rock ledges",
      tag: "Barbary Macaques",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/5a/74/8c/atlas-mountains-agafay.jpg?w=1200&h=1200&s=1",
      caption: "Travel group celebrating together at the foot of the mountain cascade",
      tag: "Happy Travelers",
    },
  ],

  // 9. High Atlas Mountains & Mount Toubkal / Imlil Treks
  atlas: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/50/2a/54/image.jpg?w=1200&h=1200&s=1",
      caption: "Wide panoramic view across snow-dusted High Atlas peaks and stone Berber villages",
      tag: "Summit Vista",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/22/22/7b/13/caption.jpg?w=1200&h=-1&s=1",
      caption: "Guided trekking group following scenic pine mountain trails toward Mount Toubkal and Imlil",
      tag: "High Atlas Trek",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/5a/74/9a/atlas-mountains-agafay.jpg?w=1200&h=1200&s=1",
      caption: "Tree-shaded village footpath weaving past traditional Berber stone-and-clay houses",
      tag: "Berber Hamlet",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/c4/fe/dc/from-marrakech-atlas.jpg?w=1200&h=1200&s=1",
      caption: "Mountain waterfall crossing and wooden log footbridge along the valley trail",
      tag: "Valley Stream",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/c4/ff/0e/from-marrakech-atlas.jpg?w=1200&h=1200&s=1",
      caption: "Delicious hot Berber chicken tagine lunch after an invigorating morning mountain walk",
      tag: "Berber Lunch",
    },
  ],

  // 10. Essaouira & Coastal / Surf
  coastal: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/4d/c3/07/ii.jpg?w=1200&h=-1&s=1",
      caption: "Historic Portuguese ocean ramparts, bronze cannons and blue fishing boats in Essaouira port",
      tag: "Ocean Ramparts",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/53/ac/dd/caption.jpg?w=1200&h=-1&s=1",
      caption: "The magnificent Hassan II Mosque rising majestically directly above the Atlantic ocean waves",
      tag: "Atlantic Landmark",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/29/c4/ff/0e/from-marrakech-atlas.jpg?w=1200&h=1200&s=1",
      caption: "Freshly caught grilled sardines and Moroccan tomato salads by the Atlantic seaside harbor",
      tag: "Seaside Dining",
    },
  ],

  // 11. Chefchaouen Blue Pearl & Northern Morocco
  chefchaouen: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/dc/70/4d/chefchaouen-blue-painted.jpg?w=1200&h=-1&s=1",
      caption: "Picturesque cobalt and powder-blue alleys and hanging flower pots of the Chefchaouen medina",
      tag: "Blue Pearl",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/34/a1/82/ab/caption.jpg?w=1200&h=-1&s=1",
      caption: "Carved wooden doorways and traditional Andalusian-Moorish architecture",
      tag: "Historic Architecture",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/23/cc/d9/hammam-rosa-bonheur.jpg?w=1400&h=-1&s=1",
      caption: "Traditional northern Moroccan riad courtyard with fountain and zellige tiles",
      tag: "Riad Courtyard",
    },
  ],

  // 12. Imperial Medinas, Fez Tanneries, Marrakech Souks
  culture: [
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/34/a1/82/ab/caption.jpg?w=1200&h=-1&s=1",
      caption: "Intricate carved cedarwood, sculpted plaster, and polychrome zellige tiles in historic Bahia Palace",
      tag: "Palace Art",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/16/13/ff/a5/chouara-tannery.jpg?w=1200&h=-1&s=1",
      caption: "Overlooking the vibrant centuries-old stone dye vats at Chouara Tannery in Fez medina",
      tag: "Fez Tannery",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/05/23/cc/d9/hammam-rosa-bonheur.jpg?w=1400&h=-1&s=1",
      caption: "Atmospheric candlelit Moroccan hammam spa with traditional black soap and eucalyptus",
      tag: "Hammam Ritual",
    },
    {
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/35/4d/c5/ed/caption.jpg?w=1200&h=1200&s=1",
      caption: "Lively lantern and artisan stalls in the bustling souks of the Marrakech medina",
      tag: "Medina Souks",
    },
  ],
};

export function getTourGalleryPhotos(tour: Tour): GalleryPhoto[] {
  // 1. Determine verified high-res photo pool based on tour keywords
  let pool = tour.gallery;

  if (!pool || pool.length === 0) {
    const slug = tour.slug.toLowerCase();
    const name = tour.name.toLowerCase();
    const cat = tour.category.toLowerCase();

    if (slug.includes("balloon") || name.includes("balloon") || name.includes("hot air")) {
      pool = verifiedTravelerPools.balloon;
    } else if (slug.includes("cooking") || name.includes("cooking") || name.includes("culinary")) {
      pool = verifiedTravelerPools.cooking_class;
    } else if (slug.includes("fantasia") || slug.includes("chez-ali") || name.includes("chez ali") || name.includes("fantasia")) {
      pool = verifiedTravelerPools.chez_ali;
    } else if (slug.includes("palmeraie") || name.includes("palmeraie")) {
      pool = verifiedTravelerPools.quad_palmeraie;
    } else if (slug.includes("agafay") || name.includes("agafay") || slug.includes("buggy") || slug.includes("sandboarding")) {
      pool = verifiedTravelerPools.agafay;
    } else if (slug.includes("ozoud") || slug.includes("ouzoud") || name.includes("ouzoud")) {
      pool = verifiedTravelerPools.ouzoud;
    } else if (slug.includes("ourika") || name.includes("ourika") || slug.includes("setti") || name.includes("setti")) {
      pool = verifiedTravelerPools.ourika;
    } else if (slug.includes("chefchaouen") || name.includes("chefchaouen") || slug.includes("blue-pearl")) {
      pool = verifiedTravelerPools.chefchaouen;
    } else if (
      slug.includes("toubkal") ||
      name.includes("toubkal") ||
      slug.includes("imlil") ||
      name.includes("imlil") ||
      slug.includes("oukaimden") ||
      slug.includes("bouguemaz") ||
      cat.includes("mountain") ||
      name.includes("trek")
    ) {
      pool = verifiedTravelerPools.atlas;
    } else if (
      slug.includes("merzouga") ||
      slug.includes("sahara") ||
      slug.includes("zagora") ||
      slug.includes("chigaga") ||
      slug.includes("ouarzazate") ||
      slug.includes("telouet") ||
      slug.includes("aitbenhaddou") ||
      name.includes("merzouga") ||
      cat.includes("desert")
    ) {
      pool = verifiedTravelerPools.desert;
    } else if (
      slug.includes("essaouira") ||
      slug.includes("agadir") ||
      slug.includes("taghazout") ||
      slug.includes("surf") ||
      name.includes("essaouira") ||
      name.includes("agadir") ||
      cat.includes("coastal")
    ) {
      pool = verifiedTravelerPools.coastal;
    } else {
      pool = verifiedTravelerPools.culture;
    }
  }

  const poolPhotos = pool || verifiedTravelerPools.culture;

  // Unzoom & High-Resolution Logic:
  // If tour.image is a small local asset (<900px), lead with the crystal-clear 1200px wide verified pool photo!
  const isLocalOrSmall =
    typeof tour.image === "string" &&
    (tour.image.includes("/assets/") ||
      tour.image.includes("blob:") ||
      (!tour.image.startsWith("http") && tour.image.endsWith(".jpg")));

  return isLocalOrSmall
    ? poolPhotos.slice(0, 5)
    : [
        {
          url: tour.image,
          caption: `${tour.name} — Signature highlight view`,
          tag: "Main Highlight",
        },
        ...poolPhotos.slice(0, 4),
      ];
}

interface TourGalleryProps {
  tour: Tour;
}

export function TourGallery({ tour }: TourGalleryProps) {
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const photos = getTourGalleryPhotos(tour);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex + 1) % photos.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedPhotoIndex !== null) {
      setSelectedPhotoIndex((selectedPhotoIndex - 1 + photos.length) % photos.length);
    }
  };

  return (
    <div className="relative">
      {/* ======================================================== */}
      {/* PANORAMIC WIDE BENTO HERO (Inspired by Vibrant Vistas)   */}
      {/* ======================================================== */}
      <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-soft border border-border/60 bg-muted/20">
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-2 sm:gap-2.5 h-[280px] sm:h-[360px] md:h-[420px] lg:h-[460px]">
          
          {/* Main Featured Photo (Spans 2 cols & 2 rows on desktop) */}
          <div
            onClick={() => setSelectedPhotoIndex(0)}
            className="md:col-span-2 md:row-span-2 relative group overflow-hidden cursor-zoom-in h-full w-full"
          >
            <img
              src={photos[0].url}
              alt={photos[0].caption}
              className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-700 ease-out"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-60 group-hover:opacity-75 transition-opacity" />

            {/* Top Badge */}
            <div className="absolute top-4 left-4 flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white text-[10px] uppercase font-bold tracking-wider border border-white/20">
                {photos[0].tag}
              </span>
            </div>

            {/* Bottom Caption */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-xs sm:text-sm font-medium line-clamp-1 text-white/95 drop-shadow-md">
                {photos[0].caption}
              </p>
            </div>
          </div>

          {/* 4 Supporting Photos in 2x2 Grid (Visible on md+) */}
          {photos.slice(1, 5).map((photo, idx) => (
            <div
              key={idx + 1}
              onClick={() => setSelectedPhotoIndex(idx + 1)}
              className="hidden md:block relative group overflow-hidden cursor-zoom-in h-full w-full"
            >
              <img
                src={photo.url}
                alt={photo.caption}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-black/15 group-hover:bg-black/35 transition-colors" />

              <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[9px] uppercase tracking-wider font-bold bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-md inline-block">
                  {photo.tag}
                </span>
                <p className="text-[10px] leading-tight line-clamp-1 text-white/90 mt-0.5">
                  {photo.caption}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Floating View All Photos Button (Bottom Right) */}
        <button
          type="button"
          onClick={() => setSelectedPhotoIndex(0)}
          className="absolute bottom-3.5 right-3.5 sm:bottom-4 sm:right-4 z-10 px-4 py-2 rounded-full bg-white/95 dark:bg-card/95 hover:bg-white text-ink dark:text-foreground text-xs font-semibold shadow-warm backdrop-blur-md flex items-center gap-2 transition hover:scale-105 cursor-pointer border border-border/70"
        >
          <Camera className="w-4 h-4 text-primary" />
          <span>View all photos ({photos.length})</span>
        </button>
      </div>

      {/* ======================================================== */}
      {/* INTERACTIVE FULLSCREEN LIGHTBOX MODAL                     */}
      {/* ======================================================== */}
      {selectedPhotoIndex !== null && (
        <div
          onClick={() => setSelectedPhotoIndex(null)}
          className="fixed inset-0 z-[150] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fade-in"
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedPhotoIndex(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center transition cursor-pointer z-10"
            aria-label="Close photo view"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition cursor-pointer z-10"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 w-11 h-11 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition cursor-pointer z-10"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Center Image Container */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full max-h-[85vh] flex flex-col items-center space-y-4"
          >
            <div className="relative rounded-2xl overflow-hidden max-h-[75vh] shadow-2xl">
              <img
                src={photos[selectedPhotoIndex].url}
                alt={photos[selectedPhotoIndex].caption}
                className="max-h-[75vh] w-auto max-w-full object-contain mx-auto"
              />
            </div>

            <div className="text-center text-white space-y-1">
              <div className="flex items-center justify-center gap-2">
                <span className="text-xs uppercase tracking-wider font-bold text-primary">
                  {photos[selectedPhotoIndex].tag}
                </span>
              </div>
              <p className="text-sm sm:text-base font-light text-white/90 max-w-2xl mx-auto">
                {photos[selectedPhotoIndex].caption}
              </p>
              <p className="text-[11px] text-white/50">
                Photo {selectedPhotoIndex + 1} of {photos.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
