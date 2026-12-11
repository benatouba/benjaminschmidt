import { CANONICAL_NAME, EXTERNAL_PROFILES, PUBLIC_EMAIL } from "@/data/identity";

import type { SiteContent } from "@/types/site";

export const messages = {
  lang: { en: "English", de: "Deutsch", es: "Español" },
  a11y: {
    skipToContent: "Zum Inhalt springen",
    openMenu: "Navigationsmenü öffnen",
    closeMenu: "Navigationsmenü schließen",
    languageSwitcher: "Sprachauswahl",
    switchToDark: "Zum Dunkelmodus wechseln",
    switchToLight: "Zum Hellmodus wechseln",
    scrollToTop: "Nach oben scrollen",
    footerNavigation: "Fußzeilennavigation",
  },
  nav: {
    overview: "Überblick",
    cv: "Lebenslauf",
    publications: "Publikationen",
    projects: "Projekte",
    contact: "Kontakt",
    consulting: "Beratung",
    researchFocus: "Forschungsschwerpunkte",
    garden: "Garten",
    ariaLabel: "Hauptnavigation",
  },
  hero: {
    eyebrow: "BTU Cottbus-Senftenberg · Fachgebiet Atmosphärische Prozesse",
    viewPublications: "Publikationen",
    viewProjects: "Projekte ansehen",
    openCv: "Lebenslauf",
    contactMe: "Kontakt",
    researchFocus: "Forschungsschwerpunkt",
    currentInterests: "Aktuelle Postdoc-Forschung & GArua",
    currentInterestsDetail:
      "An der BTU Cottbus-Senftenberg (Fachgebiet Atmosphärische Prozesse) untersuche ich regionale Klimadynamik sowie skalenübergreifende Wolken- und Niederschlagsprozesse über dem Galápagos-Archipel in der DFG-Forschungsgruppe FOR 5938 (GArua). Neben der Modellierung mit WRF und COSMO-CLM entwickle ich Datenpipelines, Validierungsworkflows und Webplattformen, die Modellausgaben in nutzbare Klimainformation übersetzen, und wende diese Methoden als Chief Scientific Officer bei Alganize in angewandten Kontexten an.",
    coreStrengths: "Werkzeugkasten",
    availability: "Offen für Forschungskooperationen und angewandte Klimaprojekte",
    orcidLabel: "ORCID",
    btuSpotlightKicker: "Aktive Forschung · DFG FOR 5938",
    btuSpotlightCta: "Fachgebiet Atmosphärische Prozesse",
    btuSpotlightProjectCta: "Forschungsprojekte ansehen",
  },
  impact: {
    kicker: "Auf einen Blick",
    heading: "Forschung auf Modellbasis, validiert an Beobachtungen",
    copy: "Meine Arbeit umfasst den gesamten Bogen der regionalen Klimawissenschaft: mesoskalige Modelle auf HPC-Systemen konfigurieren und rechnen, die Ergebnisse an Stations- und Satellitenbeobachtungen validieren und die Dateninfrastruktur aufbauen, die die Resultate für Wissenschaft und Entscheidungsträger nutzbar macht.",
  },
  collaborations: {
    kicker: "Forschungskooperationen",
    heading: "Akademische Institutionen und Forschungspartner",
    copy: "Meine wissenschaftliche Forschung, meine Promotion und meine universitäre Lehre entstanden in Zusammenarbeit mit deutschen Universitäten und Klimaforschungsinstituten.",
  },
  infrastructure: {
    kicker: "Forschungsrechnen",
    heading: "Vom HPC-Modelllauf bis zum verteilten Speicher",
    copy: "Regionale Klimamodellierung ist rechenintensiv. Ich betreibe die Infrastruktur, auf der meine Simulationen laufen: Linux-Systeme, verteilte Dateisysteme, Job-Orchestrierung sowie die Speicher- und Netzwerkschichten darunter – damit lange Modellläufe zuverlässig und reproduzierbar bleiben.",
  },
  publicationHighlights: {
    kicker: "Ausgewählte Forschung",
    heading: "Begutachtete Arbeiten zur regionalen Klimadynamik",
    copy: "Fachartikel und meine Dissertation zu dynamischem Downscaling, Wasserbilanz, Niederschlagsevaluierung und Wolkenklimatologie – jeweils an unabhängigen Beobachtungen validiert.",
    openDetail: "Forschungszusammenfassung öffnen",
    viewAll: "Alle Forschungszusammenfassungen ansehen",
  },
  publicationDetail: {
    openSource: "Publikation öffnen",
    openDoi: "DOI öffnen",
    mainFindings: "Zentrale Ergebnisse",
    whyItMatters: "Warum es wichtig ist",
    takeaway: "Methoden und Beitrag",
    keyMetrics: "Kernfakten",
    backToPublications: "Zurück zu allen Forschungszusammenfassungen",
  },
  cv: {
    kicker: "Lebenslauf",
    heading: "Lebenslauf",
    copy: "Akademischer Werdegang, Positionen und technische Qualifikationen in regionaler Klimamodellierung, Klimadaten-Engineering und wissenschaftlicher Software.",
    printPdf: "Drucken / Als PDF speichern",
    profileTitle: "Profil",
    professionalAppointments: "Positionen",
    education: "Ausbildung",
    awardsAndHonors: "Akademische Auszeichnungen",
    certifications: "Zertifizierungen",
    technicalSkills: "Technische Fähigkeiten & Methoden",
    researchCollaborations: "Forschungskooperationen",
  },
  career: {
    kicker: "Werdegang",
    heading: "Stationen in Forschung, Lehre und angewandter Klimawissenschaft",
    copy: "Von mesoskaliger Modellierung an der Humboldt-Universität über kontrafaktische Klimadaten am PIK und die Promotion an der TU Berlin bis zur Postdoc-Forschung an der BTU Cottbus-Senftenberg und der wissenschaftlichen Leitung bei Alganize – der rote Faden ist rigorose Klimaanalyse und die Software, die sie trägt.",
    viewAll: "Vollständigen Werdegang ansehen",
  },
  publications: {
    kicker: "Forschung",
    heading: "Publikationen und Forschungszusammenfassungen",
    copy: "Begutachtete Artikel und meine Dissertation – jeweils mit einer Zusammenfassung der Fragestellung, der Methoden, der zentralen Ergebnisse und ihrer Bedeutung.",
    read: "Forschungszusammenfassung lesen",
    doi: "DOI",
    filterAll: "Alle",
    empty: "Keine Publikationen entsprechen dem aktuellen Filter.",
    kinds: {
      Journal: "Fachzeitschrift",
      Conference: "Konferenz",
      Preprint: "Preprint",
      "Book Chapter": "Buchkapitel",
      Thesis: "Dissertation",
      "Technical Report": "Technischer Bericht",
    },
  },
  articles: {
    open: "Öffnen",
    kinds: {
      Article: "Artikel",
      Interview: "Interview",
      Editorial: "Editorial",
      Review: "Rezension",
      Thesis: "Dissertation",
      "Technical Report": "Technischer Bericht",
    },
  },
  projects: {
    kicker: "Forschungssoftware und Datensysteme",
    heading: "Plattformen und Werkzeuge für die Klimaforschung",
    copy: "Software, die ich im Rahmen meiner Forschung entworfen und entwickelt habe: geowissenschaftliche Forschungsplattformen, standardbasierte Klimadatensysteme, öffentliche Datenportale und reproduzierbare Analyse-Toolkits.",
    stack: "Stack",
    outcomes: "Beiträge",
    viewProject: "Projekt öffnen",
    viewAll: "Alle Projekte ansehen",
    status: {
      Active: "Aktiv",
      Planning: "In Planung",
      Completed: "Abgeschlossen",
    },
  },
  profiles: {
    heading: "Externe Profile",
    copy: "Verifizierte wissenschaftliche, technische, institutionelle und persönliche Profile.",
    visitProfile: "Profil öffnen",
    comingSoon: "Demnächst",
    categories: {
      Academic: "Akademisch",
      Code: "Code",
      Professional: "Beruflich",
      Personal: "Persönlich",
    },
  },
  researchFocus: {
    kicker: "Forschungsschwerpunkte",
    heading: "Expertisefelder",
    copy: "Vier eng verbundene Stränge ziehen sich durch meine Arbeit: regionale Klimamodellierung, Geodaten- und ML-Daten-Engineering, Full-Stack-Forschungssoftware sowie reproduzierbare HPC- und agentische KI-Workflows.",
  },
  consulting: {
    offeringsKicker: "Beratungsleistungen",
    offeringsHeading: "Unabhängige wissenschaftliche Beratung und angewandtes Klima-Engineering",
    offeringsCopy:
      "Neben meiner akademischen Forschung an der BTU Cottbus-Senftenberg unterstütze ich Organisationen, Startups und gemeinwohlorientierte Teams bei Klimadatenanalysen, wissenschaftlichen Softwaresystemen und Forschungsrechen-Infrastruktur.",
    showcaseKicker: "Angewandte Leitung",
    showcaseHeading: "Wissenschaftliche Leitung in angewandter Klima- und Bodenintelligenz",
    showcaseCopy:
      "Umweltmessungen und Klimadatensätze in reproduzierbare Bewertungen, Empfehlungen und operatives Reporting überführen.",
    showcaseOutcomes: "Zentrale Ergebnisse",
    showcaseVisit: "Alganize besuchen",
    clientsKicker: "Beratungskunden",
    clientsHeading: "Ausgewählte kommerzielle und angewandte Mandate",
    clientsCopy:
      "Kommerzielle Startups und angewandte Initiativen im Rahmen unabhängiger wissenschaftlicher Beratung und Leitung – klar getrennt von akademischen Forschungskooperationen.",
    ctaKicker: "Projektanfrage",
    ctaHeading: "Ein Beratungs- oder angewandtes Klimaprojekt besprechen",
    ctaCopy:
      "Schildern Sie kurz Ihre wissenschaftliche Fragestellung, Datengrundlage, Softwareziele oder Infrastruktur-Anforderungen, um Umfang und Verfügbarkeit zu klären.",
    ctaButton: "Anfrage per E-Mail senden",
    ctaNonBinding:
      "Hinweis: Eine erste Kontaktaufnahme per E-Mail ist unverbindlich und begründet keinen verbindlichen Vertrag oder Beratungsauftrag.",
    homeCalloutKicker: "Angewandte Klimawissenschaft & Beratung",
    homeCalloutHeading: "Unabhängige wissenschaftliche Beratung",
    homeCalloutCopy:
      "Neben meiner akademischen Forschung an der BTU Cottbus-Senftenberg berate ich Organisationen und Climate-Tech-Teams zu regionaler Klimamodellierung, Datenpipelines, wissenschaftlicher Software sowie HPC-/Linux-Infrastruktur und leite als Chief Scientific Officer die wissenschaftliche Arbeit bei Alganize.",
    homeCalloutLink: "Beratung & angewandte Arbeit ansehen",
  },
  contact: {
    kicker: "Kontakt",
    heading: "Interesse an Zusammenarbeit oder angewandter Klimaexpertise?",
    copy: "Ich freue mich über Anfragen zu Forschungskooperationen, Klimadaten- und Modellierungsfragen, Lehre sowie angewandten Projekten an der Schnittstelle von Klimawissenschaft und Software.",
    emailLabel: "Öffentlicher Kontakt",
    locationLabel: "Standort",
    primaryCta: "E-Mail schreiben",
    secondaryCta: "Lebenslauf ansehen",
    openProfile: "Profil öffnen",
    comingSoon: "Demnächst",
  },
  footer: {
    copyright: "© {year} Dr. Benjamin Schmidt",
    location: "Berlin, Deutschland",
    builtWith: "Erstellt mit Vue 3 und TypeScript.",
    tagline:
      "Klimawissenschaftler · Regionale Klimamodellierung, Downscaling und wissenschaftliche Datensysteme",
    legalAriaLabel: "Rechtliche Hinweise",
    legal: {
      impressum: "Impressum",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen",
    },
  },
  pages: {
    cv: {
      title: "Lebenslauf",
      kicker: "Curriculum Vitae",
      metaTitle: "Lebenslauf",
      copy: "Akademischer Werdegang, Positionen, Auszeichnungen und technische Qualifikationen in Klimawissenschaft und Forschungssoftware.",
    },
    publications: {
      title: "Forschung",
      kicker: "Publikationen und Ergebnisse",
      metaTitle: "Forschung",
      copy: "Begutachtete Publikationen und meine Dissertation, mit Zusammenfassungen der Fragestellungen, Methoden und Ergebnisse.",
      notFoundTitle: "Forschungszusammenfassung nicht gefunden",
      notFoundCopy:
        "Die angeforderte Forschungszusammenfassung existiert in dieser Sprache nicht oder wurde noch nicht hinzugefügt. Kehren Sie zur Forschungsübersicht zurück, um die verfügbaren Zusammenfassungen zu durchsuchen.",
    },
    projects: {
      title: "Forschungsprojekte",
      kicker: "Forschungssoftware, Modellierung und HPC",
      metaTitle: "Projekte",
      copy: "Akademische Klimamodellierungsprojekte, Forschungssoftware, Klimadaten-Infrastruktur und HPC-Workflows, die ich entwerfe und leite.",
    },
    contact: {
      title: "Kontakt",
      kicker: "Zusammenarbeit und Anfragen",
      metaTitle: "Kontakt",
      copy: "Für Forschungskooperationen, Klimadaten- und Modellierungsfragen oder angewandte Projekte erreichen Sie mich am besten per E-Mail.",
    },
    consulting: {
      title: "Beratung",
      kicker: "Angewandte Klimawissenschaft & Engineering",
      metaTitle: "Beratung",
      copy: "Unabhängige wissenschaftliche Beratung zu regionaler Klimamodellierung, Klimadaten-Pipelines, wissenschaftlichen Softwareplattformen sowie HPC- und Linux-Forschungsinfrastruktur.",
    },
    impressum: {
      title: "Impressum",
      kicker: "Anbieterkennzeichnung",
      metaTitle: "Impressum",
      copy: "Pflichtangaben gemäß § 5 DDG sowie Verantwortlichkeit nach § 18 Abs. 2 MStV.",
    },
    privacy: {
      title: "Datenschutzerklärung",
      kicker: "Datenschutz",
      metaTitle: "Datenschutz",
      copy: "Informationen zur Verarbeitung personenbezogener Daten auf dieser Website gemäß DSGVO und TDDDG.",
    },
    terms: {
      title: "Nutzungsbedingungen",
      kicker: "Rechtliches",
      metaTitle: "Nutzungsbedingungen",
      copy: "Hinweise und Bedingungen zur Nutzung dieses persönlichen Portfolio- und Lebenslaufangebots.",
    },
  },
};

