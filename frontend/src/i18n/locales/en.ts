import { CANONICAL_NAME, EXTERNAL_PROFILES, PUBLIC_EMAIL } from "@/data/identity";

import type { SiteContent } from "@/types/site";

export const messages = {
  lang: { en: "English", de: "Deutsch", es: "Español" },
  a11y: {
    skipToContent: "Skip to content",
    openMenu: "Open navigation menu",
    closeMenu: "Close navigation menu",
    languageSwitcher: "Language selection",
    switchToDark: "Switch to dark theme",
    switchToLight: "Switch to light theme",
    scrollToTop: "Scroll to top",
    footerNavigation: "Footer navigation",
  },
  nav: {
    overview: "Overview",
    cv: "CV",
    publications: "Publications",
    projects: "Projects",
    contact: "Contact",
    consulting: "Consulting",
    researchFocus: "Research Focus",
    garden: "Garden",
    ariaLabel: "Main navigation",
  },
  hero: {
    eyebrow: "BTU Cottbus-Senftenberg · Chair of Atmospheric Processes",
    viewPublications: "Publications",
    viewProjects: "View Projects",
    openCv: "Curriculum Vitae",
    contactMe: "Contact",
    researchFocus: "Research focus",
    currentInterests: "Current PostDoc & GArua",
    currentInterestsDetail:
      "At BTU Cottbus-Senftenberg (Chair of Atmospheric Processes) I investigate regional climate dynamics and cross-scale cloud and precipitation processes over the Galápagos Archipelago in DFG FOR 5938 (GArua). Alongside WRF and COSMO-CLM modelling, I build the data pipelines, validation workflows, and web platforms that turn model output into usable climate information, and apply these methods in applied settings as Chief Scientific Officer at Alganize.",
    coreStrengths: "Core toolkit",
    availability: "Open to research collaborations and applied climate projects",
    orcidLabel: "ORCID",
    btuSpotlightKicker: "Active Research · DFG FOR 5938",
    btuSpotlightCta: "Chair of Atmospheric Processes",
    btuSpotlightProjectCta: "Explore research projects",
  },
  impact: {
    kicker: "At a Glance",
    heading: "Research grounded in models, validated against observations",
    copy: "My work spans the full arc of regional climate science: configuring and running mesoscale models on HPC systems, validating the output against station and satellite observations, and building the data infrastructure that makes the results accessible to other scientists and decision makers.",
  },
  collaborations: {
    kicker: "Research Collaborations",
    heading: "Academic institutions and research partners",
    copy: "My scientific research, doctoral work, and university teaching have been carried out with German universities and climate research institutes.",
  },
  infrastructure: {
    kicker: "Research Computing",
    heading: "From HPC model runs to distributed storage",
    copy: "Regional climate modelling is computationally demanding. I operate the infrastructure my simulations run on: Linux systems, distributed file systems, job orchestration, and the storage and network layers underneath, so long model runs are reliable and reproducible.",
  },
  publicationHighlights: {
    kicker: "Selected Research",
    heading: "Peer-reviewed work on regional climate dynamics",
    copy: "Journal articles and my doctoral dissertation on dynamical downscaling, water balance, precipitation evaluation, and cloud climatology, each validated against independent observations.",
    openDetail: "Open research summary",
    viewAll: "View all research summaries",
  },
  publicationDetail: {
    openSource: "Open publication",
    openDoi: "Open DOI",
    mainFindings: "Main findings",
    whyItMatters: "Why it matters",
    takeaway: "Methods and contribution",
    keyMetrics: "Key facts",
    backToPublications: "Back to all research summaries",
  },
  cv: {
    kicker: "Curriculum Vitae",
    heading: "CV",
    copy: "Academic background, appointments, and technical qualifications in regional climate modelling, climate data engineering, and scientific software.",
    printPdf: "Print / Save as PDF",
    profileTitle: "Profile",
    professionalAppointments: "Appointments",
    education: "Education",
    awardsAndHonors: "Academic distinctions",
    certifications: "Certifications",
    technicalSkills: "Technical skills & methods",
    researchCollaborations: "Research Collaborations",
  },
  career: {
    kicker: "Experience",
    heading: "Appointments across research, teaching, and applied climate science",
    copy: "From mesoscale modelling at Humboldt University, counterfactual climate data at PIK, and doctoral research at TU Berlin to postdoctoral research at BTU Cottbus-Senftenberg and scientific leadership at Alganize, the common thread is rigorous climate analysis and the software that supports it.",
    viewAll: "View full experience",
  },
  publications: {
    kicker: "Research",
    heading: "Publications and research summaries",
    copy: "Peer-reviewed articles and my doctoral dissertation, each with a summary of the question, the methods, the main findings, and why they matter.",
    read: "Read research summary",
    doi: "DOI",
    filterAll: "All",
    empty: "No publications match the current filter.",
    kinds: {
      Journal: "Journal",
      Conference: "Conference",
      Preprint: "Preprint",
      "Book Chapter": "Book Chapter",
      Thesis: "Thesis",
      "Technical Report": "Technical Report",
    },
  },
  articles: {
    open: "Open",
    kinds: {
      Article: "Article",
      Interview: "Interview",
      Editorial: "Editorial",
      Review: "Review",
      Thesis: "Thesis",
      "Technical Report": "Technical Report",
    },
  },
  projects: {
    kicker: "Research Software and Data Systems",
    heading: "Platforms and tools built for climate research",
    copy: "Software I designed and built in the course of my research: geospatial research platforms, standards-based climate data systems, public data portals, and reproducible analysis toolkits.",
    stack: "Stack",
    outcomes: "Contributions",
    viewProject: "Open project",
    viewAll: "View all projects",
    status: {
      Active: "Active",
      Planning: "Planning",
      Completed: "Completed",
    },
  },
  profiles: {
    heading: "External Profiles",
    copy: "Verified academic, code, institutional, and writing profiles across the web.",
    visitProfile: "Open profile",
    comingSoon: "Coming soon",
    categories: {
      Academic: "Academic",
      Code: "Code",
      Professional: "Professional",
      Personal: "Personal",
    },
  },
  researchFocus: {
    kicker: "Research Focus",
    heading: "Areas of expertise",
    copy: "Four closely connected strands run through my work: regional climate modelling, geospatial and applied ML data engineering, full-stack scientific software, and reproducible HPC and agentic AI workflows.",
  },
  consulting: {
    offeringsKicker: "Advisory Capabilities",
    offeringsHeading: "Independent scientific consulting and applied climate engineering",
    offeringsCopy:
      "Alongside my academic research at BTU Cottbus-Senftenberg, I support organisations, startups, and mission-driven teams on climate-data analysis, scientific software systems, and research-computing infrastructure.",
    showcaseKicker: "Applied Leadership Showcase",
    showcaseHeading: "Scientific leadership in applied climate and soil intelligence",
    showcaseCopy:
      "Translating environmental measurements and climate datasets into reproducible scoring, recommendations, and operational reporting.",
    showcaseOutcomes: "Key deliverables",
    showcaseVisit: "Visit Alganize",
    clientsKicker: "Consulting Clients",
    clientsHeading: "Selected commercial and applied engagements",
    clientsCopy:
      "Commercial startups and mission-driven initiatives engaged through independent scientific consulting and applied leadership, separate from academic research collaborations.",
    ctaKicker: "Project Inquiry",
    ctaHeading: "Discuss a consulting or applied climate project",
    ctaCopy:
      "Send a brief outline of your scientific question, dataset, software goal, or infrastructure challenge to explore scope and availability.",
    ctaButton: "Send an inquiry",
    ctaNonBinding:
      "Note: Initial contact via email is non-binding and does not form a binding contract or consulting agreement.",
    homeCalloutKicker: "Applied Climate & Advisory",
    homeCalloutHeading: "Independent scientific consulting",
    homeCalloutCopy:
      "Alongside my academic research at BTU Cottbus-Senftenberg, I advise organisations and climate-tech teams on regional climate modelling, data pipelines, scientific software, and HPC/Linux infrastructure, and serve as Chief Scientific Officer at Alganize.",
    homeCalloutLink: "Explore consulting & applied work",
  },
  contact: {
    kicker: "Contact",
    heading: "Interested in collaboration or applied climate expertise?",
    copy: "I am happy to discuss research collaborations, climate data and modelling questions, teaching, and applied projects at the intersection of climate science and software.",
    emailLabel: "Public Contact",
    locationLabel: "Location",
    primaryCta: "Send an email",
    secondaryCta: "Review my CV",
    openProfile: "Open profile",
    comingSoon: "Coming soon",
  },
  footer: {
    copyright: "© {year} Dr. Benjamin Schmidt",
    location: "Berlin, Germany",
    builtWith: "Built with Vue 3 and TypeScript.",
    tagline:
      "Climate Scientist · Regional Climate Modelling, Downscaling, and Scientific Data Systems",
    legalAriaLabel: "Legal information",
    legal: {
      impressum: "Impressum",
      privacy: "Privacy Policy",
      terms: "Terms of Use",
    },
  },
  pages: {
    cv: {
      title: "CV",
      kicker: "Curriculum Vitae",
      metaTitle: "CV",
      copy: "Academic background, appointments, distinctions, and technical qualifications in climate science and research software.",
    },
    publications: {
      title: "Research",
      kicker: "Publications and Findings",
      metaTitle: "Research",
      copy: "Peer-reviewed publications and my doctoral dissertation, with summaries of the questions, methods, and findings behind each.",
      notFoundTitle: "Research summary not found",
      notFoundCopy:
        "The requested research summary does not exist in this locale or has not been added yet. Return to the research overview to browse the available summaries.",
    },
    projects: {
      title: "Research Projects",
      kicker: "Research Software, Modelling, and HPC",
      metaTitle: "Projects",
      copy: "Academic climate-modelling initiatives, research software, climate data infrastructure, and HPC workflows I build and lead.",
    },
    contact: {
      title: "Contact",
      kicker: "Collaboration and Inquiries",
      metaTitle: "Contact",
      copy: "For research collaborations, climate data and modelling questions, or applied projects, email is the best way to reach me.",
    },
    consulting: {
      title: "Consulting",
      kicker: "Applied Climate Science & Engineering",
      metaTitle: "Consulting",
      copy: "Independent scientific consulting in regional climate modelling, climate-data pipelines, scientific software platforms, and HPC/Linux research infrastructure.",
    },
    impressum: {
      title: "Impressum",
      kicker: "Legal Notice",
      metaTitle: "Impressum",
      copy: "Mandatory provider identification and legal information pursuant to § 5 DDG and § 18 (2) MStV.",
    },
    privacy: {
      title: "Privacy Policy",
      kicker: "Data Protection",
      metaTitle: "Privacy Policy",
      copy: "Information on how personal data is processed on this website in accordance with the GDPR (DSGVO) and TDDDG.",
    },
    terms: {
      title: "Terms of Use",
      kicker: "Legal",
      metaTitle: "Terms of Use",
      copy: "Conditions governing the use of this personal portfolio and curriculum vitae website.",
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
      "Postdoctoral Researcher, BTU Cottbus-Senftenberg · Atmospheric Processes & Regional Climate Modelling",
    location: "Berlin, Germany",
    address: "10589 Berlin-Charlottenburg",
    phone: "Please contact via email",
    email: PUBLIC_EMAIL,
    orcid: EXTERNAL_PROFILES.orcid,
    summary:
      "I am a climate scientist (Dr. rer. nat., Technical University of Berlin) and Postdoctoral Researcher at the Chair of Atmospheric Processes, Brandenburg University of Technology Cottbus-Senftenberg (BTU). My research uses WRF and COSMO-CLM for regional climate modelling and dynamical downscaling across observation-sparse and rapidly changing regions, from the Galápagos Archipelago (DFG FOR 5938 GArua) to the Tibetan Plateau and Berlin-Brandenburg.",
    interests: [
      "Regional climate modelling",
      "Dynamical downscaling",
      "Water balance and hydroclimate",
      "Climate data infrastructure",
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
      value: "PhD, magna cum laude",
      label: "Climatology, TU Berlin (2025)",
      detail:
        "Dissertation on regional dynamical downscaling and water-balance analysis across different regions and time scales.",
    },
    {
      icon: "mdi-file-document-multiple-outline",
      value: "4 journal articles",
      label: "Plus doctoral dissertation",
      detail:
        "Published in the International Journal of Climatology, JGR: Atmospheres, Meteorologische Zeitschrift, and Atmosphere.",
    },
    {
      icon: "mdi-weather-partly-cloudy",
      value: "9+ years",
      label: "Regional climate modelling",
      detail:
        "High-resolution WRF and COSMO-CLM simulations for the Galápagos, Central Asia, and the Berlin-Brandenburg region.",
    },
    {
      icon: "mdi-server-network",
      value: "Models to data portals",
      label: "Climate data infrastructure",
      detail:
        "HPC workflows, standards-based netCDF data systems, and public data portals such as UCO Berlin and the UC2 DMS.",
    },
  ],
  careerStages: [
    {
      period: "10/2026 – present",
      title: "Postdoctoral Researcher",
      institution:
        "Brandenburg University of Technology Cottbus-Senftenberg, Chair of Atmospheric Processes",
      institutionUrl: EXTERNAL_PROFILES.btuChair,
      location: "Cottbus",
      description:
        "Postdoctoral research in regional atmospheric modelling and dynamical downscaling, investigating cross-scale cloud and precipitation processes over the Galápagos Archipelago within the DFG Research Unit FOR 5938 (GArua).",
      focusAreas: [
        "GArua (DFG FOR 5938, subproject A2): cross-scale cloud and precipitation mechanisms over the Galápagos Archipelago using WRF",
        "High-resolution atmospheric modelling, process diagnostics, and validation against station and satellite observations",
        "Reproducible research-software workflows and HPC simulation pipelines",
      ],
    },
    {
      period: "02/2024 – present",
      title: "Chief Scientific Officer",
      institution: "Alganize GmbH",
      location: "Berlin",
      description:
        "Scientific lead for climate-intelligence services in biotech and environmental applications: defining the analytical strategy, setting evidence standards, and translating climate and earth-observation results into decisions.",
      focusAreas: [
        "Define scientific and data strategy for climate-intelligence products",
        "Design analysis, scoring, and reporting workflows from station and soil data",
        "Translate climate and earth-observation results for non-specialist partners",
      ],
    },
    {
      period: "2019 – present",
      title: "Independent Scientific Consultant",
      institution: "Research and applied-climate clients",
      location: "Berlin",
      description:
        "Selected consulting engagements in climate data analysis, scientific software, and research communication for universities and mission-driven organisations.",
      focusAreas: [
        "Climate data analysis, scientific software, and science communication",
        "Engagements for universities and mission-driven organisations",
      ],
    },
    {
      period: "08/2019 – 02/2026",
      title: "Research Associate (PhD)",
      institution: "Technical University of Berlin, Chair of Climatology",
      location: "Berlin",
      description:
        "Doctoral research on regional dynamical downscaling and water balance, alongside leading roles in research software and climate data infrastructure across four long-running projects.",
      focusAreas: [
        "DARWIN: high-resolution WRF downscaling and climate-risk analysis for water resources in the Galápagos",
        "[UC]²: urban climate data standard, UC2 Data Management System, and the UCO Berlin data portal",
        "MaRESS: geospatial research-mapping platform for Earth-system science (NFDI4Earth incubator)",
        "Q-TiP: WRF modelling of quaternary lake-system tipping points in arid Central Asia",
      ],
    },
    {
      period: "10/2019 – 12/2025",
      title: "Lecturer",
      institution: "Free University of Berlin and Technical University of Berlin",
      location: "Berlin",
      description:
        "Designed and taught quantitative courses for geoscience students, from introductory statistics to hands-on remote sensing and scientific programming.",
      focusAreas: [
        "Earth observation with R, statistics with R, and scientific programming",
        "Climatology, urban atmosphere, and remote sensing data analysis",
        "Supervision and mentoring of students with mixed technical backgrounds",
      ],
    },
    {
      period: "02/2019 – 07/2019",
      title: "Research Assistant",
      institution: "Potsdam Institute for Climate Impact Research (PIK), ISIMIP",
      location: "Potsdam",
      description:
        "Contributed to ISI-CFACT, developing the ATTRICI approach for generating counterfactual climate datasets ('what-if' baselines without climate change) from large observational archives.",
      focusAreas: [
        "Statistical modelling for counterfactual climate data in Python",
        "Processing workflows for large model and observation archives",
      ],
    },
    {
      period: "02/2017 – 01/2019",
      title: "Student Research Assistant",
      institution: "Humboldt University of Berlin, Climate Geography",
      location: "Berlin",
      description:
        "Mesoscale climate modelling of heat waves in Berlin using COSMO-CLM with the Double Canyon Energy Parameterization urban canopy scheme.",
      focusAreas: [
        "Urban climate projections and thermal-stress analysis for Berlin",
        "Data collection, preparation, and reproducible analysis workflows",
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
        "Introduces and validates the Galápagos Atmosphere Reanalysis (GAR), a high-resolution dynamical downscaling product that turns coarse reanalysis data into locally usable climate information for the archipelago.",
      tags: ["WRF", "Dynamical downscaling", "Validation", "Galápagos"],
      doi: "10.1002/joc.8924",
      oneLiner:
        "A validated 2 km atmospheric reanalysis for the Galápagos, built with WRF from coarse global reanalysis input.",
      findings: [
        "GAR provides a mesoscale climate dataset for a region with sparse and uneven observations.",
        "Validation shows very strong agreement for air temperature and specific humidity, and medium-to-strong agreement for daily precipitation.",
        "Spatial climate patterns depend strongly on altitude, with dry-season orographic precipitation and wet-season thermally driven convection.",
      ],
      whyItMatters:
        "The Galápagos are a global biodiversity reference site with almost no long-term climate observations. A validated high-resolution dataset gives ecologists, hydrologists, and planners a reliable basis for local climate assessments.",
      takeaway:
        "WRF v4.3.3 dynamical downscaling of ERA5 to 2 km, evaluated systematically against island station observations across variables, seasons, and elevation bands.",
      metrics: [
        "2 km spatial resolution",
        "2-hour output interval",
        "WRF v4.3.3",
        "Validated against station observations",
      ],
      link: "https://doi.org/10.1002/joc.8924",
    },
    {
      slug: "gar-trend-analysis",
      title:
        "Regional Dynamical Downscaling and Analysis of Water Balance Across Different Regions and Time Scales",
      outlet: "Doctoral dissertation, Technical University of Berlin",
      published: "2025-04-01",
      kind: "Thesis",
      authors: "Schmidt, B.",
      summary:
        "Doctoral dissertation (magna cum laude) on regional dynamical downscaling and water-balance analysis, including a GAR-based trend analysis separating short-term variability from long-term atmospheric change in the Galápagos.",
      tags: ["Regional climate modelling", "Water balance", "Climate trends"],
      oneLiner:
        "High-resolution regional climate modelling used to analyse water balance and to separate ENSO-driven variability from long-term change.",
      findings: [
        "Year-to-year variability in temperature, humidity, and precipitation in the Galápagos is dominated by ENSO-related anomalies.",
        "No statistically significant long-term trends emerge in the key near-surface variables over the study period.",
        "Tropospheric layers nevertheless show warming-related structural change, including increasing layer thickness linked to rising potential temperature.",
      ],
      whyItMatters:
        "Separating signal from noise in short, highly variable records is one of the central methodological problems of regional climate science. The dissertation shows how high-resolution downscaling and careful statistics make that separation defensible.",
      takeaway:
        "Multi-region WRF downscaling combined with water-balance closure analysis and trend statistics on the ~4 km GAR grid.",
      metrics: [
        "Magna cum laude",
        "~4 km GAR grid",
        "No significant near-surface trends",
        "Tropospheric warming signal identified",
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
        "Evaluates and substantially improves a multi-decade high-resolution precipitation analysis for Berlin-Brandenburg by revising model physics and forcing.",
      tags: ["CER v2", "Precipitation", "Model evaluation"],
      doi: "10.1127/metz/2024/1233",
      oneLiner:
        "Three decades of regional precipitation reanalysis, systematically re-evaluated and improved against observations.",
      findings: [
        "CER v2 substantially improves precipitation performance over the earlier CER configuration.",
        "The best-performing setup combines the Kain-Fritsch cumulus scheme with Thompson microphysics.",
        "CER v2 outperforms both CER v1 and ERA5 in winter, spring, and autumn; summer convection remains the hardest regime.",
      ],
      whyItMatters:
        "Long, consistent, high-resolution precipitation records are the backbone of urban water management and climate adaptation planning. Honest benchmarking shows both what improved and where limits remain.",
      takeaway:
        "Systematic physics-sensitivity experiments and 30-year validation against station observations, with transparent bias and error statistics.",
      metrics: [
        "30 years of validation",
        "94% lower annual median bias vs ERA5",
        "55% lower annual RMSD vs CER v1",
        "44-year dataset span",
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
        "Satellite-based climatology of how cloud frequency varies with terrain, season, altitude, and ENSO conditions across the Galápagos.",
      tags: ["MODIS", "Cloud climatology", "Remote sensing"],
      doi: "10.3390/atmos14081225",
      oneLiner:
        "A MODIS-based cloud climatology showing how terrain, trade winds, and ENSO shape moisture regimes across the archipelago.",
      findings: [
        "Cloud frequency varies strongly with season, year, terrain, and island position rather than behaving as a uniform regional signal.",
        "The highest cloud frequencies occur at mid-elevations on southeast-facing slopes exposed to the trade winds.",
        "ENSO conditions materially alter both overall cloudiness and the strength of topographic contrasts.",
      ],
      whyItMatters:
        "Cloud and fog water are a critical moisture source for the Galápagos highlands. Understanding where and when clouds form underpins both ecological research and the validation of regional climate models such as GAR.",
      takeaway:
        "Terrain-aware analysis of the full MODIS cloud mask archive, linking observed spatial patterns to physical climate drivers.",
      metrics: [
        "MODIS cloud mask archive",
        "Distinct regimes above ~900 m",
        "El Niño 2015 vs La Niña 2007 contrasts",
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
        "Regional climate-modelling study of how large-scale circulation and topography control basin-scale water balance under Mid-Pliocene warm-climate conditions.",
      tags: ["Water balance", "Paleoclimate", "Regional climate modelling"],
      doi: "10.1029/2020JD033965",
      oneLiner:
        "High-resolution regional modelling explains why a Tibetan Plateau basin held large lakes under a warmer Mid-Pliocene climate.",
      findings: [
        "Mid-Pliocene climate forcing increases the basin's annual water balance relative to present-day conditions.",
        "The shift is driven by stronger moisture inflow across the western boundary and weaker outflow across the eastern boundary.",
        "The mechanism links large-scale circulation changes with regional topographic control.",
      ],
      whyItMatters:
        "The Mid-Pliocene, with CO₂ concentrations near today's (~400 ppm), is a key analogue for future climate. Understanding its regional hydrology constrains how arid Central Asia may respond to sustained warming.",
      takeaway:
        "WRF downscaling of ECHAM5 Mid-Pliocene and pre-industrial simulations with explicit atmospheric moisture-budget analysis.",
      metrics: [
        "Mid-Pliocene ~400 ppm CO₂ analogue",
        "WRF downscaling of ECHAM5",
        "Basin-scale moisture-budget closure",
      ],
      link: "https://doi.org/10.1029/2020JD033965",
    },
  ],
  projects: [
    {
      name: "GArua: Cross-Scale Galápagos Cloud & Precipitation Processes (DFG FOR 5938, Subproject A2)",
      role: "Postdoctoral Researcher, BTU Cottbus-Senftenberg (Chair of Atmospheric Processes)",
      status: "Active",
      timeframe: "10/2026 – present",
      summary:
        "Investigating cross-scale cloud and precipitation mechanisms over the Galápagos Archipelago using high-resolution WRF simulations within DFG Research Unit FOR 5938 (GArua), subproject A2.",
      stack: ["WRF", "Python", "xarray", "NetCDF", "CDO", "Nix / devenv", "HPC"],
      outcomes: [
        "High-resolution WRF modelling of cross-scale cloud and precipitation processes over the Galápagos",
        "Process diagnostics linking synoptic circulation, trade winds, terrain, and highland moisture",
        "Systematic evaluation against island station observations and satellite cloud products",
      ],
      link: EXTERNAL_PROFILES.btuChair,
    },
    {
      name: "DARWIN Climate Data Engineering",
      role: "Lead developer for model-data processing, standards, and analysis dashboard",
      status: "Completed",
      timeframe: "2019 – 2026",
      summary:
        "Python data-engineering library and companion scientist-facing web dashboard for DARWIN: WRF/GAR post-processing, CF-compliant NetCDF and Zarr products, station remapping, model validation, trend analysis, and interactive climate diagnostics for Galápagos water resources.",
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
        "Reproducible CF-compliant NetCDF and Zarr pipelines for multi-terabyte WRF archives",
        "Automated station-comparison, remapping, and trend-analysis workflows with interactive web diagnostics",
        "Analysis backbone for the GAR validation and trend publications",
      ],
      link: "https://vhrz669.hrz.uni-marburg.de/darwin/home.do",
    },
    {
      name: "MaRESS: Mapping Research in Earth System Science",
      role: "Lead developer, NFDI4Earth Incubator project",
      status: "Completed",
      timeframe: "2023 – 2026",
      summary:
        "Full-stack geospatial platform that ingests Earth-system publications, enriches them with NLP-extracted metadata, and makes them explorable through interactive map and graph interfaces backed by PostGIS.",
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
        "Map- and graph-based discovery of research locations and dependencies",
        "NLP/OCR metadata enrichment pipeline for scientific PDFs",
        "Spatial analysis workflows: region upload, buffering, clipping, proximity search",
      ],
      link: "https://www.nfdi4earth.de/2participate/incubator-lab",
    },
    {
      name: "[UC]² Data Management System",
      role: "Developer for validation, metadata, and data-exchange workflows",
      status: "Completed",
      timeframe: "2019 – 2025",
      summary:
        "Standards-based data management system for the [UC]² urban climate research programme: upload, conformity checking against the [UC]² netCDF data standard, metadata extraction, permissions, and controlled data exchange between institutions.",
      stack: ["Vue", "Django", "DRF", "Python", "NetCDF"],
      outcomes: [
        "Automated conformity checks against the [UC]² data standard",
        "Permissioned metadata catalogue and download workflows",
        "Reliable data exchange layer for a multi-institution research programme",
      ],
      link: "https://dms.klima.tu-berlin.de",
    },
    {
      name: "UCO Berlin: Urban Climate Observatory Portal",
      role: "Developer for the public portal, APIs, and live data views",
      status: "Completed",
      timeframe: "2020 – 2025",
      summary:
        "Public urban-climate data portal for the Urban Climate Observatory Berlin: searchable datasets, geospatial exploration, live measurements, radar products, and open APIs for long-term atmospheric observations.",
      stack: ["Nuxt", "Vue 3", "Django", "PostGIS", "OpenLayers", "Plotly"],
      outcomes: [
        "Public access to long-term urban climate observations for Berlin",
        "Map, table, metadata, and download workflows for heterogeneous datasets",
        "Live environmental monitoring views and open data APIs",
      ],
      link: "https://uco.berlin/",
    },
  ],
  education: [
    {
      period: "04/2025",
      degree: "PhD (Dr. rer. nat.), Climatology",
      institution: "Technical University of Berlin",
      details:
        "Magna cum laude. Dissertation: Regional Dynamical Downscaling and Analysis of Water Balance Across Different Regions and Time Scales.",
    },
    {
      period: "03/2019",
      degree: "MSc, Global Change Geography",
      institution: "Humboldt University of Berlin",
      details:
        "Graduated with distinction (1.2). Climate-change impacts, adaptation, and human-environment systems; Arctic field experience at the University Centre in Svalbard.",
    },
    {
      period: "09/2016",
      degree: "BSc, Physics of the Earth System",
      institution: "CAU Kiel and GEOMAR",
      details: "Meteorology, oceanography, and geophysics.",
    },
  ],
  honors: [
    {
      year: "2025",
      title: "PhD awarded magna cum laude",
      issuer: "Technical University of Berlin",
      description:
        "Doctoral distinction for the dissertation on regional dynamical downscaling and water-balance analysis.",
    },
    {
      year: "2019",
      title: "MSc with distinction",
      issuer: "Humboldt University of Berlin",
      description: "Graduated with distinction (1.2) in Global Change Geography.",
    },
  ],
  certifications: [
    {
      title: "Certified BeeGFS System Engineer",
      issuer: "BeeGFS",
      description:
        "Architecture, configuration, and administration of the BeeGFS parallel file system in performance-critical research-computing environments.",
    },
  ],
  skillGroups: [
    {
      category: "Climate & Earth-System Modelling",
      items: [
        "WRF (v4.8)",
        "ICON",
        "MPAS",
        "COSMO-CLM",
        "PALM-4U",
        "WPS",
        "Dynamical Downscaling",
        "CDO",
        "NetCDF / CF",
        "Zarr",
        "ERA5 / Reanalysis",
        "Model Validation",
      ],
    },
    {
      category: "Scientific Data, Geospatial & Applied ML",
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
      category: "Full-Stack Web & Cross-Platform Apps",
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
      category: "Reproducible Environments, Linux & HPC",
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
      category: "Software Quality & Agentic AI Workflows",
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
      description: "Persistent research identity and publication record.",
      category: "Academic",
    },
    {
      label: "Google Scholar",
      href: EXTERNAL_PROFILES.googleScholar,
      icon: "mdi-school-outline",
      description: "Publication record and citations.",
      category: "Academic",
    },
    {
      label: "GitHub",
      href: EXTERNAL_PROFILES.github,
      icon: "mdi-github",
      description: "Research software, analysis code, and open-source contributions.",
      category: "Code",
    },
    {
      label: "LinkedIn",
      href: EXTERNAL_PROFILES.linkedin,
      icon: "mdi-linkedin",
      description: "Professional profile and appointments.",
      category: "Professional",
    },
    {
      label: "BTU Chair of Atmospheric Processes",
      href: EXTERNAL_PROFILES.btuChair,
      icon: "mdi-web",
      description:
        "Institutional chair page at Brandenburg University of Technology Cottbus-Senftenberg.",
      category: "Academic",
    },
    {
      label: "Digital Garden",
      href: EXTERNAL_PROFILES.digitalGarden,
      icon: "mdi-sprout-outline",
      description:
        "Public working notes on climate science, scientific computing, NixOS, and research workflows.",
      category: "Personal",
    },
  ],
  researchFocus: [
    {
      title: "Regional climate modelling and downscaling",
      icon: "mdi-weather-partly-cloudy",
      description:
        "High-resolution WRF (v4.8), ICON, MPAS, COSMO-CLM, and PALM-4U simulations driven by ERA5 reanalysis and GCM forcing, covering physics-sensitivity experiments, automated HPC campaigns, and systematic validation against station and satellite observations.",
    },
    {
      title: "Climate, geospatial & applied ML data engineering",
      icon: "mdi-database-cog-outline",
      description:
        "Reproducible Python, xarray, Dask, and CDO pipelines for CF-compliant NetCDF and Zarr archives, geospatial PostGIS analytics, community data standards ([UC]²), and applied NLP/OCR and PyTorch enrichment pipelines.",
    },
    {
      title: "Full-stack scientific software & web platforms",
      icon: "mdi-monitor-dashboard",
      description:
        "Typed full-stack research portals, APIs, and interactive diagnostics built with TypeScript, Vue 3, Nuxt 4, FastAPI, PostgreSQL/PostGIS, OpenLayers, and ECharts—from DARWIN dashboards and MaRESS to UC2 DMS and UCO Berlin.",
    },
    {
      title: "Reproducible computing, HPC & agentic AI workflows",
      icon: "mdi-code-tags-check",
      description:
        "Declarative NixOS and devenv.nix environments, BeeGFS/Linux HPC infrastructure, cryptographically verified artifact delivery, and spec-driven AI-assisted engineering with Claude Code, Antigravity, and OpenCode backed by strict test and linting harnesses.",
    },
  ],
  infrastructure: [
    {
      title: "HPC and distributed storage",
      icon: "mdi-harddisk",
      description:
        "Certified BeeGFS System Engineer. Hands-on experience with parallel file systems, metadata and storage targets, RAID design, and the storage trade-offs of multi-terabyte model archives.",
    },
    {
      title: "Linux, Nix & reproducible environments",
      icon: "mdi-console-network-outline",
      description:
        "Linux systems administration with SaltStack, Ansible, Proxmox, and NixOS alongside declarative devenv.nix developer shells, Docker Compose, uv, pnpm, and automated CI pipelines.",
    },
    {
      title: "Model-execution & delivery workflows",
      icon: "mdi-server-network",
      description:
        "Automated WRF campaign orchestration, job watchers, InfiniBand networking, storage throughput tuning, and cryptographically signed artifact delivery for reproducible post-processing chains.",
    },
  ],
  researchCollaborations: [
    {
      name: "Brandenburg University of Technology Cottbus-Senftenberg",
      note: "Postdoctoral research at the Chair of Atmospheric Processes on cross-scale Galápagos cloud and precipitation processes (DFG FOR 5938 GArua).",
      url: EXTERNAL_PROFILES.btuChair,
    },
    {
      name: "Technical University of Berlin",
      note: "Doctoral research, research software, and data infrastructure at the Chair of Climatology.",
    },
    {
      name: "Free University of Berlin",
      note: "Teaching and technical work in quantitative geoscience courses.",
    },
    {
      name: "Potsdam Institute for Climate Impact Research (PIK)",
      note: "Counterfactual climate data methods for the ISIMIP impact-attribution community.",
    },
  ],
  consultingOfferings: [
    {
      title: "Regional climate modelling & climate-data advisory",
      icon: "mdi-weather-partly-cloudy",
      scope: "Modelling & Validation",
      description:
        "Experiment design, WRF, ICON, MPAS, COSMO-CLM, and PALM-4U downscaling and urban-climate review, bias and uncertainty evaluation against station and satellite records, and decision-ready climate diagnostics.",
    },
    {
      title: "Scientific software, data pipelines & full-stack platforms",
      icon: "mdi-database-cog-outline",
      scope: "Data Engineering & Web/Mobile Apps",
      description:
        "Reproducible Python, xarray, and Zarr/NetCDF pipelines alongside full-stack TypeScript, Vue 3/Nuxt 4, FastAPI, PostgreSQL/PostGIS, OpenLayers, Capacitor mobile, and OpenAPI systems with automated E2E testing.",
    },
    {
      title: "Reproducible environments, HPC & Linux infrastructure",
      icon: "mdi-server-network",
      scope: "Systems, Nix & Storage",
      description:
        "Certified BeeGFS parallel storage consulting, Linux administration with Ansible, SaltStack, NixOS, and declarative devenv.nix environments, Docker/Traefik deployments, and simulation throughput tuning.",
    },
    {
      title: "Applied AI, NLP & agentic software engineering",
      icon: "mdi-code-tags-check",
      scope: "Applied ML & AI-Assisted Delivery",
      description:
        "Applied spaCy, OCR, and local PyTorch/Transformers pipelines alongside spec-driven, agentic engineering workflows (Claude Code, Antigravity, OpenCode) backed by strict typechecking, linting, and automated verification.",
    },
  ],
  consultingShowcase: {
    name: "Alganize Climate and Soil Intelligence",
    role: "Chief Scientific Officer; scientific and technical lead",
    timeframe: "02/2024 – present",
    summary:
      "Applied climate- and soil-intelligence platform: sample lifecycles, health scoring, care recommendations, reporting, and multilingual workflows that turn environmental measurements into operational decisions.",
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
      "Scientifically grounded scoring and recommendation workflows",
      "Reporting pipelines from raw station and soil data to client documents",
      "Scientific quality standards across product and analytics",
    ],
    link: EXTERNAL_PROFILES.alganize,
  },
  consultingClients: [
    {
      name: "Alganize GmbH",
      note: "Chief Scientific Officer leading scientific strategy, climate- and soil-intelligence scoring, and automated reporting pipelines.",
      url: EXTERNAL_PROFILES.alganize,
    },
    {
      name: "farm-food-climate",
      note: "Applied climate and data analysis in a stakeholder-driven sustainability context.",
    },
  ],
};
