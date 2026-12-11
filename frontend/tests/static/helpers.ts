import { readdirSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { Window } from "happy-dom";
import { expect } from "vitest";

export const FRONTEND_DIR = resolve(import.meta.dirname, "../..");
export const REPO_ROOT = resolve(FRONTEND_DIR, "..");
export const DIST_DIR = resolve(FRONTEND_DIR, "dist");
export const SITE_ORIGIN = "https://benrlschmidt.de";
export const PUBLIC_CONTACT_EMAIL = "benjamin.schmidt@b-tu.de";

export const LOCALES = ["en", "de", "es"] as const;
export type Locale = (typeof LOCALES)[number];

export const localizePath = (basePath: string, locale: Locale): string => {
  if (locale === "en") {
    return basePath;
  }

  return basePath === "/" ? `/${locale}` : `/${locale}${basePath}`;
};

export const canonicalUrlForRoute = (routePath: string): string => {
  const canonicalPath = routePath === "/" ? "/" : `${routePath.replace(/\/+$/, "")}/`;
  return `${SITE_ORIGIN}${canonicalPath}`;
};

export const htmlFilePathForRoute = (routePath: string): string => {
  if (routePath === "/") {
    return resolve(DIST_DIR, "index.html");
  }

  return resolve(DIST_DIR, routePath.replace(/^\/+/, ""), "index.html");
};

export const parseHtml = (html: string, url = SITE_ORIGIN) => {
  const window = new Window({ url });
  window.document.write(html);
  return window.document;
};

export const parseRouteDocument = (routePath: string) => {
  const html = readFileSync(htmlFilePathForRoute(routePath), "utf8");
  return parseHtml(html, `${SITE_ORIGIN}${routePath}`);
};

export const collectFilesWithExtension = (dir: string, ext: string): string[] => {
  const results: string[] = [];

  for (const entry of readdirSync(dir)) {
    const fullPath = resolve(dir, entry);
    const stats = statSync(fullPath);
    if (stats.isDirectory()) {
      results.push(...collectFilesWithExtension(fullPath, ext));
    } else if (fullPath.endsWith(ext)) {
      results.push(fullPath);
    }
  }

  return results;
};

export const assertCleanHeadingHierarchy = (
  doc: ReturnType<typeof parseHtml>,
  label: string,
): void => {
  const headings = Array.from(
    doc.querySelectorAll("main h1, main h2, main h3, main h4, main h5, main h6"),
  );
  const h1s = headings.filter((el) => el.tagName === "H1");

  expect(h1s.length, `Expected exactly one <h1> on ${label}`).toBe(1);
  expect(headings[0]?.tagName, `Expected first heading in <main> to be <h1> on ${label}`).toBe(
    "H1",
  );

  let previousLevel = 1;
  for (let index = 1; index < headings.length; index += 1) {
    const heading = headings[index]!;
    const level = Number(heading.tagName.slice(1));
    expect(
      level,
      `Skipped heading level on ${label}: h${previousLevel} -> h${level} ("${heading.textContent?.trim()}")`,
    ).toBeLessThanOrEqual(previousLevel + 1);
    previousLevel = level;
  }

  const h1Text = h1s[0]?.textContent?.trim() ?? "";
  const firstH2 = headings.find((el) => el.tagName === "H2");
  if (firstH2) {
    expect(
      firstH2.textContent?.trim(),
      `Expected no duplicate adjacent H2 repeating H1 on ${label}`,
    ).not.toBe(h1Text);
  }
};

export const extractJsonLdBlocks = (
  doc: ReturnType<typeof parseHtml>,
): Array<Record<string, unknown>> => {
  return Array.from(doc.querySelectorAll('script[type="application/ld+json"]')).map((script) => {
    const raw = script.textContent?.trim() ?? "";
    expect(raw.length, "Expected non-empty JSON-LD script").toBeGreaterThan(2);
    return JSON.parse(raw) as Record<string, unknown>;
  });
};
