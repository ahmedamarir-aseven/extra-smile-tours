import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube } from "lucide-react";
import logo from "@/assets/est-logo.png";
import desertBg from "@/assets/desert.jpg";
import { useTranslation } from "@/services/i18n";
import { stripLocalePrefix } from "@/services/localeUrl";
import { seoHubs, type SeoHubId } from "@/data/seoHubs";
import { CONTACT_PHONE_DISPLAY, CONTACT_WA_BASE_URL } from "@/data/contactInfo";

function TikTokIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298-.002.595.042.88.13V9.4a6.33 6.33 0 0 0-1-.08A6.34 6.34 0 0 0 3 15.66a6.34 6.34 0 0 0 10.82 4.47 6.27 6.27 0 0 0 1.88-4.47V8.4a8.27 8.27 0 0 0 4.75 1.5V6.75a5 5 0 0 1-.86-.06z" />
    </svg>
  );
}

export function SiteFooter() {
  const { t, language } = useTranslation();

  return (
    <footer className="relative mt-20 overflow-hidden bg-black text-white">
      {/* Background Desert Photography with Vignette */}
      <div className="absolute inset-0">
        <img
          src={desertBg}
          alt="Moroccan Sahara sand dunes"
          className="h-full w-full object-cover object-[center_35%] scale-105"
        />
        {/* Soft Vignette and Rich Dark Gradient Overlay for Maximum Legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/85 to-black/40" />
        <div className="absolute inset-0 bg-black/25" />
      </div>

      {/* Creative Dune Wave Divider at the Top */}
      <div className="relative z-10 w-full overflow-hidden leading-none -mb-1 pointer-events-none">
        <svg
          className="relative block w-full h-20 sm:h-28 md:h-36 lg:h-44 text-background fill-current"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
        >
          <path d="M0,0 L1440,0 L1440,25 C1200,140 940,120 700,50 C460,-15 220,110 0,50 Z" />
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-4 pb-12">
        <div className="grid gap-12 lg:gap-16 md:grid-cols-12 items-start">
          {/* Left: Our Promise */}
          <div className="md:col-span-5 space-y-4">
            <Link
              to="/"
              onClick={(e) => {
                if (stripLocalePrefix(window.location.pathname) === "/") {
                  e.preventDefault();
                  const heroEl = document.getElementById("hero");
                  if (heroEl) {
                    heroEl.scrollIntoView({ behavior: "smooth" });
                  } else {
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }
                }
              }}
              className="inline-block cursor-pointer"
            >
              <img
                src={logo}
                alt="Extra Smile Travel"
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>
            <h3 className="font-display text-2xl font-semibold text-white tracking-tight">
              {t.footer.promiseTitle}
            </h3>
            <p className="text-white/80 text-sm sm:text-base font-light leading-relaxed max-w-md">
              {t.footer.promiseBody}
            </p>
          </div>

          {/* Middle: Useful Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-2xl font-semibold text-white tracking-tight">
              {t.footer.usefulLinksTitle}
            </h3>
            <ul className="space-y-2.5 text-sm sm:text-base text-white/80 font-light">
              {[
                { to: "/about", label: t.footer.linkWhy },
                { to: "/tours", label: t.footer.linkTours },
                { to: "/destinations", label: t.footer.linkDestinations },
                { to: "/testimonials", label: t.footer.linkReviews },
                { to: "/blog", label: t.footer.linkJournal },
                { to: "/build-your-trip", label: t.footer.linkBuilder },
                { to: "/contact", label: t.footer.linkContact },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="hover:text-primary transition-colors inline-block"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Contact Info & Socials */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-2xl font-semibold text-white tracking-tight">
              {t.footer.contactTitle}
            </h3>
            <div className="space-y-2 text-sm sm:text-base text-white/80 font-light">
              <p>
                <span className="text-white/60">{t.footer.emailLabel}</span>{" "}
                <a
                  href="mailto:contact@extrasmiletravel.com"
                  className="hover:text-primary transition-colors"
                >
                  contact@extrasmiletravel.com
                </a>
              </p>
              <p>
                <span className="text-white/60">{t.footer.phoneLabel}</span>{" "}
                <a
                  href={CONTACT_WA_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary transition-colors"
                >
                  {CONTACT_PHONE_DISPLAY} (WhatsApp)
                </a>
              </p>
              <p className="text-white/60 text-xs pt-1">
                {t.footer.operatorLocation}
              </p>
            </div>

            {/* Social Icons row matching the reference */}
            <div className="pt-2 flex items-center gap-4 text-white">
              <a
                href="https://www.instagram.com/extrasmiletours"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-primary transition-colors"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://www.facebook.com/extrasmiletours"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-primary transition-colors"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://www.tiktok.com/@extrasmiletours"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="hover:text-primary transition-colors"
              >
                <TikTokIcon className="h-5 w-5" />
              </a>
              <a
                href="https://www.youtube.com/@extrasmiletours"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:text-primary transition-colors"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Internal SEO Hub Links Strip */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-wrap items-center justify-center sm:justify-between gap-3 text-xs text-white/70">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2">
            {(Object.keys(seoHubs) as SeoHubId[]).map((hubId) => {
              const hub = seoHubs[hubId];
              const label = (hub.locales[language] || hub.locales.EN).breadcrumbName;
              return (
                <Link
                  key={hub.path}
                  to={hub.path as never}
                  className="hover:text-primary transition-colors whitespace-nowrap"
                >
                  {label}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom Bar: Copyright, Legal Links, and License */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-white/60 font-light">
          <div>© {new Date().getFullYear()} Extra Smile Travel. {t.footer.rightsReserved}</div>
          <div className="flex items-center gap-4 text-xs">
            <Link to="/privacy-policy" className="hover:text-primary transition-colors underline">
              {t.footer.privacyPolicy}
            </Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-primary transition-colors underline">
              {t.footer.termsOfService}
            </Link>
          </div>
          <div>{t.footer.registeredNote}</div>
        </div>
      </div>
    </footer>
  );
}
