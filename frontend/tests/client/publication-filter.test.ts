// @vitest-environment happy-dom
import { flushPromises } from "@vue/test-utils";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { mountAppAt } from "./helpers";

describe("Publication Summaries filtering and client-side ScholarlyArticle metadata", () => {
  beforeEach(() => {
    localStorage.clear();
    document.head.innerHTML = "";
    document.title = "";
    document.documentElement.setAttribute("lang", "en");
  });

  it("filters Publication Summaries by kind (All, Journal, Thesis) on /publications", async () => {
    const { wrapper } = await mountAppAt("/publications");

    const getFilterButtons = () => wrapper.findAll("#publications .filter-btn");
    const getVisibleCards = () => wrapper.findAll("#publications .publication-card");

    const filterLabels = getFilterButtons().map((btn) => btn.text().trim());
    expect(filterLabels).toEqual(["All", "Journal", "Thesis"]);

    // Initial state: All (5 publications)
    expect(getVisibleCards().length).toBe(5);
    expect(getFilterButtons()[0]?.attributes("aria-pressed")).toBe("true");
    expect(getFilterButtons()[1]?.attributes("aria-pressed")).toBe("false");
    expect(getFilterButtons()[2]?.attributes("aria-pressed")).toBe("false");

    // Filter to Journal (4 peer-reviewed journal articles)
    const journalBtn = getFilterButtons().find((btn) => btn.text().trim() === "Journal");
    expect(journalBtn).toBeDefined();
    await journalBtn!.trigger("click");

    expect(journalBtn!.attributes("aria-pressed")).toBe("true");
    const journalCards = getVisibleCards();
    expect(journalCards.length).toBe(4);
    for (const card of journalCards) {
      expect(card.find(".kind-badge").text().trim()).toBe("Journal");
    }
    expect(wrapper.text()).not.toContain(
      "Regional Dynamical Downscaling and Analysis of Water Balance Across Different Regions and Time Scales",
    );

    // Filter to Thesis (1 doctoral dissertation)
    const thesisBtn = getFilterButtons().find((btn) => btn.text().trim() === "Thesis");
    expect(thesisBtn).toBeDefined();
    await thesisBtn!.trigger("click");

    expect(thesisBtn!.attributes("aria-pressed")).toBe("true");
    expect(journalBtn!.attributes("aria-pressed")).toBe("false");
    const thesisCards = getVisibleCards();
    expect(thesisCards.length).toBe(1);
    expect(thesisCards[0]?.find(".kind-badge").text().trim()).toBe("Thesis");
    expect(thesisCards[0]?.text()).toContain(
      "Regional Dynamical Downscaling and Analysis of Water Balance Across Different Regions and Time Scales",
    );

    // Reset back to All (all 5 entries visible again)
    const allBtn = getFilterButtons().find((btn) => btn.text().trim() === "All");
    expect(allBtn).toBeDefined();
    await allBtn!.trigger("click");

    expect(allBtn!.attributes("aria-pressed")).toBe("true");
    expect(getVisibleCards().length).toBe(5);

    wrapper.unmount();
  });

  it("filters localized Publication Summaries on /de/publications with German labels and localized detail links", async () => {
    const { wrapper } = await mountAppAt("/de/publications");

    const filterButtons = wrapper.findAll("#publications .filter-btn");
    expect(filterButtons.map((btn) => btn.text().trim())).toEqual([
      "Alle",
      "Fachzeitschrift",
      "Dissertation",
    ]);

    const thesisBtn = filterButtons.find((btn) => btn.text().trim() === "Dissertation");
    expect(thesisBtn).toBeDefined();
    await thesisBtn!.trigger("click");

    const cards = wrapper.findAll("#publications .publication-card");
    expect(cards.length).toBe(1);
    expect(cards[0]?.find("a.publication-link").attributes("href")).toBe(
      "/de/publications/gar-trend-analysis",
    );

    wrapper.unmount();
  });

  it("syncs route-appropriate JSON-LD across homepage, publications index, and Publication Summary detail navigation", async () => {
    const readHeadJsonLd = () =>
      Array.from(document.head.querySelectorAll('script[type="application/ld+json"]')).map(
        (script) => JSON.parse(script.textContent ?? "{}") as Record<string, unknown>,
      );

    const { wrapper, router } = await mountAppAt("/");

    expect(readHeadJsonLd().map((block) => block["@type"])).toEqual(["ProfilePage"]);

    // Navigate to publications index -> CollectionPage only
    await router.push("/publications");
    await flushPromises();
    expect(readHeadJsonLd().map((block) => block["@type"])).toEqual(["CollectionPage"]);
    expect(document.head.querySelector("script#scholarly-article-jsonld")).toBeNull();

    // Navigate into a Publication Summary detail page -> ScholarlyArticle only (no ProfilePage/CollectionPage)
    const firstPaperLink = wrapper.find('a[href="/publications/galapagos-downscaling"]');
    expect(firstPaperLink.exists()).toBe(true);
    await firstPaperLink.trigger("click");

    await vi.waitFor(() => {
      expect(router.currentRoute.value.path).toBe("/publications/galapagos-downscaling");
    });

    const articleBlocks = readHeadJsonLd();
    expect(articleBlocks.map((block) => block["@type"])).toEqual(["ScholarlyArticle"]);
    const articleLd = articleBlocks[0]!;
    expect(articleLd.datePublished).toBe("2025-11-15");
    expect(articleLd.url).toBe("https://benrlschmidt.de/publications/galapagos-downscaling/");

    expect(
      document.head
        .querySelector('meta[property="article:published_time"]')
        ?.getAttribute("content"),
    ).toBe("2025-11-15");

    // Navigate back to the publications index -> CollectionPage restored, ScholarlyArticle removed
    const backLink = wrapper.find("#publication-detail a.back-link");
    expect(backLink.exists()).toBe(true);
    await backLink.trigger("click");

    await vi.waitFor(() => {
      expect(router.currentRoute.value.path).toBe("/publications");
    });

    expect(readHeadJsonLd().map((block) => block["@type"])).toEqual(["CollectionPage"]);
    expect(document.head.querySelector("script#scholarly-article-jsonld")).toBeNull();
    expect(document.head.querySelector('meta[property="article:published_time"]')).toBeNull();

    wrapper.unmount();
  });
});
