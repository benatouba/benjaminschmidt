import { CANONICAL_NAME, PERSON_ID, SITE_ORIGIN } from "@/data/identity";
import { SUPPORTED_LOCALES } from "@/i18n";
import { OG_LOCALE_BY_LANG, buildAlternateLinks, buildCanonicalUrl } from "@/router/localize";
import { buildProfilePageJsonLd } from "@/seo/profileSchema";
import { buildScholarlyArticleJsonLd, serializeJsonLd } from "@/seo/scholarly-article";

import type { AppLocale, AppMessages } from "@/i18n";
import type { AlternateLink } from "@/router/localize";
import type { RouteKey } from "@/router/routes";
import type { SiteContent } from "@/types/site";

export const SITE_NAME = CANONICAL_NAME;
export const OG_IMAGE_URL = `${SITE_ORIGIN}/og-image.png`;
export const OG_IMAGE_WIDTH = "1200";
export const OG_IMAGE_HEIGHT = "630";
const PAGE_SCHEMA_SELECTOR = 'script[type="application/ld+json"][data-schema="page"]';
const SCHOLARLY_ARTICLE_SCRIPT_ID = "scholarly-article-jsonld";

const PROFILE_ROUTE_KEYS = new Set<RouteKey>(["home", "cv", "contact"]);
const COLLECTION_ROUTE_KEYS = new Set<RouteKey>(["publications", "projects"]);

const HOME_ROLE_BY_LOCALE: Record<AppLocale, string> = {
  en: "Atmospheric & Climate Scientist, BTU Cottbus-Senftenberg",
  de: "Atmosphären- & Klimawissenschaftler, BTU Cottbus-Senftenberg",
  es: "Científico Atmosférico y del Clima, BTU Cottbus-Senftenberg",
};

type PageMessageKey = Exclude<RouteKey, "home" | "publication-detail">;

export interface ResolveRouteHeadInput {
  routeKey: RouteKey;
  locale: AppLocale;
  basePath: string;
  content: SiteContent;
  messages: AppMessages;
  publicationSlug?: string;
}

export interface ArticleMeta {
  publishedTime: string;
  author: string;
  tags: string[];
}

export interface ResolvedHead {
  lang: AppLocale;
  title: string;
  description: string;
  canonical: string;
  alternates: AlternateLink[];
  ogType: "website" | "article";
  ogLocale: string;
  ogAlternateLocales: string[];
  siteName: string;
  ogImage: string;
  pageJsonLd?: Record<string, unknown>;
  article?: ArticleMeta;
  scholarlyArticleJsonLd?: Record<string, unknown>;
}

const escapeHtml = (value: string): string => {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
};

