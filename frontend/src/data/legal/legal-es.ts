import { formatOperatorAddressLines, legalOperator } from "./operator";
import type { LegalDefinitionItem, LegalDocumentsByPage, LegalSection } from "./types";

const authoritativeNotice = {
  text: "Esta versión en español se ofrece únicamente a título informativo. Conforme al derecho alemán, en caso de discrepancia prevalece legalmente la versión en alemán.",
  switchLabel: "Ver versión en alemán",
};

const taxIdDefinitions: LegalDefinitionItem[] = [
  ...(legalOperator.economicId
    ? [
        {
          term: "Número de identificación económica (Wirtschafts-Identifikationsnummer, § 139c AO)",
          value: legalOperator.economicId,
        },
      ]
    : []),
  ...(legalOperator.vatId
    ? [{ term: "Número de identificación del IVA (USt-IdNr.)", value: legalOperator.vatId }]
    : []),
];

const taxIdSections: LegalSection[] =
  taxIdDefinitions.length > 0
    ? [
        {
          id: "tax-ids",
          heading: "Números de identificación conforme al § 5 Abs. 1 Nr. 6 DDG",
          definitions: taxIdDefinitions,
        },
      ]
    : [];

export const legalDocuments: LegalDocumentsByPage = {
  impressum: {
    lastUpdated: "Última actualización: 10 de diciembre de 2026",
    authoritativeNotice,
    sections: [
      {
        id: "provider",
        heading: "Información conforme al § 5 DDG (Ley alemana de servicios digitales)",
        addressLines: formatOperatorAddressLines("es"),
        paragraphs: [
          `Este sitio web (${legalOperator.websiteDomain}) es un perfil académico y profesional personal y currículum vítae operado a título personal por ${legalOperator.name}. No es un sitio web oficial ni es operado por la Universidad Técnica de Brandeburgo Cottbus-Senftenberg (BTU Cottbus-Senftenberg) ni por Alganize GmbH.`,
        ],
      },
      {
        id: "contact",
        heading: "Contacto",
        definitions: [
          {
            term: "Teléfono",
            value: legalOperator.phoneDisplay,
            href: legalOperator.phoneHref,
          },
          {
            term: "Correo electrónico",
            value: legalOperator.email,
            href: `mailto:${legalOperator.email}`,
          },
        ],
      },
      ...taxIdSections,
      {
        id: "editorial-responsibility",
        heading: "Responsable del contenido editorial (§ 18 Abs. 2 MStV)",
        addressLines: formatOperatorAddressLines("es"),
      },
      {
        id: "academic-title",
        heading: "Título académico",
        paragraphs: [
          "Doctor en Ciencias Naturales (Dr. rer. nat.), otorgado por la Technische Universität Berlin, República Federal de Alemania.",
        ],
      },
      {
        id: "dispute-resolution",
        heading: "Resolución de litigios en materia de consumo (§ 36 VSBG)",
        paragraphs: [
          "No estoy dispuesto ni obligado a participar en procedimientos de resolución de litigios ante una junta de arbitraje de consumo.",
        ],
      },
      {
        id: "liability",
        heading: "Responsabilidad sobre contenidos y enlaces externos",
        paragraphs: [
          "Como prestador de servicios, soy responsable de los contenidos propios en estas páginas conforme a las leyes generales alemanas según el § 7 Abs. 1 DDG. No existe, sin embargo, la obligación de supervisar la información ajena transmitida o almacenada ni de investigar circunstancias que indiquen una actividad ilícita. Las obligaciones de retirar o bloquear el uso de información conforme a las leyes generales permanecen inalteradas.",
          "Este sitio web contiene enlaces a sitios web externos de terceros sobre cuyos contenidos no tengo ninguna influencia. El respectivo proveedor u operador es siempre responsable del contenido de las páginas enlazadas. En el momento de incluir los enlaces se comprobó la ausencia de infracciones legales evidentes. En caso de tener conocimiento de alguna infracción, dichos enlaces se retirarán de inmediato.",
        ],
      },
      {
        id: "copyright",
        heading: "Derechos de autor",
        paragraphs: [
          "Los contenidos y obras creados por el operador del sitio en estas páginas están sujetos a la legislación alemana sobre derechos de autor. La reproducción, edición, distribución o cualquier tipo de explotación fuera de los límites legales requiere el consentimiento previo por escrito. Cuando los contenidos no hayan sido creados por el operador o se haga referencia a publicaciones científicas y proyectos de código abierto, se respetan los derechos de autor y las licencias de terceros correspondientes.",
        ],
      },
    ],
  },

  privacy: {
    lastUpdated: "Última actualización: 10 de diciembre de 2026",
    authoritativeNotice,
    sections: [
      {
        id: "controller",
        heading: "1. Responsable del tratamiento",
        paragraphs: [
          "El responsable del tratamiento de datos en este sitio web conforme al Reglamento General de Protección de Datos (RGPD / DSGVO) es:",
        ],
        addressLines: formatOperatorAddressLines("es"),
        definitions: [
          {
            term: "Correo electrónico",
            value: legalOperator.email,
            href: `mailto:${legalOperator.email}`,
          },
          {
            term: "Teléfono",
            value: legalOperator.phoneDisplay,
            href: legalOperator.phoneHref,
          },
        ],
      },
      {
        id: "overview",
        heading: "2. Resumen del tratamiento de datos",
        paragraphs: [
          `Este sitio web (${legalOperator.websiteDomain}) tiene carácter exclusivamente informativo y presenta mi trayectoria académica y profesional, investigación climática, publicaciones, proyectos y datos de contacto.`,
          "No se crean cuentas de usuario, no existen formularios de contacto, no se instalan cookies y no se utilizan servicios de analítica web, publicidad ni seguimiento (en particular, no se emplean Netlify Web Analytics, Cloudflare, Google Analytics ni widgets integrados de redes sociales). Toda la comunicación se cifra mediante HTTPS (TLS).",
        ],
      },
      {
        id: "hosting",
        heading: "3. Alojamiento web y registros del servidor (Netlify)",
        paragraphs: [
          "Este sitio web se aloja exclusivamente a través del proveedor Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, EE. UU.",
          "Al acceder a este sitio web, Netlify recopila y almacena automáticamente por motivos técnicos información estándar en archivos de registro del servidor transmitidos por su navegador:",
        ],
        items: [
          "Dirección IP del dispositivo solicitante",
          "Fecha y hora del acceso",
          "Página o archivo solicitado y código de estado HTTP",
          "Volumen de datos transferido",
          "URL de procedencia (referrer), si la transmite el navegador",
          "Tipo y versión del navegador, así como sistema operativo",
        ],
        definitions: [
          {
            term: "Finalidad",
            value:
              "Entrega técnica fiable del sitio web, estabilidad, seguridad del sistema y prevención de abusos.",
          },
          {
            term: "Base jurídica",
            value:
              "Art. 6 apdo. 1 letra f) del RGPD (interés legítimo en el funcionamiento seguro y fiable del sitio web).",
          },
          {
            term: "Plazo de conservación",
            value:
              "Netlify elimina automáticamente los archivos de registro según sus políticas de retención (habitualmente en un plazo de 30 días), salvo que sea necesaria una conservación más prolongada para investigar incidentes de seguridad.",
          },
          {
            term: "Transferencia a terceros países (EE. UU.)",
            value:
              "El tratamiento puede realizarse en los Estados Unidos. Netlify está certificada en el Marco de Privacidad de Datos UE-EE. UU. (EU-US Data Privacy Framework, decisión de adecuación conforme al art. 45 del RGPD) y utiliza adicionalmente Cláusulas Contractuales Tipo de la UE (art. 46 apdo. 2 letra c) del RGPD).",
          },
        ],
        links: [
          { label: "Política de privacidad de Netlify", href: "https://www.netlify.com/privacy/" },
          {
            label: "Información RGPD y DPA de Netlify",
            href: "https://www.netlify.com/gdpr-ccpa/",
          },
        ],
      },
      {
        id: "storage-fonts",
        heading: "4. Cookies, almacenamiento del navegador y fuentes web",
        paragraphs: [
          "Este sitio web no utiliza cookies.",
          "Para el funcionamiento estrictamente necesario de la interfaz, el sitio web utiliza únicamente tres entradas en el almacenamiento local de su navegador conforme al § 25 Abs. 2 Nr. 2 TDDDG (estrictamente necesario para prestar el servicio digital solicitado; no requiere consentimiento):",
        ],
        items: [
          "localStorage (clave «locale»): guarda localmente en su navegador el idioma de visualización seleccionado (en, de o es) para mantener su preferencia entre visitas. No se envía ningún dato al servidor.",
          "localStorage (clave «theme»): guarda localmente en su navegador el tema de color seleccionado (claro u oscuro) para mantener su preferencia visual entre visitas sin parpadeos. No se envía ningún dato al servidor.",
          "sessionStorage (clave «route-chunk-reload»): marcador técnico temporal de sesión que permite recargar una sola vez en caso de que el navegador solicite un archivo de script obsoleto tras una actualización del sitio, evitando bucles de recarga. Se elimina automáticamente al navegar o al cerrar la pestaña.",
        ],
        definitions: [
          {
            term: "Fuentes alojadas localmente",
            value:
              "Todas las fuentes tipográficas empleadas (Source Sans 3 y Merriweather) están empaquetadas y se sirven directamente desde este sitio web (@fontsource). No se realizan solicitudes a Google Fonts ni a servidores externos de fuentes.",
          },
        ],
      },
      {
        id: "contact-processing",
        heading: "5. Contacto por correo electrónico o teléfono",
        paragraphs: [
          "Si se pone en contacto conmigo por correo electrónico (incluidos los enlaces mailto:) o por teléfono, los datos personales que facilite (como nombre, dirección de correo electrónico, número de teléfono y contenido del mensaje) se tratarán exclusivamente para gestionar y responder a su consulta.",
        ],
        definitions: [
          {
            term: "Base jurídica",
            value:
              "Art. 6 apdo. 1 letra b) del RGPD si la consulta se refiere a la preparación o ejecución de un contrato o colaboración concreta; en los demás casos, art. 6 apdo. 1 letra f) del RGPD (interés legítimo en responder a las consultas recibidas).",
          },
          {
            term: "Plazo de conservación",
            value:
              "Los datos se suprimirán una vez que su consulta haya sido atendida por completo, salvo que existan obligaciones legales de conservación.",
          },
        ],
      },
      {
        id: "external-links",
        heading: "6. Enlaces externos",
        paragraphs: [
          "Este sitio web contiene hipervínculos sencillos hacia sitios web y plataformas externas (entre otros, ORCID, Google Scholar, GitHub, LinkedIn, b-tu.de, páginas DOI y editoriales académicas, sitios de proyectos de investigación y garden.benrlschmidt.de). No se integran complementos, iframes ni scripts de seguimiento de terceros.",
          "La mera visita a este sitio web no transmite datos a dichos terceros. Solo al hacer clic activamente en un enlace externo abandonará este sitio web y pasará a aplicarse la política de privacidad del proveedor correspondiente.",
        ],
      },
      {
        id: "rights",
        heading: "7. Sus derechos conforme al RGPD",
        paragraphs: [
          "En relación con sus datos personales, el RGPD le reconoce los siguientes derechos:",
        ],
        items: [
          "Derecho de acceso a los datos personales tratados (art. 15 del RGPD)",
          "Derecho de rectificación de datos inexactos o incompletos (art. 16 del RGPD)",
          "Derecho de supresión de los datos almacenados (art. 17 del RGPD)",
          "Derecho a la limitación del tratamiento (art. 18 del RGPD)",
          "Derecho a la portabilidad de los datos en un formato estructurado, de uso común y lectura mecánica (art. 20 del RGPD)",
          "Derecho de oposición al tratamiento basado en el art. 6 apdo. 1 letra f) del RGPD por motivos relacionados con su situación particular (art. 21 del RGPD)",
          "Derecho a retirar cualquier consentimiento otorgado en cualquier momento con efecto futuro (art. 7 apdo. 3 del RGPD)",
        ],
        definitions: [
          {
            term: "Ejercicio de derechos",
            value: `Basta con enviar una comunicación informal por correo electrónico a ${legalOperator.email}.`,
            href: `mailto:${legalOperator.email}`,
          },
        ],
      },
      {
        id: "supervisory-authority",
        heading:
          "8. Derecho a presentar una reclamación ante una autoridad de control (art. 77 RGPD)",
        paragraphs: [
          "Sin perjuicio de cualquier otro recurso administrativo o judicial, tiene derecho a presentar una reclamación ante una autoridad de control de protección de datos. La autoridad competente en Berlín es:",
        ],
        addressLines: [
          "Berliner Beauftragte für Datenschutz und Informationsfreiheit",
          "(Comisionada de Protección de Datos y Libertad de Información de Berlín)",
          "Alt-Moabit 59–61",
          "10555 Berlín",
          "Alemania",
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
        heading: "9. Actualizaciones de esta política de privacidad",
        paragraphs: [
          "Esta política de privacidad refleja el estado técnico actual del sitio web. Pueden resultar necesarias modificaciones en caso de cambios técnicos o de novedades legales o reglamentarias. La versión vigente está siempre disponible en /privacy.",
        ],
      },
    ],
  },

  terms: {
    lastUpdated: "Última actualización: 10 de diciembre de 2026",
    authoritativeNotice,
    sections: [
      {
        id: "scope",
        heading: "1. Ámbito de aplicación",
        paragraphs: [
          `Estas condiciones de uso regulan el acceso y el uso del sitio web personal de portafolio y currículum vítae ${legalOperator.websiteDomain}, operado por ${legalOperator.name}. El sitio tiene una finalidad exclusivamente informativa sobre mi trayectoria académica y profesional, investigación climática, publicaciones, proyectos de software y medios de contacto.`,
        ],
      },
      {
        id: "no-contract",
        heading: "2. Ausencia de relación contractual o de consultoría",
        paragraphs: [
          "Todos los contenidos de este sitio web —incluidos los resúmenes de investigación, las descripciones de proyectos y el currículum vítae (incluidas las copias impresas o guardadas en PDF)— se facilitan únicamente con fines informativos generales y no constituyen una oferta vinculante ni asesoramiento científico, técnico o empresarial individualizado.",
          "La mera visita al sitio web, la impresión o el guardado de páginas o el envío de una consulta inicial por correo electrónico o teléfono no establece ningún contrato de consultoría, servicios, empleo ni colaboración. Cualquier encargo profesional requiere un acuerdo escrito independiente.",
        ],
      },
      {
        id: "intellectual-property",
        heading: "3. Propiedad intelectual y derechos de autor",
        paragraphs: [
          "Todos los textos, la estructura, el diseño, los gráficos, las fotografías y los contenidos del currículum vítae creados por el operador en este sitio web están protegidos por la ley alemana de derechos de autor (Urheberrechtsgesetz – UrhG).",
          "Cualquier reproducción, adaptación, distribución o explotación comercial que exceda las excepciones legales (como el uso privado conforme al § 53 UrhG o la cita académica adecuada conforme al § 51 UrhG) requiere el consentimiento previo por escrito.",
          "Las publicaciones científicas revisadas por pares, los conjuntos de datos y los repositorios de software de código abierto enlazados están sujetos a las condiciones de sus respectivas editoriales o licencias de código abierto.",
        ],
      },
      {
        id: "availability",
        heading: "4. Disponibilidad y modificaciones",
        paragraphs: [
          "Se procura mantener este sitio web preciso, actualizado y accesible, pero no se garantiza una disponibilidad ininterrumpida, integridad ni ausencia de errores. Los contenidos y funcionalidades pueden modificarse, ampliarse o retirarse en cualquier momento sin previo aviso.",
        ],
      },
      {
        id: "liability",
        heading: "5. Responsabilidad",
        paragraphs: [
          "El operador responde sin limitación por los daños derivados de lesiones a la vida, la integridad física o la salud, así como por los daños causados por dolo o negligencia grave.",
          "En caso de negligencia leve —salvo lesiones a la vida, la integridad física o la salud—, la responsabilidad se limita al incumplimiento de obligaciones esenciales cuyo cumplimiento es indispensable para el uso adecuado del sitio y en las que el visitante puede confiar regularmente (obligaciones cardinales), limitada al daño típico y previsible. Queda excluida cualquier otra responsabilidad por negligencia leve.",
          "La responsabilidad legal imperativa permanece inalterada.",
        ],
      },
      {
        id: "external-links",
        heading: "6. Enlaces externos",
        paragraphs: [
          "Este sitio web contiene enlaces a sitios web externos de terceros fuera del control del operador. Los respectivos proveedores son los únicos responsables del contenido y la disponibilidad de dichos sitios. Los enlaces externos fueron revisados en el momento de su inclusión en busca de infracciones evidentes y se eliminarán sin demora en caso de notificarse cualquier contenido ilícito.",
        ],
      },
      {
        id: "governing-law",
        heading: "7. Legislación aplicable y cláusula de salvaguardia",
        paragraphs: [
          "Estas condiciones de uso se rigen por el derecho de la República Federal de Alemania, con exclusión de la Convención de las Naciones Unidas sobre los Contratos de Compraventa Internacional de Mercaderías (CISG). Permanecen inalteradas las disposiciones imperativas de protección al consumidor del país de residencia habitual del consumidor.",
          "Si alguna disposición de estas condiciones de uso resultara total o parcialmente inválida, la validez de las restantes disposiciones no se verá afectada.",
        ],
      },
    ],
  },
};
