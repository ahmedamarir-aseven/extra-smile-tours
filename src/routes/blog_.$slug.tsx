import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Sparkles,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { guidebooks, type GuidebookArticle } from "@/data/guidebooks";
import { toAbsoluteSeoUrl } from "@/components/RouteSeoSync";
import { useTranslation } from "@/services/i18n";
import { localizeGuidebook } from "@/services/tourLocalization";

export const Route = createFileRoute("/blog_/$slug")({
  loader: ({ params }) => {
    const article = guidebooks.find((g) => g.slug === params.slug);
    if (!article) {
      throw notFound();
    }
    return article;
  },
  head: ({ loaderData: article }) => {
    const canonicalUrl = article?.slug
      ? `https://extrasmiletravel.com/blog/${article.slug}`
      : "https://extrasmiletravel.com/blog";
    const imageUrl = toAbsoluteSeoUrl(article?.image);

    return {
      links: [{ rel: "canonical", href: canonicalUrl }],
      meta: [
        { title: `${article?.title || "Travel Guide"} — Extra Smile Travel` },
        { name: "description", content: article?.summary || "" },
        { property: "og:title", content: article?.title || "Morocco Travel Guide" },
        { property: "og:description", content: article?.summary || "" },
        { property: "og:image", content: imageUrl },
        { property: "og:type", content: "article" },
        {
          "script:ld+json": {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article?.title,
            description: article?.summary,
            image: imageUrl,
            articleSection: article?.category,
            mainEntityOfPage: canonicalUrl,
            author: {
              "@type": "Organization",
              name: "Extra Smile Travel",
              url: "https://extrasmiletravel.com",
            },
            publisher: {
              "@type": "Organization",
              name: "Extra Smile Travel",
              logo: {
                "@type": "ImageObject",
                url: "https://extrasmiletravel.com/favicon.png",
              },
            },
          },
        },
        {
          "script:ld+json": {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              {
                "@type": "ListItem",
                position: 1,
                name: "Home",
                item: "https://extrasmiletravel.com/",
              },
              {
                "@type": "ListItem",
                position: 2,
                name: "Journal",
                item: "https://extrasmiletravel.com/blog",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: article?.title || "Article",
                item: canonicalUrl,
              },
            ],
          },
        },
      ],
    };
  },
  component: BlogArticlePage,
});

