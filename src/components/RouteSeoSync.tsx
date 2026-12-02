import { useEffect } from "react";
import { useMatches, useRouterState } from "@tanstack/react-router";
import { useTranslation } from "@/services/i18n";
import { getLocalizedRouteSeo, toAbsoluteSeoUrl } from "@/services/routeSeo";

export { toAbsoluteSeoUrl };

function upsertMetaTag(attrName: "name" | "property", attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string) {
  const existing = document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
  existing.forEach((node, idx) => {
    if (idx > 0) node.remove();
  });
  let el = existing[0];
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", "canonical");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function syncHreflangAlternates(alternates: { hreflang: string; href: string }[]) {
  document.head
    .querySelectorAll<HTMLLinkElement>('link[rel="alternate"][hreflang]')
    .forEach((node) => node.remove());

  for (const alt of alternates) {
    const link = document.createElement("link");
    link.setAttribute("rel", "alternate");
    link.setAttribute("hreflang", alt.hreflang);
    link.setAttribute("href", alt.href);
    document.head.appendChild(link);
  }
}

function syncOgLocaleAlternates(locales: string[]) {
  document.head
    .querySelectorAll<HTMLMetaElement>('meta[property="og:locale:alternate"]')
    .forEach((node) => node.remove());

  for (const locale of locales) {
    const meta = document.createElement("meta");
    meta.setAttribute("property", "og:locale:alternate");
    meta.setAttribute("content", locale);
    document.head.appendChild(meta);
  }
}

/**
 * Synchronizes localized SEO `<title>`, meta tags, canonical URL, bidirectional `<link rel="alternate" hreflang>`,
 * OpenGraph/Twitter locale tags, and localized JSON-LD structured data into `document.head`.
 */
export function RouteSeoSync() {
  const matches = useMatches();
  const pathname = useRouterState({
    select: (s) => s.location.publicHref ?? s.location.pathname,
  });
  const { language } = useTranslation();

  useEffect(() => {
    const cleanPathname = pathname.split(/[?#]/)[0] || "/";
    const isNotFound = matches.some((m) => m.status === "notFound");
    const seo = getLocalizedRouteSeo(cleanPathname, language, isNotFound);

    document.title = seo.title;
    upsertMetaTag("name", "description", seo.description);
    upsertMetaTag("name", "robots", seo.robots);
    upsertCanonical(seo.canonical);
    syncHreflangAlternates(seo.alternates);

    upsertMetaTag("property", "og:type", seo.ogType);
    upsertMetaTag("property", "og:url", seo.canonical);
    upsertMetaTag("property", "og:title", seo.ogTitle);
    upsertMetaTag("property", "og:description", seo.ogDescription);
    upsertMetaTag("property", "og:image", seo.ogImage);
    upsertMetaTag("property", "og:site_name", "Extra Smile Travel");
    upsertMetaTag("property", "og:locale", seo.ogLocale);
    syncOgLocaleAlternates(seo.ogLocaleAlternates);

    upsertMetaTag("name", "twitter:card", "summary_large_image");
    upsertMetaTag("name", "twitter:url", seo.canonical);
    upsertMetaTag("name", "twitter:title", seo.ogTitle);
    upsertMetaTag("name", "twitter:description", seo.ogDescription);
    upsertMetaTag("name", "twitter:image", seo.ogImage);

    // Replace all JSON-LD blocks (including initial SSR/shell block) with active route schemas
    document.head
      .querySelectorAll('script[type="application/ld+json"]')
      .forEach((node) => node.remove());

    for (const block of seo.jsonLdBlocks) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-route-seo", "true");
      script.textContent = JSON.stringify(block);
      document.head.appendChild(script);
    }
  }, [matches, pathname, language]);

  return null;
}
