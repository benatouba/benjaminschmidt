import { buildAlternateLinks, buildCanonicalUrl } from "@/router/localize";

import type { PrerenderRouteEntry } from "@/router/routes";

const escapeXml = (value: string): string => {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
};

export const buildSitemapXml = (routes: readonly PrerenderRouteEntry[]): string => {
  const urlEntries = routes.map((route) => {
    const loc = buildCanonicalUrl(route.basePath, route.locale);
    const alternates = buildAlternateLinks(route.basePath)
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeXml(alt.hreflang)}" href="${escapeXml(alt.href)}" />`,
      )
      .join("\n");

    return [
      "  <url>",
      `    <loc>${escapeXml(loc)}</loc>`,
      alternates,
      `    <changefreq>${route.changefreq}</changefreq>`,
      `    <priority>${route.priority}</priority>`,
      "  </url>",
    ].join("\n");
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urlEntries,
    "</urlset>",
    "",
  ].join("\n");
};
