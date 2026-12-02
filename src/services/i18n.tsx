import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";
import {
  translations,
  type LanguageCode,
  type TranslationDictionary,
} from "./translations";
import {
  getActiveUrlLocale,
  getLanguageFromPathname,
  HREFLANG_MAP,
  localizePathname,
  setActiveUrlLocale,
  stripLocalePrefix,
} from "./localeUrl";
import { ensureLocaleLoaded } from "./localeBundles/loader";

export type { LanguageCode, TranslationDictionary };
export { translations };

interface I18nContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: TranslationDictionary;
  isRtl: boolean;
}

const I18nContext = createContext<I18nContextType>({
  language: "EN",
  setLanguage: () => {},
  t: translations.EN,
  isRtl: false,
});

export const I18N_STORAGE_KEY = "est_preferred_language";
const VALID_LANGS: LanguageCode[] = ["EN", "FR", "ES", "AR"];

interface I18nProviderProps {
  children: React.ReactNode;
  initialLanguage?: LanguageCode;
}

export function I18nProvider({ children, initialLanguage }: I18nProviderProps) {
  const router = useRouter();
  const publicHref = useRouterState({
    select: (s) => s.location.publicHref ?? s.location.pathname,
  });

  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const resolved =
      initialLanguage ??
      (typeof window !== "undefined"
        ? getLanguageFromPathname(window.location.pathname)
        : getActiveUrlLocale());
    setActiveUrlLocale(resolved);
    return resolved;
  });

  // Ensure module-level locale stays synced during synchronous SSR renders
  if (typeof window === "undefined") {
    const pathFromRouter = publicHref.split(/[?#]/)[0] || "/";
    const resolvedSsr = initialLanguage ?? getLanguageFromPathname(pathFromRouter);
    setActiveUrlLocale(resolvedSsr);
  }

  // Synchronize language when route URL changes (e.g. Back/Forward navigation or direct link)
  useEffect(() => {
    const pathOnly = (publicHref.split(/[?#]/)[0] || "/").trim();
    const urlLang = getLanguageFromPathname(pathOnly);
    setActiveUrlLocale(urlLang);
    if (urlLang === "EN") {
      setLanguageState((prev) => (prev === urlLang ? prev : urlLang));
      return;
    }
    let cancelled = false;
    void ensureLocaleLoaded(urlLang).then(() => {
      if (!cancelled) {
        setLanguageState((prev) => (prev === urlLang ? prev : urlLang));
      }
    });
    return () => {
      cancelled = true;
    };
  }, [publicHref]);

  // Support legacy ?lang=xx query param redirects to canonical localized subdirectory
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get("lang")?.toUpperCase() as LanguageCode | undefined;
    if (queryLang && VALID_LANGS.includes(queryLang)) {
      params.delete("lang");
      const nextSearch = params.toString();
      const targetPath = localizePathname(window.location.pathname, queryLang);
      const nextHref = `${targetPath}${nextSearch ? `?${nextSearch}` : ""}${window.location.hash}`;
      void ensureLocaleLoaded(queryLang).then(() => {
        setActiveUrlLocale(queryLang);
        setLanguageState(queryLang);
        localStorage.setItem(I18N_STORAGE_KEY, queryLang);
        window.history.replaceState(null, "", nextHref);
        const stripped = stripLocalePrefix(targetPath);
        void router.navigate({
          to: stripped as never,
          replace: true,
        });
      });
    }
  }, [router]);

  const setLanguage = useCallback(
    (lang: LanguageCode) => {
      if (!VALID_LANGS.includes(lang)) return;
      void ensureLocaleLoaded(lang).then(() => {
        setActiveUrlLocale(lang);
        setLanguageState(lang);
        if (typeof window !== "undefined") {
          localStorage.setItem(I18N_STORAGE_KEY, lang);
          const currentPathname = stripLocalePrefix(router.state.location.pathname);
          const searchStr = router.state.location.searchStr || "";
          const hashStr = router.state.location.hash
            ? `#${router.state.location.hash}`
            : "";
          const localizedTarget = `${localizePathname(currentPathname, lang)}${searchStr}${hashStr}`;
          window.history.pushState(null, "", localizedTarget);
          void router.navigate({
            to: currentPathname as never,
            search: true as never,
            hash: router.state.location.hash || undefined,
            replace: true,
          });
        }
      });
    },
    [router],
  );

  useEffect(() => {
    const isRtl = language === "AR";
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    document.documentElement.lang = HREFLANG_MAP[language];
  }, [language]);

  return (
    <I18nContext.Provider
      value={{
        language,
        setLanguage,
        t: translations[language] || translations.EN,
        isRtl: language === "AR",
      }}
    >
      {children}
    </I18nContext.Provider>
  );
}

export function useTranslation() {
  return useContext(I18nContext);
}