export const resolveRouteHead = (input: ResolveRouteHeadInput): ResolvedHead => {
  const { routeKey, locale, basePath, content, messages, publicationSlug } = input;
  const canonical = buildCanonicalUrl(basePath, locale);
  const alternates = buildAlternateLinks(basePath);
  const ogLocale = OG_LOCALE_BY_LANG[locale];
  const ogAlternateLocales = SUPPORTED_LOCALES.filter((l) => l !== locale).map(
    (l) => OG_LOCALE_BY_LANG[l],
  );

  let title = `${SITE_NAME} | ${HOME_ROLE_BY_LOCALE[locale]}`;
  let description = content.profile.summary;
  let ogType: "website" | "article" = "website";
  let article: ArticleMeta | undefined;
  let scholarlyArticleJsonLd: Record<string, unknown> | undefined;

  if (routeKey === "publication-detail") {
    ogType = "article";
    const summary = publicationSlug
      ? content.publicationSummaries.find((entry) => entry.slug === publicationSlug)
      : undefined;

    if (summary) {
      title = `${summary.title} | ${SITE_NAME}`;
      description = summary.oneLiner;
      article = {
        publishedTime: summary.published,
        author: SITE_NAME,
        tags: summary.tags,
      };
      scholarlyArticleJsonLd = buildScholarlyArticleJsonLd({
        summary,
        locale,
        canonicalUrl: canonical,
        orcidUrl: content.profile.orcid,
      });
    } else {
      title = `${messages.pages.publications.notFoundTitle} | ${SITE_NAME}`;
      description = messages.pages.publications.notFoundCopy;
    }
  } else if (routeKey !== "home") {
    const pageKey: PageMessageKey = routeKey;
    const pageMeta = messages.pages[pageKey];
    title = `${pageMeta.metaTitle} | ${SITE_NAME}`;
    description = pageMeta.copy;
  }

  let pageJsonLd: Record<string, unknown> | undefined;
  if (PROFILE_ROUTE_KEYS.has(routeKey)) {
    pageJsonLd = buildProfilePageJsonLd({
      locale,
      canonicalUrl: canonical,
      content,
    });
  } else if (routeKey === "publication-detail" && scholarlyArticleJsonLd) {
    pageJsonLd = undefined;
  } else if (COLLECTION_ROUTE_KEYS.has(routeKey)) {
    pageJsonLd = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": canonical,
      url: canonical,
      name: title,
      description,
      inLanguage: locale,
      about: { "@id": PERSON_ID },
      author: { "@id": PERSON_ID },
    };
  } else {
    pageJsonLd = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": canonical,
      url: canonical,
      name: title,
      description,
      inLanguage: locale,
      ...(routeKey === "consulting" ? { about: { "@id": PERSON_ID } } : {}),
    };
  }

  return {
    lang: locale,
    title,
    description,
    canonical,
    alternates,
    ogType,
    ogLocale,
    ogAlternateLocales,
    siteName: SITE_NAME,
    ogImage: OG_IMAGE_URL,
    ...(pageJsonLd ? { pageJsonLd } : {}),
    ...(article ? { article } : {}),
    ...(scholarlyArticleJsonLd ? { scholarlyArticleJsonLd } : {}),
  };
};

