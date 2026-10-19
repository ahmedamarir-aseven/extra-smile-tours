import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { destinations } from "@/data/destinations";
import hero from "@/assets/dest-fes.jpg";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: "Destinations in Morocco — Extra Smile Tours" },
      {
        name: "description",
        content:
          "Explore Morocco's legendary regions: Marrakech, Merzouga Sahara, Chefchaouen Blue Pearl, Fes Medina, Essaouira Atlantic Coast, and High Atlas Mountains.",
      },
    ],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Moroccan Destinations"
        title="Seven Worlds inside One Kingdom"
        subtitle="From Atlantic coastal fortresses to Saharan sand oceans and High Atlas summits — explore the places that define Morocco."
        image={hero}
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid md:grid-cols-2 gap-10">
          {destinations.map((d, i) => (
            <div
              key={d.name}
              className="group relative overflow-hidden rounded-3xl bg-white shadow-soft border border-border/40 hover:shadow-warm transition-all duration-500 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={d.image}
                  alt={d.name}
                  loading="lazy"
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />

                <div className="absolute top-6 left-6 flex items-center gap-2">
                  <span className="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] uppercase tracking-[0.25em] font-semibold rounded-full border border-white/30">
                    {String(i + 1).padStart(2, "0")} · {d.region}
                  </span>
                </div>

                {d.toursCount && (
                  <div className="absolute top-6 right-6 px-3 py-1 bg-primary text-white text-[10px] uppercase tracking-wider font-medium rounded-full shadow-warm">
                    {d.toursCount}+ Tours
                  </div>
                )}

                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h3 className="font-display text-4xl md:text-5xl font-light tracking-tight">{d.name}</h3>
                  <p className="mt-2 text-sm text-white/90 font-light leading-relaxed max-w-md">
                    {d.note}
                  </p>
                </div>
              </div>

              {/* Highlights & CTA */}
              <div className="p-6 md:p-8 bg-white space-y-6">
                {d.highlights && (
                  <div className="flex flex-wrap gap-2">
                    {d.highlights.map((h, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1.5 px-3 py-1 bg-sand/40 text-ink text-xs rounded-full font-light">
                        <Sparkles className="h-3 w-3 text-primary" /> {h}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-2 border-t border-border/40 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5 text-primary" /> Best: {d.bestTime || "Year-round"}
                  </span>

                  <Link
                    to="/tours"
                    search={{ q: d.name }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-deep group/btn transition-colors"
                  >
                    <span>View {d.name} Tours</span>
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
