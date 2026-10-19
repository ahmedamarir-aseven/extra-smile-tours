import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import tea from "@/assets/about-tea.jpg";
import atlas from "@/assets/dest-atlas.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Extra Smile Tours" },
      {
        name: "description",
        content:
          "We are a small Moroccan team designing slow, soulful journeys since 2012.",
      },
      { property: "og:title", content: "Our Story — Extra Smile Tours" },
      { property: "og:description", content: "Born from a cup of mint tea." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Our story"
        title="A family at the edge of the desert."
        subtitle="Twelve years, one promise: travel that makes you smile from the inside out."
        image={atlas}
      />

      <section className="mx-auto max-w-4xl px-6 py-24">
        <p className="font-display text-3xl md:text-4xl font-light leading-relaxed text-foreground">
          Extra Smile Tours began in 2012 in a tiny riad off Derb Sidi Bouloukat in
          Marrakech. Our founder Hassan welcomed two lost backpackers, brewed mint tea,
          and ended up driving them across the country in his old Land Cruiser.
        </p>
        <p className="mt-8 text-lg text-muted-foreground leading-relaxed">
          Today the Land Cruiser is gone but the spirit isn't. We're now a team of
          fourteen — guides, drivers, cooks and storytellers from Marrakech, Merzouga,
          Fes and the Atlas. Every trip you book pays a real Moroccan family,
          stays in a real Moroccan home, and supports the artisans whose work
          makes this country what it is.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 grid lg:grid-cols-2 gap-16 items-center">
        <img src={tea} alt="" loading="lazy" className="rounded-3xl shadow-warm aspect-[4/3] object-cover w-full" />
        <div>
          <div className="text-xs uppercase tracking-[0.3em] text-primary mb-4">Our promise</div>
          <h2 className="font-display text-4xl md:text-5xl font-light leading-tight">
            Small group, <span className="italic">big heart.</span>
          </h2>
          <ul className="mt-8 space-y-5">
            {[
              ["Locally owned, locally led", "100% Moroccan team, paid fair wages, all year round."],
              ["Carbon-aware itineraries", "We offset every kilometer and favor trains over flights wherever we can."],
              ["No commission tourist traps", "We never push you into a carpet shop. Promise."],
              ["Designed around you", "Every itinerary is a draft until you say it's perfect."],
            ].map(([t, d]) => (
              <li key={t} className="border-l-2 border-primary pl-5">
                <div className="font-display text-xl">{t}</div>
                <div className="text-sm text-muted-foreground mt-1">{d}</div>
              </li>
            ))}
          </ul>
          <Link
            to="/contact"
            className="mt-10 inline-flex items-center gap-2 rounded-full gradient-sunset px-6 py-3 text-sm font-semibold text-primary-foreground shadow-warm hover:shadow-glow transition-all"
          >
            Meet the team in Marrakech <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </PageShell>
  );
}
