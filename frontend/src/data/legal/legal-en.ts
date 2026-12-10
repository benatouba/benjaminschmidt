import { formatOperatorAddressLines, legalOperator } from "./operator";
import type { LegalDefinitionItem, LegalDocumentsByPage, LegalSection } from "./types";

const authoritativeNotice = {
  text: "This English version is provided for convenience. Under German law, the German version is legally authoritative in the event of any discrepancy.",
  switchLabel: "View German version",
};

const taxIdDefinitions: LegalDefinitionItem[] = [
  ...(legalOperator.economicId
    ? [
        {
          term: "Economic Identification Number (Wirtschafts-Identifikationsnummer, § 139c AO)",
          value: legalOperator.economicId,
        },
      ]
    : []),
  ...(legalOperator.vatId
    ? [{ term: "VAT Identification Number (USt-IdNr.)", value: legalOperator.vatId }]
    : []),
];

const taxIdSections: LegalSection[] =
  taxIdDefinitions.length > 0
    ? [
        {
          id: "tax-ids",
          heading: "Identification Numbers Pursuant to § 5 (1) No. 6 DDG",
          definitions: taxIdDefinitions,
        },
      ]
    : [];

export const legalDocuments: LegalDocumentsByPage = {
  impressum: {
    lastUpdated: "Last updated: December 10, 2026",
    authoritativeNotice,
    sections: [
      {
        id: "provider",
        heading: "Information Pursuant to § 5 DDG (German Digital Services Act)",
        addressLines: formatOperatorAddressLines("en"),
        paragraphs: [
          `This website (${legalOperator.websiteDomain}) is a personal academic and professional profile and curriculum vitae operated personally by ${legalOperator.name}. It is neither an official website of Brandenburg University of Technology Cottbus-Senftenberg (BTU Cottbus-Senftenberg) nor of Alganize GmbH, and is not operated by either organization.`,
        ],
      },
      {
        id: "contact",
        heading: "Contact",
        definitions: [
          {
            term: "Phone",
            value: legalOperator.phoneDisplay,
            href: legalOperator.phoneHref,
          },
          {
            term: "Email",
            value: legalOperator.email,
            href: `mailto:${legalOperator.email}`,
          },
        ],
      },
      ...taxIdSections,
      {
        id: "editorial-responsibility",
        heading: "Person Responsible for Editorial Content (§ 18 (2) MStV)",
        addressLines: formatOperatorAddressLines("en"),
      },
      {
        id: "academic-title",
        heading: "Academic Title",
        paragraphs: [
          "Doctor of Natural Sciences (Dr. rer. nat.), awarded by Technische Universität Berlin, Federal Republic of Germany.",
        ],
      },
      {
        id: "dispute-resolution",
        heading: "Consumer Dispute Resolution (§ 36 VSBG)",
        paragraphs: [
          "I am neither willing nor obliged to participate in dispute resolution proceedings before a consumer arbitration board.",
        ],
      },
      {
        id: "liability",
        heading: "Liability for Content and External Links",
        paragraphs: [
          "As a service provider, I am responsible for my own content on these pages under general German law pursuant to § 7 (1) DDG. However, I am not obliged to monitor transmitted or stored third-party information or to investigate circumstances indicating unlawful activity. Obligations to remove or block the use of information under general laws remain unaffected.",
          "This website contains links to external third-party websites over whose content I have no control. The respective provider or operator is always responsible for the content of linked pages. Linked pages were checked for possible legal violations at the time of linking, and no unlawful content was discernible at that time. Upon becoming aware of any legal infringement, such links will be removed promptly.",
        ],
      },
      {
        id: "copyright",
        heading: "Copyright",
        paragraphs: [
          "The content and works created by the site operator on these pages are subject to German copyright law. Reproduction, editing, distribution, or any form of exploitation beyond the limits of copyright law requires prior written consent. Where content on this site was not created by the operator, or where peer-reviewed publications and open-source projects are referenced, the copyrights and respective license terms of third parties are respected.",
        ],
      },
    ],
  },

  privacy: {
    lastUpdated: "Last updated: December 10, 2026",
    authoritativeNotice,
    sections: [
      {
        id: "controller",
        heading: "1. Controller",
        paragraphs: [
          "The controller responsible for data processing on this website within the meaning of the EU General Data Protection Regulation (GDPR / DSGVO) is:",
        ],
        addressLines: formatOperatorAddressLines("en"),
        definitions: [
          {
            term: "Email",
            value: legalOperator.email,
            href: `mailto:${legalOperator.email}`,
          },
          {
            term: "Phone",
            value: legalOperator.phoneDisplay,
            href: legalOperator.phoneHref,
          },
        ],
      },
      {
        id: "overview",
        heading: "2. Overview of Data Processing",
        paragraphs: [
          `This website (${legalOperator.websiteDomain}) is a purely informational personal portfolio presenting my academic background, climate research, publications, projects, and contact details.`,
          "This website does not provide user accounts, does not operate contact forms, sets no cookies, and uses no web analytics, advertising, or tracking services (specifically no Netlify Web Analytics, no Cloudflare, no Google Analytics, and no embedded social-media widgets). All connections are encrypted via HTTPS (TLS).",
        ],
      },
      {
        id: "hosting",
        heading: "3. Hosting and Server Log Files (Netlify)",
        paragraphs: [
          "This website is hosted exclusively by Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, USA.",
          "When you access this website, Netlify automatically collects and stores standard technical information in server log files transmitted by your browser:",
        ],
        items: [
          "IP address of the requesting device",
          "Date and time of access",
          "Requested page or file and HTTP status code",
          "Amount of data transferred",
          "Referrer URL (if transmitted by your browser)",
          "Browser type, browser version, and operating system",
        ],
        definitions: [
          {
            term: "Purpose",
            value:
              "Reliable technical delivery of the website, stability, system security, and prevention of abuse.",
          },
          {
            term: "Legal basis",
            value:
              "Art. 6 (1) (f) GDPR (legitimate interest in the secure and reliable operation of this website).",
          },
          {
            term: "Retention period",
            value:
              "Server log files are automatically deleted by Netlify according to its retention schedules (typically within 30 days), unless longer retention is required to investigate a security incident.",
          },
          {
            term: "Transfers to the USA",
            value:
              "Data may be processed in the United States. Netlify participates in the EU-US Data Privacy Framework (DPF, adequacy decision under Art. 45 GDPR) and additionally relies on EU Standard Contractual Clauses (Art. 46 (2) (c) GDPR).",
          },
        ],
        links: [
          { label: "Netlify Privacy Policy", href: "https://www.netlify.com/privacy/" },
          { label: "Netlify GDPR & DPA Information", href: "https://www.netlify.com/gdpr-ccpa/" },
        ],
      },
      {
        id: "storage-fonts",
        heading: "4. Cookies, Browser Storage, and Web Fonts",
        paragraphs: [
          "This website does not use cookies.",
          "For strictly necessary technical functionality, the website uses only three entries in your browser's local storage pursuant to § 25 (2) No. 2 TDDDG (strictly necessary to provide the digital service explicitly requested; no consent required):",
        ],
        items: [
          'localStorage (key "locale"): stores your selected interface language (en, de, or es) locally in your browser so your preference persists across visits. No data is transmitted to a server.',
          'localStorage (key "theme"): stores your selected colour theme (light or dark) locally in your browser so your display preference persists across visits without flashing. No data is transmitted to a server.',
          'sessionStorage (key "route-chunk-reload"): temporary, session-scoped technical marker used solely to recover once if a browser requests an outdated script bundle after a site update, preventing reload loops. Cleared automatically on navigation or when closing the tab.',
        ],
        definitions: [
          {
            term: "Self-hosted fonts",
            value:
              "All web fonts used on this site (Source Sans 3 and Merriweather) are bundled and served locally via this website (@fontsource). No connections are made to Google Fonts or any external font CDN.",
          },
        ],
      },
      {
        id: "contact-processing",
        heading: "5. Contact by Email or Phone",
        paragraphs: [
          "If you contact me by email (including via the mailto: link) or by telephone, the personal data you provide (such as your name, email address, phone number, and message content) will be processed solely to handle and respond to your inquiry.",
        ],
        definitions: [
          {
            term: "Legal basis",
            value:
              "Art. 6 (1) (b) GDPR where your inquiry relates to initiating or performing a contract or concrete collaboration; otherwise Art. 6 (1) (f) GDPR (legitimate interest in responding to incoming inquiries).",
          },
          {
            term: "Retention period",
            value:
              "Your data will be deleted once your inquiry has been fully resolved, unless statutory retention obligations apply.",
          },
        ],
      },
      {
        id: "external-links",
        heading: "6. External Links",
        paragraphs: [
          "This website contains plain hyperlinks to external websites and platforms (including ORCID, Google Scholar, GitHub, LinkedIn, b-tu.de, DOI and academic publisher pages, research project sites, and garden.benrlschmidt.de). No third-party plugins, iframes, or tracking scripts are embedded.",
          "Merely visiting this website does not transmit any data to these third parties. Only when you actively click an external link will you leave this website, after which the privacy policy of the respective external provider applies.",
        ],
      },
      {
        id: "rights",
        heading: "7. Your Rights Under the GDPR",
        paragraphs: [
          "Under the GDPR, you have the following rights with respect to your personal data:",
        ],
        items: [
          "Right of access to personal data processed about you (Art. 15 GDPR)",
          "Right to rectification of inaccurate or incomplete data (Art. 16 GDPR)",
          "Right to erasure of stored personal data (Art. 17 GDPR)",
          "Right to restriction of processing (Art. 18 GDPR)",
          "Right to data portability in a structured, commonly used, machine-readable format (Art. 20 GDPR)",
          "Right to object to processing based on legitimate interests under Art. 6 (1) (f) GDPR on grounds relating to your particular situation (Art. 21 GDPR)",
          "Right to withdraw any consent given at any time with effect for the future (Art. 7 (3) GDPR)",
        ],
        definitions: [
          {
            term: "Exercising your rights",
            value: `Simply send an informal message by email to ${legalOperator.email}.`,
            href: `mailto:${legalOperator.email}`,
          },
        ],
      },
      {
        id: "supervisory-authority",
        heading: "8. Right to Lodge a Complaint with a Supervisory Authority (Art. 77 GDPR)",
        paragraphs: [
          "Without prejudice to any other administrative or judicial remedy, you have the right to lodge a complaint with a data protection supervisory authority. The supervisory authority responsible for Berlin is:",
        ],
        addressLines: [
          "Berliner Beauftragte für Datenschutz und Informationsfreiheit",
          "(Berlin Commissioner for Data Protection and Freedom of Information)",
          "Alt-Moabit 59–61",
          "10555 Berlin",
          "Germany",
        ],
        links: [
          {
            label: "datenschutz-berlin.de",
            href: "https://www.datenschutz-berlin.de/",
          },
        ],
      },
      {
        id: "updates",
        heading: "9. Changes to This Privacy Policy",
        paragraphs: [
          "This privacy policy reflects the current technical state of this website. Updates may become necessary if the website evolves or if legal or regulatory requirements change. The current version is always available at /privacy.",
        ],
      },
    ],
  },

  terms: {
    lastUpdated: "Last updated: December 10, 2026",
    authoritativeNotice,
    sections: [
      {
        id: "scope",
        heading: "1. Scope",
        paragraphs: [
          `These Terms of Use govern your access to and use of the personal portfolio and curriculum vitae website ${legalOperator.websiteDomain}, operated by ${legalOperator.name}. The site serves purely informational purposes, presenting my academic and professional background, climate research, publications, software projects, and contact options.`,
        ],
      },
      {
        id: "no-contract",
        heading: "2. No Contractual or Consulting Relationship",
        paragraphs: [
          "All content on this website—including research summaries, project descriptions, and the curriculum vitae (including printed or PDF exports)—is provided for general information only and does not constitute a binding offer or individualized scientific, technical, or business advice.",
          "Simply visiting this website, printing or saving pages, or sending an initial inquiry by email or telephone does not create a consulting, service, employment, or collaboration contract. Any professional engagement requires a separate written agreement.",
        ],
      },
      {
        id: "intellectual-property",
        heading: "3. Intellectual Property and Copyright",
        paragraphs: [
          "All texts, structure, layout, graphics, photographs, and curriculum vitae content created by the operator on this website are protected under German copyright law (Urheberrechtsgesetz – UrhG).",
          "Any reproduction, adaptation, distribution, or commercial exploitation beyond statutory exceptions (such as private use under § 53 UrhG or proper academic citation under § 51 UrhG) requires prior written consent.",
          "Linked peer-reviewed publications, datasets, and open-source software repositories are subject to their respective publisher terms or open-source licenses.",
        ],
      },
      {
        id: "availability",
        heading: "4. Availability and Changes",
        paragraphs: [
          "Reasonable care is taken to keep this website accurate, up to date, and accessible, but no guarantee is given for uninterrupted availability, completeness, or freedom from errors. Content and features may be modified, expanded, or removed at any time without prior notice.",
        ],
      },
      {
        id: "liability",
        heading: "5. Liability",
        paragraphs: [
          "The operator is liable without limitation for damages resulting from injury to life, body, or health, as well as for damages caused by intent or gross negligence.",
          "In cases of slight negligence—except for injury to life, body, or health—liability is limited to breaches of material obligations whose fulfillment is essential for proper use of the site and on which visitors may regularly rely (cardinal obligations), capped at foreseeable, typical damages. Any further liability for slight negligence is excluded.",
          "Mandatory statutory liability remains unaffected.",
        ],
      },
      {
        id: "external-links",
        heading: "6. External Links",
        paragraphs: [
          "This website contains hyperlinks to external third-party websites beyond the operator's control. The respective providers are solely responsible for the content and availability of those websites. External links were reviewed for apparent legal violations at the time of inclusion and will be removed promptly upon notification of any unlawful content.",
        ],
      },
      {
        id: "governing-law",
        heading: "7. Governing Law and Severability",
        paragraphs: [
          "These Terms of Use are governed by the laws of the Federal Republic of Germany, excluding the UN Convention on Contracts for the International Sale of Goods (CISG). Mandatory consumer protection provisions of the country in which a consumer has their habitual residence remain unaffected.",
          "If any provision of these Terms of Use is or becomes wholly or partly invalid, the validity of the remaining provisions shall not be affected.",
        ],
      },
    ],
  },
};
