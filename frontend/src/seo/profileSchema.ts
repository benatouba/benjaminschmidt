import profilePortraitAsset from "@/assets/cv-profile-pro-384.webp";
import {
  ALTERNATE_NAMES,
  BTU_ORGANIZATION,
  CANONICAL_NAME,
  EXTERNAL_PROFILES,
  PERSON_ID,
  PUBLIC_EMAIL,
  SITE_ORIGIN,
} from "@/data/identity";

import type { AppLocale } from "@/i18n";
import type { SiteContent } from "@/types/site";

const JOB_TITLE_BY_LOCALE: Record<AppLocale, string> = {
  en: "Postdoctoral Researcher in Atmospheric Processes",
  de: "Wissenschaftlicher Mitarbeiter (Postdoc), Atmosphärische Prozesse",
  es: "Investigador postdoctoral en Procesos Atmosféricos",
};

const toAbsoluteUrl = (assetPath: string): string => {
  if (/^https?:\/\//.test(assetPath)) {
    return assetPath;
  }

  return `${SITE_ORIGIN}${assetPath.startsWith("/") ? "" : "/"}${assetPath}`;
};

export interface ProfilePageSchemaInput {
  locale: AppLocale;
  canonicalUrl: string;
  content: SiteContent;
}

export const buildProfilePageJsonLd = (input: ProfilePageSchemaInput): Record<string, unknown> => {
  const { locale, canonicalUrl, content } = input;

  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: canonicalUrl,
    inLanguage: locale,
    mainEntity: {
      "@type": "Person",
      "@id": PERSON_ID,
      name: CANONICAL_NAME,
      givenName: "Benjamin",
      familyName: "Schmidt",
      honorificPrefix: "Dr. rer. nat.",
      alternateName: [...ALTERNATE_NAMES],
      jobTitle: JOB_TITLE_BY_LOCALE[locale],
      description: content.profile.summary,
      url: SITE_ORIGIN,
      image: toAbsoluteUrl(profilePortraitAsset),
      email: PUBLIC_EMAIL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Berlin",
        addressCountry: "DE",
      },
      affiliation: { ...BTU_ORGANIZATION },
      worksFor: [
        { ...BTU_ORGANIZATION },
        {
          "@type": "Organization",
          name: "Alganize GmbH",
          url: EXTERNAL_PROFILES.alganize,
        },
      ],
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Technische Universität Berlin",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Humboldt-Universität zu Berlin",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Christian-Albrechts-Universität zu Kiel",
        },
      ],
      knowsAbout: [
        "Regional Climate Modeling",
        "Atmospheric Processes",
        "Dynamical Downscaling",
        "WRF",
        "ICON",
        "MPAS",
        "COSMO-CLM",
        "PALM-4U",
        "Water Balance",
        "Climate Data Engineering",
        "Geospatial Data Systems",
        "Remote Sensing",
        "Scientific Software Engineering",
        "Full-Stack Web Development",
        "Python",
        "TypeScript",
        "High-Performance Computing",
        "Reproducible Computing",
        "Nix",
        "Applied Natural Language Processing",
        "AI-Assisted Software Engineering",
      ],
      knowsLanguage: ["en", "de", "es"],
      sameAs: [
        EXTERNAL_PROFILES.orcid,
        EXTERNAL_PROFILES.googleScholar,
        EXTERNAL_PROFILES.github,
        EXTERNAL_PROFILES.linkedin,
        EXTERNAL_PROFILES.btuChair,
      ],
    },
  };
};
