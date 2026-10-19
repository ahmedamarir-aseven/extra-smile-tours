import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Compass, Heart, Map, Sparkles, Star } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { tours } from "@/data/tours";
import { destinations } from "@/data/destinations";
import hero from "@/assets/hero-sahara.jpg";
import tea from "@/assets/about-tea.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Extra Smile Tours — Premium Morocco Travel" },
      {
        name: "description",
        content:
          "Hand-crafted Morocco journeys: Sahara caravans, imperial cities, Atlas treks and slow riad stays. Boutique tours since 2012.",
      },
      { property: "og:title", content: "Extra Smile Tours — Premium Morocco Travel" },
      { property: "og:description", content: "Hand-crafted Morocco journeys with a smile." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <PageShell>
      {/* HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-ink flex flex-col">
        {/* Backdrop image with ken-burns */}
        <div className="absolute inset-0">
          <img
            src={hero}
            alt="Camel caravan crossing the Sahara at sunset"
            className="home-hero-cinematic absolute inset-0 h-full w-full object-cover animate-ken-burns"
          />
        </div>

        {/* Layered scrims for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/15 to-ink/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink to-transparent" />

        {/* Subtle grain */}
        <div
          className="absolute inset-0 opacity-[0.07] mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E\")",
          }}
        />

        {/* CONTENT — single left-aligned block, vertically centered in viewport */}
        <div className="relative z-10 flex flex-1 flex-col mx-auto max-w-7xl px-6 w-full min-h-0">
          <div className="flex flex-1 flex-col justify-center items-start pt-28 pb-12 md:pt-32 md:pb-16 lg:pt-36">
            <div className="w-full max-w-xl sm:max-w-2xl xl:max-w-3xl space-y-7 md:space-y-8">
              <h1 className="font-display font-light leading-[0.92] text-background max-w-5xl drop-shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
                <span className="block overflow-hidden">
                  <span className="block animate-word-rise text-5xl md:text-7xl lg:text-8xl xl:text-[7.5rem]">
                    Travel that
                  </span>
                </span>
                <span className="block overflow-hidden">
                  <span className="block animate-word-rise [animation-delay:120ms] text-5xl md:text-7xl lg:text-8xl xl:text-[7.5rem]">
                    begins with a
                  </span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <span className="block animate-word-rise [animation-delay:240ms] italic font-normal text-gradient-sunset text-6xl md:text-8xl lg:text-9xl xl:text-[9rem]">
                    smile.
                  </span>
                </span>
              </h1>

              <p className="text-base md:text-lg text-background/90 leading-relaxed max-w-md animate-fade-up [animation-delay:480ms]">
                From the dunes of the Sahara to the blue alleys of Chefchaouen —
                slow, hand-crafted Morocco for travelers who want more than a postcard.
              </p>

              <div className="flex flex-wrap gap-3 animate-fade-up [animation-delay:600ms]">
                <Link
                  to="/tours"
                  className="group inline-flex items-center gap-3 rounded-full gradient-sunset px-7 py-4 text-sm font-semibold text-primary-foreground shadow-warm hover:shadow-glow hover:-translate-y-0.5 transition-all"
                >
                  Discover our tours
                  <span className="h-7 w-7 rounded-full bg-background/20 flex items-center justify-center group-hover:bg-background/30 group-hover:translate-x-0.5 transition-all">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-background/40 backdrop-blur-md bg-background/5 px-7 py-4 text-sm font-semibold text-background hover:bg-background/15 transition-all"
                >
                  Plan a private trip
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee strip at bottom */}
        <div className="relative z-10 border-t border-background/10 bg-ink/60 backdrop-blur-md py-4 overflow-hidden">
          <div className="flex w-max animate-marquee gap-12 text-background/70">
            {Array.from({ length: 2 }).flatMap((_, loop) =>
              [
                "Marrakech",
                "Sahara",
                "Chefchaouen",
                "Fes",
                "Atlas Mountains",
                "Essaouira",
                "Merzouga",
                "Aït Benhaddou",
              ].map((city, i) => (
                <div key={`${loop}-${i}`} className="flex items-center gap-12 shrink-0">
                  <span className="font-display text-lg italic whitespace-nowrap">{city}</span>
                  <span className="h-1 w-1 rounded-full bg-primary-glow" />
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* INTRO STATS */}
      <section className="relative z-20 mx-auto max-w-7xl px-6 mt-8 md:-mt-[3.75rem]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl md:rounded-3xl overflow-hidden border border-border/45 bg-border/45 shadow-soft ring-1 ring-foreground/[0.04]">
          {[
            { k: "12+", v: "Years guiding" },
            { k: "8,400", v: "Happy travelers" },
            { k: "4.97", v: "Average rating" },
            { k: "100%", v: "Local team" },
          ].map((s) => (
            <div key={s.v} className="bg-card py-5 px-4 sm:py-5 sm:px-5 md:py-6 md:px-6 text-center">
              <div className="font-display text-3xl md:text-4xl font-light text-gradient-sunset tabular-nums">
                {s.k}
              </div>
              <div className="mt-1.5 text-xs uppercase tracking-[0.18em] text-muted-foreground/90">
                {s.v}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-7xl px-6 py-32">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
              Why Extra Smile
            </div>
            <h2 className="font-display text-5xl md:text-6xl font-light leading-tight">
              Slow travel,<br />
              <span className="italic">deep welcome.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground max-w-md">
              A full-service Morocco travel agency with deep local roots — crafting
              seamless journeys for solo travelers, couples, families, private trips, and
              larger groups, with expert support from first hello to homecoming.
            </p>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {[
              { Icon: Compass, t: "Local expertise", d: "Itineraries designed by people who live here — routes, timing, and details that make Morocco feel effortless." },
              { Icon: Heart, t: "For every kind of traveler", d: "Solo journeys, couples, families, private travel, celebrations, and larger groups — shaped around your pace and priorities." },
              { Icon: Sparkles, t: "Custom, flexible planning", d: "Choose a starting point and we tailor the rest: hotels, riads, camps, guides, and experiences — with room to adjust." },
              { Icon: Map, t: "Professional agency support", d: "Clear logistics, reliable partners, and on-the-ground coordination — so you can relax and simply be in the moment." },
            ].map(({ Icon, t, d }) => (
              <div
                key={t}
                className="group p-7 rounded-2xl border border-border/70 bg-card hover:shadow-warm hover:-translate-y-1 transition-all duration-500"
              >
                <div className="h-12 w-12 rounded-xl gradient-sunset flex items-center justify-center text-primary-foreground mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-medium mb-2">{t}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED TOURS */}
      <section className="bg-secondary/40 pt-36 pb-32 scroll-mt-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-14">
            <div>
              <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
                Signature journeys
              </div>
              <h2 className="font-display text-5xl md:text-6xl font-light leading-tight max-w-2xl">
                Routes worth<br />
                <span className="italic">remembering.</span>
              </h2>
            </div>
            <Link
              to="/tours"
              className="text-sm font-semibold text-primary hover:text-primary-deep flex items-center gap-2"
            >
              View all tours <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {[
              tours.find(t => t.slug === "marrakech-ourika"),
              tours.find(t => t.slug === "marrakech-essaouira-2day"),
              tours.find(t => t.slug === "marrakech-agadir"),
            ].flatMap(t => t ? [t] : []).map((t) => (
              <Link
                key={t.slug}
                to="/tours"
                className="group relative overflow-hidden rounded-3xl bg-card shadow-soft hover:shadow-warm transition-all duration-500"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={t.image}
                    alt={t.name}
                    loading="lazy"
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                </div>
                <div className="absolute top-5 left-5 text-[10px] uppercase tracking-[0.25em] bg-background/90 text-foreground px-3 py-1.5 rounded-full">
                  {t.category} · {t.duration}
                </div>
                <div className="absolute bottom-0 inset-x-0 p-6 text-background">
                  <h3 className="font-display text-2xl font-medium">{t.name}</h3>
                  <p className="mt-2 text-sm text-background/80 line-clamp-2">{t.blurb}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.2em] text-primary-glow">
                      from {t.from}
                    </span>
                    <span className="h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center group-hover:scale-110 transition">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS STRIP */}
      <section className="mx-auto max-w-7xl px-6 py-32">
        <div className="text-center mb-14">
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">
            The map of Morocco
          </div>
          <h2 className="font-display text-5xl md:text-6xl font-light">
            Six worlds, <span className="italic">one country.</span>
          </h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {destinations.map((d) => (
            <div
              key={d.name}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <img
                src={d.image}
                alt={d.name}
                loading="lazy"
                className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-6 text-background">
                <div className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.25em] text-primary-glow">
                  {d.region}
                </div>
                <div className="font-display text-lg sm:text-2xl mt-1">{d.name}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* STORY */}
      <section className="relative py-32 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img
              src={tea}
              alt="Pouring Moroccan mint tea"
              loading="lazy"
              className="rounded-3xl shadow-warm w-full aspect-[4/3] object-cover"
            />
            <div className="absolute -bottom-6 -right-6 hidden md:block bg-card rounded-2xl shadow-warm p-6 max-w-[260px]">
              <div className="flex items-center gap-1 text-primary mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-foreground italic">
                "The most magical week of our lives. Hassan made Morocco feel like home."
              </p>
              <div className="mt-3 text-xs text-muted-foreground">— Sofia & Marc, Paris</div>
            </div>
          </div>
          <div>
            <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Our story</div>
            <h2 className="font-display text-5xl md:text-6xl font-light leading-tight">
              Born from a<br />
              <span className="italic">cup of mint tea.</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground">
              Twelve years ago, our founder Hassan welcomed two lost travelers into his
              riad and poured them mint tea. They stayed three weeks. They left family.
              That tea pot has never stopped pouring.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-deep"
            >
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-6 pb-32">
        <div className="relative overflow-hidden rounded-[2.5rem] gradient-sunset p-12 md:p-20 text-center text-primary-foreground">
          <div className="absolute inset-0 opacity-20 mix-blend-overlay">
            <img src={hero} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="relative">
            <div className="text-xs uppercase tracking-[0.3em] text-background/80 mb-4">
              Ready when you are
            </div>
            <h2 className="font-display text-5xl md:text-7xl font-light max-w-3xl mx-auto leading-tight">
              Your Morocco is <span className="italic">waiting.</span>
            </h2>
            <p className="mt-6 text-lg text-background/85 max-w-xl mx-auto">
              Tell us your dates and your dreams — we'll send a hand-drafted itinerary
              within 48 hours.
            </p>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-background text-foreground px-8 py-4 text-sm font-semibold hover:bg-background/90 hover:-translate-y-0.5 shadow-soft transition-all"
            >
              Start planning <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
