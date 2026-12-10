// @vitest-environment happy-dom
import { flushPromises, mount } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createMemoryHistory } from "vue-router";

import { createSiteApp } from "@/app";
import { preloadLegalDocuments } from "@/composables/useLegalDocument";
import { preloadSiteContent } from "@/composables/useSiteContent";
import { preloadLocaleMessages } from "@/i18n";
import { extractLocaleFromPath } from "@/router/localize";

const mountAppAt = async (initialPath: string) => {
  const { locale, basePath } = extractLocaleFromPath(initialPath);
  const history = createMemoryHistory();

  await Promise.all([
    preloadLocaleMessages(locale),
    preloadSiteContent(locale),
    basePath === "/impressum" || basePath === "/privacy" || basePath === "/terms"
      ? preloadLegalDocuments(locale)
      : Promise.resolve(),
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
    global: {
      plugins: [router, i18n],
    },
  });

  await flushPromises();
  return { wrapper, router, i18n };
};

describe("client-side localized routing and locale switching", () => {
  beforeEach(() => {
    localStorage.clear();
    document.head.innerHTML = "";
    document.title = "";
    document.documentElement.setAttribute("lang", "en");
  });

  it("switches locales 1-to-1 on /projects, updates document head metadata immediately, and persists locale", async () => {
    const { wrapper, router } = await mountAppAt("/projects");

    expect(router.currentRoute.value.path).toBe("/projects");
    expect(document.documentElement.getAttribute("lang")).toBe("en");
    expect(document.title).toContain("Projects");
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://benrlschmidt.de/projects",
    );

    const langButtons = wrapper.findAll(".lang-switcher .lang-btn");
    const deButton = langButtons.find((btn) => btn.attributes("lang") === "de");
    const esButton = langButtons.find((btn) => btn.attributes("lang") === "es");
    const enButton = langButtons.find((btn) => btn.attributes("lang") === "en");

    expect(deButton).toBeDefined();
    expect(esButton).toBeDefined();
    expect(enButton).toBeDefined();
    expect(deButton!.attributes("aria-label")).toBe("Deutsch");
    expect(esButton!.attributes("aria-label")).toBe("Español");
    expect(enButton!.attributes("aria-label")).toBe("English");

    await deButton!.trigger("click");
    await vi.waitFor(() => {
      expect(router.currentRoute.value.path).toBe("/de/projects");
    });

    expect(localStorage.getItem("locale")).toBe("de");
    expect(document.documentElement.getAttribute("lang")).toBe("de");
    expect(document.title).toContain("Projekte");
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://benrlschmidt.de/de/projects",
    );
    expect(
      document.head.querySelector('meta[name="description"]')?.getAttribute("content"),
    ).toContain("Forschungssoftware");

    await esButton!.trigger("click");
    await vi.waitFor(() => {
      expect(router.currentRoute.value.path).toBe("/es/projects");
    });

    expect(localStorage.getItem("locale")).toBe("es");
    expect(document.documentElement.getAttribute("lang")).toBe("es");
    expect(document.title).toContain("Proyectos");
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://benrlschmidt.de/es/projects",
    );

    await enButton!.trigger("click");
    await vi.waitFor(() => {
      expect(router.currentRoute.value.path).toBe("/projects");
    });

    expect(localStorage.getItem("locale")).toBe("en");
    expect(document.documentElement.getAttribute("lang")).toBe("en");
    expect(document.title).toContain("Projects");

    wrapper.unmount();
  });

  it("preserves the Publication Summary slug when switching locales", async () => {
    const { wrapper, router } = await mountAppAt("/publications/galapagos-downscaling");

    expect(router.currentRoute.value.path).toBe("/publications/galapagos-downscaling");
    expect(wrapper.find("#publication-detail").exists()).toBe(true);

    const esButton = wrapper
      .findAll(".lang-switcher .lang-btn")
      .find((btn) => btn.attributes("lang") === "es");
    await esButton!.trigger("click");
    await vi.waitFor(() => {
      expect(router.currentRoute.value.path).toBe("/es/publications/galapagos-downscaling");
    });
    expect(document.documentElement.getAttribute("lang")).toBe("es");
    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute("href")).toBe(
      "https://benrlschmidt.de/es/publications/galapagos-downscaling",
    );
    expect(document.head.querySelector('meta[property="og:type"]')?.getAttribute("content")).toBe(
      "article",
    );
    expect(wrapper.find("#publication-detail").exists()).toBe(true);

    wrapper.unmount();
  });

  it("keeps internal header, footer, and page links within the active locale prefix", async () => {
    const { wrapper, router } = await mountAppAt("/de");

    expect(router.currentRoute.value.path).toBe("/de");

    // Brand link points to /de
    const brandLink = wrapper.find("a.identity-link");
    expect(brandLink.attributes("href")).toBe("/de");

    // Header Projects nav link points to /de/projects and navigates within /de
    const projectsNavLink = wrapper
      .findAll("nav.nav-links a.nav-link")
      .find((link) => link.text().trim() === "Projekte");
    expect(projectsNavLink).toBeDefined();
    expect(projectsNavLink!.attributes("href")).toBe("/de/projects");

    await projectsNavLink!.trigger("click");
    await flushPromises();

    expect(router.currentRoute.value.path).toBe("/de/projects");
    expect(projectsNavLink!.classes()).toContain("active");

    // Footer legal link points to /de/privacy
    const privacyFooterLink = wrapper
      .findAll("nav.footer-legal a.footer-legal-link")
      .find((link) => link.text().trim() === "Datenschutz");
    expect(privacyFooterLink).toBeDefined();
    expect(privacyFooterLink!.attributes("href")).toBe("/de/privacy");

    wrapper.unmount();
  });
});
