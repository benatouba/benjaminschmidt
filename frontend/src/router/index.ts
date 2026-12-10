import { createMemoryHistory, createRouter, createWebHistory } from "vue-router";
import type { Router, RouterHistory } from "vue-router";

import { preloadLegalDocuments } from "@/composables/useLegalDocument";
import { getLoadedSiteContent, preloadSiteContent } from "@/composables/useSiteContent";
import { getLoadedLocaleMessages, normalizeLocaleCode, preloadLocaleMessages } from "@/i18n";
import { extractLocaleFromPath } from "@/router/localize";
import { createLocalizedRoutes } from "@/router/routes";
import { applyHeadToDocument, resolveRouteHead } from "@/seo/head";

import type { LegalPageKey } from "@/data/legal/types";
import type { AppI18n, AppLocale } from "@/i18n";
import type { RouteKey } from "@/router/routes";

const CHUNK_LOAD_ERROR_RE =
  /Failed to fetch dynamically imported module|Importing a module script failed|Unable to preload CSS/;
const CHUNK_RELOAD_MARKER = "route-chunk-reload";

export interface CreateSiteRouterOptions {
  i18n: AppI18n;
  history?: RouterHistory;
  isServer?: boolean;
  onRouteResolved?: (context: {
    locale: AppLocale;
    routeKey: RouteKey;
    basePath: string;
    publicationSlug?: string;
  }) => void;
}

export const createSiteRouter = (options: CreateSiteRouterOptions): Router => {
  const { i18n, isServer = false, onRouteResolved } = options;
  const history = options.history ?? (isServer ? createMemoryHistory() : createWebHistory());

  const router = createRouter({
    history,
    routes: createLocalizedRoutes(),
    scrollBehavior(_to, _from, savedPosition) {
      if (savedPosition) {
        return savedPosition;
      }

      return { top: 0, left: 0 };
    },
  });

  router.beforeEach(async (to) => {
    const metaLocale = typeof to.meta.locale === "string" ? to.meta.locale : undefined;
    const targetLocale = normalizeLocaleCode(metaLocale ?? extractLocaleFromPath(to.path).locale);
    const legalPageKey = to.meta.legalPageKey as LegalPageKey | undefined;

    await Promise.all([
      preloadLocaleMessages(targetLocale, i18n),
      preloadSiteContent(targetLocale),
      legalPageKey ? preloadLegalDocuments(targetLocale) : Promise.resolve(),
    ]);

    i18n.global.locale.value = targetLocale;
  });

  router.afterEach((to) => {
    if (typeof window !== "undefined") {
      const marker = window.sessionStorage.getItem(CHUNK_RELOAD_MARKER);
      if (marker === to.fullPath) {
        window.sessionStorage.removeItem(CHUNK_RELOAD_MARKER);
      }
    }

    const { locale, basePath } = extractLocaleFromPath(to.path);
    const routeKey = (to.meta.routeKey as RouteKey | undefined) ?? "home";
    const rawSlug = to.params.slug;
    const publicationSlug = Array.isArray(rawSlug) ? rawSlug[0] : rawSlug;

    if (!isServer && typeof document !== "undefined") {
      const content = getLoadedSiteContent(locale);
      const messages = getLoadedLocaleMessages(locale);

      if (content && messages) {
        applyHeadToDocument(
          resolveRouteHead({
            routeKey,
            locale,
            basePath,
            content,
            messages,
            publicationSlug,
          }),
        );
      }
    }

    onRouteResolved?.({
      locale,
      routeKey,
      basePath,
      publicationSlug,
    });
  });

  router.onError((error, to) => {
    if (typeof window === "undefined") {
      return;
    }

    const message = error instanceof Error ? error.message : String(error);
    if (!CHUNK_LOAD_ERROR_RE.test(message)) {
      return;
    }

    const targetPath = to?.fullPath ?? window.location.pathname;
    const marker = window.sessionStorage.getItem(CHUNK_RELOAD_MARKER);

    if (marker === targetPath) {
      window.sessionStorage.removeItem(CHUNK_RELOAD_MARKER);
      return;
    }

    window.sessionStorage.setItem(CHUNK_RELOAD_MARKER, targetPath);
    window.location.assign(targetPath);
  });

  return router;
};
