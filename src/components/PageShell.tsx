import type { ReactNode } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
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
        <div className="text-xs uppercase tracking-[0.3em] text-primary-glow mb-4 animate-fade-up">
          {eyebrow}
        </div>
        <h1 className="font-display text-5xl md:text-7xl font-light text-background max-w-3xl animate-fade-up [animation-delay:120ms]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 text-lg text-background/80 max-w-2xl animate-fade-up [animation-delay:240ms]">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
