import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Award, CheckCircle2, Compass, ShieldCheck, Sparkles, Users } from "lucide-react";
import { PageShell, PageHeader, SheetHighlightStrip } from "@/components/PageShell";
import tea from "@/assets/about-tea.jpg";
import { useTranslation } from "@/services/i18n";

import tourRiad from "@/assets/tour-riad.jpg";

const ABOUT_HERO_BG = tourRiad;

export const Route = createFileRoute("/about")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://extrasmiletravel.com/about" }],
    meta: [
      { title: "About — Extra Smile Travel" },
      {
        name: "description",
        content:
          "We are a small Moroccan team designing slow, soulful journeys since 2012.",
      },
      { property: "og:title", content: "Our Story — Extra Smile Travel" },
      { property: "og:description", content: "Born from a cup of mint tea." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t, language } = useTranslation();

  const pillars = [
    {
      icon: Award,
      label: { EN: "Licensed Since 2012", FR: "Agréée Depuis 2012", ES: "Licencia Desde 2012", AR: "مرخصة منذ 2012" }[language],
    },
    {
      icon: Users,
      label: { EN: "+8,400 Happy Guests", FR: "+8 400 Voyageurs Ravis", ES: "+8.400 Viajeros Felices", AR: "+8,400 مسافر سعيد" }[language],
    },
    {
      icon: ShieldCheck,
      label: { EN: "100% Local Guides", FR: "100% Guides Locaux", ES: "100% Guías Locales", AR: "مرشدون محليون 100%" }[language],
    },
    {
      icon: Compass,
      label: { EN: "Tailor-Made Morocco", FR: "Maroc Sur Mesure", ES: "Marruecos a Medida", AR: "رحلات مصممة حسب الطلب" }[language],
    },
  ];

  return (
    <PageShell>
      <PageHeader
        eyebrow={t.aboutPage.eyebrow}
        title={t.aboutPage.title}
        subtitle={t.aboutPage.subtitle}
        backgroundImage={ABOUT_HERO_BG}
      />

      {/* Overlapping Rounded Ivory Sheet */}
      <div className="relative z-20 -mt-8 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] pt-6 sm:pt-9 pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pb-10">
          <SheetHighlightStrip items={pillars} />
        </div>

        <section className="mx-auto max-w-4xl px-6 pb-16 lg:pb-20 text-center">
          <span className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground/80 bg-[#F2EEE4] px-4 py-1.5 rounded-full inline-block border border-[#E5DEC9] mb-6">
            {t.aboutPage.rootsEyebrow}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.2] text-ink tracking-tight mb-8">
            {t.aboutPage.rootsTitle}
          </h2>
          <p className="text-base sm:text-lg text-ink/75 font-light leading-relaxed max-w-2xl mx-auto">
            {t.aboutPage.rootsBody}
          </p>
        </section>

        <section className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="rounded-[2.25rem] overflow-hidden shadow-soft border border-[#E7E1D4] aspect-[4/3] relative group">
            <img
              src={tea}
              alt="Pouring Moroccan mint tea"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[1.5s]"
            />
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.2em] font-semibold text-foreground/80 bg-[#F2EEE4] px-4 py-1.5 rounded-full inline-block border border-[#E5DEC9] mb-4">
              {t.aboutPage.promiseEyebrow}
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-ink leading-tight tracking-tight mb-8">
              {t.aboutPage.promiseTitleLine1}<br />
              {t.aboutPage.promiseTitleLine2}
            </h2>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {t.aboutPage.values.map((val) => (
                <div key={val.title} className="rounded-2xl bg-white border border-[#E7E1D4] p-5 shadow-xs">
                  <div className="flex items-center gap-2 mb-1.5 font-display text-lg font-semibold text-ink">
                    <CheckCircle2 className="h-4 w-4 text-primary-deep shrink-0" />
                    <span>{val.title}</span>
                  </div>
                  <div className="text-xs sm:text-sm text-ink/70 font-light leading-relaxed">{val.desc}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <Link
                to="/build-your-trip"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-ink/90 text-white text-xs font-semibold px-6 py-3.5 whitespace-nowrap text-center transition-all hover:-translate-y-0.5 shadow-sm"
              >
                <Sparkles className="h-3.5 w-3.5 text-primary shrink-0" />
                <span>{t.aboutPage.ctaAi}</span>
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#F2EEE4] text-ink border border-[#E7E1D4] text-xs font-semibold px-6 py-3.5 whitespace-nowrap text-center transition-all hover:-translate-y-0.5 shadow-2xs"
              >
                <span>{t.aboutPage.ctaTeam}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </PageShell>
  );
}
