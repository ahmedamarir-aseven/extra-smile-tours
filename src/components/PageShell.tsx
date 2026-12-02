import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Sparkles, Star } from "lucide-react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";
import { useTranslation } from "@/services/i18n";
import { TRIPADVISOR_SUMMARY, verifiedTripAdvisorReviews } from "@/data/tripadvisorReviews";

const DEFAULT_HERO_BG =
  "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/19/65/8d/d2/3-days-desert-tour-from.jpg?w=1600&h=-1&s=1";

export function PageShell({
  children,
  solidHeader = false,
}: {
  children: ReactNode;
  solidHeader?: boolean;
}) {
  useScrollAnimations();

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-foreground">
      <SiteHeader solidHeader={solidHeader} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function PageHeader({
  eyebrow,
  title,
  subtitle,
  badge,
  backgroundImage,
  showSocialProof = true,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  backgroundImage?: string;
  showSocialProof?: boolean;
  children?: ReactNode;
}) {
  const { language } = useTranslation();

  return (
    <section className="relative min-h-[390px] sm:min-h-[430px] lg:min-h-[460px] pt-28 pb-16 sm:pb-20 w-full overflow-hidden bg-[#0B0908] text-white flex flex-col justify-end">
      <img
        src={backgroundImage || DEFAULT_HERO_BG}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-[#0B0908]/85" />
      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="max-w-3xl space-y-3.5">
          {(eyebrow || badge || showSocialProof) && (
            <div className="flex flex-wrap items-center gap-2.5 animate-fade-up">
              {eyebrow && (
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF3DD] text-ink text-xs font-bold shadow-xs">
                  <Sparkles className="h-3.5 w-3.5 text-primary-deep shrink-0" />
                  <span>{eyebrow}</span>
                </span>
              )}
              {badge ??
                (showSocialProof && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-xs font-semibold">
                    <Star className="w-3.5 h-3.5 text-primary fill-primary shrink-0" />
                    <span>
                      {TRIPADVISOR_SUMMARY.score}/5 ({TRIPADVISOR_SUMMARY.totalReviews})
                    </span>
                  </span>
                ))}
            </div>
          )}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-white leading-[1.08] tracking-tight drop-shadow-sm animate-fade-up [animation-delay:100ms]">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm sm:text-base text-white/85 font-light leading-relaxed max-w-2xl animate-fade-up [animation-delay:200ms]">
              {subtitle}
            </p>
          )}
          {showSocialProof && (
            <div className="flex items-center gap-3 pt-1 animate-fade-up [animation-delay:230ms]">
              <div className="flex -space-x-2 shrink-0">
                {verifiedTripAdvisorReviews.slice(0, 3).map((rev, i) => (
                  <span
                    key={rev.id}
                    className={`w-7 h-7 rounded-full border-2 border-white/90 flex items-center justify-center text-[10px] font-bold shadow-xs ${
                      i === 0
                        ? "bg-ink text-primary"
                        : i === 1
                          ? "bg-primary text-ink"
                          : "bg-[#EAE3D2] text-ink"
                    }`}
                  >
                    {rev.authorInitial}
                  </span>
                ))}
              </div>
              <span className="text-xs font-medium text-white/90">
                {{
                  EN: "+8,400 travelers explored Morocco with us",
                  FR: "+8 400 voyageurs ont exploré le Maroc avec nous",
                  ES: "+8.400 viajeros exploraron Marruecos con nosotros",
                  AR: "+8,400 مسافر استكشفوا المغرب معنا",
                }[language]}
              </span>
            </div>
          )}
          {children && (
            <div className="pt-2 animate-fade-up [animation-delay:260ms]">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function SheetHighlightStrip({
  items,
  className = "",
}: {
  items: { icon: LucideIcon; label: string }[];
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl bg-[#F2EEE4] border border-[#E5DEC9] px-3 py-4 sm:px-6 sm:py-5 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center ${className}`}
    >
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="flex flex-col items-center gap-1.5">
            <Icon className="w-5 h-5 text-ink stroke-[1.75]" />
            <span className="text-[11px] sm:text-xs font-semibold text-ink/85 leading-snug">
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  return (
    <section className="relative h-[60vh] min-h-[440px] w-full overflow-hidden">
      <img
        src={image}
        alt=""
        className="absolute inset-0 h-full w-full object-cover animate-slow-pan"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-ink/30 to-ink/80" />
      <div className="relative z-10 h-full mx-auto max-w-7xl px-6 flex flex-col justify-end pb-16">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-white/90 bg-white/15 backdrop-blur-md px-4 py-1.5 rounded-full inline-block border border-white/20 mb-4 animate-fade-up">
            {eyebrow}
          </span>
        </div>
        <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-medium text-white max-w-3xl leading-[1.08] tracking-tight animate-fade-up [animation-delay:120ms]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-base sm:text-lg text-white/85 font-light max-w-2xl leading-relaxed animate-fade-up [animation-delay:240ms]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