export const content: SiteContent = {
  navItems: [
    { label: "nav.publications", to: "/publications" },
    { label: "nav.projects", to: "/projects" },
    { label: "nav.cv", to: "/cv" },
    { label: "nav.consulting", to: "/consulting" },
    { label: "nav.contact", to: "/contact" },
    { label: "nav.garden", to: EXTERNAL_PROFILES.digitalGarden, external: true },
  ],
  profile: {
    name: CANONICAL_NAME,
    headline:
      "Wissenschaftlicher Mitarbeiter (Postdoc), BTU Cottbus-Senftenberg · Atmosphärische Prozesse & Regionale Klimamodellierung",
    location: "Berlin, Deutschland",
    address: "10589 Berlin-Charlottenburg",
    phone: "Kontakt bitte per E-Mail",
    email: PUBLIC_EMAIL,
    orcid: EXTERNAL_PROFILES.orcid,
    summary:
      "Ich bin Klimawissenschaftler (Dr. rer. nat., Technische Universität Berlin) und Wissenschaftlicher Mitarbeiter (Postdoc) am Fachgebiet Atmosphärische Prozesse der Brandenburgischen Technischen Universität Cottbus-Senftenberg (BTU). Meine Forschung nutzt WRF und COSMO-CLM für regionale Klimamodellierung und dynamisches Downscaling in beobachtungsarmen und sich schnell verändernden Regionen – vom Galápagos-Archipel (DFG FOR 5938 GArua) über das Tibet-Plateau bis Berlin-Brandenburg.",
    interests: [
      "Regionale Klimamodellierung",
      "Dynamisches Downscaling",
      "Wasserbilanz und Hydroklima",
      "Klimadaten-Infrastruktur",
    ],
    skills: [
      "WRF / ICON / MPAS",
      "COSMO-CLM / PALM-4U",
      "Python",
      "xarray / Zarr",
      "TypeScript",
      "Vue 3 / Nuxt",
      "FastAPI",
      "PostgreSQL / PostGIS",
      "Nix / devenv",
      "Linux / HPC",
    ],
  },
  impactHighlights: [
    {
      icon: "mdi-school-outline",
      value: "Promotion, magna cum laude",
      label: "Klimatologie, TU Berlin (2025)",
      detail:
        "Dissertation über regionales dynamisches Downscaling und Wasserbilanzanalysen über verschiedene Regionen und Zeitskalen.",
    },
    {
      icon: "mdi-file-document-multiple-outline",
      value: "4 Fachartikel",
      label: "Plus Dissertation",
      detail:
        "Publiziert im International Journal of Climatology, JGR: Atmospheres, in der Meteorologischen Zeitschrift und in Atmosphere.",
    },
    {
      icon: "mdi-weather-partly-cloudy",
      value: "9+ Jahre",
      label: "Regionale Klimamodellierung",
      detail:
        "Hochaufgelöste WRF- und COSMO-CLM-Simulationen für Galápagos, Zentralasien und die Region Berlin-Brandenburg.",
    },
    {
      icon: "mdi-server-network",
      value: "Vom Modell zum Datenportal",
      label: "Klimadaten-Infrastruktur",
      detail:
        "HPC-Workflows, standardbasierte netCDF-Datensysteme und öffentliche Datenportale wie UCO Berlin und das UC2-DMS.",
    },
  ],
  careerStages: [
    {
      period: "10/2026 – heute",
      title: "Wissenschaftlicher Mitarbeiter (Postdoc)",
      institution:
        "Brandenburgische Technische Universität Cottbus-Senftenberg, Fachgebiet Atmosphärische Prozesse",
      institutionUrl: EXTERNAL_PROFILES.btuChair,
      location: "Cottbus",
      description:
        "Postdoc-Forschung in der regionalen Atmosphärenmodellierung und im dynamischen Downscaling zu skalenübergreifenden Wolken- und Niederschlagsprozessen über dem Galápagos-Archipel in der DFG-Forschungsgruppe FOR 5938 (GArua).",
      focusAreas: [
        "GArua (DFG FOR 5938, Teilprojekt A2): skalenübergreifende Wolken- und Niederschlagsmechanismen über dem Galápagos-Archipel mit WRF",
        "Hochaufgelöste Atmosphärenmodellierung, Prozessdiagnostik und Validierung an Stations- und Satellitenbeobachtungen",
        "Reproduzierbare Forschungssoftware-Workflows und HPC-Simulationspipelines",
      ],
    },
    {
      period: "02/2024 – heute",
      title: "Chief Scientific Officer",
      institution: "Alganize GmbH",
      location: "Berlin",
      description:
        "Wissenschaftliche Leitung für Klimaintelligenz-Services in Biotech- und Umweltanwendungen: analytische Strategie definieren, Evidenzstandards setzen und Klima- sowie Erdbeobachtungsergebnisse in Entscheidungen übersetzen.",
      focusAreas: [
        "Wissenschafts- und Datenstrategie für Klimaintelligenz-Produkte definieren",
        "Analyse-, Scoring- und Reporting-Workflows aus Stations- und Bodendaten entwerfen",
        "Klima- und Erdbeobachtungsergebnisse für fachfremde Partner übersetzen",
      ],
    },
    {
      period: "2019 – heute",
      title: "Unabhängiger wissenschaftlicher Berater",
      institution: "Forschungs- und angewandte Klima-Auftraggeber",
      location: "Berlin",
      description:
        "Ausgewählte Beratungsmandate in Klimadatenanalyse, wissenschaftlicher Software und Forschungskommunikation für Universitäten und gemeinwohlorientierte Organisationen.",
      focusAreas: [
        "Klimadatenanalyse, wissenschaftliche Software und Wissenschaftskommunikation",
        "Mandate für Universitäten und gemeinwohlorientierte Organisationen",
      ],
    },
    {
      period: "08/2019 – 02/2026",
      title: "Wissenschaftlicher Mitarbeiter (Promotion)",
      institution: "Technische Universität Berlin, Fachgebiet Klimatologie",
      location: "Berlin",
      description:
        "Promotionsforschung zu regionalem dynamischem Downscaling und Wasserbilanz, verbunden mit führenden Rollen in Forschungssoftware und Klimadaten-Infrastruktur in vier langlaufenden Projekten.",
      focusAreas: [
        "DARWIN: hochaufgelöstes WRF-Downscaling und Klimarisikoanalyse für Wasserressourcen auf Galápagos",
        "[UC]²: urbaner Klimadatenstandard, UC2-Datenmanagementsystem und das Datenportal UCO Berlin",
        "MaRESS: geowissenschaftliche Research-Mapping-Plattform für die Erdsystemforschung (NFDI4Earth-Inkubator)",
        "Q-TiP: WRF-Modellierung quartärer Kipppunkte von Seesystemen im ariden Zentralasien",
      ],
    },
    {
      period: "10/2019 – 12/2025",
      title: "Lehrbeauftragter",
      institution: "Freie Universität Berlin und Technische Universität Berlin",
      location: "Berlin",
      description:
        "Konzeption und Durchführung quantitativer Lehrveranstaltungen für Geowissenschaften – von Einführungsstatistik bis zu praxisnaher Fernerkundung und wissenschaftlicher Programmierung.",
      focusAreas: [
        "Erdbeobachtung mit R, Statistik mit R und wissenschaftliche Programmierung",
        "Klimatologie, Stadtatmosphäre und Fernerkundungsdatenanalyse",
        "Betreuung und Mentoring von Studierenden mit unterschiedlichem technischem Hintergrund",
      ],
    },
    {
      period: "02/2019 – 07/2019",
      title: "Wissenschaftliche Hilfskraft",
      institution: "Potsdam-Institut für Klimafolgenforschung (PIK), ISIMIP",
      location: "Potsdam",
      description:
        "Mitarbeit an ISI-CFACT: Entwicklung des ATTRICI-Ansatzes zur Erzeugung kontrafaktischer Klimadatensätze („Was-wäre-wenn“-Referenzen ohne Klimawandel) aus großen Beobachtungsarchiven.",
      focusAreas: [
        "Statistische Modellierung kontrafaktischer Klimadaten in Python",
        "Verarbeitungsworkflows für große Modell- und Beobachtungsarchive",
      ],
    },
    {
      period: "02/2017 – 01/2019",
      title: "Studentische Hilfskraft",
      institution: "Humboldt-Universität zu Berlin, Klimageographie",
      location: "Berlin",
      description:
        "Mesoskalige Klimamodellierung von Hitzewellen in Berlin mit COSMO-CLM und dem urbanen Hindernisschema Double Canyon Energy Parameterization.",
      focusAreas: [
        "Stadtklimaprojektionen und Wärmebelastungsanalysen für Berlin",
        "Datenerhebung, -aufbereitung und reproduzierbare Analyseworkflows",
      ],
    },
  ],
  publicationSummaries: [
    {
      slug: "galapagos-downscaling",
      title:
        "Analysis of the Meso-Scale Climate of the Galápagos Archipelago by Dynamical Downscaling of Reanalysis Data",
      outlet: "International Journal of Climatology",
      published: "2025-11-15",
      kind: "Journal",
      authors:
        "Schmidt, B., Turini, N., Otto, M., Delgado Maldonado, B., Bayas López, S. D., Bart, F., Holtmann, A., Bendix, J., Scherer, D.",
      summary:
        "Stellt die Galápagos Atmosphere Reanalysis (GAR) vor und validiert sie – ein hochaufgelöstes dynamisches Downscaling-Produkt, das grobe Reanalysedaten in lokal nutzbare Klimainformation für das Archipel übersetzt.",
      tags: ["WRF", "Dynamisches Downscaling", "Validierung", "Galápagos"],
      doi: "10.1002/joc.8924",
      oneLiner:
        "Eine validierte atmosphärische 2-km-Reanalyse für Galápagos, mit WRF aus groben globalen Reanalysedaten erzeugt.",
      findings: [
        "GAR liefert einen mesoskaligen Klimadatensatz für eine Region mit spärlichen und ungleich verteilten Beobachtungen.",
        "Die Validierung zeigt sehr gute Übereinstimmung für Lufttemperatur und spezifische Feuchte sowie mittlere bis gute Übereinstimmung für Tagesniederschlag.",
        "Räumliche Klimamuster hängen stark von der Höhe ab – mit orographischem Niederschlag in der Trockenzeit und thermisch getriebener Konvektion in der Regenzeit.",
      ],
      whyItMatters:
        "Die Galápagos-Inseln sind ein globaler Referenzort für Biodiversität – fast ohne langfristige Klimabeobachtungen. Ein validierter hochaufgelöster Datensatz gibt Ökologie, Hydrologie und Planung eine verlässliche Grundlage für lokale Klimabewertungen.",
      takeaway:
        "Dynamisches WRF-v4.3.3-Downscaling von ERA5 auf 2 km, systematisch gegen Inselstationsbeobachtungen über Variablen, Jahreszeiten und Höhenstufen evaluiert.",
      metrics: [
        "2 km räumliche Auflösung",
        "2-Stunden-Ausgabeintervall",
        "WRF v4.3.3",
        "An Stationsbeobachtungen validiert",
      ],
      link: "https://doi.org/10.1002/joc.8924",
    },
    {
      slug: "gar-trend-analysis",
      title:
        "Regional Dynamical Downscaling and Analysis of Water Balance Across Different Regions and Time Scales",
      outlet: "Dissertation, Technische Universität Berlin",
      published: "2025-04-01",
      kind: "Thesis",
      authors: "Schmidt, B.",
      summary:
        "Dissertation (magna cum laude) über regionales dynamisches Downscaling und Wasserbilanzanalysen, einschließlich einer GAR-basierten Trendanalyse, die kurzfristige Variabilität von langfristigem atmosphärischem Wandel auf Galápagos trennt.",
      tags: ["Regionale Klimamodellierung", "Wasserbilanz", "Klimatrends"],
      oneLiner:
        "Hochaufgelöste regionale Klimamodellierung zur Analyse der Wasserbilanz und zur Trennung ENSO-getriebener Variabilität von langfristigem Wandel.",
      findings: [
        "Die Jahr-zu-Jahr-Variabilität von Temperatur, Feuchte und Niederschlag auf Galápagos wird von ENSO-Anomalien dominiert.",
        "In den zentralen bodennahen Variablen zeigen sich über den Untersuchungszeitraum keine statistisch signifikanten Langfristtrends.",
        "Troposphärische Schichten zeigen dennoch erwärmungsbedingte strukturelle Veränderungen, u. a. zunehmende Schichtdicke durch steigende potenzielle Temperatur.",
      ],
      whyItMatters:
        "Signal von Rauschen in kurzen, hochvariablen Zeitreihen zu trennen ist eines der zentralen methodischen Probleme der regionalen Klimawissenschaft. Die Dissertation zeigt, wie hochaufgelöstes Downscaling und sorgfältige Statistik diese Trennung belastbar machen.",
      takeaway:
        "Multiregionales WRF-Downscaling kombiniert mit Wasserbilanz-Analysen und Trendstatistik auf dem ~4-km-GAR-Gitter.",
      metrics: [
        "Magna cum laude",
        "~4-km-GAR-Gitter",
        "Keine signifikanten bodennahen Trends",
        "Troposphärisches Erwärmungssignal identifiziert",
      ],
      link: "https://depositonce.tu-berlin.de/items/0547b9c5-ea16-4003-af03-fa67e19018d6",
    },
    {
      slug: "cer-v2-precipitation",
      title:
        "The Central Europe Refined analysis version 2 (CER v2): evaluating three decades of high-resolution precipitation data for the Berlin-Brandenburg metropolitan region",
      outlet: "Meteorologische Zeitschrift",
      published: "2025-02-10",
      kind: "Journal",
      authors: "Bart, F., Schmidt, B., Wang, X., Holtmann, A., Meier, F., Otto, M., Scherer, D.",
      summary:
        "Evaluiert und verbessert eine mehrere Jahrzehnte umfassende hochaufgelöste Niederschlagsanalyse für Berlin-Brandenburg durch überarbeitete Modellphysik und Antriebsdaten deutlich.",
      tags: ["CER v2", "Niederschlag", "Modellevaluierung"],
      doi: "10.1127/metz/2024/1233",
      oneLiner:
        "Drei Jahrzehnte regionale Niederschlagsreanalyse, systematisch an Beobachtungen neu bewertet und verbessert.",
      findings: [
        "CER v2 verbessert die Niederschlagsgüte gegenüber der früheren CER-Konfiguration erheblich.",
        "Die beste Konfiguration kombiniert das Kain-Fritsch-Cumulus-Schema mit Thompson-Mikrophysik.",
        "CER v2 übertrifft CER v1 und ERA5 in Winter, Frühjahr und Herbst; sommerliche Konvektion bleibt das schwierigste Regime.",
      ],
      whyItMatters:
        "Lange, konsistente, hochaufgelöste Niederschlagsreihen sind das Rückgrat von urbanem Wassermanagement und Klimaanpassungsplanung. Ehrliches Benchmarking zeigt, was besser wurde – und wo Grenzen bleiben.",
      takeaway:
        "Systematische Physik-Sensitivitätsexperimente und 30-jährige Validierung an Stationsbeobachtungen mit transparenten Bias- und Fehlerstatistiken.",
      metrics: [
        "30 Jahre Validierung",
        "94 % geringerer jährlicher Median-Bias vs. ERA5",
        "55 % geringere jährliche RMSD vs. CER v1",
        "44 Jahre Datensatzumfang",
      ],
      link: "https://doi.org/10.1127/metz/2024/1233",
    },
    {
      slug: "galapagos-cloud-frequency",
      title:
        "The Spatio-Temporal Cloud Frequency Distribution in the Galapagos Archipelago as Seen from MODIS Cloud Mask Data",
      outlet: "Atmosphere",
      published: "2023-07-29",
      kind: "Journal",
      authors:
        "Zander, S., Turini, N., Ballari, D., Bayas López, S. D., Célleri, R., Delgado Maldonado, B., Orellana-Alvear, J., Schmidt, B., Scherer, D., Bendix, J.",
      summary:
        "Satellitengestützte Klimatologie der Wolkenhäufigkeit in Abhängigkeit von Gelände, Jahreszeit, Höhe und ENSO-Bedingungen über den Galápagos-Inseln.",
      tags: ["MODIS", "Wolkenklimatologie", "Fernerkundung"],
      doi: "10.3390/atmos14081225",
      oneLiner:
        "Eine MODIS-basierte Wolkenklimatologie zeigt, wie Gelände, Passatwinde und ENSO die Feuchteregime des Archipels prägen.",
      findings: [
        "Die Wolkenhäufigkeit variiert stark mit Jahreszeit, Jahr, Gelände und Insellage statt einem einheitlichen regionalen Signal zu folgen.",
        "Die höchsten Wolkenhäufigkeiten treten in mittleren Höhen an südost-exponierten, passatzugewandten Hängen auf.",
        "ENSO-Bedingungen verändern sowohl die Gesamtbewölkung als auch die Stärke topographischer Kontraste wesentlich.",
      ],
      whyItMatters:
        "Wolken- und Nebelwasser sind eine entscheidende Feuchtequelle für die Hochlagen der Galápagos-Inseln. Zu verstehen, wo und wann Wolken entstehen, trägt sowohl ökologische Forschung als auch die Validierung regionaler Klimamodelle wie GAR.",
      takeaway:
        "Geländebewusste Auswertung des vollständigen MODIS-Wolkenmasken-Archivs, die beobachtete räumliche Muster mit physikalischen Klimatreibern verknüpft.",
      metrics: [
        "MODIS-Wolkenmasken-Archiv",
        "Eigene Regime oberhalb ~900 m",
        "Kontraste El Niño 2015 vs. La Niña 2007",
      ],
      link: "https://doi.org/10.3390/atmos14081225",
    },
    {
      slug: "qaidam-water-balance",
      title: "Sensitivity of Water Balance in the Qaidam Basin to the Mid-Pliocene Climate",
      outlet: "Journal of Geophysical Research: Atmospheres",
      published: "2021-08-27",
      kind: "Journal",
      authors:
        "Wang, X., Schmidt, B., Otto, M., Ehlers, T. A., Mutz, S. G., Botsyun, S., Scherer, D.",
      summary:
        "Regionale Klimamodellstudie dazu, wie großskalige Zirkulation und Topographie die Wasserbilanz eines Beckens unter mittelpliozänen Warmklimabedingungen steuern.",
      tags: ["Wasserbilanz", "Paläoklima", "Regionale Klimamodellierung"],
      doi: "10.1029/2020JD033965",
      oneLiner:
        "Hochaufgelöste regionale Modellierung erklärt, warum ein Becken des Tibet-Plateaus im wärmeren Mittelpliozän große Seen trug.",
      findings: [
        "Mittelpliozäner Klimaantrieb erhöht die jährliche Wasserbilanz des Beckens gegenüber heutigen Bedingungen.",
        "Die Verschiebung entsteht durch stärkeren Feuchteeintrag über den Westrand und schwächeren Feuchteaustrag über den Ostrand.",
        "Der Mechanismus verknüpft großskalige Zirkulationsänderungen mit regionaler topographischer Kontrolle.",
      ],
      whyItMatters:
        "Das Mittelpliozän mit CO₂-Konzentrationen nahe den heutigen (~400 ppm) ist ein zentrales Analogon für das künftige Klima. Seine regionale Hydrologie zu verstehen grenzt ein, wie das aride Zentralasien auf anhaltende Erwärmung reagieren könnte.",
      takeaway:
        "WRF-Downscaling von ECHAM5-Simulationen für Mittelpliozän und vorindustrielle Bedingungen mit expliziter atmosphärischer Feuchtebudget-Analyse.",
      metrics: [
        "Mittelpliozän ~400 ppm CO₂-Analogon",
        "WRF-Downscaling von ECHAM5",
        "Feuchtebudget-Schließung auf Beckenskala",
      ],
      link: "https://doi.org/10.1029/2020JD033965",
    },
  ],
  projects: [
    {
      name: "GArua: Skalenübergreifende Wolken- und Niederschlagsprozesse auf Galápagos (DFG FOR 5938, Teilprojekt A2)",
      role: "Wissenschaftlicher Mitarbeiter (Postdoc), BTU Cottbus-Senftenberg (Fachgebiet Atmosphärische Prozesse)",
      status: "Active",
      timeframe: "10/2026 – heute",
      summary:
        "Untersuchung skalenübergreifender Wolken- und Niederschlagsmechanismen über dem Galápagos-Archipel mit hochaufgelösten WRF-Simulationen innerhalb der DFG-Forschungsgruppe FOR 5938 (GArua), Teilprojekt A2.",
      stack: ["WRF", "Python", "xarray", "NetCDF", "CDO", "Nix / devenv", "HPC"],
      outcomes: [
        "Hochaufgelöste WRF-Modellierung skalenübergreifender Wolken- und Niederschlagsprozesse über Galápagos",
        "Prozessdiagnostik zur Kopplung von synoptischer Zirkulation, Passatwinden, Topographie und Hochlandfeuchte",
        "Systematische Validierung gegen Insel-Stationsbeobachtungen und satellitengestützte Wolkenprodukte",
      ],
      link: EXTERNAL_PROFILES.btuChair,
    },
    {
      name: "DARWIN Klimadaten-Engineering",
      role: "Leitender Entwickler für Modelldatenverarbeitung, Standards und Analyse-Dashboard",
      status: "Completed",
      timeframe: "2019 – 2026",
      summary:
        "Python-Datenbibliothek und begleitendes wissenschaftliches Web-Dashboard für das DARWIN-Projekt: WRF/GAR-Postprocessing, CF-konforme NetCDF- und Zarr-Produkte, Stations-Remapping, Modellvalidierung, Trendanalysen und interaktive Klimadiagnostik für die Wasserressourcen auf Galápagos.",
      stack: [
        "Python",
        "xarray",
        "NetCDF",
        "Zarr",
        "CDO",
        "FastAPI",
        "Nuxt 4",
        "OpenLayers",
        "ECharts",
      ],
      outcomes: [
        "Reproduzierbare CF-konforme NetCDF- und Zarr-Pipelines für Multi-Terabyte-WRF-Archive",
        "Automatisierte Workflows für Stationsvergleich, Remapping und Trendanalyse mit interaktiver Web-Diagnostik",
        "Analytisches Rückgrat der GAR-Validierungs- und Trendpublikationen",
      ],
      link: "https://vhrz669.hrz.uni-marburg.de/darwin/home.do",
    },
    {
      name: "MaRESS: Mapping Research in Earth System Science",
      role: "Leitender Entwickler, NFDI4Earth-Inkubatorprojekt",
      status: "Completed",
      timeframe: "2023 – 2026",
      summary:
        "Full-Stack-Geoplattform, die Publikationen der Erdsystemforschung einliest, mit NLP-extrahierten Metadaten anreichert und über interaktive Karten- und Graphoberflächen auf PostGIS-Basis erschließbar macht.",
      stack: [
        "Vue 3",
        "TypeScript",
        "FastAPI",
        "PostGIS",
        "OpenLayers",
        "spaCy",
        "Celery",
        "Redis",
      ],
      outcomes: [
        "Karten- und graphbasierte Erschließung von Forschungsorten und -zusammenhängen",
        "NLP/OCR-Pipeline zur Metadatenanreicherung wissenschaftlicher PDFs",
        "Räumliche Analyseworkflows: Regionen-Upload, Pufferung, Clipping, Umkreissuche",
      ],
      link: "https://www.nfdi4earth.de/2participate/incubator-lab",
    },
    {
      name: "[UC]² Datenmanagementsystem",
      role: "Entwickler für Validierung, Metadaten und Datenaustausch-Workflows",
      status: "Completed",
      timeframe: "2019 – 2025",
      summary:
        "Standardbasiertes Datenmanagementsystem für das Stadtklima-Forschungsprogramm [UC]²: Upload, Konformitätsprüfung gegen den [UC]²-netCDF-Datenstandard, Metadatenextraktion, Berechtigungen und kontrollierter Datenaustausch zwischen Institutionen.",
      stack: ["Vue", "Django", "DRF", "Python", "NetCDF"],
      outcomes: [
        "Automatisierte Konformitätsprüfungen gegen den [UC]²-Datenstandard",
        "Berechtigungsgesteuerter Metadatenkatalog und Download-Workflows",
        "Zuverlässige Datenaustauschschicht für ein Multi-Institutionen-Programm",
      ],
      link: "https://dms.klima.tu-berlin.de",
    },
    {
      name: "UCO Berlin: Portal des Urban Climate Observatory",
      role: "Entwickler für öffentliches Portal, APIs und Live-Datenansichten",
      status: "Completed",
      timeframe: "2020 – 2025",
      summary:
        "Öffentliches Stadtklima-Datenportal für das Urban Climate Observatory Berlin: durchsuchbare Datensätze, geographische Exploration, Live-Messungen, Radarprodukte und offene APIs für atmosphärische Langzeitbeobachtungen.",
      stack: ["Nuxt", "Vue 3", "Django", "PostGIS", "OpenLayers", "Plotly"],
      outcomes: [
        "Öffentlicher Zugang zu urbanen Klima-Langzeitbeobachtungen für Berlin",
        "Karten-, Tabellen-, Metadaten- und Download-Workflows für heterogene Datensätze",
        "Live-Umweltmonitoring und offene Daten-APIs",
      ],
      link: "https://uco.berlin/",
    },
  ],
  education: [
    {
      period: "04/2025",
      degree: "Promotion (Dr. rer. nat.), Klimatologie",
      institution: "Technische Universität Berlin",
      details:
        "Magna cum laude. Dissertation: Regional Dynamical Downscaling and Analysis of Water Balance Across Different Regions and Time Scales.",
    },
    {
      period: "03/2019",
      degree: "MSc, Global Change Geography",
      institution: "Humboldt-Universität zu Berlin",
      details:
        "Abschluss mit Auszeichnung (1,2). Klimawandelfolgen, Anpassung und Mensch-Umwelt-Systeme; Arktis-Felderfahrung am University Centre in Svalbard.",
    },
    {
      period: "09/2016",
      degree: "BSc, Physik des Erdsystems",
      institution: "CAU Kiel und GEOMAR",
      details: "Meteorologie, Ozeanographie und Geophysik.",
    },
  ],
  honors: [
    {
      year: "2025",
      title: "Promotion mit magna cum laude",
      issuer: "Technische Universität Berlin",
      description:
        "Auszeichnung der Dissertation über regionales dynamisches Downscaling und Wasserbilanzanalysen.",
    },
    {
      year: "2019",
      title: "MSc mit Auszeichnung",
      issuer: "Humboldt-Universität zu Berlin",
      description: "Abschluss mit Auszeichnung (1,2) in Global Change Geography.",
    },
  ],
  certifications: [
    {
      title: "Certified BeeGFS System Engineer",
      issuer: "BeeGFS",
      description:
        "Architektur, Konfiguration und Administration des parallelen Dateisystems BeeGFS in performancekritischen Forschungsrechenumgebungen.",
    },
  ],
  skillGroups: [
    {
      category: "Klima- & Erdsystemmodellierung",
      items: [
        "WRF (v4.8)",
        "ICON",
        "MPAS",
        "COSMO-CLM",
        "PALM-4U",
        "WPS",
        "Dynamisches Downscaling",
        "CDO",
        "NetCDF / CF",
        "Zarr",
        "ERA5 / Reanalyse",
        "Modellvalidierung",
      ],
    },
    {
      category: "Wissenschaftliche Daten, Geodaten & Angewandtes ML",
      items: [
        "Python",
        "xarray",
        "Dask",
        "R",
        "GeoPandas / Shapely",
        "Cartopy",
        "OpenLayers",
        "ECharts",
        "spaCy / OCR",
        "PyTorch / Transformers",
        "Statsmodels",
      ],
    },
    {
      category: "Full-Stack-Web- & Cross-Platform-Apps",
      items: [
        "TypeScript",
        "Vue 3",
        "Nuxt 4",
        "FastAPI",
        "PostgreSQL / PostGIS",
        "SQLModel / Kysely",
        "Alembic",
        "Redis / Celery",
        "WebSockets",
        "Capacitor (Mobile)",
        "OpenAPI",
      ],
    },
    {
      category: "Reproduzierbare Umgebungen, Linux & HPC",
      items: [
        "Nix / NixOS",
        "devenv.nix",
        "Linux",
        "HPC",
        "BeeGFS",
        "Docker / Compose",
        "Ansible / SaltStack",
        "uv / pnpm",
        "Typst",
      ],
    },
    {
      category: "Softwarequalität & Agentische KI-Workflows",
      items: [
        "Spec-Driven Engineering",
        "Claude Code",
        "Antigravity (agy)",
        "OpenCode",
        "Pytest",
        "Vitest",
        "Playwright / Cypress",
        "Ruff / ty / Oxlint",
        "GitHub Actions CI",
      ],
    },
  ],
  externalProfiles: [
    {
      label: "ORCID",
      href: EXTERNAL_PROFILES.orcid,
      icon: "mdi-account-badge-outline",
      description: "Persistente Forschungsidentität und Publikationsverzeichnis.",
      category: "Academic",
    },
    {
      label: "Google Scholar",
      href: EXTERNAL_PROFILES.googleScholar,
      icon: "mdi-school-outline",
      description: "Publikationsverzeichnis und Zitationen.",
      category: "Academic",
    },
    {
      label: "GitHub",
      href: EXTERNAL_PROFILES.github,
      icon: "mdi-github",
      description: "Forschungssoftware, Analysecode und Open-Source-Beiträge.",
      category: "Code",
    },
    {
      label: "LinkedIn",
      href: EXTERNAL_PROFILES.linkedin,
      icon: "mdi-linkedin",
      description: "Berufliches Profil und Stationen.",
      category: "Professional",
    },
    {
      label: "BTU Fachgebiet Atmosphärische Prozesse",
      href: EXTERNAL_PROFILES.btuChair,
      icon: "mdi-web",
      description:
        "Fachgebietsseite an der Brandenburgischen Technischen Universität Cottbus-Senftenberg.",
      category: "Academic",
    },
    {
      label: "Digitaler Garten",
      href: EXTERNAL_PROFILES.digitalGarden,
      icon: "mdi-sprout-outline",
      description:
        "Öffentliche Arbeitsnotizen zu Klimawissenschaft, wissenschaftlichem Rechnen, NixOS und Forschungsworkflows.",
      category: "Personal",
    },
  ],
  researchFocus: [
    {
      title: "Regionale Klimamodellierung und Downscaling",
      icon: "mdi-weather-partly-cloudy",
      description:
        "Hochaufgelöste Simulationen mit WRF (v4.8), ICON, MPAS, COSMO-CLM und PALM-4U mit ERA5-Reanalyse- und GCM-Antrieb – von Physik-Sensitivitätsexperimenten über automatisierte HPC-Kampagnen bis zur systematischen Validierung an Stations- und Satellitendaten.",
    },
    {
      title: "Klima-, Geodaten- & angewandtes ML-Daten-Engineering",
      icon: "mdi-database-cog-outline",
      description:
        "Reproduzierbare Python-, xarray-, Dask- und CDO-Pipelines für CF-konforme NetCDF- und Zarr-Archive, räumliche PostGIS-Analysen, Community-Datenstandards ([UC]²) sowie angewandte NLP/OCR- und PyTorch-Anreicherungspipelines.",
    },
    {
      title: "Full-Stack-Forschungssoftware & Webplattformen",
      icon: "mdi-monitor-dashboard",
      description:
        "Typisierte Full-Stack-Forschungsportale, APIs und interaktive Diagnostik mit TypeScript, Vue 3, Nuxt 4, FastAPI, PostgreSQL/PostGIS, OpenLayers und ECharts – von DARWIN-Dashboards und MaRESS bis zu UC2-DMS und UCO Berlin.",
    },
    {
      title: "Reproduzierbares Rechnen, HPC & agentische KI-Workflows",
      icon: "mdi-code-tags-check",
      description:
        "Deklarative NixOS- und devenv.nix-Umgebungen, BeeGFS-/Linux-HPC-Infrastruktur, kryptographisch signierte Artefakt-Auslieferung sowie spezifikationsgetriebene KI-gestützte Entwicklung mit Claude Code, Antigravity und OpenCode samt strengen Test- und Linting-Prüfungen.",
    },
  ],
  infrastructure: [
    {
      title: "HPC und verteilter Speicher",
      icon: "mdi-harddisk",
      description:
        "Certified BeeGFS System Engineer. Praktische Erfahrung mit parallelen Dateisystemen, Metadaten- und Speicherzielen, RAID-Design und den Speicherabwägungen von Multi-Terabyte-Modellarchiven.",
    },
    {
      title: "Linux, Nix & reproduzierbare Umgebungen",
      icon: "mdi-console-network-outline",
      description:
        "Linux-Systemadministration mit SaltStack, Ansible, Proxmox und NixOS neben deklarativen devenv.nix-Entwicklungsumgebungen, Docker Compose, uv, pnpm und automatisierten CI-Pipelines.",
    },
    {
      title: "Modelllauf- & Auslieferungs-Workflows",
      icon: "mdi-server-network",
      description:
        "Automatisierte WRF-Kampagnen-Orchestrierung, Job-Watcher, InfiniBand-Netzwerke, Speicherdurchsatz-Tuning und kryptographisch signierte Artefakt-Auslieferung für reproduzierbare Postprocessing-Ketten.",
    },
  ],
  researchCollaborations: [
    {
      name: "Brandenburgische Technische Universität Cottbus-Senftenberg",
      note: "Postdoc-Forschung am Fachgebiet Atmosphärische Prozesse zu skalenübergreifenden Wolken- und Niederschlagsprozessen auf Galápagos (DFG FOR 5938 GArua).",
      url: EXTERNAL_PROFILES.btuChair,
    },
    {
      name: "Technische Universität Berlin",
      note: "Promotionsforschung, Forschungssoftware und Dateninfrastruktur am Fachgebiet Klimatologie.",
    },
    {
      name: "Freie Universität Berlin",
      note: "Lehre und technische Arbeit in quantitativen geowissenschaftlichen Lehrveranstaltungen.",
    },
    {
      name: "Potsdam-Institut für Klimafolgenforschung (PIK)",
      note: "Methoden für kontrafaktische Klimadaten für die ISIMIP-Impact-Attribution-Community.",
    },
  ],
  consultingOfferings: [
    {
      title: "Regionale Klimamodellierung & Klimadaten-Beratung",
      icon: "mdi-weather-partly-cloudy",
      scope: "Modellierung & Validierung",
      description:
        "Experimentdesign, Bewertung von Downscaling- und Stadtklimasimulationen mit WRF, ICON, MPAS, COSMO-CLM und PALM-4U, Bias- und Unsicherheitsanalysen gegen Stations- und Satellitendaten sowie belastbare Klimadiagnostik.",
    },
    {
      title: "Wissenschaftliche Software, Datenpipelines & Full-Stack-Plattformen",
      icon: "mdi-database-cog-outline",
      scope: "Daten-Engineering & Web-/Mobile-Apps",
      description:
        "Reproduzierbare Python-, xarray- und Zarr/NetCDF-Pipelines sowie Full-Stack-Systeme mit TypeScript, Vue 3/Nuxt 4, FastAPI, PostgreSQL/PostGIS, OpenLayers, Capacitor-Mobile und OpenAPI samt automatisierten E2E-Tests.",
    },
    {
      title: "Reproduzierbare Umgebungen, HPC- & Linux-Infrastruktur",
      icon: "mdi-server-network",
      scope: "Systeme, Nix & Speicher",
      description:
        "Beratung zu parallelen BeeGFS-Dateisystemen (Certified Engineer), Linux-Administration mit Ansible, SaltStack, NixOS und deklarativen devenv.nix-Umgebungen, Docker/Traefik-Deployments und Durchsatzoptimierung.",
    },
    {
      title: "Angewandte KI, NLP & agentisches Software-Engineering",
      icon: "mdi-code-tags-check",
      scope: "Angewandtes ML & KI-gestützte Entwicklung",
      description:
        "Angewandte spaCy-, OCR- und lokale PyTorch/Transformers-Pipelines sowie spezifikationsgetriebene, agentische Entwicklungs-Workflows (Claude Code, Antigravity, OpenCode) mit strenger Typprüfung, Linting und automatisierter Verifikation.",
    },
  ],
  consultingShowcase: {
    name: "Alganize Klima- und Bodenintelligenz",
    role: "Chief Scientific Officer; wissenschaftliche und technische Leitung",
    timeframe: "02/2024 – heute",
    summary:
      "Angewandte Klima- und Bodenintelligenz-Plattform: Probenlebenszyklen, Gesundheits-Scoring, Pflegeempfehlungen, Reporting und mehrsprachige Workflows, die Umweltmessungen in operative Entscheidungen übersetzen.",
    stack: [
      "Vue 3",
      "TypeScript",
      "FastAPI",
      "SQLModel",
      "PostgreSQL",
      "Typst",
      "Nix / devenv",
      "Docker",
    ],
    outcomes: [
      "Wissenschaftlich fundierte Scoring- und Empfehlungsworkflows",
      "Reporting-Pipelines von Rohdaten aus Station und Boden bis zum Kundendokument",
      "Wissenschaftliche Qualitätsstandards in Produkt und Analytik",
    ],
    link: EXTERNAL_PROFILES.alganize,
  },
  consultingClients: [
    {
      name: "Alganize GmbH",
      note: "Chief Scientific Officer für wissenschaftliche Strategie, Klima- und Bodenintelligenz-Scoring sowie automatisierte Reporting-Pipelines.",
      url: EXTERNAL_PROFILES.alganize,
    },
    {
      name: "farm-food-climate",
      note: "Angewandte Klima- und Datenanalyse in einem stakeholder-getriebenen Nachhaltigkeitskontext.",
    },
  ],
};