function BlogArticlePage() {
  const rawArticle = Route.useLoaderData() as GuidebookArticle;
  const { t, language } = useTranslation();
  const article = localizeGuidebook(rawArticle, language);
  const otherGuides = guidebooks
    .filter((g) => g.slug !== article.slug)
    .slice(0, 3)
    .map((g) => localizeGuidebook(g, language));

  return (
    <PageShell>
      {/* Editorial Article Hero Banner */}
      <section className="relative min-h-[360px] sm:min-h-[420px] lg:min-h-[450px] pt-28 pb-16 sm:pb-20 w-full overflow-hidden bg-[#0B0908] text-white flex flex-col justify-end">
        <img
          src={article.image.replace("h=1200", "h=-1").replace("w=1200", "w=1600")}
          alt={article.title}
          className="absolute inset-0 h-full w-full object-cover object-center"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/35 to-[#0B0908]/90" />
        <div className="relative z-10 mx-auto max-w-4xl w-full px-5 sm:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/30 hover:bg-black/45 backdrop-blur-md border border-white/20 text-white text-xs font-semibold transition"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>{t.blogPage.backToGuides}</span>
            </Link>
            <div className="flex items-center gap-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FAF3DD] text-ink font-bold shadow-xs">
                <BookOpen className="h-3.5 w-3.5 text-primary-deep" />
                <span>{article.category}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white font-semibold">
                <Clock className="h-3.5 w-3.5 text-primary" />
                {article.readTime}
              </span>
            </div>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-medium text-white leading-[1.12] tracking-tight drop-shadow-sm">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-white/85 font-light leading-relaxed">
            {article.summary}
          </p>
        </div>
      </section>

      {/* Overlapping Rounded Ivory Sheet */}
      <div className="relative z-20 -mt-8 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] pt-10 sm:pt-14 pb-20">
        {/* Main Article Body */}
        <article className="mx-auto max-w-4xl px-5 sm:px-8 space-y-10">
          <div className="aspect-[16/9] sm:aspect-[21/9] rounded-[2rem] overflow-hidden shadow-soft border border-[#E7E1D4] bg-muted">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>

          <blockquote className="text-lg sm:text-xl leading-relaxed text-ink/85 italic border-l-4 border-primary pl-6 font-display font-light">
            "{article.introduction}"
          </blockquote>

          <div className="space-y-8 py-6 border-y border-[#E7E1D4]">
            {article.sections.map((sec, idx) => (
              <section key={idx} className="space-y-3">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">
                  {sec.heading}
                </h2>
                <p className="text-ink/80 leading-relaxed text-base font-light">
                  {sec.body}
                </p>
              </section>
            ))}
          </div>

          {/* Checklist Box */}
          <section className="bg-[#F2EEE4] rounded-[2rem] p-7 sm:p-10 border border-[#E5DEC9] space-y-5">
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink flex items-center gap-2.5">
              <CheckCircle2 className="h-5 w-5 text-primary-deep shrink-0" />
              <span>{article.tipsTitle}</span>
            </h2>
            <ul className="space-y-3">
              {article.tips.map((tip, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm sm:text-base text-ink/80 font-light">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary-deep mt-2.5 shrink-0" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Recommended Tours */}
          {article.recommendedTours && article.recommendedTours.length > 0 && (
            <section className="rounded-[2rem] bg-white border border-[#E7E1D4] p-7 sm:p-8 space-y-4 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary-deep">
                <Sparkles className="w-4 h-4" />
                <span>{t.blogPage.recommendedToursTitle}</span>
              </div>
              <h2 className="font-display text-xl sm:text-2xl font-medium text-ink">
                {t.blogPage.recommendedToursHeading}
              </h2>
              <div className="flex flex-wrap gap-3 pt-1">
                {article.recommendedTours.map((t) => (
                  <Link
                    key={t.slug}
                    to="/tours/$slug"
                    params={{ slug: t.slug }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary/10 hover:bg-primary/20 border border-primary/30 text-xs sm:text-sm font-semibold text-primary-deep transition"
                  >
                    <Compass className="w-4 h-4 shrink-0" />
                    <span>{t.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                  </Link>
                ))}
              </div>
            </section>
          )}

          {/* Further Reading */}
          {otherGuides.length > 0 && (
            <section className="pt-8 border-t border-[#E7E1D4] space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-medium text-ink flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-primary-deep" />
                  <span>{t.blogPage.moreGuidesTitle}</span>
                </h2>
                <Link to="/blog" className="text-xs font-semibold text-primary-deep hover:underline">
                  {t.common.viewAll}
                </Link>
              </div>
              <div className="grid sm:grid-cols-3 gap-5">
                {otherGuides.map((g) => (
                  <Link
                    key={g.slug}
                    to="/blog/$slug"
                    params={{ slug: g.slug }}
                    className="group bg-white rounded-2xl overflow-hidden border border-[#E7E1D4] hover:shadow-warm transition-all flex flex-col"
                  >
                    <div className="aspect-[16/10] overflow-hidden bg-muted">
                      <img
                        src={g.image}
                        alt={g.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>
                    <div className="p-4 space-y-1.5 flex-1">
                      <span className="text-[10px] uppercase tracking-wider font-semibold text-primary-deep">
                        {g.category}
                      </span>
                      <h3 className="font-display text-sm font-semibold text-ink group-hover:text-primary transition-colors line-clamp-2">
                        {g.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>
    </PageShell>
  );
}
