import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-600.css";
import "@fontsource/source-sans-3/latin-700.css";
import "@fontsource/merriweather/latin-700.css";

import "./style.css";

import { createSiteApp } from "@/app";
import { preloadLegalDocuments } from "@/composables/useLegalDocument";
import { preloadSiteContent } from "@/composables/useSiteContent";
import { preloadLocaleMessages } from "@/i18n";
import { extractLocaleFromPath } from "@/router/localize";

const LEGAL_BASE_PATHS = new Set(["/impressum", "/privacy", "/terms"]);

const bootstrap = async () => {
  const { locale, basePath } = extractLocaleFromPath(window.location.pathname);
  const mountEl = document.querySelector("#app");
  const hasPrerenderedContent = Boolean(mountEl && mountEl.firstElementChild !== null);

  await Promise.all([
    preloadLocaleMessages(locale),
    preloadSiteContent(locale),
    LEGAL_BASE_PATHS.has(basePath) ? preloadLegalDocuments(locale) : Promise.resolve(),
  ]);

  const { app, router, i18n } = createSiteApp({
    initialLocale: locale,
    hydrate: hasPrerenderedContent,
  });

  await preloadLocaleMessages(locale, i18n);
  await router.isReady();
  app.mount("#app");
};

void bootstrap();
