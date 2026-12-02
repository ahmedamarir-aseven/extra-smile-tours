import type { LanguageCode } from "./translations";

export const SITE_ORIGIN = "https://extrasmiletravel.com";

export const LOCALE_CODES: readonly LanguageCode[] = ["EN", "FR", "ES", "AR"] as const;

export const LANG_TO_PREFIX: Record<LanguageCode, string> = {
  EN: "",
  FR: "fr",
  ES: "es",
  AR: "ar",
};

export const PREFIX_TO_LANG: Record<string, LanguageCode> = {
  en: "EN",
  fr: "FR",
  es: "ES",
  ar: "AR",
};

export const HREFLANG_MAP: Record<LanguageCode, string> = {
  EN: "en",
  FR: "fr",
  ES: "es",
  AR: "ar",
};

export const OG_LOCALE_MAP: Record<LanguageCode, string> = {
  EN: "en_US",
  FR: "fr_FR",
  ES: "es_ES",
  AR: "ar_MA",
};

let activeUrlLocale: LanguageCode =
  typeof window !== "undefined" ? getLanguageFromPathname(window.location.pathname) : "EN";

export function setActiveUrlLocale(lang: LanguageCode): void {
  activeUrlLocale = lang;
}

export function getActiveUrlLocale(): LanguageCode {
  if (typeof window !== "undefined") {
    return activeUrlLocale;
  }
  return activeUrlLocale;
}

/**
 * Extracts language code from the first path segment (/fr/..., /es/..., /ar/...).
 * Defaults to EN when no localized prefix is present.
 */
export function getLanguageFromPathname(pathname: string): LanguageCode {
  const seg = pathname.split("/").filter(Boolean)[0]?.toLowerCase();
  if (seg && seg in PREFIX_TO_LANG) {
    return PREFIX_TO_LANG[seg];
  }
  return "EN";
}

/**
 * Removes any leading locale segment (/fr, /es, /ar, /en) from a pathname.
 */
export function stripLocalePrefix(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts.length > 0 && parts[0].toLowerCase() in PREFIX_TO_LANG) {
    parts.shift();
  }
  const clean = `/${parts.join("/")}`;
  return clean || "/";
}

/**
 * Prepends the subdirectory prefix for the given language (EN sits at root /).
 */
export function localizePathname(pathname: string, lang: LanguageCode): string {
  const clean = stripLocalePrefix(pathname);
  const prefix = LANG_TO_PREFIX[lang];
  if (!prefix) {
    return clean;
  }
  return clean === "/" ? `/${prefix}` : `/${prefix}${clean}`;
}

/**
 * Builds absolute URL and all bidirectional hreflang alternates for a route pathname.
 */
export function buildHreflangAlternates(pathname: string, origin = SITE_ORIGIN) {
  const basePath = stripLocalePrefix(pathname);
  const cleanBase = basePath === "/" ? "/" : basePath.replace(/\/+$/, "");

  const alternates = LOCALE_CODES.map((code) => ({
    lang: code,
    hreflang: HREFLANG_MAP[code],
    href: `${origin}${localizePathname(cleanBase, code)}`,
  }));

  return {
    basePath: cleanBase,
    xDefault: `${origin}${cleanBase}`,
    alternates,
  };
}
