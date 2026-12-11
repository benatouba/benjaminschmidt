import { flushPromises, mount } from "@vue/test-utils";
import { createMemoryHistory } from "vue-router";

import { createSiteApp } from "@/app";
import { loadLegalDocuments } from "@/composables/useLegalDocument";
import { loadLocaleContent } from "@/composables/useSiteContent";
import { SITE_ORIGIN } from "@/data/identity";
import { preloadLocaleMessages } from "@/i18n";
import { applyPreferredLocaleRedirect } from "@/router";
import { extractLocaleFromPath } from "@/router/localize";
import { isLegalBasePath } from "@/router/routes";

export interface MountAppOptions {
  attachToBody?: boolean;
  applyLocaleRedirect?: boolean;
}

export const mountAppAt = async (initialPath: string, options?: MountAppOptions) => {
  const { locale, basePath } = extractLocaleFromPath(initialPath);
  const history = createMemoryHistory();

  await Promise.all([
    preloadLocaleMessages(locale),
    loadLocaleContent(locale),
    isLegalBasePath(basePath) ? loadLegalDocuments(locale) : Promise.resolve(),
  ]);

  const { router, i18n } = createSiteApp({
    initialLocale: locale,
    history,
  });

  await preloadLocaleMessages(locale, i18n);
  await router.push(initialPath);
  await router.isReady();

  const { default: App } = await import("@/App.vue");
  const wrapper = mount(App, {
    ...(options?.attachToBody ? { attachTo: document.body } : {}),
    global: {
      plugins: [router, i18n],
    },
  });

  if (options?.applyLocaleRedirect) {
    const parsed = new URL(initialPath, SITE_ORIGIN);
    await applyPreferredLocaleRedirect(router, {
      pathname: parsed.pathname,
      search: parsed.search,
      hash: parsed.hash,
    });
  }

  await flushPromises();
  return { wrapper, router, i18n };
};
