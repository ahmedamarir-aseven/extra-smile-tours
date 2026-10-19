import { createFileRoute } from "@tanstack/react-router";
import { Star, Quote } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import hero from "@/assets/dest-marrakech.jpg";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Reviews — Extra Smile Tours" },
      {
        name: "description",
        content:
          "Real stories from real travelers who explored Morocco with Extra Smile Tours.",
      },
      { property: "og:title", content: "Traveler Stories — Extra Smile Tours" },
      { property: "og:description", content: "8,400 smiles and counting." },
    ],
  }),
  component: TestimonialsPage,
});

const reviews = [
  {
    name: "Sofia & Marc",
    where: "Paris, France",
    tour: "Sahara Caravan",
    text: "The most magical week of our lives. Hassan made Morocco feel like home. We watched the stars until 3am from our camp and cried saying goodbye to the camels.",
  },
  {
    name: "James Whitfield",
    where: "London, UK",
    tour: "Imperial Cities",
    text: "I've been to 60+ countries and this was hands-down my best guided experience. Khalid in Fes knew every artisan by name. The riad in Marrakech was a dream.",
  },
  {
    name: "The Tanaka Family",
    where: "Tokyo, Japan",
    tour: "Riad & Rituals",
    text: "Our two children still talk about the cooking class three months later. Everything was thought of — even small details for our daughter's allergies.",
  },
  {
    name: "Amelia Cortez",
    where: "Mexico City, Mexico",
    tour: "High Atlas Trek",
    text: "I came to summit Toubkal and left with a second family. Sleeping in a Berber home, sharing tagine on the floor — that's the kind of memory you can't book on a website.",
  },
  {
    name: "David & Olivia",
    where: "Sydney, Australia",
    tour: "Chefchaouen & the North",
    text: "Worth every dirham. The blue city at sunrise, just us. Volubilis with a private archaeologist. Honestly we don't know how they do it for the price.",
  },
  {
    name: "Maya Patel",
    where: "Toronto, Canada",
    tour: "Sunrise over Marrakech",
    text: "The balloon ride alone was a bucket-list moment, but breakfast in the Berber tent afterwards is what I'll remember forever. Pure poetry.",
  },
];

function TestimonialsPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Voices from the road"
        title="8,400 smiles and counting."
        subtitle="What travelers say after their Extra Smile journey."
        image={hero}
      />

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid md:grid-cols-2 gap-6">
          {reviews.map((r) => (
            <article
              key={r.name}
              className="relative p-8 md:p-10 rounded-3xl bg-card border border-border/60 shadow-soft hover:shadow-warm hover:-translate-y-1 transition-all duration-500"
            >
              <Quote className="absolute top-6 right-6 h-10 w-10 text-primary/15" />
              <div className="flex gap-1 text-primary mb-5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="font-display text-xl md:text-2xl font-light leading-relaxed text-foreground">
                "{r.text}"
              </p>
              <div className="mt-8 pt-6 border-t border-border/70 flex items-end justify-between">
                <div>
                  <div className="font-semibold text-foreground">{r.name}</div>
                  <div className="text-sm text-muted-foreground">{r.where}</div>
                </div>
                <div className="text-[10px] uppercase tracking-[0.25em] text-primary">
                  {r.tour}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
