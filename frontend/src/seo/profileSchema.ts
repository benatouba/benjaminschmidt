import profilePortraitAsset from "@/assets/cv-profile-pro-384.webp";
import { SITE_ORIGIN } from "@/router/localize";

import type { AppLocale } from "@/i18n";
import type { SiteContent } from "@/types/site";

export const CANONICAL_PERSON_ID = `${SITE_ORIGIN}/#person`;
export const CANONICAL_IDENTITY_NAME = "Dr. Benjamin Schmidt";
export const PUBLIC_CONTACT_EMAIL = "benjamin.schmidt@b-tu.de";
export const BTU_CHAIR_URL = "https://www.b-tu.de/fg-meteorologie/";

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
      "@id": CANONICAL_PERSON_ID,
      name: CANONICAL_IDENTITY_NAME,
      givenName: "Benjamin",
      familyName: "Schmidt",
      honorificPrefix: "Dr. rer. nat.",
      alternateName: ["Ben Schmidt", "Benjamin Rasmus Leander Schmidt"],
      jobTitle: JOB_TITLE_BY_LOCALE[locale],
      description: content.profile.summary,
      url: SITE_ORIGIN,
      image: toAbsoluteUrl(profilePortraitAsset),
      email: PUBLIC_CONTACT_EMAIL,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Berlin",
        addressCountry: "DE",
      },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Brandenburg University of Technology Cottbus-Senftenberg",
        alternateName: "BTU Cottbus-Senftenberg",
        url: BTU_CHAIR_URL,
      },
      worksFor: [
        {
          "@type": "CollegeOrUniversity",
          name: "Brandenburg University of Technology Cottbus-Senftenberg",
          alternateName: "BTU Cottbus-Senftenberg",
          url: BTU_CHAIR_URL,
        },
        {
          "@type": "Organization",
          name: "Alganize GmbH",
          url: "https://alganize.de",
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
        "COSMO-CLM",
        "Water Balance",
        "Climate Data Engineering",
        "Remote Sensing",
        "Scientific Software Engineering",
        "High-Performance Computing",
      ],
      knowsLanguage: ["en", "de", "es"],
      sameAs: [
        "https://orcid.org/0000-0002-9669-3360",
        "https://scholar.google.de/citations?hl=de&user=cRAeTxYAAAAJ",
        "https://github.com/benatouba",
        "https://www.linkedin.com/in/dr-benjamin-schmidt/",
        BTU_CHAIR_URL,
      ],
    },
  };
};

export const serializeJsonLd = (data: Record<string, unknown>): string => {
  return JSON.stringify(data).replaceAll("<", "\\u003c");
};
