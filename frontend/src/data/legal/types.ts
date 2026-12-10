export interface LegalExternalLink {
  label: string;
  href: string;
}

export interface LegalDefinitionItem {
  term: string;
  value: string;
  href?: string;
}

export interface LegalSection {
  id: string;
  heading: string;
  addressLines?: string[];
  paragraphs?: string[];
  items?: string[];
  definitions?: LegalDefinitionItem[];
  links?: LegalExternalLink[];
}

export interface LegalDocument {
  lastUpdated: string;
  authoritativeNotice?: {
    text: string;
    switchLabel: string;
  };
  sections: LegalSection[];
}

export type LegalPageKey = "impressum" | "privacy" | "terms";

export type LegalDocumentsByPage = Record<LegalPageKey, LegalDocument>;
