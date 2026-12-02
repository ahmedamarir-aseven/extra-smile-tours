import { useEffect } from "react";
import { Outlet, Link, createRootRoute } from "@tanstack/react-router";
import { PageTransitionLoader } from "@/components/PageTransitionLoader";
import { RouteSeoSync } from "@/components/RouteSeoSync";
import { I18nProvider, useTranslation } from "@/services/i18n";
import { CurrencyProvider } from "@/services/currency";
import { FavoritesProvider } from "@/services/favorites";
import { CookieConsentBanner } from "@/components/CookieConsentBanner";
import { FloatingWhatsAppWidget } from "@/components/FloatingWhatsAppWidget";
import { captureAttributionParams } from "@/services/attribution";

function NotFoundComponent() {
  const { language } = useTranslation();
  const labels = {
    EN: {
      title: "Page Not Found — Extra Smile Travel",
      heading: "Page not found",
      desc: "The page you're looking for doesn't exist or has been moved.",
      btn: "Go home",
    },
    FR: {
      title: "Page Introuvable — Extra Smile Travel",
      heading: "Page introuvable",
      desc: "La page que vous recherchez n'existe pas ou a été déplacée.",
      btn: "Retour à l'accueil",
    },
    ES: {
      title: "Página No Encontrada — Extra Smile Travel",
      heading: "Página no encontrada",
      desc: "La página que buscas no existe o ha sido movida.",
      btn: "Ir al inicio",
    },
    AR: {
      title: "الصفحة غير موجودة — Extra Smile Travel",
      heading: "الصفحة غير موجودة",
      desc: "الصفحة التي تبحث عنها غير متوفرة أو تم نقلها.",
      btn: "العودة للرئيسية",
    },
  }[language];

  useEffect(() => {
    document.title = labels.title;
    let robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement("meta");
      robots.setAttribute("name", "robots");
      document.head.appendChild(robots);
    }
    robots.setAttribute("content", "noindex, nofollow");
  }, [labels.title]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">{labels.heading}</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {labels.desc}
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            {labels.btn}
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootComponent() {
  useEffect(() => {
    captureAttributionParams();
  }, []);

  return (
    <I18nProvider>
      <CurrencyProvider>
        <FavoritesProvider>
          <RouteSeoSync />
          <PageTransitionLoader />
          <Outlet />
          <CookieConsentBanner />
          <FloatingWhatsAppWidget />
        </FavoritesProvider>
      </CurrencyProvider>
    </I18nProvider>
  );
}
