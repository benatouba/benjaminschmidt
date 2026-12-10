import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { Window } from "happy-dom";
import { describe, expect, it } from "vitest";

const DIST_DIR = resolve(import.meta.dirname, "../../dist");
const SITE_ORIGIN = "https://benrlschmidt.de";

const LOCALES = ["en", "de", "es"] as const;
type Locale = (typeof LOCALES)[number];

interface ExpectedPublication {
  slug: string;
  title: string;
  published: string;
  kind: "Journal" | "Thesis";
  authorCount: number;
  authorsSubstring: string;
  outletByLocale: Record<Locale, string>;
  publisherNameByLocale?: Record<Locale, string>;
  doi?: string;
  sourceUrl: string;
  oneLinerSubstrings: Record<Locale, string>;
  findingSubstrings: Record<Locale, string>;
  significanceSubstrings: Record<Locale, string>;
  methodsSubstrings: Record<Locale, string>;
  keyFactSubstrings: Record<Locale, string>;
  keywordSubstrings: Record<Locale, string>;
}

const EXPECTED_PUBLICATIONS: readonly ExpectedPublication[] = [
  {
    slug: "galapagos-downscaling",
    title:
      "Analysis of the Meso-Scale Climate of the Galápagos Archipelago by Dynamical Downscaling of Reanalysis Data",
    published: "2025-11-15",
    kind: "Journal",
    authorCount: 9,
    authorsSubstring: "Schmidt, B., Turini, N.",
    outletByLocale: {
      en: "International Journal of Climatology",
      de: "International Journal of Climatology",
      es: "International Journal of Climatology",
    },
    doi: "10.1002/joc.8924",
    sourceUrl: "https://doi.org/10.1002/joc.8924",
    oneLinerSubstrings: {
      en: "2 km atmospheric reanalysis for the Galápagos",
      de: "2-km-Reanalyse für Galápagos",
      es: "reanálisis atmosférico de 2 km validado para Galápagos",
    },
    findingSubstrings: {
      en: "GAR provides a mesoscale climate dataset",
      de: "GAR liefert einen mesoskaligen Klimadatensatz",
      es: "GAR proporciona un conjunto de datos climáticos mesoescalares",
    },
    significanceSubstrings: {
      en: "global biodiversity reference site",
      de: "globaler Referenzort für Biodiversität",
      es: "sitio de referencia mundial para la biodiversidad",
    },
    methodsSubstrings: {
      en: "WRF v4.3.3 dynamical downscaling of ERA5 to 2 km",
      de: "Dynamisches WRF-v4.3.3-Downscaling von ERA5 auf 2 km",
      es: "Downscaling dinámico con WRF v4.3.3 de ERA5 a 2 km",
    },
    keyFactSubstrings: {
      en: "2 km spatial resolution",
      de: "2 km räumliche Auflösung",
      es: "Resolución espacial de 2 km",
    },
    keywordSubstrings: {
      en: "Dynamical downscaling",
      de: "Dynamisches Downscaling",
      es: "Downscaling dinámico",
    },
  },
  {
    slug: "gar-trend-analysis",
    title:
      "Regional Dynamical Downscaling and Analysis of Water Balance Across Different Regions and Time Scales",
    published: "2025-04-01",
    kind: "Thesis",
    authorCount: 1,
    authorsSubstring: "Schmidt, B.",
    outletByLocale: {
      en: "Doctoral dissertation, Technical University of Berlin",
      de: "Dissertation, Technische Universität Berlin",
      es: "Tesis doctoral, Universidad Técnica de Berlín",
    },
    publisherNameByLocale: {
      en: "Technical University of Berlin",
      de: "Technische Universität Berlin",
      es: "Universidad Técnica de Berlín",
    },
    sourceUrl: "https://depositonce.tu-berlin.de/items/0547b9c5-ea16-4003-af03-fa67e19018d6",
    oneLinerSubstrings: {
      en: "separate ENSO-driven variability from long-term change",
      de: "Trennung ENSO-getriebener Variabilität",
      es: "separar la variabilidad ligada a ENSO",
    },
    findingSubstrings: {
      en: "dominated by ENSO-related anomalies",
      de: "von ENSO-Anomalien dominiert",
      es: "dominada por anomalías asociadas a ENSO",
    },
    significanceSubstrings: {
      en: "Separating signal from noise",
      de: "Signal von Rauschen",
      es: "Separar la señal del ruido",
    },
    methodsSubstrings: {
      en: "Multi-region WRF downscaling",
      de: "Multiregionales WRF-Downscaling",
      es: "Downscaling WRF multirregional",
    },
    keyFactSubstrings: {
      en: "Magna cum laude",
      de: "Magna cum laude",
      es: "Magna cum laude",
    },
    keywordSubstrings: {
      en: "Water balance",
      de: "Wasserbilanz",
      es: "Balance hídrico",
    },
  },
  {
    slug: "cer-v2-precipitation",
    title:
      "The Central Europe Refined analysis version 2 (CER v2): evaluating three decades of high-resolution precipitation data for the Berlin-Brandenburg metropolitan region",
    published: "2025-02-10",
    kind: "Journal",
    authorCount: 7,
    authorsSubstring: "Bart, F., Schmidt, B.",
    outletByLocale: {
      en: "Meteorologische Zeitschrift",
      de: "Meteorologische Zeitschrift",
      es: "Meteorologische Zeitschrift",
    },
    doi: "10.1127/metz/2024/1233",
    sourceUrl: "https://doi.org/10.1127/metz/2024/1233",
    oneLinerSubstrings: {
      en: "Three decades of regional precipitation reanalysis",
      de: "Drei Jahrzehnte regionale Niederschlagsreanalyse",
      es: "Tres décadas de reanálisis regional de precipitación",
    },
    findingSubstrings: {
      en: "Kain-Fritsch cumulus scheme with Thompson microphysics",
      de: "Kain-Fritsch-Cumulus-Schema mit Thompson-Mikrophysik",
      es: "esquema de cúmulos Kain-Fritsch con la microfísica de Thompson",
    },
    significanceSubstrings: {
      en: "urban water management",
      de: "urbanem Wassermanagement",
      es: "gestión del agua urbana",
    },
    methodsSubstrings: {
      en: "30-year validation against station observations",
      de: "30-jährige Validierung an Stationsbeobachtungen",
      es: "validación de 30 años frente a observaciones",
    },
    keyFactSubstrings: {
      en: "30 years of validation",
      de: "30 Jahre Validierung",
      es: "30 años de validación",
    },
    keywordSubstrings: {
      en: "Precipitation",
      de: "Niederschlag",
      es: "Precipitación",
    },
  },
  {
    slug: "galapagos-cloud-frequency",
    title:
      "The Spatio-Temporal Cloud Frequency Distribution in the Galapagos Archipelago as Seen from MODIS Cloud Mask Data",
    published: "2023-07-29",
    kind: "Journal",
    authorCount: 10,
    authorsSubstring: "Zander, S., Turini, N.",
    outletByLocale: {
      en: "Atmosphere",
      de: "Atmosphere",
      es: "Atmosphere",
    },
    doi: "10.3390/atmos14081225",
    sourceUrl: "https://doi.org/10.3390/atmos14081225",
    oneLinerSubstrings: {
      en: "MODIS-based cloud climatology",
      de: "MODIS-basierte Wolkenklimatologie",
      es: "climatología de nubes basada en MODIS",
    },
    findingSubstrings: {
      en: "southeast-facing slopes exposed to the trade winds",
      de: "südost-exponierten, passatzugewandten Hängen",
      es: "laderas orientadas al sureste, expuestas a los alisios",
    },
    significanceSubstrings: {
      en: "Cloud and fog water are a critical moisture source",
      de: "Wolken- und Nebelwasser sind eine entscheidende Feuchtequelle",
      es: "agua de nubes y niebla es una fuente de humedad crítica",
    },
    methodsSubstrings: {
      en: "Terrain-aware analysis of the full MODIS cloud mask archive",
      de: "Geländebewusste Auswertung des vollständigen MODIS-Wolkenmasken-Archivs",
      es: "Análisis sensible al terreno del archivo completo de máscaras de nubes MODIS",
    },
    keyFactSubstrings: {
      en: "MODIS cloud mask archive",
      de: "MODIS-Wolkenmasken-Archiv",
      es: "Archivo de máscaras de nubes MODIS",
    },
    keywordSubstrings: {
      en: "Cloud climatology",
      de: "Wolkenklimatologie",
      es: "Climatología de nubes",
    },
  },
  {
    slug: "qaidam-water-balance",
    title: "Sensitivity of Water Balance in the Qaidam Basin to the Mid-Pliocene Climate",
    published: "2021-08-27",
    kind: "Journal",
    authorCount: 7,
    authorsSubstring: "Wang, X., Schmidt, B.",
    outletByLocale: {
      en: "Journal of Geophysical Research: Atmospheres",
      de: "Journal of Geophysical Research: Atmospheres",
      es: "Journal of Geophysical Research: Atmospheres",
    },
    doi: "10.1029/2020JD033965",
    sourceUrl: "https://doi.org/10.1029/2020JD033965",
    oneLinerSubstrings: {
      en: "Tibetan Plateau basin held large lakes",
      de: "Becken des Tibet-Plateaus im wärmeren Mittelpliozän große Seen trug",
      es: "cuenca de la meseta tibetana albergó grandes lagos",
    },
    findingSubstrings: {
      en: "stronger moisture inflow across the western boundary",
      de: "stärkeren Feuchteeintrag über den Westrand",
      es: "mayor entrada de humedad por el borde occidental",
    },
    significanceSubstrings: {
      en: "key analogue for future climate",
      de: "zentrales Analogon für das künftige Klima",
      es: "análogo clave del clima futuro",
    },
    methodsSubstrings: {
      en: "WRF downscaling of ECHAM5 Mid-Pliocene",
      de: "WRF-Downscaling von ECHAM5-Simulationen",
      es: "Downscaling WRF de simulaciones ECHAM5",
    },
    keyFactSubstrings: {
      en: "Mid-Pliocene ~400 ppm CO₂ analogue",
      de: "Mittelpliozän ~400 ppm CO₂-Analogon",
      es: "Análogo de ~400 ppm de CO₂ del Plioceno medio",
    },
    keywordSubstrings: {
      en: "Paleoclimate",
      de: "Paläoklima",
      es: "Paleoclima",
    },
  },
];

