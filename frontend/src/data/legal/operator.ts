import { CANONICAL_NAME, PUBLIC_EMAIL, SITE_ORIGIN } from "@/data/identity";

import type { AppLocale } from "@/i18n";

export interface LegalOperatorInfo {
  name: string;
  street: string;
  postalCode: string;
  city: string;
  country: Record<AppLocale, string>;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  websiteDomain: string;
  websiteUrl: string;
  /** Optional Wirtschafts-Identifikationsnummer (W-IdNr.) per § 5 Abs. 1 Nr. 6 DDG */
  economicId?: string;
  /** Optional Umsatzsteuer-Identifikationsnummer (USt-IdNr.) per § 5 Abs. 1 Nr. 6 DDG */
  vatId?: string;
}

export const LEGAL_LAST_UPDATED = "2026-12-10";

export const legalOperator: LegalOperatorInfo = {
  name: CANONICAL_NAME,
  street: "Kaiserin-Augusta-Allee 43",
  postalCode: "10589",
  city: "Berlin",
  country: {
    en: "Germany",
    de: "Deutschland",
    es: "Alemania",
  },
  email: PUBLIC_EMAIL,
  phoneDisplay: "+49 30 79743197",
  phoneHref: "tel:+493079743197",
  websiteDomain: "benrlschmidt.de",
  websiteUrl: SITE_ORIGIN,
  economicId: "DE418112117-00001",
  vatId: undefined,
};

export const formatOperatorAddressLines = (locale: AppLocale): string[] => [
  legalOperator.name,
  legalOperator.street,
  `${legalOperator.postalCode} ${legalOperator.city}`,
  legalOperator.country[locale],
];
