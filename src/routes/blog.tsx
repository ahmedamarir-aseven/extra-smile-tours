import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Clock, Compass, Filter, Mountain, ShieldCheck, Sparkles } from "lucide-react";
import { PageShell, PageHeader, SheetHighlightStrip } from "@/components/PageShell";
import { guidebooks } from "@/data/guidebooks";

const BLOG_HERO_BG =
  "https://dynamic-media-cdn.tripadvisor.com/media/v2/photo-o/35/50/2a/54/image.jpg?w=1600&h=-1&s=1";
import { useTranslation } from "@/services/i18n";
import { localizeCategory, localizeGuidebook } from "@/services/tourLocalization";

export const Route = createFileRoute("/blog")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://extrasmiletravel.com/blog" }],
    meta: [
      { title: "Morocco Travel Guides & Journal — Extra Smile Travel" },
      {
        name: "description",
        content:
          "Practical travel guides, High Atlas hiking safety tips, Sahara desert packing checklists, and insider cultural advice from licensed Marrakech guides.",
      },
      { property: "og:title", content: "Morocco Travel Guides & Journal — Extra Smile Travel" },
      {
        property: "og:description",
        content:
          "High Atlas hiking tips, Sahara packing lists, souk etiquette, and family travel guides written by Moroccan locals.",
      },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "Blog",
          name: "Extra Smile Travel Journal",
          url: "https://extrasmiletravel.com/blog",
          blogPost: guidebooks.map((g) => ({
            "@type": "BlogPosting",
            headline: g.title,
            description: g.summary,
            url: `https://extrasmiletravel.com/blog/${g.slug}`,
          })),
        },
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const { t, language } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: t.blogPage.allGuides },
    { id: "Hiking & Mountain", label: localizeCategory("Hiking & Mountain", language) },
    { id: "Desert Expedition", label: localizeCategory("Desert Expedition", language) },
    { id: "Culture & Souks", label: localizeCategory("Culture & Souks", language) },
    { id: "Travel Essentials", label: localizeCategory("Travel Essentials", language) },
    { id: "Family & Safety", label: localizeCategory("Family & Safety", language) },
  ];

  const filteredArticles = (
    selectedCategory === "all"
      ? guidebooks
      : guidebooks.filter((g) => g.category === selectedCategory)
  ).map((g) => localizeGuidebook(g, language));

  const feature = filteredArticles[0] || localizeGuidebook(guidebooks[0], language);
  const rest = filteredArticles.slice(1);

  const blogPillars = [
    {
      icon: Mountain,
      label: { EN: "High Atlas Advice", FR: "Conseils Haut Atlas", ES: "Guía Alto Atlas", AR: "نصائح الأطلس الكبير" }[language],
    },
    {
      icon: Compass,
      label: { EN: "Sahara Packing Lists", FR: "Valise pour le Sahara", ES: "Qué Llevar al Sáhara", AR: "تجهيزات الصحراء الكبرى" }[language],
    },
    {
      icon: BookOpen,
      label: { EN: "Medina & Souk Tips", FR: "Codes des Médinas", ES: "Etiqueta en Zocos", AR: "آداب الأسواق التقليدية" }[language],
    },
    {
      icon: ShieldCheck,
      label: { EN: "Written by Locals", FR: "Rédigé par Nos Guides", ES: "Escrito por Locales", AR: "بقلم مرشدين محليين" }[language],
    },
  ];

  return (
    <PageShell>
      <PageHeader
        eyebrow={t.blogPage.eyebrow}
        title={t.blogPage.title}
        subtitle={t.blogPage.subtitle}
        backgroundImage={BLOG_HERO_BG}
      />

      {/* Overlapping Rounded Ivory Sheet */}
      <section className="relative z-20 -mt-8 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] pt-6 sm:pt-9 pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-10">
          <SheetHighlightStrip items={blogPillars} />

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#E7E1D4]">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground mr-2">
            <Filter className="w-3.5 h-3.5" />
            <span>{t.blogPage.filterTopics}</span>
          </div>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setSelectedCategory(c.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition cursor-pointer ${
                selectedCategory === c.id
                  ? "bg-primary text-ink font-bold shadow-xs scale-105"
                  : "bg-white border border-[#E7E1D4] text-muted-foreground hover:bg-[#F2EEE4] hover:text-ink"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Featured Article */}
        <article className="group grid lg:grid-cols-2 gap-10 items-center mb-16 bg-[#F2EEE4]/80 rounded-[2.25rem] p-6 lg:p-10 shadow-xs border border-[#E5DEC9]">
          <Link
            to="/blog/$slug"
            params={{ slug: feature.slug }}
            className="overflow-hidden rounded-[1.75rem] aspect-[4/3] bg-muted block"
          >
            <img
              src={feature.image}
              alt={feature.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out"
            />
          </Link>
          <div>
            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] mb-4">
              <span className="font-semibold text-foreground/80 bg-white px-3.5 py-1.5 rounded-full border border-[#E7E1D4] shadow-2xs">
                {feature.category}
              </span>
              <span className="flex items-center gap-1.5 text-muted-foreground font-medium">
                <Clock className="h-3.5 w-3.5 text-primary-deep" /> {feature.readTime}
              </span>
            </div>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium text-ink leading-tight mb-5 tracking-tight">
              <Link
                to="/blog/$slug"
                params={{ slug: feature.slug }}
                className="hover:text-primary transition-colors"
              >
                {feature.title}
              </Link>
            </h2>
            <p className="text-ink/75 font-light leading-relaxed text-base sm:text-lg mb-8">
              {feature.summary}
            </p>
            <Link
              to="/blog/$slug"
              params={{ slug: feature.slug }}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-ink hover:bg-ink/90 text-white text-xs font-semibold uppercase tracking-wider transition-all shadow-sm hover:-translate-y-0.5"
            >
              <span>{t.blogPage.readFullGuide}</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </article>

        {/* Other Articles Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rest.map((p) => (
            <article
              key={p.slug}
              className="group bg-white rounded-[2rem] overflow-hidden border border-[#E7E1D4] shadow-xs hover:shadow-warm hover:-translate-y-1 transition-all flex flex-col justify-between"
            >
              <div>
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="overflow-hidden aspect-[16/10] bg-muted block"
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.2s] ease-out"
                  />
                </Link>
                <div className="p-7">
                  <div className="flex items-center gap-2 text-xs uppercase tracking-wider mb-3">
                    <span className="font-semibold text-foreground/80 bg-[#F2EEE4] px-3 py-1 rounded-full border border-[#E5DEC9] text-[10px]">
                      {p.category}
                    </span>
                    <span className="text-muted-foreground text-[10px]">· {p.readTime}</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink leading-snug group-hover:text-primary transition-colors mb-3">
                    <Link to="/blog/$slug" params={{ slug: p.slug }}>
                      {p.title}
                    </Link>
                  </h3>
                  <p className="text-ink/70 font-light text-sm leading-relaxed">{p.summary}</p>
                </div>
              </div>
              <div className="px-7 pb-7 pt-2">
                <Link
                  to="/blog/$slug"
                  params={{ slug: p.slug }}
                  className="w-full py-3 px-5 rounded-full bg-[#FAF8F4] hover:bg-ink hover:text-white border border-[#E7E1D4] text-ink text-xs font-semibold uppercase tracking-wider transition-all flex items-center justify-between shadow-2xs group/btn"
                >
                  <span>{t.blogPage.exploreGuide}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Banner */}
        <div className="mt-8 rounded-[2rem] bg-ink text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-widest text-primary">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.destinationsPage.aiEyebrow}</span>
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-light leading-tight">
              {t.home.builderTitleLine1} {t.home.builderTitleLine2}
            </h2>
            <p className="text-sm sm:text-base text-white/80 font-light leading-relaxed">
              {t.home.builderBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              to="/build-your-trip"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary hover:bg-primary-deep text-ink font-bold px-6 py-3.5 text-xs sm:text-sm transition"
            >
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{t.destinationsPage.aiPrimaryCta}</span>
            </Link>
            <Link
              to="/tours"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/25 font-semibold px-6 py-3.5 text-xs sm:text-sm transition"
            >
              <span>{t.destinationsPage.aiSecondaryCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>
        </div>
      </section>
    </PageShell>
  );
}
