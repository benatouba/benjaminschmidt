import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const FRONTEND_DIR = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST_DIR = resolve(FRONTEND_DIR, "dist");
const DIST_SSR_DIR = resolve(FRONTEND_DIR, "dist-ssr");
const ASSETS_DIR = resolve(DIST_DIR, "assets");

interface PrerenderRouteEntry {
  routeKey: string;
  locale: "en" | "de" | "es";
  basePath: string;
  path: string;
  changefreq: "weekly" | "monthly" | "yearly";
  priority: string;
}

interface ServerEntryModule {
  getPrerenderRoutes: () => Promise<PrerenderRouteEntry[]>;
  buildSitemapXml: (routes: readonly PrerenderRouteEntry[]) => string;
  render: (url: string) => Promise<{
    html: string;
    headTags: string;
    lang: "en" | "de" | "es";
    locale: "en" | "de" | "es";
    basePath: string;
  }>;
}

const findAsset = (assets: string[], pattern: RegExp): string | undefined => {
  return assets.find((name) => pattern.test(name));
};

const buildRouteResourceHints = (
  assets: string[],
  locale: "en" | "de" | "es",
  basePath: string,
): string => {
  const hints: string[] = [];

  const localeChunk = findAsset(assets, new RegExp(`^${locale}-[\\w-]+\\.js$`));
  if (localeChunk) {
    hints.push(`<link rel="modulepreload" crossorigin href="/assets/${localeChunk}" />`);
  }

  if (basePath === "/") {
    const heroSmall = findAsset(assets, /^cv-profile-pro-256-[\w-]+\.webp$/);
    const heroLarge = findAsset(assets, /^cv-profile-pro-384-[\w-]+\.webp$/);
    if (heroSmall && heroLarge) {
      hints.push(
        `<link rel="preload" as="image" fetchpriority="high" imagesrcset="/assets/${heroSmall} 256w, /assets/${heroLarge} 384w" imagesizes="(max-width: 560px) 136px, (max-width: 860px) 152px, 210px" />`,
      );
    }
  }

  return hints.join("\n    ");
};

const outputPathForRoute = (routePath: string): string => {
  if (routePath === "/") {
    return resolve(DIST_DIR, "index.html");
  }

  const trimmed = routePath.replace(/^\/+/, "");
  return resolve(DIST_DIR, trimmed, "index.html");
};

const run = async () => {
  const serverEntryUrl = pathToFileURL(resolve(DIST_SSR_DIR, "entry-server.js")).href;
  const serverEntry = (await import(serverEntryUrl)) as ServerEntryModule;

  const template = readFileSync(resolve(DIST_DIR, "index.html"), "utf8");
  const assets = readdirSync(ASSETS_DIR);
  const routes = await serverEntry.getPrerenderRoutes();

  for (const route of routes) {
    const rendered = await serverEntry.render(route.path);
    const resourceHints = buildRouteResourceHints(assets, rendered.locale, rendered.basePath);
    const combinedHead = [rendered.headTags, resourceHints].filter(Boolean).join("\n    ");

    const pageHtml = template
      .replace(/<html\s+lang="[^"]*">/, `<html lang="${rendered.lang}">`)
      .replace("<!--app-head-->", combinedHead)
      .replace("<!--app-html-->", rendered.html);

    const outPath = outputPathForRoute(route.path);
    mkdirSync(dirname(outPath), { recursive: true });
    writeFileSync(outPath, pageHtml, "utf8");
  }

  writeFileSync(resolve(DIST_DIR, "sitemap.xml"), serverEntry.buildSitemapXml(routes), "utf8");

  rmSync(DIST_SSR_DIR, { recursive: true, force: true });
  process.stdout.write(`Prerendered ${routes.length} routes and generated sitemap.xml in dist/\n`);
};

await run();
