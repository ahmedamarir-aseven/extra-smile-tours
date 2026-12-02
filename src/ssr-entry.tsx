import React from "react";
import { renderToString } from "react-dom/server";
import { createMemoryHistory, RouterProvider } from "@tanstack/react-router";
import { getRouter } from "./router";
import { tours } from "./data/tours";
import { guidebooks } from "./data/guidebooks";
import { seoHubs, type SeoHubId } from "./data/seoHubs";
import {
  buildHreflangAlternates,
  getLanguageFromPathname,
  HREFLANG_MAP,
  LOCALE_CODES,
  localizePathname,
  setActiveUrlLocale,
  SITE_ORIGIN,
} from "./services/localeUrl";
import { getLocalizedRouteSeo, renderSeoHeadTagsHtml, toAbsoluteSeoUrl } from "./services/routeSeo";
import { ensureLocaleLoaded } from "./services/localeBundles/loader";

const STATIC_ROUTES = [
  "/",
  "/tours",
  "/destinations",
  "/build-your-trip",
  "/about",
  "/testimonials",
  "/blog",
  "/contact",
  "/privacy-policy",
  "/terms",
  "/favorites",
  "/marrakech-desert-tours",
  "/merzouga-luxury-camp",
  "/atlas-mountains-day-trips",
  "/marrakech-airport-transfers",
] as const;

export interface LocalizedRouteSpec {
  basePath: string;
  urlPath: string;
  priority: string;
  changefreq: string;
}

export function getAllBaseRoutes(): {
  basePath: string;
  priority: string;
  changefreq: string;
  imageUrl?: string;
  imageTitle?: string;
}[] {
  const statics = STATIC_ROUTES.map((basePath) => {
    const hubId = basePath.replace(/^\/+/, "") as SeoHubId;
    const isHub = hubId in seoHubs;
    return {
      basePath,
      priority:
        basePath === "/"
          ? "1.0"
          : basePath === "/tours" || basePath === "/build-your-trip" || isHub
            ? "0.9"
            : basePath === "/destinations" || basePath === "/blog"
              ? "0.8"
              : basePath === "/privacy-policy" || basePath === "/terms"
                ? "0.3"
                : "0.7",
      changefreq:
        basePath === "/" || basePath === "/tours" || isHub
          ? "weekly"
          : basePath === "/privacy-policy" || basePath === "/terms"
            ? "yearly"
            : "monthly",
      imageUrl: isHub ? toAbsoluteSeoUrl(seoHubs[hubId].heroImage) : undefined,
      imageTitle: isHub ? seoHubs[hubId].locales.EN.title : undefined,
    };
  });

  const tourRoutes = tours.map((t) => ({
    basePath: `/tours/${t.slug}`,
    priority:
      t.slug === "merzouga-3day" ||
      t.slug === "marrakech-agafay" ||
      t.slug === "marrakech-ourika" ||
      t.slug === "marrakech-fes-3day"
        ? "0.9"
        : "0.8",
    changefreq: "monthly",
    imageUrl: toAbsoluteSeoUrl(t.image),
    imageTitle: t.name,
  }));

  const blogRoutes = guidebooks.map((g) => ({
    basePath: `/blog/${g.slug}`,
    priority: "0.7",
    changefreq: "monthly",
    imageUrl: toAbsoluteSeoUrl(g.image),
    imageTitle: g.title,
  }));

  return [...statics, ...tourRoutes, ...blogRoutes];
}

export function getAllLocalizedUrls(): LocalizedRouteSpec[] {
  const baseRoutes = getAllBaseRoutes();
  const list: LocalizedRouteSpec[] = [];

  for (const r of baseRoutes) {
    for (const lang of LOCALE_CODES) {
      list.push({
        basePath: r.basePath,
        urlPath: localizePathname(r.basePath, lang),
        priority: r.priority,
        changefreq: r.changefreq,
      });
    }
  }
  return list;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function buildMultilingualSitemapXml(lastmod = new Date().toISOString().slice(0, 10)): string {
  const baseRoutes = getAllBaseRoutes().filter((r) => r.basePath !== "/favorites");
  const urlBlocks: string[] = [];

  for (const route of baseRoutes) {
    const { alternates, xDefault } = buildHreflangAlternates(route.basePath, SITE_ORIGIN);
    const alternateXml = [
      ...alternates.map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${escapeXml(alt.href)}" />`,
      ),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${escapeXml(xDefault)}" />`,
    ].join("\n");

    const imageXml = route.imageUrl
      ? `\n    <image:image>\n      <image:loc>${escapeXml(route.imageUrl)}</image:loc>${
          route.imageTitle
            ? `\n      <image:title>${escapeXml(route.imageTitle)}</image:title>`
            : ""
        }\n    </image:image>`
      : "";

    for (const alt of alternates) {
      urlBlocks.push(
        `  <url>\n    <loc>${escapeXml(alt.href)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${route.changefreq}</changefreq>\n    <priority>${route.priority}</priority>\n${alternateXml}${imageXml}\n  </url>`,
      );
    }
  }

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"\n        xmlns:xhtml="http://www.w3.org/1999/xhtml"\n        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${urlBlocks.join("\n")}\n</urlset>\n`;
}

export async function renderLocalizedPage(urlPath: string, isNotFound = false) {
  const lang = getLanguageFromPathname(urlPath);
  setActiveUrlLocale(lang);
  await ensureLocaleLoaded(lang);

  const history = createMemoryHistory({
    initialEntries: [urlPath],
  });
  const router = getRouter({ history, ssrLocale: lang });
  await router.load();

  const appHtml = renderToString(
    <React.StrictMode>
      <RouterProvider router={router} />
    </React.StrictMode>,
  );

  const seo = getLocalizedRouteSeo(urlPath, lang, isNotFound);
  const headTags = renderSeoHeadTagsHtml(seo);

  return {
    lang,
    htmlLang: HREFLANG_MAP[lang],
    dir: lang === "AR" ? "rtl" : "ltr",
    headTags,
    appHtml,
    seo,
  };
}
