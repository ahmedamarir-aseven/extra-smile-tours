import { useState, useEffect } from "react";
import { Cookie, X, Check } from "lucide-react";
import { useTranslation } from "@/services/i18n";
import { Link } from "@tanstack/react-router";

const COOKIE_CONSENT_KEY = "est_cookie_consent";

function pushConsentUpdate(granted: boolean) {
  if (typeof window === "undefined") return;
  const win = window as Window & {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Array<Record<string, unknown>>;
  };
  const state = granted ? "granted" : "denied";
  if (typeof win.gtag === "function") {
    win.gtag("consent", "update", {
      ad_storage: state,
      ad_user_data: state,
      ad_personalization: state,
      analytics_storage: state,
    });
  }
  win.dataLayer = win.dataLayer || [];
  win.dataLayer.push({
    event: "est_consent_updated",
    consent_status: granted ? "accepted" : "essential_only",
  });
}

export function CookieConsentBanner() {
  const [show, setShow] = useState(false);
  const { language } = useTranslation();

  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (!consent) {
      const timer = setTimeout(() => setShow(true), 1200);
      return () => clearTimeout(timer);
    } else if (consent === "accepted") {
      pushConsentUpdate(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
    pushConsentUpdate(true);
    setShow(false);
  };

  const handleDecline = () => {
    localStorage.setItem(COOKIE_CONSENT_KEY, "declined");
    pushConsentUpdate(false);
    setShow(false);
  };

  if (!show) return null;

  const dictionary: Record<string, { title: string; text: string; accept: string; essential: string; privacy: string }> = {
    EN: {
      title: "Cookie Preferences",
      text: "We use essential cookies and analytics to enhance your booking experience, personalize routes, and analyze website traffic.",
      accept: "Accept All",
      essential: "Essential Only",
      privacy: "Privacy Policy",
    },
    FR: {
      title: "Préférences de Cookies",
      text: "Nous utilisons des cookies essentiels et analytiques pour optimiser votre expérience, personnaliser vos itinéraires et mesurer l'audience.",
      accept: "Tout Accepter",
      essential: "Essentiels Seuls",
      privacy: "Politique de Confidentialité",
    },
    ES: {
      title: "Preferencias de Cookies",
      text: "Utilizamos cookies esenciales y analíticas para mejorar su experiencia de reserva, personalizar rutas y analizar el tráfico.",
      accept: "Aceptar Todo",
      essential: "Solo Esenciales",
      privacy: "Política de Privacidad",
    },
    AR: {
      title: "تفضيلات ملفات الارتباط",
      text: "نستخدم ملفات تعريف الارتباط الأساسية والتحليلية لتحسين تجربة حجز رحلتكم وتخصيص البرامج السياحية وفق رغباتكم.",
      accept: "قبول الكل",
      essential: "الأساسية فقط",
      privacy: "سياسة الخصوصية",
    },
  };

  const content = dictionary[language] || dictionary.EN;

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-[120] bg-card/95 backdrop-blur-xl border border-border/80 shadow-2xl rounded-2xl p-4 sm:p-5 text-foreground animate-fade-in">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-primary/15 text-primary flex items-center justify-center shrink-0 mt-0.5">
          <Cookie className="w-5 h-5" />
        </div>
        <div className="space-y-2 flex-1">
          <h4 className="text-sm font-bold tracking-tight">{content.title}</h4>
          <p className="text-xs text-muted-foreground leading-relaxed font-light">
            {content.text}{" "}
            <Link to="/privacy-policy" className="underline text-primary hover:text-primary-deep font-medium">
              {content.privacy}
            </Link>
          </p>

          <div className="flex items-center gap-2 pt-2">
            <button
              onClick={handleAccept}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs shadow-xs transition cursor-pointer"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{content.accept}</span>
            </button>
            <button
              onClick={handleDecline}
              className="px-3 py-2 rounded-xl border border-border/80 hover:bg-muted text-muted-foreground hover:text-foreground text-xs font-semibold transition cursor-pointer"
            >
              {content.essential}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