const localizePath = (basePath: string, locale: Locale): string => {
  if (locale === "en") {
    return basePath;
  }

  return basePath === "/" ? `/${locale}` : `/${locale}${basePath}`;
};

const htmlFilePathForRoute = (routePath: string): string => {
  if (routePath === "/") {
    return resolve(DIST_DIR, "index.html");
  }

  const trimmed = routePath.replace(/^\/+/, "");
  return resolve(DIST_DIR, trimmed, "index.html");
};

const parseRouteDocument = (routePath: string) => {
  const html = readFileSync(htmlFilePathForRoute(routePath), "utf8");
  const window = new Window({ url: `${SITE_ORIGIN}${routePath}` });
  window.document.write(html);
  return window.document;
};

const assertCleanHeadingHierarchy = (doc: Document, routePath: string) => {
  const headings = Array.from(doc.querySelectorAll("h1, h2, h3, h4, h5, h6"));
  const h1s = headings.filter((el) => el.tagName === "H1");

  expect(h1s.length, `Expected exactly one <h1> on ${routePath}`).toBe(1);
  expect(headings[0]?.tagName, `Expected first heading to be <h1> on ${routePath}`).toBe("H1");

  let previousLevel = 1;
  for (let index = 1; index < headings.length; index += 1) {
    const heading = headings[index]!;
    const level = Number(heading.tagName.slice(1));
    expect(
      level,
      `Heading level skipped on ${routePath}: ${headings[index - 1]?.tagName} -> ${heading.tagName}`,
    ).toBeLessThanOrEqual(previousLevel + 1);
    previousLevel = level;
  }

  const h1Text = h1s[0]?.textContent?.trim() ?? "";
  const firstH2 = headings.find((el) => el.tagName === "H2");
  if (firstH2) {
    expect(
      firstH2.textContent?.trim(),
      `Expected no duplicate adjacent H2 repeating H1 on ${routePath}`,
    ).not.toBe(h1Text);
  }
};