export const renderHeadTags = (head: ResolvedHead): string => {
  const tags: string[] = [
    `<title>${escapeHtml(head.title)}</title>`,
    `<meta name="description" content="${escapeHtml(head.description)}" />`,
    `<link rel="canonical" href="${escapeHtml(head.canonical)}" />`,
    ...head.alternates.map(
      (alt) =>
        `<link rel="alternate" hreflang="${escapeHtml(alt.hreflang)}" href="${escapeHtml(alt.href)}" />`,
    ),
    `<meta property="og:type" content="${escapeHtml(head.ogType)}" />`,
    `<meta property="og:title" content="${escapeHtml(head.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(head.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(head.canonical)}" />`,
    `<meta property="og:image" content="${escapeHtml(head.ogImage)}" />`,
    `<meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `<meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `<meta property="og:locale" content="${escapeHtml(head.ogLocale)}" />`,
    ...head.ogAlternateLocales.map(
      (altLocale) => `<meta property="og:locale:alternate" content="${escapeHtml(altLocale)}" />`,
    ),
    `<meta property="og:site_name" content="${escapeHtml(head.siteName)}" />`,
    ...(head.article
      ? [
          `<meta property="article:published_time" content="${escapeHtml(head.article.publishedTime)}" />`,
          `<meta property="article:author" content="${escapeHtml(head.article.author)}" />`,
          ...head.article.tags.map(
            (tag) => `<meta property="article:tag" content="${escapeHtml(tag)}" />`,
          ),
        ]
      : []),
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(head.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(head.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(head.ogImage)}" />`,
    ...(head.pageJsonLd
      ? [
          `<script type="application/ld+json" data-schema="page">${serializeJsonLd(head.pageJsonLd)}</script>`,
        ]
      : []),
    ...(head.scholarlyArticleJsonLd
      ? [
          `<script id="${SCHOLARLY_ARTICLE_SCRIPT_ID}" type="application/ld+json">${serializeJsonLd(head.scholarlyArticleJsonLd)}</script>`,
        ]
      : []),
  ];

  return tags.join("\n    ");
};

const upsertMetaTag = (attrName: "name" | "property", attrValue: string, content: string): void => {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attrName}="${attrValue}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

const upsertLinkTag = (selector: string, attrs: Record<string, string>): void => {
  let element = document.head.querySelector<HTMLLinkElement>(selector);
  if (!element) {
    element = document.createElement("link");
    document.head.appendChild(element);
  }
  for (const [key, value] of Object.entries(attrs)) {
    element.setAttribute(key, value);
  }
};

export const applyHeadToDocument = (head: ResolvedHead): void => {
  if (typeof document === "undefined") {
    return;
  }

  document.documentElement.setAttribute("lang", head.lang);
  document.title = head.title;

  upsertMetaTag("name", "description", head.description);
  upsertLinkTag('link[rel="canonical"]', { rel: "canonical", href: head.canonical });

  document.head
    .querySelectorAll('link[rel="alternate"][hreflang]')
    .forEach((node) => node.remove());
  for (const alt of head.alternates) {
    const link = document.createElement("link");
    link.setAttribute("rel", "alternate");
    link.setAttribute("hreflang", alt.hreflang);
    link.setAttribute("href", alt.href);
    document.head.appendChild(link);
  }

  upsertMetaTag("property", "og:type", head.ogType);
  upsertMetaTag("property", "og:title", head.title);
  upsertMetaTag("property", "og:description", head.description);
  upsertMetaTag("property", "og:url", head.canonical);
  upsertMetaTag("property", "og:image", head.ogImage);
  upsertMetaTag("property", "og:image:width", OG_IMAGE_WIDTH);
  upsertMetaTag("property", "og:image:height", OG_IMAGE_HEIGHT);
  upsertMetaTag("property", "og:locale", head.ogLocale);
  upsertMetaTag("property", "og:site_name", head.siteName);

  document.head
    .querySelectorAll('meta[property="og:locale:alternate"]')
    .forEach((node) => node.remove());
  for (const altLocale of head.ogAlternateLocales) {
    const meta = document.createElement("meta");
    meta.setAttribute("property", "og:locale:alternate");
    meta.setAttribute("content", altLocale);
    document.head.appendChild(meta);
  }

  document.head
    .querySelectorAll(
      'meta[property="article:published_time"], meta[property="article:author"], meta[property="article:tag"]',
    )
    .forEach((node) => node.remove());
  if (head.article) {
    upsertMetaTag("property", "article:published_time", head.article.publishedTime);
    upsertMetaTag("property", "article:author", head.article.author);
    for (const tag of head.article.tags) {
      const meta = document.createElement("meta");
      meta.setAttribute("property", "article:tag");
      meta.setAttribute("content", tag);
      document.head.appendChild(meta);
    }
  }

  upsertMetaTag("name", "twitter:card", "summary_large_image");
  upsertMetaTag("name", "twitter:title", head.title);
  upsertMetaTag("name", "twitter:description", head.description);
  upsertMetaTag("name", "twitter:image", head.ogImage);

  const existingPageScript = document.head.querySelector<HTMLScriptElement>(PAGE_SCHEMA_SELECTOR);
  if (head.pageJsonLd) {
    const script = existingPageScript ?? document.createElement("script");
    script.setAttribute("type", "application/ld+json");
    script.setAttribute("data-schema", "page");
    script.textContent = serializeJsonLd(head.pageJsonLd);
    if (!existingPageScript) {
      document.head.appendChild(script);
    }
  } else {
    existingPageScript?.remove();
  }

  const existingScholarlyScript = document.head.querySelector<HTMLScriptElement>(
    `script#${SCHOLARLY_ARTICLE_SCRIPT_ID}`,
  );
  if (head.scholarlyArticleJsonLd) {
    const script = existingScholarlyScript ?? document.createElement("script");
    script.id = SCHOLARLY_ARTICLE_SCRIPT_ID;
    script.type = "application/ld+json";
    script.textContent = serializeJsonLd(head.scholarlyArticleJsonLd);
    if (!existingScholarlyScript) {
      document.head.appendChild(script);
    }
  } else {
    existingScholarlyScript?.remove();
  }
};
