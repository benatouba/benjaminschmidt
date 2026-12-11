// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from "vitest";

import { mountAppAt } from "./helpers";

describe("CV Print / Save as PDF interaction", () => {
  beforeEach(() => {
    localStorage.clear();
    document.head.innerHTML = "";
    document.title = "";
    document.documentElement.setAttribute("lang", "en");
  });

  it("triggers window.print() when clicking the Print / Save as PDF button across EN, DE, and ES", async () => {
    const cases = [
      { path: "/cv", expectedLabel: "Print / Save as PDF" },
      { path: "/de/cv", expectedLabel: "Drucken / Als PDF speichern" },
      { path: "/es/cv", expectedLabel: "Imprimir / Guardar como PDF" },
    ] as const;

    for (const testCase of cases) {
      const originalDescriptor = Object.getOwnPropertyDescriptor(window, "print");
      const printMock = vi.fn();
      Object.defineProperty(window, "print", {
        value: printMock,
        configurable: true,
        writable: true,
      });

      try {
        const { wrapper } = await mountAppAt(testCase.path);

        const printButton = wrapper.find("button.cv-print-btn");
        expect(printButton.exists(), `Expected print button on ${testCase.path}`).toBe(true);
        expect(printButton.text().trim()).toContain(testCase.expectedLabel);

        await printButton.trigger("click");
        expect(printMock).toHaveBeenCalledTimes(1);

        wrapper.unmount();
      } finally {
        if (originalDescriptor) {
          Object.defineProperty(window, "print", originalDescriptor);
        } else {
          delete (window as Partial<Window>).print;
        }
      }
    }
  });

  it("redirects retired /career and /profiles routes to /cv and /contact across EN, DE, and ES", async () => {
    const redirectCases = [
      { from: "/career", to: "/cv" },
      { from: "/de/career", to: "/de/cv" },
      { from: "/es/career", to: "/es/cv" },
      { from: "/profiles", to: "/contact" },
      { from: "/de/profiles", to: "/de/contact" },
      { from: "/es/profiles", to: "/es/contact" },
    ] as const;

    for (const testCase of redirectCases) {
      const { wrapper, router } = await mountAppAt(testCase.from);
      expect(router.currentRoute.value.path).toBe(testCase.to);
      wrapper.unmount();
    }
  });
});
