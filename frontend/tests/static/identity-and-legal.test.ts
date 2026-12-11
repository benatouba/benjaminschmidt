import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

import {
  DIST_DIR,
  LOCALES,
  PUBLIC_CONTACT_EMAIL,
  SITE_ORIGIN,
  canonicalUrlForRoute,
  collectFilesWithExtension,
  extractJsonLdBlocks,
  htmlFilePathForRoute,
  localizePath,
  parseHtml,
} from "./helpers";
import type { Locale } from "./helpers";

const FORBIDDEN_EMAILS = ["benjaminschmidt88@gmail.com", "b.schmidt@alganize.de"] as const;

describe("public contact, canonical identity, BTU PostDoc, and legal compliance", () => {
  it("purges private Gmail and Alganize email from all built HTML and JS assets and uses benjamin.schmidt@b-tu.de everywhere", () => {
    const builtFiles = [
      ...collectFilesWithExtension(DIST_DIR, ".html"),
      ...collectFilesWithExtension(resolve(DIST_DIR, "assets"), ".js"),
    ];

    expect(builtFiles.length).toBeGreaterThan(0);

    for (const filePath of builtFiles) {
      const contents = readFileSync(filePath, "utf8");
      for (const forbiddenEmail of FORBIDDEN_EMAILS) {
        expect(
          contents,
          `Found forbidden email ${forbiddenEmail} in built artifact ${filePath}`,
        ).not.toContain(forbiddenEmail);
      }
    }

    const contactRoutes = ["/", "/cv", "/contact", "/impressum", "/privacy"] as const;
    for (const locale of LOCALES) {
      for (const basePath of contactRoutes) {
        const routePath = localizePath(basePath, locale);
        const doc = parseHtml(readFileSync(htmlFilePathForRoute(routePath), "utf8"));
        const mailtoLink = doc.querySelector(`a[href="mailto:${PUBLIC_CONTACT_EMAIL}"]`);

        expect(
          mailtoLink,
          `Expected mailto:${PUBLIC_CONTACT_EMAIL} link on ${routePath}`,
        ).not.toBeNull();
      }
    }
  });

  it("lists BTU Cottbus-Senftenberg PostDoc as the lead active appointment and end-dates FU/TU Berlin lecturing at 12/2025 across EN, DE, and ES", () => {
    const expectations: Record<
      Locale,
      {
        btuPeriod: string;
        btuRole: string;
        btuChair: string;
        lecturerTitle: string;
        alganizePeriod: string;
        consultantPeriod: string;
        baseLocation: string;
      }
    > = {
      en: {
        btuPeriod: "10/2026 – present",
        btuRole: "Postdoctoral Researcher",
        btuChair: "Chair of Atmospheric Processes",
        lecturerTitle: "Lecturer",
        alganizePeriod: "02/2024 – present",
        consultantPeriod: "2019 – present",
        baseLocation: "Berlin, Germany",
      },
      de: {
        btuPeriod: "10/2026 – heute",
        btuRole: "Wissenschaftlicher Mitarbeiter (Postdoc)",
        btuChair: "Fachgebiet Atmosphärische Prozesse",
        lecturerTitle: "Lehrbeauftragter",
        alganizePeriod: "02/2024 – heute",
        consultantPeriod: "2019 – heute",
        baseLocation: "Berlin, Deutschland",
      },
      es: {
        btuPeriod: "10/2026 – actualidad",
        btuRole: "Investigador postdoctoral",
        btuChair: "Cátedra de Procesos Atmosféricos",
        lecturerTitle: "Docente",
        alganizePeriod: "02/2024 – actualidad",
        consultantPeriod: "2019 – actualidad",
        baseLocation: "Berlín, Alemania",
      },
    };

    for (const locale of LOCALES) {
      const expected = expectations[locale];
      const cvPath = localizePath("/cv", locale);
      const cvDoc = parseHtml(readFileSync(htmlFilePathForRoute(cvPath), "utf8"));

      // Base location stays Berlin, Germany (localized)
      expect(cvDoc.body.textContent).toContain(expected.baseLocation);

      const appointments = Array.from(cvDoc.querySelectorAll(".appointment-item"));
      expect(appointments.length, `Expected appointments on ${cvPath}`).toBeGreaterThanOrEqual(7);

      // Lead active appointment must be BTU Cottbus-Senftenberg PostDoc linking to fg-meteorologie
      const lead = appointments[0];
      expect(lead?.textContent).toContain(expected.btuPeriod);
      expect(lead?.textContent).toContain(expected.btuRole);
      expect(lead?.textContent).toContain(expected.btuChair);
      expect(lead?.textContent).toContain("Cottbus-Senftenberg");

      const btuLink = lead?.querySelector('a[href="https://www.b-tu.de/fg-meteorologie/"]');
      expect(btuLink, `Expected BTU Chair link in lead appointment on ${cvPath}`).not.toBeNull();
      expect(btuLink?.getAttribute("rel")).toContain("noopener");
      expect(btuLink?.getAttribute("rel")).toContain("noreferrer");

      // FU/TU Berlin lecturing must be end-dated at 12/2025
      const lecturerItem = appointments.find((item) =>
        item.textContent?.includes(expected.lecturerTitle),
      );
      expect(lecturerItem, `Expected lecturer appointment on ${cvPath}`).toBeDefined();
      expect(lecturerItem?.textContent).toContain("10/2019 – 12/2025");
      expect(lecturerItem?.textContent).not.toMatch(
        /10\/2019\s*[–-]\s*(present|heute|actualidad)/i,
      );

      // Alganize CSO and Independent Scientific Consultant remain active
      const allAppointmentsText = appointments.map((el) => el.textContent ?? "").join("\n");
      expect(allAppointmentsText).toContain(expected.alganizePeriod);
      expect(allAppointmentsText).toContain("Alganize GmbH");
      expect(allAppointmentsText).toContain(expected.consultantPeriod);
    }
  });

  it("emits valid ProfilePage / Person JSON-LD with Canonical Identity, alternateName, BTU worksFor, TU Berlin alumniOf, portrait image, and sameAs links", () => {
    const routesToCheck = [
      "/",
      "/de",
      "/es",
      "/cv",
      "/de/cv",
      "/es/cv",
      "/contact",
      "/de/contact",
      "/es/contact",
    ] as const;

    for (const routePath of routesToCheck) {
      const expectedLocale: Locale = routePath.startsWith("/de")
        ? "de"
        : routePath.startsWith("/es")
          ? "es"
          : "en";
      const doc = parseHtml(readFileSync(htmlFilePathForRoute(routePath), "utf8"));
      const parsedBlocks = extractJsonLdBlocks(doc);
      expect(parsedBlocks.length, `Expected JSON-LD script on ${routePath}`).toBeGreaterThan(0);

      const profilePage = parsedBlocks.find((block) => block["@type"] === "ProfilePage");
      expect(profilePage, `Expected ProfilePage JSON-LD on ${routePath}`).toBeDefined();
      expect(profilePage?.["@context"]).toBe("https://schema.org");
      expect(profilePage?.inLanguage).toBe(expectedLocale);

      const person = profilePage?.mainEntity as Record<string, unknown> | undefined;
      expect(person?.["@type"]).toBe("Person");
      expect(person?.name).toBe("Dr. Benjamin Schmidt");
      expect(person?.email).toBe(PUBLIC_CONTACT_EMAIL);

      const alternateNames = person?.alternateName as string[] | undefined;
      expect(alternateNames).toContain("Ben Schmidt");
      expect(alternateNames).toContain("Benjamin Rasmus Leander Schmidt");

      // Portrait image must be an absolute URL on benrlschmidt.de and exist in dist/
      const imageUrl = person?.image as string | undefined;
      expect(imageUrl).toBeTruthy();
      expect(imageUrl?.startsWith(`${SITE_ORIGIN}/`)).toBe(true);
      expect(imageUrl).toContain("cv-profile-pro");
      const assetRelPath = imageUrl!.slice(`${SITE_ORIGIN}/`.length);
      expect(
        existsSync(resolve(DIST_DIR, assetRelPath)),
        `Expected portrait image asset ${assetRelPath} to exist in dist/`,
      ).toBe(true);

      // worksFor must contain BTU Cottbus-Senftenberg and Alganize GmbH, without TU/FU Berlin
      const worksFor = (person?.worksFor as Array<Record<string, unknown>> | undefined) ?? [];
      const worksForNames = worksFor.map((org) => String(org.name ?? ""));
      expect(worksForNames).toContain("Brandenburg University of Technology Cottbus-Senftenberg");
      expect(worksForNames).toContain("Alganize GmbH");
      expect(worksForNames.join(" ")).not.toContain("Technische Universität Berlin");
      expect(worksForNames.join(" ")).not.toContain("Freie Universität Berlin");

      const btuOrg = worksFor.find(
        (org) => org.name === "Brandenburg University of Technology Cottbus-Senftenberg",
      );
      expect(btuOrg?.url).toBe("https://www.b-tu.de/fg-meteorologie/");

      // alumniOf must include TU Berlin (plus HU Berlin and CAU Kiel)
      const alumniOf = (person?.alumniOf as Array<Record<string, unknown>> | undefined) ?? [];
      const alumniNames = alumniOf.map((org) => String(org.name ?? ""));
      expect(alumniNames).toContain("Technische Universität Berlin");
      expect(alumniNames).toContain("Humboldt-Universität zu Berlin");
      expect(alumniNames).toContain("Christian-Albrechts-Universität zu Kiel");

      // sameAs must include ORCID, Google Scholar, GitHub, LinkedIn, and BTU Chair
      const sameAs = (person?.sameAs as string[] | undefined) ?? [];
      expect(sameAs).toContain("https://orcid.org/0000-0002-9669-3360");
      expect(sameAs).toContain("https://scholar.google.de/citations?hl=de&user=cRAeTxYAAAAJ");
      expect(sameAs).toContain("https://github.com/benatouba");
      expect(sameAs).toContain("https://www.linkedin.com/in/dr-benjamin-schmidt/");
      expect(sameAs).toContain("https://www.b-tu.de/fg-meteorologie/");
    }
  });

  it("emits route-appropriate JSON-LD (CollectionPage, WebPage, ScholarlyArticle) without ProfilePage on non-profile routes", () => {
    const personId = `${SITE_ORIGIN}/#person`;

    for (const locale of LOCALES) {
      // Collection routes emit CollectionPage referencing #person and no ProfilePage
      for (const basePath of ["/publications", "/projects"] as const) {
        const routePath = localizePath(basePath, locale);
        const doc = parseHtml(readFileSync(htmlFilePathForRoute(routePath), "utf8"));
        const blocks = extractJsonLdBlocks(doc);

        expect(blocks.length, `Expected single JSON-LD block on ${routePath}`).toBe(1);
        expect(blocks.some((block) => block["@type"] === "ProfilePage")).toBe(false);
        expect(blocks[0]?.["@type"]).toBe("CollectionPage");
        expect(blocks[0]?.url).toBe(canonicalUrlForRoute(routePath));
        expect(blocks[0]?.inLanguage).toBe(locale);
        expect(blocks[0]?.about).toEqual({ "@id": personId });
      }

      // Consulting emits WebPage referencing #person and no ProfilePage
      const consultingPath = localizePath("/consulting", locale);
      const consultingDoc = parseHtml(readFileSync(htmlFilePathForRoute(consultingPath), "utf8"));
      const consultingBlocks = extractJsonLdBlocks(consultingDoc);
      expect(consultingBlocks.length, `Expected single JSON-LD block on ${consultingPath}`).toBe(1);
      expect(consultingBlocks.some((block) => block["@type"] === "ProfilePage")).toBe(false);
      expect(consultingBlocks[0]?.["@type"]).toBe("WebPage");
      expect(consultingBlocks[0]?.about).toEqual({ "@id": personId });

      // Legal routes emit WebPage and never ProfilePage
      for (const basePath of ["/impressum", "/privacy", "/terms"] as const) {
        const routePath = localizePath(basePath, locale);
        const doc = parseHtml(readFileSync(htmlFilePathForRoute(routePath), "utf8"));
        const blocks = extractJsonLdBlocks(doc);

        expect(blocks.length, `Expected single JSON-LD block on ${routePath}`).toBe(1);
        expect(blocks.some((block) => block["@type"] === "ProfilePage")).toBe(false);
        expect(blocks[0]?.["@type"]).toBe("WebPage");
        expect(blocks[0]?.url).toBe(canonicalUrlForRoute(routePath));
        expect(blocks[0]?.inLanguage).toBe(locale);
      }

      // Publication Summary routes emit ScholarlyArticle ONLY (never ProfilePage)
      const pubPath = localizePath("/publications/galapagos-downscaling", locale);
      const pubDoc = parseHtml(readFileSync(htmlFilePathForRoute(pubPath), "utf8"));
      const pubBlocks = extractJsonLdBlocks(pubDoc);
      expect(pubBlocks.length, `Expected ScholarlyArticle-only JSON-LD on ${pubPath}`).toBe(1);
      expect(pubBlocks[0]?.["@type"]).toBe("ScholarlyArticle");
      expect(pubBlocks.some((block) => block["@type"] === "ProfilePage")).toBe(false);
    }
  });

  it("clarifies in trilingual Impressum pages that benrlschmidt.de is personally operated and independent of both BTU Cottbus-Senftenberg and Alganize GmbH", () => {
    const impressumChecks: Record<Locale, { personalPhrase: RegExp; btuMention: RegExp }> = {
      en: {
        personalPhrase: /operated personally by Dr\. Benjamin Schmidt/i,
        btuMention: /BTU Cottbus-Senftenberg/i,
      },
      de: {
        personalPhrase: /privat von Dr\. Benjamin Schmidt betrieben/i,
        btuMention: /BTU Cottbus-Senftenberg/i,
      },
      es: {
        personalPhrase: /operado a título personal por Dr\. Benjamin Schmidt/i,
        btuMention: /BTU Cottbus-Senftenberg/i,
      },
    };

    for (const locale of LOCALES) {
      const impressumPath = localizePath("/impressum", locale);
      const doc = parseHtml(readFileSync(htmlFilePathForRoute(impressumPath), "utf8"));
      const providerSection = doc.querySelector("#provider");

      expect(providerSection, `Expected #provider section on ${impressumPath}`).not.toBeNull();
      const text = providerSection?.textContent ?? "";

      expect(text).toContain("benrlschmidt.de");
      expect(text).toMatch(impressumChecks[locale].personalPhrase);
      expect(text).toMatch(impressumChecks[locale].btuMention);
      expect(text).toContain("Alganize GmbH");
    }
  });

  it("fixes the Spanish grammar error ('una análisis' -> 'un análisis') across all built Spanish pages", () => {
    const spanishHtmlFiles = collectFilesWithExtension(resolve(DIST_DIR, "es"), ".html");
    const builtJsFiles = collectFilesWithExtension(resolve(DIST_DIR, "assets"), ".js");
    expect(spanishHtmlFiles.length).toBeGreaterThan(0);

    for (const filePath of [...spanishHtmlFiles, ...builtJsFiles]) {
      const contents = readFileSync(filePath, "utf8");
      expect(contents, `Found 'una análisis' grammar error in ${filePath}`).not.toContain(
        "una análisis",
      );
    }

    const garDetailPath = localizePath("/publications/gar-trend-analysis", "es");
    const garDetailHtml = readFileSync(htmlFilePathForRoute(garDetailPath), "utf8");
    expect(garDetailHtml, `Expected corrected 'un análisis' on ${garDetailPath}`).toContain(
      "un análisis",
    );
  });
});
