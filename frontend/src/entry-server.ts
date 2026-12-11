import { renderToString } from "vue/server-renderer";

import { createSiteApp } from "@/app";
import { loadLegalDocuments } from "@/composables/useLegalDocument";
import { loadLocaleContent } from "@/composables/useSiteContent";
import { loadLocaleMessages, preloadLocaleMessages } from "@/i18n";
import { extractLocaleFromPath } from "@/router/localize";
import { getPrerenderRouteManifest, isLegalBasePath } from "@/router/routes";
import { renderHeadTags, resolveRouteHead } from "@/seo/head";
import { buildSitemapXml } from "@/seo/sitemap";

export { buildSitemapXml };

import type { AppLocale } from "@/i18n";
import type { PrerenderRouteEntry, RouteKey } from "@/router/routes";

export interface ServerRenderResult {
  html: string;
  headTags: string;
  lang: AppLocale;
  locale: AppLocale;
  basePath: string;
}

export const getPrerenderRoutes = async (): Promise<PrerenderRouteEntry[]> => {
  const content = await loadLocaleContent("en");
  const publicationSlugs = content.publicationSummaries.map((entry) => entry.slug);
  return getPrerenderRouteManifest(publicationSlugs);
};

export const render = async (url: string): Promise<ServerRenderResult> => {
  const { locale, basePath } = extractLocaleFromPath(url);

  const { app, router, i18n } = createSiteApp({
    initialLocale: locale,
    isServer: true,
  });

  const [messages, content] = await Promise.all([
    loadLocaleMessages(locale),
    loadLocaleContent(locale),
    preloadLocaleMessages(locale, i18n),
    isLegalBasePath(basePath) ? loadLegalDocuments(locale) : Promise.resolve(),
  ]);

  await router.push(url);
  await router.isReady();

  const currentRoute = router.currentRoute.value;
  const routeKey = (currentRoute.meta.routeKey as RouteKey | undefined) ?? "home";
  const rawSlug = currentRoute.params.slug;
  const publicationSlug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug;

  const html = await renderToString(app);
  const head = resolveRouteHead({
    routeKey,
    locale,
    basePath,
    content,
    messages,
    publicationSlug,
  });

  return {
    html,
    headTags: renderHeadTags(head),
    lang: head.lang,
    locale,
    basePath,
  };
};