describe("prerendered Publication Summary pages", () => {
  it("renders full Publication Summary content (not the list) across all 15 localized routes", () => {
    for (const locale of LOCALES) {
      for (const pub of EXPECTED_PUBLICATIONS) {
        const routePath = localizePath(`/publications/${pub.slug}`, locale);
        const doc = parseRouteDocument(routePath);
        const mainText = doc.querySelector("main#main-content")?.textContent ?? "";

        expect(
          doc.querySelector("#publication-detail"),
          `Expected #publication-detail on ${routePath}`,
        ).not.toBeNull();
        expect(
          doc.querySelector("#publications"),
          `Did not expect #publications list section on ${routePath}`,
        ).toBeNull();

        expect(doc.querySelector("h1")?.textContent?.trim()).toBe(pub.title);
        expect(mainText).toContain(pub.authorsSubstring);
        expect(mainText).toContain(pub.outletByLocale[locale]);
        expect(mainText).toContain(pub.published.slice(0, 4));
        expect(doc.querySelector(`time[datetime="${pub.published}"]`)).not.toBeNull();
        expect(mainText).toContain(pub.oneLinerSubstrings[locale]);
        expect(mainText).toContain(pub.findingSubstrings[locale]);
        expect(mainText).toContain(pub.significanceSubstrings[locale]);
        expect(mainText).toContain(pub.methodsSubstrings[locale]);
        expect(mainText).toContain(pub.keyFactSubstrings[locale]);

        const sourceLink = doc.querySelector(`#publication-detail a[href="${pub.sourceUrl}"]`);
        expect(
          sourceLink,
          `Expected source/DOI link ${pub.sourceUrl} on ${routePath}`,
        ).not.toBeNull();
        expect(sourceLink?.getAttribute("rel")).toContain("noopener");
        expect(sourceLink?.getAttribute("rel")).toContain("noreferrer");

        if (pub.doi) {
          expect(mainText).toContain(pub.doi);
        }
      }
    }
  });

  it("maintains a single H1, unbroken heading hierarchy, and no duplicate adjacent title headings on /publications and /publications/:slug", () => {
    for (const locale of LOCALES) {
      const indexPath = localizePath("/publications", locale);
      const indexDoc = parseRouteDocument(indexPath);
      assertCleanHeadingHierarchy(indexDoc, indexPath);

      // Publications index should not render a redundant section-heading H2 right beneath the shell H1
      expect(
        indexDoc.querySelector("#publications .section-heading"),
        `Did not expect redundant .section-heading inside #publications on ${indexPath}`,
      ).toBeNull();

      // Each of the 5 publication cards should use H2 directly beneath the single page H1
      const cardHeadings = Array.from(
        indexDoc.querySelectorAll("#publications .publication-title"),
      );
      expect(cardHeadings.length).toBe(EXPECTED_PUBLICATIONS.length);
      for (const heading of cardHeadings) {
        expect(heading.tagName).toBe("H2");
      }

      for (const pub of EXPECTED_PUBLICATIONS) {
        const detailPath = localizePath(`/publications/${pub.slug}`, locale);
        const detailDoc = parseRouteDocument(detailPath);
        assertCleanHeadingHierarchy(detailDoc, detailPath);

        // Publication detail should expose its 4 summary subsections as H2 headings
        const detailH2s = Array.from(detailDoc.querySelectorAll("#publication-detail h2"));
        expect(detailH2s.length, `Expected 4 subsection H2 headings on ${detailPath}`).toBe(4);
      }
    }
  });

  it("emits valid ScholarlyArticle JSON-LD and paper-specific Open Graph / Twitter metadata on all 15 Publication Summary pages only", () => {
    const allDescriptions = new Set<string>();

    for (const locale of LOCALES) {
      const titlesInLocale = new Set<string>();

      for (const pub of EXPECTED_PUBLICATIONS) {
        const routePath = localizePath(`/publications/${pub.slug}`, locale);
        const expectedCanonical = `${SITE_ORIGIN}${routePath}`;
        const doc = parseRouteDocument(routePath);

        // Paper-specific title, description, OG article metadata, and Twitter card
        const title = doc.querySelector("title")?.textContent?.trim() ?? "";
        expect(title).toBe(`${pub.title} | Dr. Benjamin Schmidt`);
        titlesInLocale.add(title);

        const description =
          doc.querySelector('meta[name="description"]')?.getAttribute("content")?.trim() ?? "";
        expect(description).toContain(pub.oneLinerSubstrings[locale]);
        allDescriptions.add(description);

        expect(doc.querySelector('meta[property="og:type"]')?.getAttribute("content")).toBe(
          "article",
        );
        expect(doc.querySelector('meta[property="og:title"]')?.getAttribute("content")).toBe(title);
        expect(doc.querySelector('meta[property="og:description"]')?.getAttribute("content")).toBe(
          description,
        );
        expect(doc.querySelector('meta[property="og:url"]')?.getAttribute("content")).toBe(
          expectedCanonical,
        );
        expect(
          doc.querySelector('meta[property="article:published_time"]')?.getAttribute("content"),
        ).toBe(pub.published);
        expect(doc.querySelector('meta[property="article:author"]')?.getAttribute("content")).toBe(
          "Dr. Benjamin Schmidt",
        );
        const articleTags = Array.from(doc.querySelectorAll('meta[property="article:tag"]')).map(
          (el) => el.getAttribute("content") ?? "",
        );
        expect(articleTags).toContain(pub.keywordSubstrings[locale]);

        expect(doc.querySelector('meta[name="twitter:card"]')?.getAttribute("content")).toBe(
          "summary_large_image",
        );
        expect(doc.querySelector('meta[name="twitter:title"]')?.getAttribute("content")).toBe(
          title,
        );
        expect(doc.querySelector('meta[name="twitter:description"]')?.getAttribute("content")).toBe(
          description,
        );

        // Valid ScholarlyArticle JSON-LD block
        const ldScripts = Array.from(doc.querySelectorAll('script[type="application/ld+json"]'));
        const parsedBlocks = ldScripts.map((script) => {
          const raw = script.textContent?.trim() ?? "";
          expect(raw.length, `Expected non-empty JSON-LD script on ${routePath}`).toBeGreaterThan(
            2,
          );
          return JSON.parse(raw) as Record<string, unknown>;
        });

        const articleLd = parsedBlocks.find((block) => block["@type"] === "ScholarlyArticle");
        expect(articleLd, `Expected ScholarlyArticle JSON-LD on ${routePath}`).toBeDefined();

        expect(articleLd?.["@context"]).toBe("https://schema.org");
        expect(articleLd?.headline).toBe(pub.title);
        expect(articleLd?.datePublished).toBe(pub.published);
        expect(articleLd?.inLanguage).toBe(locale);
        expect(articleLd?.url).toBe(expectedCanonical);
        expect(articleLd?.mainEntityOfPage).toEqual({
          "@type": "WebPage",
          "@id": expectedCanonical,
        });
        expect(String(articleLd?.description ?? "")).toContain(pub.oneLinerSubstrings[locale]);
        expect(String(articleLd?.abstract ?? "").length).toBeGreaterThan(30);

        // Authors array with Canonical Identity + ORCID for Dr. Benjamin Schmidt
        const authors = articleLd?.author as Array<Record<string, unknown>> | undefined;
        expect(Array.isArray(authors), `Expected author array on ${routePath}`).toBe(true);
        expect(authors?.length, `Expected ${pub.authorCount} authors on ${routePath}`).toBe(
          pub.authorCount,
        );

        const canonicalAuthor = authors?.find((entry) => entry.name === "Dr. Benjamin Schmidt");
        expect(
          canonicalAuthor,
          `Expected Canonical Identity author Dr. Benjamin Schmidt on ${routePath}`,
        ).toBeDefined();
        expect(canonicalAuthor?.["@type"]).toBe("Person");
        expect(canonicalAuthor?.url).toBe(SITE_ORIGIN);
        expect(canonicalAuthor?.sameAs).toBe("https://orcid.org/0000-0002-9669-3360");
        expect(canonicalAuthor?.alternateName).toEqual(
          expect.arrayContaining(["Ben Schmidt", "Benjamin Rasmus Leander Schmidt"]),
        );
        expect(canonicalAuthor?.identifier).toEqual({
          "@type": "PropertyValue",
          propertyID: "ORCID",
          value: "0000-0002-9669-3360",
          url: "https://orcid.org/0000-0002-9669-3360",
        });

        // Periodical or University publisher + DOI or repository identifier
        if (pub.kind === "Journal") {
          expect(articleLd?.isPartOf).toEqual({
            "@type": "Periodical",
            name: pub.outletByLocale[locale],
          });
          expect(articleLd?.identifier).toEqual({
            "@type": "PropertyValue",
            propertyID: "DOI",
            value: pub.doi,
            url: pub.sourceUrl,
          });
          expect(articleLd?.sameAs).toBe(pub.sourceUrl);
        } else {
          expect(articleLd?.publisher).toEqual({
            "@type": "CollegeOrUniversity",
            name: pub.publisherNameByLocale?.[locale],
          });
          expect(articleLd?.identifier).toEqual({
            "@type": "PropertyValue",
            propertyID: "URL",
            value: pub.sourceUrl,
            url: pub.sourceUrl,
          });
          expect(articleLd?.sameAs).toBe(pub.sourceUrl);
        }

        // Localized keywords
        const keywords = articleLd?.keywords as string[] | undefined;
        expect(Array.isArray(keywords)).toBe(true);
        expect(keywords).toContain(pub.keywordSubstrings[locale]);
      }

      expect(titlesInLocale.size).toBe(EXPECTED_PUBLICATIONS.length);
    }

    // All 15 localized pages should have unique localized descriptions
    expect(allDescriptions.size).toBe(EXPECTED_PUBLICATIONS.length * LOCALES.length);

    // Non-publication routes must NOT emit ScholarlyArticle JSON-LD or article:* meta tags
    for (const nonArticlePath of ["/", "/publications", "/de/publications", "/es/publications"]) {
      const doc = parseRouteDocument(nonArticlePath);
      const ldBlocks = Array.from(doc.querySelectorAll('script[type="application/ld+json"]')).map(
        (script) => JSON.parse(script.textContent?.trim() ?? "{}") as Record<string, unknown>,
      );
      expect(
        ldBlocks.some((block) => block["@type"] === "ScholarlyArticle"),
        `Did not expect ScholarlyArticle JSON-LD on ${nonArticlePath}`,
      ).toBe(false);
      expect(doc.querySelector('meta[property="article:published_time"]')).toBeNull();
    }
  });
});
