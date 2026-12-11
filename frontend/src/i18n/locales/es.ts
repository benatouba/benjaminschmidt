import { CANONICAL_NAME, EXTERNAL_PROFILES, PUBLIC_EMAIL } from "@/data/identity";

import type { SiteContent } from "@/types/site";

export const messages = {
  lang: { en: "English", de: "Deutsch", es: "Español" },
  a11y: {
    skipToContent: "Ir al contenido",
    openMenu: "Abrir menú de navegación",
    closeMenu: "Cerrar menú de navegación",
    languageSwitcher: "Selección de idioma",
    switchToDark: "Cambiar a modo oscuro",
    switchToLight: "Cambiar a modo claro",
    scrollToTop: "Volver arriba",
    footerNavigation: "Navegación del pie de página",
  },
  nav: {
    overview: "Inicio",
    cv: "CV",
    publications: "Publicaciones",
    projects: "Proyectos",
    contact: "Contacto",
    consulting: "Consultoría",
    researchFocus: "Líneas de investigación",
    garden: "Jardín",
    ariaLabel: "Navegación principal",
  },
  hero: {
    eyebrow: "BTU Cottbus-Senftenberg · Cátedra de Procesos Atmosféricos",
    viewPublications: "Publicaciones",
    viewProjects: "Ver proyectos",
    openCv: "Curriculum Vitae",
    contactMe: "Contacto",
    researchFocus: "Enfoque de investigación",
    currentInterests: "Investigación postdoctoral y GArua",
    currentInterestsDetail:
      "En la BTU Cottbus-Senftenberg (Cátedra de Procesos Atmosféricos) investigo la dinámica climática regional y los procesos multiescala de nubes y precipitación sobre el archipiélago de Galápagos dentro de la unidad DFG FOR 5938 (GArua). Además de la modelización con WRF y COSMO-CLM, desarrollo canalizaciones de datos, flujos de validación y plataformas web que convierten los resultados de los modelos en información climática utilizable, y aplico estos métodos en contextos aplicados como Chief Scientific Officer en Alganize.",
    coreStrengths: "Herramientas principales",
    availability: "Abierto a colaboraciones de investigación y proyectos climáticos aplicados",
    orcidLabel: "ORCID",
    btuSpotlightKicker: "Investigación activa · DFG FOR 5938",
    btuSpotlightCta: "Cátedra de Procesos Atmosféricos",
    btuSpotlightProjectCta: "Explorar proyectos de investigación",
  },
  impact: {
    kicker: "De un vistazo",
    heading: "Investigación basada en modelos, validada con observaciones",
    copy: "Mi trabajo abarca todo el arco de la ciencia climática regional: configurar y ejecutar modelos mesoescalares en sistemas HPC, validar los resultados con observaciones de estaciones y satélites, y construir la infraestructura de datos que hace los resultados accesibles a la ciencia y a quienes toman decisiones.",
  },
  collaborations: {
    kicker: "Colaboraciones de investigación",
    heading: "Instituciones académicas y socios de investigación",
    copy: "Mi investigación científica, mi doctorado y mi docencia universitaria se han desarrollado junto a universidades alemanas e institutos de investigación climática.",
  },
  infrastructure: {
    kicker: "Computación científica",
    heading: "De las simulaciones en HPC al almacenamiento distribuido",
    copy: "La modelización climática regional es computacionalmente exigente. Opero la infraestructura sobre la que corren mis simulaciones: sistemas Linux, sistemas de archivos distribuidos, orquestación de trabajos y las capas de almacenamiento y red subyacentes, para que las simulaciones largas sean fiables y reproducibles.",
  },
  publicationHighlights: {
    kicker: "Investigación seleccionada",
    heading: "Trabajos revisados por pares sobre dinámica climática regional",
    copy: "Artículos científicos y mi tesis doctoral sobre reducción de escala dinámica, balance hídrico, evaluación de precipitación y climatología de nubes, todos validados con observaciones independientes.",
    openDetail: "Abrir resumen de investigación",
    viewAll: "Ver todos los resúmenes de investigación",
  },
  publicationDetail: {
    openSource: "Abrir publicación",
    openDoi: "Abrir DOI",
    mainFindings: "Resultados principales",
    whyItMatters: "Por qué es relevante",
    takeaway: "Métodos y contribución",
    keyMetrics: "Datos clave",
    backToPublications: "Volver a todos los resúmenes de investigación",
  },
  cv: {
    kicker: "Curriculum Vitae",
    heading: "CV",
    copy: "Formación académica, cargos y cualificaciones técnicas en modelización climática regional, ingeniería de datos climáticos y software científico.",
    printPdf: "Imprimir / Guardar como PDF",
    profileTitle: "Perfil",
    professionalAppointments: "Cargos",
    education: "Formación",
    awardsAndHonors: "Distinciones académicas",
    certifications: "Certificaciones",
    technicalSkills: "Habilidades técnicas y métodos",
    researchCollaborations: "Colaboraciones de investigación",
  },
  career: {
    kicker: "Trayectoria",
    heading: "Etapas en investigación, docencia y ciencia climática aplicada",
    copy: "Desde la modelización mesoescalar en la Universidad Humboldt, los datos climáticos contrafactuales en el PIK y mi doctorado en la TU Berlin hasta la investigación postdoctoral en la BTU Cottbus-Senftenberg y la dirección científica en Alganize: el hilo conductor es el análisis climático riguroso y el software que lo sostiene.",
    viewAll: "Ver toda la trayectoria",
  },
  publications: {
    kicker: "Investigación",
    heading: "Publicaciones y resúmenes de investigación",
    copy: "Artículos revisados por pares y mi tesis doctoral, cada uno con un resumen de la pregunta, los métodos, los resultados principales y su relevancia.",
    read: "Leer resumen de investigación",
    doi: "DOI",
    filterAll: "Todos",
    empty: "Ninguna publicación coincide con el filtro actual.",
    kinds: {
      Journal: "Revista",
      Conference: "Congreso",
      Preprint: "Preprint",
      "Book Chapter": "Capítulo de libro",
      Thesis: "Tesis",
      "Technical Report": "Informe técnico",
    },
  },
  articles: {
    open: "Abrir",
    kinds: {
      Article: "Artículo",
      Interview: "Entrevista",
      Editorial: "Editorial",
      Review: "Reseña",
      Thesis: "Tesis",
      "Technical Report": "Informe técnico",
    },
  },
  projects: {
    kicker: "Software de investigación y sistemas de datos",
    heading: "Plataformas y herramientas construidas para la investigación climática",
    copy: "Software que diseñé y desarrollé en el curso de mi investigación: plataformas geoespaciales, sistemas de datos climáticos basados en estándares, portales públicos de datos y herramientas de análisis reproducible.",
    stack: "Stack",
    outcomes: "Contribuciones",
    viewProject: "Abrir proyecto",
    viewAll: "Ver todos los proyectos",
    status: {
      Active: "Activo",
      Planning: "En planificación",
      Completed: "Finalizado",
    },
  },
  profiles: {
    heading: "Perfiles externos",
    copy: "Perfiles académicos, de código, institucionales y notas públicas verificables.",
    visitProfile: "Abrir perfil",
    comingSoon: "Próximamente",
    categories: {
      Academic: "Académico",
      Code: "Código",
      Professional: "Profesional",
      Personal: "Personal",
    },
  },
  researchFocus: {
    kicker: "Líneas de investigación",
    heading: "Áreas de especialización",
    copy: "Cuatro líneas estrechamente conectadas atraviesan mi trabajo: modelización climática regional, ingeniería de datos geoespaciales y ML aplicado, software científico full-stack y flujos reproducibles de HPC e IA agéntica.",
  },
  consulting: {
    offeringsKicker: "Servicios de asesoría",
    offeringsHeading: "Consultoría científica independiente e ingeniería climática aplicada",
    offeringsCopy:
      "Junto con mi investigación académica en la BTU Cottbus-Senftenberg, apoyo a organizaciones, startups y equipos con misión ambiental en análisis de datos climáticos, sistemas de software científico e infraestructura de computación científica.",
    showcaseKicker: "Dirección científica aplicada",
    showcaseHeading: "Liderazgo científico en inteligencia climática y de suelos",
    showcaseCopy:
      "Traduciendo mediciones ambientales y conjuntos de datos climáticos en puntuaciones reproducibles, recomendaciones e informes operativos.",
    showcaseOutcomes: "Entregables clave",
    showcaseVisit: "Visitar Alganize",
    clientsKicker: "Clientes de consultoría",
    clientsHeading: "Proyectos comerciales y aplicados seleccionados",
    clientsCopy:
      "Startups comerciales e iniciativas aplicadas atendidas mediante consultoría científica independiente y dirección técnica, claramente separadas de las colaboraciones académicas de investigación.",
    ctaKicker: "Consulta de proyecto",
    ctaHeading: "Conversemos sobre un proyecto de consultoría o clima aplicado",
    ctaCopy:
      "Envíe una breve descripción de su pregunta científica, conjunto de datos, objetivo de software o reto de infraestructura para evaluar el alcance y la disponibilidad.",
    ctaButton: "Enviar una consulta",
    ctaNonBinding:
      "Nota: El contacto inicial por correo electrónico es no vinculante y no constituye un contrato vinculante ni un acuerdo de consultoría.",
    homeCalloutKicker: "Clima aplicado y asesoría",
    homeCalloutHeading: "Consultoría científica independiente",
    homeCalloutCopy:
      "Junto con mi investigación académica en la BTU Cottbus-Senftenberg, asesoro a organizaciones y equipos climáticos en modelización regional, canalizaciones de datos, software científico e infraestructura HPC/Linux, y dirijo el área científica en Alganize.",
    homeCalloutLink: "Explorar consultoría y trabajo aplicado",
  },
  contact: {
    kicker: "Contacto",
    heading: "¿Interesado en colaborar o en experiencia climática aplicada?",
    copy: "Estaré encantado de conversar sobre colaboraciones de investigación, cuestiones de datos y modelización climática, docencia y proyectos aplicados en la intersección entre ciencia del clima y software.",
    emailLabel: "Contacto público",
    locationLabel: "Ubicación",
    primaryCta: "Enviar un correo",
    secondaryCta: "Ver mi CV",
    openProfile: "Abrir perfil",
    comingSoon: "Próximamente",
  },
  footer: {
    copyright: "© {year} Dr. Benjamin Schmidt",
    location: "Berlín, Alemania",
    builtWith: "Creado con Vue 3 y TypeScript.",
    tagline:
      "Científico del clima · Modelización climática regional, downscaling y sistemas de datos científicos",
    legalAriaLabel: "Información legal",
    legal: {
      impressum: "Aviso legal (Impressum)",
      privacy: "Política de privacidad",
      terms: "Condiciones de uso",
    },
  },
  pages: {
    cv: {
      title: "CV",
      kicker: "Curriculum Vitae",
      metaTitle: "CV",
      copy: "Formación académica, cargos, distinciones y cualificaciones técnicas en ciencia climática y software de investigación.",
    },
    publications: {
      title: "Investigación",
      kicker: "Publicaciones y resultados",
      metaTitle: "Investigación",
      copy: "Publicaciones revisadas por pares y mi tesis doctoral, con resúmenes de las preguntas, los métodos y los resultados de cada una.",
      notFoundTitle: "Resumen de investigación no encontrado",
      notFoundCopy:
        "El resumen de investigación solicitado no existe en este idioma o aún no se ha añadido. Vuelva a la vista general de investigación para explorar los resúmenes disponibles.",
    },
    projects: {
      title: "Proyectos de investigación",
      kicker: "Software de investigación, modelización y HPC",
      metaTitle: "Proyectos",
      copy: "Proyectos académicos de modelización climática, software de investigación, infraestructura de datos climáticos y flujos de trabajo HPC.",
    },
    contact: {
      title: "Contacto",
      kicker: "Colaboración y consultas",
      metaTitle: "Contacto",
      copy: "Para colaboraciones de investigación, cuestiones de datos y modelización climática o proyectos aplicados, el correo electrónico es la mejor vía.",
    },
    consulting: {
      title: "Consultoría",
      kicker: "Ciencia climática aplicada e ingeniería",
      metaTitle: "Consultoría",
      copy: "Consultoría científica independiente en modelización climática regional, canalizaciones de datos climáticos, plataformas de software científico e infraestructura HPC y Linux.",
    },
    impressum: {
      title: "Aviso legal (Impressum)",
      kicker: "Información legal",
      metaTitle: "Aviso legal",
      copy: "Datos identificativos obligatorios del titular conforme al § 5 DDG y § 18 Abs. 2 MStV.",
    },
    privacy: {
      title: "Política de privacidad",
      kicker: "Protección de datos",
      metaTitle: "Política de privacidad",
      copy: "Información sobre el tratamiento de datos personales en este sitio web conforme al RGPD (DSGVO) y la TDDDG.",
    },
    terms: {
      title: "Condiciones de uso",
      kicker: "Legal",
      metaTitle: "Condiciones de uso",
      copy: "Condiciones que regulan el acceso y uso de este sitio web personal de portafolio y currículum vítae.",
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
      "Investigador postdoctoral, BTU Cottbus-Senftenberg · Procesos Atmosféricos y Modelización Climática Regional",
    location: "Berlín, Alemania",
    address: "10589 Berlín-Charlottenburg",
    phone: "Contacto preferiblemente por correo electrónico",
    email: PUBLIC_EMAIL,
    orcid: EXTERNAL_PROFILES.orcid,
    summary:
      "Soy científico del clima (Dr. rer. nat., Universidad Técnica de Berlín) e investigador postdoctoral en la Cátedra de Procesos Atmosféricos de la Universidad Técnica de Brandeburgo Cottbus-Senftenberg (BTU). Mi investigación utiliza WRF y COSMO-CLM para la modelización climática regional y el downscaling dinámico en regiones con pocas observaciones y cambios rápidos, desde el archipiélago de Galápagos (DFG FOR 5938 GArua) hasta la meseta tibetana y Berlín-Brandeburgo.",
    interests: [
      "Modelización climática regional",
      "Downscaling dinámico",
      "Balance hídrico e hidroclima",
      "Infraestructura de datos climáticos",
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
      value: "Doctorado, magna cum laude",
      label: "Climatología, TU Berlin (2025)",
      detail:
        "Tesis sobre reducción de escala dinámica regional y análisis del balance hídrico en distintas regiones y escalas temporales.",
    },
    {
      icon: "mdi-file-document-multiple-outline",
      value: "4 artículos científicos",
      label: "Más la tesis doctoral",
      detail:
        "Publicados en International Journal of Climatology, JGR: Atmospheres, Meteorologische Zeitschrift y Atmosphere.",
    },
    {
      icon: "mdi-weather-partly-cloudy",
      value: "Más de 9 años",
      label: "Modelización climática regional",
      detail:
        "Simulaciones de alta resolución con WRF y COSMO-CLM para Galápagos, Asia Central y la región de Berlín-Brandeburgo.",
    },
    {
      icon: "mdi-server-network",
      value: "Del modelo al portal de datos",
      label: "Infraestructura de datos climáticos",
      detail:
        "Flujos HPC, sistemas de datos netCDF basados en estándares y portales públicos como UCO Berlin y el UC2 DMS.",
    },
  ],
  careerStages: [
    {
      period: "10/2026 – actualidad",
      title: "Investigador postdoctoral",
      institution:
        "Universidad Técnica de Brandeburgo Cottbus-Senftenberg (BTU), Cátedra de Procesos Atmosféricos",
      institutionUrl: EXTERNAL_PROFILES.btuChair,
      location: "Cottbus",
      description:
        "Investigación postdoctoral en modelización atmosférica regional y reducción de escala dinámica sobre mecanismos multiescala de nubes y precipitación en el archipiélago de Galápagos dentro de la unidad de investigación DFG FOR 5938 (GArua).",
      focusAreas: [
        "GArua (DFG FOR 5938, subproyecto A2): mecanismos multiescala de nubes y precipitación sobre el archipiélago de Galápagos con WRF",
        "Modelización atmosférica de alta resolución, diagnóstico de procesos y validación frente a observaciones de estaciones y satélites",
        "Flujos reproducibles de software científico y canalizaciones de simulación en HPC",
      ],
    },
    {
      period: "02/2024 – actualidad",
      title: "Chief Scientific Officer",
      institution: "Alganize GmbH",
      location: "Berlín",
      description:
        "Dirección científica de servicios de inteligencia climática en aplicaciones biotecnológicas y ambientales: definir la estrategia analítica, fijar estándares de evidencia y traducir resultados climáticos y de observación de la Tierra en decisiones.",
      focusAreas: [
        "Definir la estrategia científica y de datos para productos de inteligencia climática",
        "Diseñar flujos de análisis, puntuación e informes a partir de datos de estaciones y suelo",
        "Traducir resultados climáticos y de observación terrestre para socios no especialistas",
      ],
    },
    {
      period: "2019 – actualidad",
      title: "Consultor científico independiente",
      institution: "Clientes de investigación y clima aplicado",
      location: "Berlín",
      description:
        "Encargos de consultoría seleccionados en análisis de datos climáticos, software científico y comunicación de la investigación para universidades y organizaciones con misión social.",
      focusAreas: [
        "Análisis de datos climáticos, software científico y comunicación científica",
        "Encargos para universidades y organizaciones con misión social",
      ],
    },
    {
      period: "08/2019 – 02/2026",
      title: "Investigador asociado (doctorado)",
      institution: "Universidad Técnica de Berlín, Cátedra de Climatología",
      location: "Berlín",
      description:
        "Investigación doctoral sobre reducción de escala dinámica regional y balance hídrico, junto con roles principales en software de investigación e infraestructura de datos climáticos en cuatro proyectos de larga duración.",
      focusAreas: [
        "DARWIN: downscaling WRF de alta resolución y análisis de riesgo climático para los recursos hídricos de Galápagos",
        "[UC]²: estándar de datos de clima urbano, sistema de gestión de datos UC2 y el portal UCO Berlin",
        "MaRESS: plataforma geoespacial de mapeo de investigación en ciencias del sistema terrestre (incubadora NFDI4Earth)",
        "Q-TiP: modelización WRF de puntos de inflexión cuaternarios de sistemas lacustres en Asia Central árida",
      ],
    },
    {
      period: "10/2019 – 12/2025",
      title: "Docente",
      institution: "Universidad Libre de Berlín y Universidad Técnica de Berlín",
      location: "Berlín",
      description:
        "Diseño e impartición de cursos cuantitativos para estudiantes de geociencias, desde estadística introductoria hasta teledetección práctica y programación científica.",
      focusAreas: [
        "Observación de la Tierra con R, estadística con R y programación científica",
        "Climatología, atmósfera urbana y análisis de datos de teledetección",
        "Supervisión y mentoría de estudiantes con distintos perfiles técnicos",
      ],
    },
    {
      period: "02/2019 – 07/2019",
      title: "Asistente de investigación",
      institution: "Instituto de Potsdam para la Investigación del Impacto Climático (PIK), ISIMIP",
      location: "Potsdam",
      description:
        "Contribución a ISI-CFACT: desarrollo del enfoque ATTRICI para generar conjuntos de datos climáticos contrafactuales (líneas base «sin cambio climático») a partir de grandes archivos de observaciones.",
      focusAreas: [
        "Modelización estadística de datos climáticos contrafactuales en Python",
        "Flujos de procesamiento para grandes archivos de modelos y observaciones",
      ],
    },
    {
      period: "02/2017 – 01/2019",
      title: "Asistente estudiantil de investigación",
      institution: "Universidad Humboldt de Berlín, Geografía Climática",
      location: "Berlín",
      description:
        "Modelización climática mesoescalar de olas de calor en Berlín con COSMO-CLM y el esquema urbano Double Canyon Energy Parameterization.",
      focusAreas: [
        "Proyecciones de clima urbano y análisis de estrés térmico para Berlín",
        "Recopilación y preparación de datos y flujos de análisis reproducibles",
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
        "Presenta y valida el Galápagos Atmosphere Reanalysis (GAR), un producto de downscaling dinámico de alta resolución que convierte datos de reanálisis groseros en información climática localmente utilizable para el archipiélago.",
      tags: ["WRF", "Downscaling dinámico", "Validación", "Galápagos"],
      doi: "10.1002/joc.8924",
      oneLiner:
        "Un reanálisis atmosférico de 2 km validado para Galápagos, construido con WRF a partir de reanálisis globales groseros.",
      findings: [
        "GAR proporciona un conjunto de datos climáticos mesoescalares para una región con observaciones escasas y desiguales.",
        "La validación muestra una concordancia muy alta para temperatura del aire y humedad específica, y media-alta para la precipitación diaria.",
        "Los patrones climáticos espaciales dependen fuertemente de la altitud, con precipitación orográfica en la estación seca y convección térmica en la estación húmeda.",
      ],
      whyItMatters:
        "Galápagos es un sitio de referencia mundial para la biodiversidad casi sin observaciones climáticas de largo plazo. Un conjunto de datos validado de alta resolución da a la ecología, la hidrología y la planificación una base fiable para evaluaciones climáticas locales.",
      takeaway:
        "Downscaling dinámico con WRF v4.3.3 de ERA5 a 2 km, evaluado sistemáticamente frente a observaciones de estaciones insulares por variables, estaciones del año y bandas de altitud.",
      metrics: [
        "Resolución espacial de 2 km",
        "Salidas cada 2 horas",
        "WRF v4.3.3",
        "Validado con observaciones de estaciones",
      ],
      link: "https://doi.org/10.1002/joc.8924",
    },
    {
      slug: "gar-trend-analysis",
      title:
        "Regional Dynamical Downscaling and Analysis of Water Balance Across Different Regions and Time Scales",
      outlet: "Tesis doctoral, Universidad Técnica de Berlín",
      published: "2025-04-01",
      kind: "Thesis",
      authors: "Schmidt, B.",
      summary:
        "Tesis doctoral (magna cum laude) sobre downscaling dinámico regional y análisis del balance hídrico, incluido un análisis de tendencias basado en GAR que separa la variabilidad de corto plazo del cambio atmosférico de largo plazo en Galápagos.",
      tags: ["Modelización climática regional", "Balance hídrico", "Tendencias climáticas"],
      oneLiner:
        "Modelización climática regional de alta resolución para analizar el balance hídrico y separar la variabilidad ligada a ENSO del cambio de largo plazo.",
      findings: [
        "La variabilidad interanual de temperatura, humedad y precipitación en Galápagos está dominada por anomalías asociadas a ENSO.",
        "No emergen tendencias de largo plazo estadísticamente significativas en las variables clave cerca de la superficie durante el periodo de estudio.",
        "Las capas troposféricas muestran, no obstante, cambios estructurales ligados al calentamiento, incluido el aumento del espesor de capa por el incremento de la temperatura potencial.",
      ],
      whyItMatters:
        "Separar la señal del ruido en registros cortos y muy variables es uno de los problemas metodológicos centrales de la ciencia climática regional. La tesis muestra cómo el downscaling de alta resolución y una estadística cuidadosa hacen esa separación defendible.",
      takeaway:
        "Downscaling WRF multirregional combinado con análisis de cierre del balance hídrico y estadística de tendencias sobre la malla GAR de ~4 km.",
      metrics: [
        "Magna cum laude",
        "Malla GAR de ~4 km",
        "Sin tendencias superficiales significativas",
        "Señal de calentamiento troposférico identificada",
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
        "Evalúa y mejora sustancialmente un análisis de precipitación de alta resolución de varias décadas para Berlín-Brandeburgo mediante la revisión de la física del modelo y los datos de forzamiento.",
      tags: ["CER v2", "Precipitación", "Evaluación de modelos"],
      doi: "10.1127/metz/2024/1233",
      oneLiner:
        "Tres décadas de reanálisis regional de precipitación, reevaluadas y mejoradas sistemáticamente frente a observaciones.",
      findings: [
        "CER v2 mejora sustancialmente el desempeño en precipitación respecto a la configuración CER anterior.",
        "La mejor configuración combina el esquema de cúmulos Kain-Fritsch con la microfísica de Thompson.",
        "CER v2 supera a CER v1 y a ERA5 en invierno, primavera y otoño; la convección estival sigue siendo el régimen más difícil.",
      ],
      whyItMatters:
        "Los registros largos, consistentes y de alta resolución de precipitación son la columna vertebral de la gestión del agua urbana y la planificación de la adaptación climática. Un benchmarking honesto muestra qué mejoró y dónde quedan límites.",
      takeaway:
        "Experimentos sistemáticos de sensibilidad a la física y validación de 30 años frente a observaciones de estaciones, con estadísticas transparentes de sesgo y error.",
      metrics: [
        "30 años de validación",
        "94 % menos sesgo mediano anual vs. ERA5",
        "55 % menos RMSD anual vs. CER v1",
        "44 años de extensión del conjunto de datos",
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
        "Climatología satelital de cómo la frecuencia de nubes varía con el terreno, la estación, la altitud y las condiciones ENSO en Galápagos.",
      tags: ["MODIS", "Climatología de nubes", "Teledetección"],
      doi: "10.3390/atmos14081225",
      oneLiner:
        "Una climatología de nubes basada en MODIS muestra cómo el terreno, los vientos alisios y ENSO configuran los regímenes de humedad del archipiélago.",
      findings: [
        "La frecuencia de nubes varía fuertemente con la estación, el año, el terreno y la posición de cada isla, en lugar de comportarse como una señal regional uniforme.",
        "Las mayores frecuencias de nubes ocurren a altitudes medias en laderas orientadas al sureste, expuestas a los alisios.",
        "Las condiciones ENSO alteran de forma sustancial tanto la nubosidad total como la intensidad de los contrastes topográficos.",
      ],
      whyItMatters:
        "El agua de nubes y niebla es una fuente de humedad crítica para las zonas altas de Galápagos. Entender dónde y cuándo se forman las nubes sustenta tanto la investigación ecológica como la validación de modelos climáticos regionales como GAR.",
      takeaway:
        "Análisis sensible al terreno del archivo completo de máscaras de nubes MODIS, vinculando los patrones espaciales observados con los forzantes físicos del clima.",
      metrics: [
        "Archivo de máscaras de nubes MODIS",
        "Regímenes diferenciados por encima de ~900 m",
        "Contrastes El Niño 2015 vs. La Niña 2007",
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
        "Estudio de modelización climática regional sobre cómo la circulación de gran escala y la topografía controlan el balance hídrico de una cuenca bajo condiciones cálidas del Plioceno medio.",
      tags: ["Balance hídrico", "Paleoclima", "Modelización climática regional"],
      doi: "10.1029/2020JD033965",
      oneLiner:
        "La modelización regional de alta resolución explica por qué una cuenca de la meseta tibetana albergó grandes lagos bajo el clima más cálido del Plioceno medio.",
      findings: [
        "El forzamiento climático del Plioceno medio aumenta el balance hídrico anual de la cuenca respecto a las condiciones actuales.",
        "El cambio se debe a una mayor entrada de humedad por el borde occidental y una menor salida por el borde oriental.",
        "El mecanismo conecta cambios de circulación de gran escala con el control topográfico regional.",
      ],
      whyItMatters:
        "El Plioceno medio, con concentraciones de CO₂ cercanas a las actuales (~400 ppm), es un análogo clave del clima futuro. Comprender su hidrología regional acota cómo podría responder el Asia Central árida a un calentamiento sostenido.",
      takeaway:
        "Downscaling WRF de simulaciones ECHAM5 del Plioceno medio y preindustriales con análisis explícito del balance de humedad atmosférica.",
      metrics: [
        "Análogo de ~400 ppm de CO₂ del Plioceno medio",
        "Downscaling WRF de ECHAM5",
        "Cierre del balance de humedad a escala de cuenca",
      ],
      link: "https://doi.org/10.1029/2020JD033965",
    },
  ],
  projects: [
    {
      name: "GArua: Procesos multiescala de nubes y precipitación en Galápagos (DFG FOR 5938, Subproyecto A2)",
      role: "Investigador postdoctoral, BTU Cottbus-Senftenberg (Cátedra de Procesos Atmosféricos)",
      status: "Active",
      timeframe: "10/2026 – actualidad",
      summary:
        "Investigación de los mecanismos multiescala de nubes y precipitación sobre el archipiélago de Galápagos mediante simulaciones WRF de alta resolución dentro de la unidad de investigación DFG FOR 5938 (GArua), subproyecto A2.",
      stack: ["WRF", "Python", "xarray", "NetCDF", "CDO", "Nix / devenv", "HPC"],
      outcomes: [
        "Modelización WRF de alta resolución de procesos multiescala de nubes y precipitación sobre Galápagos",
        "Diagnósticos de procesos que vinculan circulación sinóptica, vientos alisios, topografía y humedad en tierras altas",
        "Evaluación sistemática frente a observaciones de estaciones insulares y productos satelitales de nubes",
      ],
      link: EXTERNAL_PROFILES.btuChair,
    },
    {
      name: "Ingeniería de datos climáticos DARWIN",
      role: "Desarrollador principal de procesamiento de datos de modelos, estándares y panel de análisis",
      status: "Completed",
      timeframe: "2019 – 2026",
      summary:
        "Biblioteca Python de ingeniería de datos y panel web científico asociado para DARWIN: posprocesamiento WRF/GAR, productos NetCDF y Zarr conformes a CF, remapeo a estaciones, validación de modelos, análisis de tendencias y diagnósticos climáticos interactivos para los recursos hídricos de Galápagos.",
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
        "Canalizaciones reproducibles en NetCDF y Zarr conformes a CF para archivos WRF de varios terabytes",
        "Flujos automatizados de comparación con estaciones, remapeo y análisis de tendencias con diagnóstico web interactivo",
        "Columna vertebral analítica de las publicaciones de validación y tendencias de GAR",
      ],
      link: "https://vhrz669.hrz.uni-marburg.de/darwin/home.do",
    },
    {
      name: "MaRESS: Mapping Research in Earth System Science",
      role: "Desarrollador principal, proyecto de la incubadora NFDI4Earth",
      status: "Completed",
      timeframe: "2023 – 2026",
      summary:
        "Plataforma geoespacial full-stack que ingiere publicaciones de ciencias del sistema terrestre, las enriquece con metadatos extraídos por NLP y las hace explorables mediante interfaces interactivas de mapa y grafo sobre PostGIS.",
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
        "Descubrimiento de ubicaciones y dependencias de investigación mediante mapa y grafo",
        "Canalización NLP/OCR de enriquecimiento de metadatos para PDFs científicos",
        "Flujos de análisis espacial: carga de regiones, buffers, recortes y búsqueda por proximidad",
      ],
      link: "https://www.nfdi4earth.de/2participate/incubator-lab",
    },
    {
      name: "Sistema de gestión de datos [UC]²",
      role: "Desarrollador de validación, metadatos y flujos de intercambio de datos",
      status: "Completed",
      timeframe: "2019 – 2025",
      summary:
        "Sistema de gestión de datos basado en estándares para el programa de investigación de clima urbano [UC]²: carga, verificación de conformidad con el estándar netCDF de [UC]², extracción de metadatos, permisos e intercambio controlado de datos entre instituciones.",
      stack: ["Vue", "Django", "DRF", "Python", "NetCDF"],
      outcomes: [
        "Verificaciones automáticas de conformidad con el estándar de datos [UC]²",
        "Catálogo de metadatos con permisos y flujos de descarga",
        "Capa fiable de intercambio de datos para un programa multiinstitucional",
      ],
      link: "https://dms.klima.tu-berlin.de",
    },
    {
      name: "UCO Berlin: portal del Urban Climate Observatory",
      role: "Desarrollador del portal público, las APIs y las vistas de datos en vivo",
      status: "Completed",
      timeframe: "2020 – 2025",
      summary:
        "Portal público de datos de clima urbano del Urban Climate Observatory Berlin: conjuntos de datos consultables, exploración geoespacial, mediciones en vivo, productos de radar y APIs abiertas para observaciones atmosféricas de largo plazo.",
      stack: ["Nuxt", "Vue 3", "Django", "PostGIS", "OpenLayers", "Plotly"],
      outcomes: [
        "Acceso público a observaciones climáticas urbanas de largo plazo para Berlín",
        "Flujos de mapa, tabla, metadatos y descarga para conjuntos de datos heterogéneos",
        "Monitorización ambiental en vivo y APIs de datos abiertos",
      ],
      link: "https://uco.berlin/",
    },
  ],
  education: [
    {
      period: "04/2025",
      degree: "Doctorado (Dr. rer. nat.), Climatología",
      institution: "Universidad Técnica de Berlín",
      details:
        "Magna cum laude. Tesis: Regional Dynamical Downscaling and Analysis of Water Balance Across Different Regions and Time Scales.",
    },
    {
      period: "03/2019",
      degree: "MSc, Global Change Geography",
      institution: "Universidad Humboldt de Berlín",
      details:
        "Graduado con distinción (1,2). Impactos del cambio climático, adaptación y sistemas humano-ambientales; experiencia de campo ártica en el University Centre in Svalbard.",
    },
    {
      period: "09/2016",
      degree: "BSc, Física del Sistema Terrestre",
      institution: "CAU Kiel y GEOMAR",
      details: "Meteorología, oceanografía y geofísica.",
    },
  ],
  honors: [
    {
      year: "2025",
      title: "Doctorado con magna cum laude",
      issuer: "Universidad Técnica de Berlín",
      description:
        "Distinción doctoral por la tesis sobre downscaling dinámico regional y análisis del balance hídrico.",
    },
    {
      year: "2019",
      title: "MSc con distinción",
      issuer: "Universidad Humboldt de Berlín",
      description: "Graduado con distinción (1,2) en Global Change Geography.",
    },
  ],
  certifications: [
    {
      title: "Certified BeeGFS System Engineer",
      issuer: "BeeGFS",
      description:
        "Arquitectura, configuración y administración del sistema de archivos paralelo BeeGFS en entornos de computación científica críticos en rendimiento.",
    },
  ],
  skillGroups: [
    {
      category: "Modelización climática y del sistema terrestre",
      items: [
        "WRF (v4.8)",
        "ICON",
        "MPAS",
        "COSMO-CLM",
        "PALM-4U",
        "WPS",
        "Downscaling dinámico",
        "CDO",
        "NetCDF / CF",
        "Zarr",
        "ERA5 / Reanálisis",
        "Validación de modelos",
      ],
    },
    {
      category: "Datos científicos, geoespaciales y ML aplicado",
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
      category: "Desarrollo web full-stack y apps multiplataforma",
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
      category: "Entornos reproducibles, Linux y HPC",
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
      category: "Calidad de software y flujos de IA agéntica",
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
      description: "Identidad de investigación persistente y registro de publicaciones.",
      category: "Academic",
    },
    {
      label: "Google Scholar",
      href: EXTERNAL_PROFILES.googleScholar,
      icon: "mdi-school-outline",
      description: "Registro de publicaciones y citas.",
      category: "Academic",
    },
    {
      label: "GitHub",
      href: EXTERNAL_PROFILES.github,
      icon: "mdi-github",
      description: "Software de investigación, código de análisis y contribuciones open source.",
      category: "Code",
    },
    {
      label: "LinkedIn",
      href: EXTERNAL_PROFILES.linkedin,
      icon: "mdi-linkedin",
      description: "Perfil profesional y trayectoria.",
      category: "Professional",
    },
    {
      label: "BTU Cátedra de Procesos Atmosféricos",
      href: EXTERNAL_PROFILES.btuChair,
      icon: "mdi-web",
      description:
        "Página institucional en la Universidad Técnica de Brandeburgo Cottbus-Senftenberg.",
      category: "Academic",
    },
    {
      label: "Jardín digital",
      href: EXTERNAL_PROFILES.digitalGarden,
      icon: "mdi-sprout-outline",
      description:
        "Notas públicas sobre ciencia climática, computación científica, NixOS y flujos de investigación.",
      category: "Personal",
    },
  ],
  researchFocus: [
    {
      title: "Modelización climática regional y downscaling",
      icon: "mdi-weather-partly-cloudy",
      description:
        "Simulaciones de alta resolución con WRF (v4.8), ICON, MPAS, COSMO-CLM y PALM-4U forzadas con reanálisis ERA5 y modelos globales, abarcando experimentos de sensibilidad física, campañas HPC automatizadas y validación sistemática con observaciones de estaciones y satélites.",
    },
    {
      title: "Ingeniería de datos climáticos, geoespaciales y ML aplicado",
      icon: "mdi-database-cog-outline",
      description:
        "Canalizaciones reproducibles con Python, xarray, Dask y CDO para archivos NetCDF y Zarr conformes a CF, analítica espacial en PostGIS, estándares comunitarios ([UC]²) y flujos aplicados de NLP/OCR y PyTorch.",
    },
    {
      title: "Software científico full-stack y plataformas web",
      icon: "mdi-monitor-dashboard",
      description:
        "Portales de investigación tipados, APIs y diagnósticos interactivos desarrollados con TypeScript, Vue 3, Nuxt 4, FastAPI, PostgreSQL/PostGIS, OpenLayers y ECharts, desde paneles de DARWIN y MaRESS hasta UC2 DMS y UCO Berlin.",
    },
    {
      title: "Computación reproducible, HPC y flujos de IA agéntica",
      icon: "mdi-code-tags-check",
      description:
        "Entornos declarativos con NixOS y devenv.nix, infraestructura HPC con BeeGFS y Linux, entrega de artefactos firmada criptográficamente e ingeniería guiada por especificaciones con Claude Code, Antigravity y OpenCode respaldada por pruebas y verificación estrictas.",
    },
  ],
  infrastructure: [
    {
      title: "HPC y almacenamiento distribuido",
      icon: "mdi-harddisk",
      description:
        "Certified BeeGFS System Engineer. Experiencia práctica con sistemas de archivos paralelos, objetivos de metadatos y almacenamiento, diseño RAID y los compromisos de almacenamiento de archivos de modelos de varios terabytes.",
    },
    {
      title: "Linux, Nix y entornos reproducibles",
      icon: "mdi-console-network-outline",
      description:
        "Administración de sistemas Linux con SaltStack, Ansible, Proxmox y NixOS junto con entornos declarativos devenv.nix, Docker Compose, uv, pnpm y canalizaciones CI automatizadas.",
    },
    {
      title: "Flujos de ejecución y entrega de modelos",
      icon: "mdi-server-network",
      description:
        "Orquestación automatizada de campañas WRF, monitores de trabajos, redes InfiniBand, ajuste del rendimiento de almacenamiento y entrega de artefactos firmada criptográficamente para cadenas de posprocesamiento reproducibles.",
    },
  ],
  researchCollaborations: [
    {
      name: "Universidad Técnica de Brandeburgo Cottbus-Senftenberg",
      note: "Investigación postdoctoral en la Cátedra de Procesos Atmosféricos sobre procesos multiescala de nubes y precipitación en Galápagos (DFG FOR 5938 GArua).",
      url: EXTERNAL_PROFILES.btuChair,
    },
    {
      name: "Universidad Técnica de Berlín",
      note: "Investigación doctoral, software de investigación e infraestructura de datos en la Cátedra de Climatología.",
    },
    {
      name: "Universidad Libre de Berlín",
      note: "Docencia y trabajo técnico en cursos cuantitativos de geociencias.",
    },
    {
      name: "Instituto de Potsdam para la Investigación del Impacto Climático (PIK)",
      note: "Métodos de datos climáticos contrafactuales para la comunidad de atribución de impactos de ISIMIP.",
    },
  ],
  consultingOfferings: [
    {
      title: "Modelización climática regional y asesoría de datos climáticos",
      icon: "mdi-weather-partly-cloudy",
      scope: "Modelización y validación",
      description:
        "Diseño experimental, revisión de downscaling y clima urbano con WRF, ICON, MPAS, COSMO-CLM y PALM-4U, evaluación de sesgos e incertidumbre frente a estaciones y satélites y diagnósticos climáticos orientados a decisiones.",
    },
    {
      title: "Software científico, canalizaciones de datos y plataformas full-stack",
      icon: "mdi-database-cog-outline",
      scope: "Ingeniería de datos y apps web/móviles",
      description:
        "Canalizaciones reproducibles en Python, xarray y Zarr/NetCDF junto con plataformas full-stack en TypeScript, Vue 3/Nuxt 4, FastAPI, PostgreSQL/PostGIS, OpenLayers, Capacitor móvil y OpenAPI con pruebas E2E automatizadas.",
    },
    {
      title: "Entornos reproducibles e infraestructura HPC y Linux",
      icon: "mdi-server-network",
      scope: "Sistemas, Nix y almacenamiento",
      description:
        "Asesoría en almacenamiento paralelo BeeGFS (Certified Engineer), administración Linux con Ansible, SaltStack, NixOS y entornos declarativos devenv.nix, despliegues Docker/Traefik y optimización de rendimiento.",
    },
    {
      title: "IA aplicada, NLP e ingeniería de software agéntica",
      icon: "mdi-code-tags-check",
      scope: "ML aplicado y entrega asistida por IA",
      description:
        "Canalizaciones aplicadas con spaCy, OCR y PyTorch/Transformers locales junto con flujos de ingeniería agéntica guiados por especificaciones (Claude Code, Antigravity, OpenCode) con tipado estricto, linting y verificación automatizada.",
    },
  ],
  consultingShowcase: {
    name: "Inteligencia climática y de suelos de Alganize",
    role: "Chief Scientific Officer; dirección científica y técnica",
    timeframe: "02/2024 – actualidad",
    summary:
      "Plataforma aplicada de inteligencia climática y de suelos: ciclos de vida de muestras, puntuación de salud, recomendaciones de cuidado, informes y flujos multilingües que convierten mediciones ambientales en decisiones operativas.",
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
      "Flujos de puntuación y recomendación con base científica",
      "Canalizaciones de informes desde datos brutos de estaciones y suelo hasta documentos para clientes",
      "Estándares científicos de calidad en producto y analítica",
    ],
    link: EXTERNAL_PROFILES.alganize,
  },
  consultingClients: [
    {
      name: "Alganize GmbH",
      note: "Chief Scientific Officer a cargo de la estrategia científica, la puntuación de inteligencia climática y de suelos y las canalizaciones automatizadas de informes.",
      url: EXTERNAL_PROFILES.alganize,
    },
    {
      name: "farm-food-climate",
      note: "Análisis climático y de datos aplicado en un contexto de sostenibilidad orientado a los actores implicados.",
    },
  ],
};
