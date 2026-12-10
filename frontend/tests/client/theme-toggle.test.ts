// @vitest-environment happy-dom
import { flushPromises, mount } from "@vue/test-utils";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createMemoryHistory } from "vue-router";

import { createSiteApp } from "@/app";
import { preloadSiteContent } from "@/composables/useSiteContent";
import { preloadLocaleMessages } from "@/i18n";
import { extractLocaleFromPath } from "@/router/localize";

const mockMatchMedia = (prefersDark: boolean) => {
  const listeners = new Set<(event: MediaQueryListEvent) => void>();
  const mediaQueryList = {
    matches: prefersDark,
    media: "(prefers-color-scheme: dark)",
    onchange: null,
    addEventListener: vi.fn((_event: string, cb: (event: MediaQueryListEvent) => void) => {
      listeners.add(cb);
    }),
    removeEventListener: vi.fn((_event: string, cb: (event: MediaQueryListEvent) => void) => {
      listeners.delete(cb);
    }),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };

  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn(() => mediaQueryList),
  });

  return {
    mediaQueryList,
    emitChange(nextDark: boolean) {
      mediaQueryList.matches = nextDark;
      const event = { matches: nextDark, media: mediaQueryList.media } as MediaQueryListEvent;
      for (const listener of listeners) {
        listener(event);
      }
    },
  };
};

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
    global: {
      plugins: [router, i18n],
    },
  });

  await flushPromises();
  return { wrapper, router, i18n };
};

describe("system-aware light/dark theme toggle", () => {
  beforeEach(() => {
    localStorage.clear();
    document.head.innerHTML = '<meta name="theme-color" content="#f6f8fa" />';
    document.documentElement.removeAttribute("data-theme");
    document.documentElement.setAttribute("lang", "en");
  });

  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute("data-theme");
  });

  it("defaults to light editorial theme when OS does not prefer dark, toggles to dark, and persists to localStorage under 'theme'", async () => {
    mockMatchMedia(false);

    const { wrapper } = await mountAppAt("/");

    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(localStorage.getItem("theme")).toBeNull();

    const toggleBtn = wrapper.find("button.theme-toggle");
    expect(toggleBtn.exists(), "Expected theme toggle button in header").toBe(true);
    expect(toggleBtn.attributes("aria-pressed")).toBe("false");
    expect(toggleBtn.attributes("aria-label")).toMatch(/dark/i);

    await toggleBtn.trigger("click");
    await flushPromises();

    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    expect(localStorage.getItem("theme")).toBe("dark");
    expect(toggleBtn.attributes("aria-pressed")).toBe("true");
    expect(toggleBtn.attributes("aria-label")).toMatch(/light/i);

    await toggleBtn.trigger("click");
    await flushPromises();

    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    expect(localStorage.getItem("theme")).toBe("light");
    expect(toggleBtn.attributes("aria-pressed")).toBe("false");

    wrapper.unmount();
  });

  it("respects OS prefers-color-scheme: dark by default and honors an explicit stored preference over OS preference", async () => {
    mockMatchMedia(true);

    const { wrapper: darkWrapper } = await mountAppAt("/de");
    expect(document.documentElement.getAttribute("data-theme")).toBe("dark");
    const deToggle = darkWrapper.find("button.theme-toggle");
    expect(deToggle.attributes("aria-pressed")).toBe("true");
    expect(deToggle.attributes("aria-label")).toMatch(/Hellmodus|hell/i);
    darkWrapper.unmount();

    // Explicit user preference ("light") overrides OS prefers-color-scheme: dark
    localStorage.setItem("theme", "light");
    document.documentElement.removeAttribute("data-theme");

    const { wrapper: lightOverrideWrapper } = await mountAppAt("/es");
    expect(document.documentElement.getAttribute("data-theme")).toBe("light");
    const esToggle = lightOverrideWrapper.find("button.theme-toggle");
    expect(esToggle.attributes("aria-pressed")).toBe("false");
    expect(esToggle.attributes("aria-label")).toMatch(/oscuro/i);
    lightOverrideWrapper.unmount();
  });
});
