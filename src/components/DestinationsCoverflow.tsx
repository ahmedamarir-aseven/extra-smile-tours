import { useState, useRef, useEffect, useCallback } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useTranslation } from "@/services/i18n";
import { localizeCategory } from "@/services/tourLocalization";

import essaouira from "@/assets/dest-essaouira.jpg";
import merzouga from "@/assets/dest-merzouga.jpg";
import marrakech from "@/assets/dest-marrakech.jpg";
import atlas from "@/assets/dest-atlas.jpg";
import chefchaouen from "@/assets/dest-chefchaouen.jpg";

interface DestinationCategoryItem {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  image: string;
  note: string;
  highlights: string[];
  toursCount: string;
  link: string;
}

const destinationCategories: DestinationCategoryItem[] = [
  {
    id: "coastal",
    name: "Coastal Cities",
    tagline: "Essaouira, Agadir & Taghazout",
    badge: "Atlantic Coast",
    image: essaouira,
    note: "Atlantic ocean breezes, 18th-century Portuguese ramparts, blue wooden fishing boats, and world-class fresh seafood stalls.",
    highlights: ["Essaouira Skala fortress", "Taghazout surfing beaches", "Agadir panoramic bay"],
    toursCount: "7+ Private Tours",
    link: "/tours",
  },
  {
    id: "sahara",
    name: "Sahara Desert",
    tagline: "Merzouga, Erg Chebbi & Zagora",
    badge: "Golden Dunes",
    image: merzouga,
    note: "The majestic golden dunes of Erg Chebbi, sunset camel caravans, and luxury Berber camps under starry desert skies.",
    highlights: ["Erg Chebbi sand dunes", "Luxury glamping tents", "Sunrise & sunset camel treks"],
    toursCount: "14+ Desert Circuits",
    link: "/tours",
  },
  {
    id: "marrakech",
    name: "Marrakech & Escapes",
    tagline: "Red City, Agafay & Valleys",
    badge: "Imperial South",
    image: marrakech,
    note: "The vibrant Red City, secret riad courtyards, bustling artisan souks, and starlit dinners in the nearby Agafay stone desert.",
    highlights: ["Jemaa el-Fnaa square", "Agafay desert dinner", "Majorelle & Bahia Palace"],
    toursCount: "18+ Day Trips & Tours",
    link: "/tours",
  },
  {
    id: "atlas",
    name: "Atlas Mountains",
    tagline: "High Atlas, Imlil & Toubkal",
    badge: "High Peaks & Valleys",
    image: atlas,
    note: "Snow-dusted High Atlas peaks, terraced walnut valleys, Setti Fatma waterfalls, and warm Berber mountain hospitality.",
    highlights: ["Mount Toubkal (4,167m)", "Ourika & Imlil valleys", "Berber mountain hospitality"],
    toursCount: "9+ Trekking Routes",
    link: "/tours",
  },
  {
    id: "culture",
    name: "Imperial Cities & Culture",
    tagline: "Fes, Chefchaouen & Meknes",
    badge: "UNESCO Heritage",
    image: chefchaouen,
    note: "The world's oldest medieval city of Fes, the dreamy indigo alleys of Chefchaouen, and ancient UNESCO earthen kasbahs.",
    highlights: ["Chefchaouen Blue Pearl", "Fes Chouara tanneries", "Aït Ben Haddou kasbah"],
    toursCount: "12+ Cultural Circuits",
    link: "/tours",
  },
];

