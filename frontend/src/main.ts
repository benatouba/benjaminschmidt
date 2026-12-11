import "@fontsource/source-sans-3/latin-400.css";
import "@fontsource/source-sans-3/latin-600.css";
import "@fontsource/source-sans-3/latin-700.css";
import "@fontsource/merriweather/latin-700.css";

import "./style.css";

import { createSiteApp } from "@/app";
import { loadLegalDocuments } from "@/composables/useLegalDocument";
import { loadLocaleContent } from "@/composables/useSiteContent";
import { preloadLocaleMessages } from "@/i18n";
import { applyPreferredLocaleRedirect } from "@/router";
import { extractLocaleFromPath } from "@/router/localize";
import { isLegalBasePath } from "@/router/routes";

const bootstrap = async () => {
  const { locale, basePath } = extractLocaleFromPath(window.location.pathname);
  const mountEl = document.querySelector("#app");
  const hasPrerenderedContent = Boolean(mountEl && mountEl.firstElementChild !== null);

  await Promise.all([
    preloadLocaleMessages(locale),
    loadLocaleContent(locale),
    isLegalBasePath(basePath) ? loadLegalDocuments(locale) : Promise.resolve(),
  ]);

  const { app, router, i18n } = createSiteApp({
    initialLocale: locale,
    hydrate: hasPrerenderedContent,
  });

  await preloadLocaleMessages(locale, i18n);
  await router.isReady();
  app.mount("#app");
  await applyPreferredLocaleRedirect(router, window.location);
};

void bootstrap();
