import marrakech from "@/assets/dest-marrakech.jpg";
import chefchaouen from "@/assets/dest-chefchaouen.jpg";
import merzouga from "@/assets/dest-merzouga.jpg";
import fes from "@/assets/dest-fes.jpg";
import essaouira from "@/assets/dest-essaouira.jpg";
import atlas from "@/assets/dest-atlas.jpg";
import aitbenhaddou from "@/assets/aitbenhaddou.jpg";

export type Destination = {
  name: string;
  region: string;
  category: "Coastal Cities" | "Sahara Desert" | "Marrakech & Escapes" | "Atlas Mountains" | "Imperial Cities & Culture";
  image: string;
  note: string;
  highlights?: string[];
  bestTime?: string;
  toursCount?: number;
};

export const destinations: Destination[] = [
  {
    name: "Marrakech",
    region: "Imperial South",
    category: "Marrakech & Escapes",
    image: marrakech,
    note: "The red city, jewel of the south. Souks, riads, secret gardens, and Jemaa el-Fnaa nights.",
    highlights: ["Jemaa el-Fnaa Square", "Bahia Palace & Majorelle Garden", "Artisan Medina Souks"],
    bestTime: "September to May",
    toursCount: 18,
  },
  {
    name: "Merzouga & Sahara",
    region: "Sahara Desert",
    category: "Sahara Desert",
    image: merzouga,
    note: "Gateway to Erg Chebbi's golden giant dunes, camel caravans, and starlit luxury desert camps.",
    highlights: ["Erg Chebbi sand dunes", "Sunset & sunrise camel treks", "Luxury tented camps"],
    bestTime: "October to April",
    toursCount: 12,
  },
  {
    name: "Chefchaouen",
    region: "Rif Mountains",
    category: "Imperial Cities & Culture",
    image: chefchaouen,
    note: "The blue pearl of Morocco. Steep alleyways painted in every shade of dreamy indigo.",
    highlights: ["Indigo Medina streets", "Spanish Mosque sunset view", "Ras el-Maa cascades"],
    bestTime: "Year-round",
    toursCount: 8,
  },
  {
    name: "Fes",
    region: "Imperial North",
    category: "Imperial Cities & Culture",
    image: fes,
    note: "The world's oldest living medieval city. World-famous tanneries, madrasas, and master artisans.",
    highlights: ["Fes el-Bali 9,000 alleys", "Chouara Tanneries", "Al-Qarawiyyin University"],
    bestTime: "October to May",
    toursCount: 10,
  },
  {
    name: "Essaouira",
    region: "Atlantic Coast",
    category: "Coastal Cities",
    image: essaouira,
    note: "Wind, medieval sea ramparts, blue fishing boats, gnawa rhythms, and grilled harbor sardines.",
    highlights: ["Skala sea-wall fortress", "Blue boat fishing harbor", "Argan forest co-ops"],
    bestTime: "Year-round",
    toursCount: 7,
  },
  {
    name: "High Atlas & Imlil",
    region: "Mountains",
    category: "Atlas Mountains",
    image: atlas,
    note: "Berber villages clinging to cinnamon valleys beneath snowy peaks of Mount Toubkal.",
    highlights: ["Mount Toubkal summit (4,167m)", "Ourika & Imlil valleys", "Berber home tea visits"],
    bestTime: "March to November",
    toursCount: 9,
  },
  {
    name: "Aït Ben Haddou & Ouarzazate",
    region: "Pre-Sahara Gate",
    category: "Sahara Desert",
    image: aitbenhaddou,
    note: "The UNESCO clay fortress that starred in Gladiator and Game of Thrones, beside Atlas film studios.",
    highlights: ["UNESCO Ksar Aït Ben Haddou", "Atlas Film Studios", "Kasbah Telouet"],
    bestTime: "October to April",
    toursCount: 11,
  },
];