export function DestinationsCoverflow() {
  const { t, language } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(1); // Default to Sahara Desert
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const startXRef = useRef(0);
  const dragDistanceRef = useRef(0);
  const stageRef = useRef<HTMLDivElement>(null);

  const total = destinationCategories.length;

  const next = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Auto-swipe every 4 seconds when not hovered or dragged
  useEffect(() => {
    if (isPaused || isDragging) return;

    const timer = setInterval(() => {
      next();
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused, isDragging, next]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement && stageRef.current?.contains(document.activeElement)) {
        if (e.key === "ArrowLeft") prev();
        if (e.key === "ArrowRight") next();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, prev]);

  // Pointer drag gestures (supports both mouse drag & touch swipe uniformly)
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    setIsDragging(true);
    setIsPaused(true);
    startXRef.current = e.clientX;
    dragDistanceRef.current = 0;
    setDragOffset(0);
    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // safe fallback
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - startXRef.current;
    dragDistanceRef.current = diff;
    setDragOffset(diff * 0.85);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDragging) return;
    setIsDragging(false);
    setIsPaused(false);

    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // safe fallback
    }

    const diff = dragDistanceRef.current;
    setDragOffset(0);

    if (diff < -45) {
      next();
    } else if (diff > 45) {
      prev();
    }
  };

  const handlePointerCancel = () => {
    setIsDragging(false);
    setIsPaused(false);
    setDragOffset(0);
    dragDistanceRef.current = 0;
  };

  return (
    <section
      className="relative bg-[#FAF8F4] py-24 lg:py-32 overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        if (!isDragging) setIsPaused(false);
      }}
    >
      {/* SECTION HEADER */}
      <div data-scroll-fade className="mx-auto max-w-7xl px-6 text-center mb-8 sm:mb-12">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-foreground/80 bg-[#F2EEE4] px-4 py-1.5 rounded-full inline-block border border-[#E5DEC9] mb-4 shadow-2xs">
          {t.coverflow.eyebrow}
        </span>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.08] text-ink tracking-tight">
          {t.coverflow.title}
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base font-light max-w-lg mx-auto mt-4 leading-relaxed">
          {t.coverflow.subtitle}
        </p>

        {/* SWIPABLE DESTINATIONS CONTROLS */}
        <div className="flex flex-col items-center justify-center gap-3.5 mt-8 sm:mt-10">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={prev}
              aria-label="Previous category"
              className="h-11 w-11 rounded-full border border-[#E7E1D4] bg-white hover:bg-ink hover:text-white hover:border-ink text-ink flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <Link
              to="/tours"
              className="text-xs sm:text-sm font-semibold text-ink/80 hover:text-ink tracking-wider uppercase transition-all py-2.5 px-5 rounded-full bg-[#F2EEE4] hover:bg-primary/25 border border-[#E5DEC9] shadow-2xs hover:-translate-y-0.5 active:translate-y-0"
            >
              {t.common.exploreTours}
            </Link>

            <button
              onClick={next}
              aria-label="Next category"
              className="h-11 w-11 rounded-full border border-border/80 bg-white hover:bg-ink hover:text-white hover:border-ink text-ink flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-95"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* SLIDE DOT INDICATORS */}
          <div className="flex items-center justify-center gap-2 mt-1">
            {destinationCategories.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                aria-label={`Go to category ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  i === activeIndex
                    ? "w-8 bg-primary"
                    : "w-2 bg-border/80 hover:bg-ink/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 3D COVERFLOW SWIPABLE STAGE */}
      <div
        ref={stageRef}
        data-scroll-scale
        tabIndex={0}
        aria-label="Morocco destination categories carousel"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        className={`relative w-full max-w-7xl mx-auto h-[510px] sm:h-[550px] flex items-center justify-center select-none outline-none overflow-hidden touch-pan-y ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {destinationCategories.map((c, i) => {
          let offset = (i - activeIndex) % total;
          if (offset < -Math.floor(total / 2)) offset += total;
          if (offset > Math.floor(total / 2)) offset -= total;

          const isActive = offset === 0;
          const dragPercentage = (dragOffset / 330) * 74;

          let baseTranslateX = 0;
          let translateY = 0;
          let scale = 1;
          let zIndex = 0;
          let opacity = 0;

          if (offset === 0) {
            baseTranslateX = 0;
            translateY = 0;
            scale = 1.05;
            zIndex = 30;
            opacity = 1;
          } else if (offset === -1) {
            baseTranslateX = -74;
            translateY = 16;
            scale = 0.92;
            zIndex = 20;
            opacity = 0.88;
          } else if (offset === 1) {
            baseTranslateX = 74;
            translateY = 16;
            scale = 0.92;
            zIndex = 20;
            opacity = 0.88;
          } else if (offset === -2) {
            baseTranslateX = -138;
            translateY = 32;
            scale = 0.82;
            zIndex = 10;
            opacity = 0.55;
          } else if (offset === 2) {
            baseTranslateX = 138;
            translateY = 32;
            scale = 0.82;
            zIndex = 10;
            opacity = 0.55;
          } else {
            baseTranslateX = offset > 0 ? 210 : -210;
            scale = 0.7;
            opacity = 0;
            zIndex = 0;
          }

          const finalTranslateX = baseTranslateX + dragPercentage;

          return (
            <div
              key={c.id}
              onClick={() => {
                if (Math.abs(dragDistanceRef.current) < 10 && !isActive) {
                  setActiveIndex(i);
                }
              }}
              style={{
                transform: `translateX(${finalTranslateX}%) translateY(${translateY}px) scale(${scale})`,
                zIndex,
                opacity,
                transition: isDragging
                  ? "transform 0.05s ease-out, opacity 0.05s ease-out"
                  : "transform 0.5s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.5s cubic-bezier(0.25, 1, 0.5, 1)",
              }}
              className={`absolute top-4 w-[285px] sm:w-[325px] md:w-[350px] h-[450px] sm:h-[485px] rounded-[2rem] overflow-hidden border border-border/40 select-none ${
                isActive
                  ? "shadow-[0_25px_60px_-15px_rgba(0,0,0,0.35)]"
                  : "shadow-md hover:opacity-95"
              }`}
            >
              {/* Image backdrop */}
              <img
                src={c.image}
                alt={c.name}
                loading="lazy"
                draggable={false}
                className="absolute inset-0 h-full w-full object-cover pointer-events-none select-none"
              />

              {/* Scrim Gradients */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-transparent pointer-events-none" />

              {/* Top Region badge */}
              <div className="absolute top-4 left-4 pointer-events-none">
                <span className="text-[10px] uppercase tracking-[0.2em] bg-black/40 backdrop-blur-md text-white/90 px-3 py-1.5 rounded-full font-medium border border-white/15">
                  {c.badge}
                </span>
              </div>

              {/* Card Content at bottom */}
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white flex flex-col justify-end">
                {/* Title and Tailor-made pill */}
                <div className="flex items-center justify-between gap-3 mb-1">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
                    {localizeCategory(c.name, language)}
                  </h3>
                  <span className="text-[10px] uppercase tracking-wider font-semibold bg-white/20 backdrop-blur-md text-white px-3 py-1 rounded-full border border-white/20 shrink-0">
                    {t.common.tailorMade}
                  </span>
                </div>

                {/* Tagline */}
                <span className="text-[11px] font-medium text-white/70 block mb-2">
                  {c.tagline}
                </span>

                {/* Description */}
                <p className="text-xs sm:text-[13px] text-white/80 font-light leading-relaxed line-clamp-2 mb-3.5">
                  {c.note}
                </p>

                {/* Tags row */}
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white/90 border border-white/15 font-medium">
                    {c.toursCount}
                  </span>
                  <span className="text-[10px] px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-white/90 border border-white/15 font-medium">
                    {t.common.privateTransport}
                  </span>
                </div>

                {/* Explore Pill Button */}
                <Link
                  to="/tours"
                  onClick={(e) => {
                    if (Math.abs(dragDistanceRef.current) > 10) {
                      e.preventDefault();
                    }
                  }}
                  className="w-full py-3 rounded-full bg-white hover:bg-primary text-ink font-semibold text-xs sm:text-sm tracking-wide text-center flex items-center justify-center gap-2 shadow-sm transition-all duration-300 active:scale-[0.98]"
                >
                  <span>{t.coverflow.exploreCta}: {localizeCategory(c.name, language)}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
