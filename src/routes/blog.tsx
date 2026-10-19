import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, BookOpen, CheckCircle2, Clock, X } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import { guidebooks, GuidebookArticle } from "@/data/guidebooks";
import atlas from "@/assets/dest-atlas.jpg";

export const Route = createFileRoute("/blog")({
  head: () => ({
    meta: [
      { title: "Travel Journal & Guides — Extra Smile Tours" },
      {
        name: "description",
        content: "Insider Moroccan travel tips, packing guides, Berber culture etiquette, and High Atlas trekking advice.",
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const [activeArticle, setActiveArticle] = useState<GuidebookArticle | null>(null);

  const feature = guidebooks[0];
  const rest = guidebooks.slice(1);

  return (
    <PageShell>
      <PageHero
        eyebrow="Insider Travel Journal"
        title="Morocco Travel Guides & Stories"
        subtitle="Practical advice, cultural etiquette, packing checklists, and slow travel reflections."
        image={atlas}
      />

      <section className="mx-auto max-w-7xl px-6 py-20">
        {/* Featured Article */}
        <article className="group grid lg:grid-cols-2 gap-10 items-center mb-24 bg-white rounded-3xl p-6 lg:p-10 shadow-soft border border-border/40">
          <div className="overflow-hidden rounded-2xl aspect-[4/3]">
            <img
              src={feature.image}
              alt={feature.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s]"
            />
          </div>
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-primary mb-4 font-semibold">
              <span className="px-3 py-1 bg-primary/10 rounded-full">{feature.category}</span>
              <span>·</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {feature.readTime}</span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-light text-ink leading-tight mb-5">
              {feature.title}
            </h2>
            <p className="text-muted-foreground font-light leading-relaxed text-lg mb-8">
              {feature.summary}
            </p>
            <button
              onClick={() => setActiveArticle(feature)}
              className="inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-ink text-white text-sm font-semibold hover:bg-primary-deep transition-colors shadow-warm"
            >
              <span>Read Full Guide</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>

        {/* Other Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {rest.map((p) => (
            <article key={p.slug} className="group bg-white rounded-3xl overflow-hidden border border-border/30 shadow-soft flex flex-col justify-between">
              <div>
                <div className="overflow-hidden aspect-[16/10]">
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.2s]"
                  />
                </div>
                <div className="p-8">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-primary font-semibold mb-3">
                    <span>{p.category}</span>
                    <span>·</span>
                    <span>{p.readTime}</span>
                  </div>
                  <h3 className="font-display text-2xl font-medium text-ink leading-snug group-hover:text-primary transition-colors mb-3">
                    {p.title}
                  </h3>
                  <p className="text-muted-foreground font-light text-sm leading-relaxed mb-6">
                    {p.summary}
                  </p>
                </div>
              </div>
              <div className="px-8 pb-8 pt-0">
                <button
                  onClick={() => setActiveArticle(p)}
                  className="w-full py-3 px-5 rounded-xl bg-sand/40 hover:bg-primary/10 text-primary-deep text-sm font-medium transition-colors flex items-center justify-between"
                >
                  <span>Explore Guide</span>
                  <BookOpen className="h-4 w-4" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Article Detail Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-ink/70 backdrop-blur-sm overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col my-8">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-md px-8 py-5 border-b border-border/40 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-primary/10 text-primary-deep text-xs font-medium rounded-full uppercase tracking-wider">
                  {activeArticle.category}
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {activeArticle.readTime}
                </span>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="h-10 w-10 rounded-full bg-sand/60 hover:bg-sand flex items-center justify-center text-ink transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-8 lg:p-12 overflow-y-auto space-y-8 font-light text-ink">
              <h2 className="font-display text-4xl lg:text-5xl font-light leading-tight text-ink">
                {activeArticle.title}
              </h2>

              <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-soft">
                <img src={activeArticle.image} alt={activeArticle.title} className="w-full h-full object-cover" />
              </div>

              <p className="text-xl leading-relaxed text-muted-foreground italic border-l-4 border-primary pl-6 font-display">
                "{activeArticle.introduction}"
              </p>

              <div className="space-y-8 py-4 border-y border-border/40">
                {activeArticle.sections.map((sec, idx) => (
                  <div key={idx} className="space-y-3">
                    <h3 className="font-display text-2xl font-medium text-ink">{sec.heading}</h3>
                    <p className="text-muted-foreground leading-relaxed text-base">{sec.body}</p>
                  </div>
                ))}
              </div>

              {/* Tips & Checklist Box */}
              <div className="bg-sand/30 rounded-2xl p-8 border border-border/50 space-y-4">
                <h3 className="font-display text-xl font-medium text-ink flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" /> {activeArticle.tipsTitle}
                </h3>
                <ul className="space-y-3">
                  {activeArticle.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageShell>
  );
}
