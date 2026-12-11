import { createApp, createSSRApp } from "vue";
import type { RouterHistory } from "vue-router";

import App from "@/App.vue";
import { createAppI18n } from "@/i18n";
import { createSiteRouter } from "@/router";

import type { AppLocale } from "@/i18n";

export interface CreateSiteAppOptions {
  initialLocale: AppLocale;
  isServer?: boolean;
  hydrate?: boolean;
  history?: RouterHistory;
}

export const createSiteApp = (options: CreateSiteAppOptions) => {
  const { initialLocale, isServer = false, hydrate = false, history } = options;

  const i18n = createAppI18n(initialLocale);
  const router = createSiteRouter({
    i18n,
    history,
    isServer,
  });

  const app = isServer || hydrate ? createSSRApp(App) : createApp(App);
  app.use(router);
  app.use(i18n);

  return { app, router, i18n };
};
