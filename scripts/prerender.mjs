import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const rootDir = process.cwd();
const distDir = path.join(rootDir, "dist");
const ssrDir = path.join(rootDir, "dist-ssr");
const publicDir = path.join(rootDir, "public");

function buildPagePreloadHtml(basePath, seo) {
  if (basePath.startsWith("/tours/") && seo?.ogImage) {
    return `<link rel="preload" as="image" href="${seo.ogImage}" fetchpriority="high" />`;
  }
  return "";
}

async function main() {
  const entryFile = path.join(ssrDir, "ssr-entry.js");
  if (!fs.existsSync(entryFile)) {
    throw new Error(`Missing SSR bundle at ${entryFile}`);
  }

  const templateHtml = fs.readFileSync(path.join(distDir, "index.html"), "utf8");
  const { renderLocalizedPage, getAllLocalizedUrls, buildMultilingualSitemapXml } = await import(
    pathToFileURL(entryFile).href
  );

  // 1. Write complete multilingual sitemap (all localized URLs + xhtml:link hreflang + image:image)
  const sitemapXml = buildMultilingualSitemapXml();
  fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf8");
  fs.writeFileSync(path.join(distDir, "sitemap.xml"), sitemapXml, "utf8");

  // 2. Pre-render every localized URL directly into dist/
  const routes = getAllLocalizedUrls();
  let count = 0;

  for (const route of routes) {
    const { htmlLang, dir, headTags, appHtml, seo } = await renderLocalizedPage(route.urlPath);
    const preloadHtml = buildPagePreloadHtml(route.basePath, seo);

    let html = templateHtml.replace(
      /<html\b[^>]*>/i,
      `<html lang="${htmlLang}" dir="${dir}">`,
    );

    html = html.replace(
      /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/,
      `<!-- SEO_HEAD_START -->\n    ${headTags}\n    <!-- SEO_HEAD_END -->`,
    );

    html = html.replace(
      /<!-- PAGE_PRELOAD_START -->[\s\S]*?<!-- PAGE_PRELOAD_END -->/,
      `<!-- PAGE_PRELOAD_START -->${preloadHtml ? `\n    ${preloadHtml}` : ""}\n    <!-- PAGE_PRELOAD_END -->`,
    );

    html = html.replace(
      /<div\s+id="root"\s*>\s*<\/div>/i,
      `<div id="root">${appHtml}</div>`,
    );

    const outPath =
      route.urlPath === "/"
        ? path.join(distDir, "index.html")
        : path.join(distDir, route.urlPath.replace(/^\/+/, ""), "index.html");

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, html, "utf8");
    count += 1;
  }

  // 3. Render dedicated static 404 page (noindex, nofollow)
  const notFound = await renderLocalizedPage("/404-not-found-page", true);
  let html404 = templateHtml
    .replace(/<html\b[^>]*>/i, `<html lang="${notFound.htmlLang}" dir="${notFound.dir}">`)
    .replace(
      /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/,
      `<!-- SEO_HEAD_START -->\n    ${notFound.headTags}\n    <!-- SEO_HEAD_END -->`,
    )
    .replace(/<!-- PAGE_PRELOAD_START -->[\s\S]*?<!-- PAGE_PRELOAD_END -->/, "")
    .replace(/<div\s+id="root"\s*>\s*<\/div>/i, `<div id="root">${notFound.appHtml}</div>`);
  fs.writeFileSync(path.join(distDir, "404.html"), html404, "utf8");

  // Clean up temporary SSR build folder
  fs.rmSync(ssrDir, { recursive: true, force: true });

  console.log(`Pre-rendered ${count} localized static HTML pages + 404.html and updated sitemap.xml cleanly.`);
}

main().catch((err) => {
  console.error("Prerender failed:", err);
  process.exit(1);
});
