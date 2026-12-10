import { createApp, createSSRApp } from "vue";
import type { RouterHistory } from "vue-router";

import App from "@/App.vue";
import { createAppI18n } from "@/i18n";
import { createSiteRouter } from "@/router";

import type { AppLocale } from "@/i18n";
import type { RouteKey } from "@/router/routes";

export interface CreateSiteAppOptions {
  initialLocale: AppLocale;
  isServer?: boolean;
  hydrate?: boolean;
  history?: RouterHistory;
  onRouteResolved?: (context: {
    locale: AppLocale;
    routeKey: RouteKey;
    basePath: string;
    publicationSlug?: string;
  }) => void;
}

export const createSiteApp = (options: CreateSiteAppOptions) => {
  const { initialLocale, isServer = false, hydrate = false, history, onRouteResolved } = options;

  const i18n = createAppI18n(initialLocale);
  const router = createSiteRouter({
    i18n,
    history,
    isServer,
    onRouteResolved,
  });

  const app = isServer || hydrate ? createSSRApp(App) : createApp(App);
  app.use(router);
  app.use(i18n);

  return { app, router, i18n };
};
