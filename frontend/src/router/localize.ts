import { SITE_ORIGIN } from "@/data/identity";
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, isAppLocale } from "@/i18n";

import type { AppLocale } from "@/i18n";

export { SITE_ORIGIN };

export const OG_LOCALE_BY_LANG: Record<AppLocale, string> = {
  en: "en_US",
  de: "de_DE",
  es: "es_ES",
};

export const normalizePath = (path: string): string => {
  const withoutHashOrQuery = path.split(/[?#]/, 1)[0] ?? "/";
  const withLeadingSlash = withoutHashOrQuery.startsWith("/")
    ? withoutHashOrQuery
    : `/${withoutHashOrQuery}`;

  if (withLeadingSlash === "/") {
    return "/";
  }

  return withLeadingSlash.replace(/\/+$/, "") || "/";
};

export const extractLocaleFromPath = (path: string): { locale: AppLocale; basePath: string } => {
  const normalized = normalizePath(path);
  const segments = normalized.split("/").filter(Boolean);
  const firstSegment = segments[0];

  if (firstSegment && firstSegment !== DEFAULT_LOCALE && isAppLocale(firstSegment)) {
    const remainder = segments.slice(1).join("/");
    return {
      locale: firstSegment,
      basePath: remainder ? `/${remainder}` : "/",
    };
  }

  return {
    locale: DEFAULT_LOCALE,
    basePath: normalized,
  };
};

export const localizePath = (basePath: string, locale: AppLocale): string => {
  const normalizedBase = extractLocaleFromPath(basePath).basePath;

  if (locale === DEFAULT_LOCALE) {
    return normalizedBase;
  }

  return normalizedBase === "/" ? `/${locale}` : `/${locale}${normalizedBase}`;
};

export const switchLocalePath = (currentPath: string, targetLocale: AppLocale): string => {
  const { basePath } = extractLocaleFromPath(currentPath);
  return localizePath(basePath, targetLocale);
};

export const buildCanonicalUrl = (basePath: string, locale: AppLocale): string => {
  const localized = localizePath(basePath, locale);
  const canonicalPath = localized === "/" ? "/" : `${localized}/`;
  return `${SITE_ORIGIN}${canonicalPath}`;
};

export interface AlternateLink {
  hreflang: AppLocale | "x-default";
  href: string;
}

export const buildAlternateLinks = (basePath: string): AlternateLink[] => {
  const links: AlternateLink[] = SUPPORTED_LOCALES.map((locale) => ({
    hreflang: locale,
    href: buildCanonicalUrl(basePath, locale),
  }));

  links.push({
    hreflang: "x-default",
    href: buildCanonicalUrl(basePath, DEFAULT_LOCALE),
  });

  return links;
};
