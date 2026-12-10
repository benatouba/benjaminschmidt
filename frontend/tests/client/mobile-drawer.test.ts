// @vitest-environment happy-dom
import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createMemoryHistory } from "vue-router";

import { createSiteApp } from "@/app";
import { preloadSiteContent } from "@/composables/useSiteContent";
import { preloadLocaleMessages } from "@/i18n";
import { extractLocaleFromPath } from "@/router/localize";

const mountAppAt = async (initialPath: string) => {
  const { locale } = extractLocaleFromPath(initialPath);
  const history = createMemoryHistory();

  await Promise.all([preloadLocaleMessages(locale), preloadSiteContent(locale)]);

  const { router, i18n } = createSiteApp({
    initialLocale: locale,
    history,
  });

  await preloadLocaleMessages(locale, i18n);
  await router.push(initialPath);
  await router.isReady();

  const { default: App } = await import("@/App.vue");
  const wrapper = mount(App, {
    attachTo: document.body,
    global: {
      plugins: [router, i18n],
    },
  });

  await flushPromises();
  return { wrapper, router, i18n };
};

describe("header navigation, compact locale switcher, and accessible mobile dialog drawer", () => {
  beforeEach(() => {
    localStorage.clear();
    document.body.style.overflow = "";
    document.documentElement.setAttribute("lang", "en");
  });

  afterEach(() => {
    document.body.style.overflow = "";
    document.body.innerHTML = "";
  });

  it("opens the mobile drawer with dialog ARIA semantics, locks body scroll, moves focus in, and closes on Escape returning focus to the toggle", async () => {
    const { wrapper } = await mountAppAt("/");

    const toggleBtn = wrapper.find("button.menu-toggle");
    expect(toggleBtn.exists()).toBe(true);
    expect(toggleBtn.attributes("aria-expanded")).toBe("false");
    expect(toggleBtn.attributes("aria-controls")).toBe("mobile-nav-drawer");
    expect(toggleBtn.attributes("aria-label")).toBe("Open navigation menu");
    expect(wrapper.find('[role="dialog"]').exists()).toBe(false);

    // Open drawer
    await toggleBtn.trigger("click");
    await flushPromises();

    const dialog = wrapper.find('#mobile-nav-drawer[role="dialog"]');
    expect(dialog.exists(), "Expected accessible mobile drawer dialog").toBe(true);
    expect(dialog.attributes("aria-modal")).toBe("true");
    expect(dialog.attributes("aria-label")).toBe("Main navigation");
    expect(toggleBtn.attributes("aria-expanded")).toBe("true");
    expect(toggleBtn.attributes("aria-label")).toBe("Close navigation menu");
    expect(document.body.style.overflow).toBe("hidden");

    // Focus moved inside the open dialog
    expect(dialog.element.contains(document.activeElement)).toBe(true);

    // All 6 navigation links appear inside the drawer
    const drawerLinks = dialog.findAll("a.mobile-nav-link");
    expect(drawerLinks.map((a) => a.text().trim())).toEqual([
      "Publications",
      "Projects",
      "CV",
      "Consulting",
      "Contact",
      "Garden",
    ]);

    // Press Escape to close drawer and restore focus & body scroll lock
    window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
    await flushPromises();

    expect(wrapper.find('[role="dialog"]').exists()).toBe(false);
    expect(toggleBtn.attributes("aria-expanded")).toBe("false");
    expect(document.body.style.overflow).toBe("");
    expect(document.activeElement).toBe(toggleBtn.element);

    // Re-open and verify explicit close button inside dialog closes it cleanly
    await toggleBtn.trigger("click");
    await flushPromises();

    const closeBtn = wrapper.find("#mobile-nav-drawer button.drawer-close");
    expect(closeBtn.exists(), "Expected close button inside dialog").toBe(true);
    expect(closeBtn.attributes("aria-label")).toBe("Close navigation menu");

    await closeBtn.trigger("click");
    await flushPromises();

    expect(wrapper.find('[role="dialog"]').exists()).toBe(false);
    expect(document.body.style.overflow).toBe("");

    wrapper.unmount();
  });

  it("renders compact EN/DE/ES locale controls with aria-pressed, lang, and full accessible labels, plus localized accessibility labels across EN, DE, and ES", async () => {
    const localeChecks = [
      {
        path: "/",
        activeLang: "en",
        skipText: "Skip to content",
        openMenu: "Open navigation menu",
        footerNav: "Footer navigation",
      },
      {
        path: "/de",
        activeLang: "de",
        skipText: "Zum Inhalt springen",
        openMenu: "Navigationsmenü öffnen",
        footerNav: "Fußzeilennavigation",
      },
      {
        path: "/es",
        activeLang: "es",
        skipText: "Ir al contenido",
        openMenu: "Abrir menú de navegación",
        footerNav: "Navegación del pie de página",
      },
    ] as const;

    for (const check of localeChecks) {
      const { wrapper } = await mountAppAt(check.path);

      // Skip link & header controls are localized
      expect(wrapper.find("a.skip-link").text().trim()).toBe(check.skipText);
      expect(wrapper.find("button.menu-toggle").attributes("aria-label")).toBe(check.openMenu);
      expect(wrapper.find("nav.footer-nav").attributes("aria-label")).toBe(check.footerNav);

      // Compact EN / DE / ES buttons expose lang, aria-label, and aria-pressed
      const langButtons = wrapper.findAll(".lang-switcher button.lang-btn");
      expect(langButtons.length).toBe(3);

      const expectedButtons = [
        { code: "en", short: "EN", full: "English" },
        { code: "de", short: "DE", full: "Deutsch" },
        { code: "es", short: "ES", full: "Español" },
      ] as const;

      for (const [index, expected] of expectedButtons.entries()) {
        const btn = langButtons[index]!;
        expect(btn.text().trim()).toBe(expected.short);
        expect(btn.attributes("lang")).toBe(expected.code);
        expect(btn.attributes("aria-label")).toBe(expected.full);
        expect(btn.attributes("aria-pressed")).toBe(
          expected.code === check.activeLang ? "true" : "false",
        );
      }

      wrapper.unmount();
    }
  });
});
