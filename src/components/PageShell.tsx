import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";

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
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  backgroundImage?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative min-h-[360px] sm:min-h-[420px] lg:min-h-[440px] pt-28 pb-16 sm:pb-20 w-full overflow-hidden bg-[#0B0908] text-white flex flex-col justify-end">
      <img
        src={backgroundImage || DEFAULT_HERO_BG}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-[#0B0908]/90" />
      <div className="relative z-10 mx-auto max-w-7xl w-full px-5 sm:px-8">
        <div className="max-w-3xl">
          {(eyebrow || badge) && (
            <div className="flex flex-wrap items-center gap-3 mb-4 animate-fade-up">
              {eyebrow && (
                <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-ink bg-primary/95 backdrop-blur-md px-3.5 py-1.5 rounded-full inline-block border border-primary/40 shadow-sm">
                  {eyebrow}
                </span>
              )}
              {badge}
            </div>
          )}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-white leading-[1.12] tracking-tight drop-shadow-sm animate-fade-up [animation-delay:100ms]">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 text-base sm:text-lg text-white/85 font-light leading-relaxed max-w-2xl animate-fade-up [animation-delay:200ms]">
              {subtitle}
            </p>
          )}
          {children && (
            <div className="mt-6 animate-fade-up [animation-delay:250ms]">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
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
