export const SITE_ORIGIN = "https://benrlschmidt.de";

export const CANONICAL_NAME = "Dr. Benjamin Schmidt";

export const ALTERNATE_NAMES = ["Ben Schmidt", "Benjamin Rasmus Leander Schmidt"] as const;

export const PERSON_ID = `${SITE_ORIGIN}/#person`;

export const PUBLIC_EMAIL = "benjamin.schmidt@b-tu.de";

export const EXTERNAL_PROFILES = {
  orcid: "https://orcid.org/0000-0002-9669-3360",
  googleScholar: "https://scholar.google.de/citations?hl=de&user=cRAeTxYAAAAJ",
  github: "https://github.com/benatouba",
  linkedin: "https://www.linkedin.com/in/dr-benjamin-schmidt/",
  btuChair: "https://www.b-tu.de/fg-meteorologie/",
  digitalGarden: "https://garden.benrlschmidt.de",
  alganize: "https://alganize.de",
} as const;

export const BTU_ORGANIZATION = {
  "@type": "CollegeOrUniversity",
  name: "Brandenburg University of Technology Cottbus-Senftenberg",
  alternateName: "BTU Cottbus-Senftenberg",
  url: EXTERNAL_PROFILES.btuChair,
} as const;
