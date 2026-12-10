import { SITE_ORIGIN } from "@/router/localize";

import type { AppLocale } from "@/i18n";
import type { PublicationInsight } from "@/types/site";

export const CANONICAL_AUTHOR_NAME = "Dr. Benjamin Schmidt";
export const CANONICAL_ALTERNATE_NAMES = [
  "Ben Schmidt",
  "Benjamin Rasmus Leander Schmidt",
] as const;

const AUTHOR_PAIR_RE = /[^,]+,\s*(?:\p{Lu}\.\s*)+/gu;
const CANONICAL_AUTHOR_MATCH_RE =
  /^(?:Schmidt,\s*B\.?|Dr\.\s+Benjamin\s+Schmidt|Benjamin\s+Schmidt)$/i;
const THESIS_PREFIX_RE = /^(?:Doctoral dissertation|Dissertation|Tesis doctoral),\s*/i;

const extractOrcidId = (orcidUrl: string): string => {
  const match = orcidUrl.match(/(\d{4}-\d{4}-\d{4}-\d{3}[\dX])/i);
  return match?.[1] ?? orcidUrl;
};

const buildCanonicalAuthorNode = (
  orcidUrl: string,
  citationAlias?: string,
): Record<string, unknown> => {
  const alternateNames: string[] = [...CANONICAL_ALTERNATE_NAMES];
  if (
    citationAlias &&
    !alternateNames.includes(citationAlias) &&
    citationAlias !== CANONICAL_AUTHOR_NAME
  ) {
    alternateNames.push(citationAlias);
  }

  return {
    "@type": "Person",
    "@id": `${SITE_ORIGIN}/#person`,
    name: CANONICAL_AUTHOR_NAME,
    alternateName: alternateNames,
    url: SITE_ORIGIN,
    sameAs: orcidUrl,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "ORCID",
      value: extractOrcidId(orcidUrl),
      url: orcidUrl,
    },
  };
};

const parseAuthorNames = (authorsText: string): string[] => {
  const matched = Array.from(authorsText.matchAll(AUTHOR_PAIR_RE), (match) =>
    match[0].trim(),
  ).filter(Boolean);
  if (matched.length > 0) {
    return matched;
  }

  return authorsText
    .split(/;\s*|\s+and\s+/i)
    .map((entry) => entry.trim())
    .filter(Boolean);
};

const buildAuthorNodes = (
  authorsText: string | undefined,
  orcidUrl: string,
): Array<Record<string, unknown>> => {
  if (!authorsText?.trim()) {
    return [buildCanonicalAuthorNode(orcidUrl)];
  }

  let matchedCanonical = false;
  const nodes = parseAuthorNames(authorsText).map((rawName) => {
    if (CANONICAL_AUTHOR_MATCH_RE.test(rawName)) {
      matchedCanonical = true;
      return buildCanonicalAuthorNode(orcidUrl, rawName);
    }

    return {
      "@type": "Person",
      name: rawName,
    };
  });

  if (!matchedCanonical) {
    nodes.unshift(buildCanonicalAuthorNode(orcidUrl));
  }

  return nodes;
};

const extractThesisInstitution = (outlet: string): string => {
  const stripped = outlet.replace(THESIS_PREFIX_RE, "").trim();
  return stripped || outlet;
};

export interface BuildScholarlyArticleInput {
  insight: PublicationInsight;
  locale: AppLocale;
  canonicalUrl: string;
  orcidUrl: string;
}

export const buildScholarlyArticleJsonLd = (
  input: BuildScholarlyArticleInput,
): Record<string, unknown> => {
  const { insight, locale, canonicalUrl, orcidUrl } = input;
  const doiUrl = insight.doi ? `https://doi.org/${insight.doi}` : undefined;

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    "@id": canonicalUrl,
    url: canonicalUrl,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
    inLanguage: locale,
    headline: insight.title,
    name: insight.title,
    description: insight.oneLiner,
    abstract: insight.summary,
    datePublished: insight.published,
    author: buildAuthorNodes(insight.authors, orcidUrl),
    keywords: insight.tags,
  };

  if (insight.kind === "Journal") {
    jsonLd.isPartOf = {
      "@type": "Periodical",
      name: insight.outlet,
    };
  } else if (insight.kind === "Thesis") {
    jsonLd.publisher = {
      "@type": "CollegeOrUniversity",
      name: extractThesisInstitution(insight.outlet),
    };
  } else {
    jsonLd.publisher = {
      "@type": "Organization",
      name: insight.outlet,
    };
  }

  if (insight.doi && doiUrl) {
    jsonLd.identifier = {
      "@type": "PropertyValue",
      propertyID: "DOI",
      value: insight.doi,
      url: doiUrl,
    };
    jsonLd.sameAs = doiUrl;
  } else if (insight.link) {
    jsonLd.identifier = {
      "@type": "PropertyValue",
      propertyID: "URL",
      value: insight.link,
      url: insight.link,
    };
    jsonLd.sameAs = insight.link;
  }

  return jsonLd;
};

export const serializeJsonLd = (payload: Record<string, unknown>): string => {
  return JSON.stringify(payload).replaceAll("<", "\\u003c");
};
