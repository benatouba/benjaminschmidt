import { ALTERNATE_NAMES, CANONICAL_NAME, PERSON_ID, SITE_ORIGIN } from "@/data/identity";

import type { AppLocale } from "@/i18n";
import type { PublicationSummary } from "@/types/site";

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
  const alternateNames: string[] = [...ALTERNATE_NAMES];
  if (
    citationAlias &&
    !alternateNames.includes(citationAlias) &&
    citationAlias !== CANONICAL_NAME
  ) {
    alternateNames.push(citationAlias);
  }

  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: CANONICAL_NAME,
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
  summary: PublicationSummary;
  locale: AppLocale;
  canonicalUrl: string;
  orcidUrl: string;
}

export const buildScholarlyArticleJsonLd = (
  input: BuildScholarlyArticleInput,
): Record<string, unknown> => {
  const { summary, locale, canonicalUrl, orcidUrl } = input;
  const doiUrl = summary.doi ? `https://doi.org/${summary.doi}` : undefined;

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
    headline: summary.title,
    name: summary.title,
    description: summary.oneLiner,
    abstract: summary.summary,
    datePublished: summary.published,
    author: buildAuthorNodes(summary.authors, orcidUrl),
    keywords: summary.tags,
  };

  if (summary.kind === "Journal") {
    jsonLd.isPartOf = {
      "@type": "Periodical",
      name: summary.outlet,
    };
  } else if (summary.kind === "Thesis") {
    jsonLd.publisher = {
      "@type": "CollegeOrUniversity",
      name: extractThesisInstitution(summary.outlet),
    };
  } else {
    jsonLd.publisher = {
      "@type": "Organization",
      name: summary.outlet,
    };
  }

  if (summary.doi && doiUrl) {
    jsonLd.identifier = {
      "@type": "PropertyValue",
      propertyID: "DOI",
      value: summary.doi,
      url: doiUrl,
    };
    jsonLd.sameAs = doiUrl;
  } else if (summary.link) {
    jsonLd.identifier = {
      "@type": "PropertyValue",
      propertyID: "URL",
      value: summary.link,
      url: summary.link,
    };
    jsonLd.sameAs = summary.link;
  }

  return jsonLd;
};

export const serializeJsonLd = (payload: Record<string, unknown>): string => {
  return JSON.stringify(payload).replaceAll("<", "\\u003c");
};
