import { formatOperatorAddressLines, legalOperator } from "./operator";
import type { LegalDefinitionItem, LegalDocumentsByPage, LegalSection } from "./types";

const taxIdDefinitions: LegalDefinitionItem[] = [
  ...(legalOperator.economicId
    ? [
        {
          term: "Wirtschafts-Identifikationsnummer gemäß § 139c AO (W-IdNr.)",
          value: legalOperator.economicId,
        },
      ]
    : []),
  ...(legalOperator.vatId
    ? [{ term: "Umsatzsteuer-Identifikationsnummer (USt-IdNr.)", value: legalOperator.vatId }]
    : []),
];

const taxIdSections: LegalSection[] =
  taxIdDefinitions.length > 0
    ? [
        {
          id: "tax-ids",
          heading: "Identifikationsnummern gemäß § 5 Abs. 1 Nr. 6 DDG",
          definitions: taxIdDefinitions,
        },
      ]
    : [];

export const legalDocuments: LegalDocumentsByPage = {
  impressum: {
    lastUpdated: "Stand: 10. Dezember 2026",
    sections: [
      {
        id: "provider",
        heading: "Angaben gemäß § 5 DDG",
        addressLines: formatOperatorAddressLines("de"),
        paragraphs: [
          `Diese Website (${legalOperator.websiteDomain}) ist ein persönliches, wissenschaftliches und berufliches Profil- und Lebenslaufangebot, das privat von ${legalOperator.name} betrieben wird. Sie ist weder eine offizielle Website der Brandenburgischen Technischen Universität Cottbus-Senftenberg (BTU Cottbus-Senftenberg) noch der Alganize GmbH und wird von keiner dieser Einrichtungen betrieben.`,
        ],
      },
      {
        id: "contact",
        heading: "Kontakt",
        definitions: [
          {
            term: "Telefon",
            value: legalOperator.phoneDisplay,
            href: legalOperator.phoneHref,
          },
          {
            term: "E-Mail",
            value: legalOperator.email,
            href: `mailto:${legalOperator.email}`,
          },
        ],
      },
      ...taxIdSections,
      {
        id: "editorial-responsibility",
        heading: "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
        addressLines: formatOperatorAddressLines("de"),
      },
      {
        id: "academic-title",
        heading: "Akademischer Grad",
        paragraphs: [
          "Doktor der Naturwissenschaften (Dr. rer. nat.), verliehen durch die Technische Universität Berlin, Bundesrepublik Deutschland.",
        ],
      },
      {
        id: "dispute-resolution",
        heading: "Verbraucherstreitbeilegung (§ 36 VSBG)",
        paragraphs: [
          "Ich bin weder bereit noch verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
        ],
      },
      {
        id: "liability",
        heading: "Haftung für Inhalte und externe Links",
        paragraphs: [
          "Als Diensteanbieter bin ich gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Eine Verpflichtung zur Überwachung übermittelter oder gespeicherter fremder Informationen oder zur Forschung nach Umständen, die auf eine rechtswidrige Tätigkeit hinweisen, besteht nicht. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt.",
          "Diese Website enthält Verknüpfungen zu externen Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren zu diesem Zeitpunkt nicht erkennbar. Bei Bekanntwerden von Rechtsverletzungen werden derartige Links umgehend entfernt.",
        ],
      },
      {
        id: "copyright",
        heading: "Urheberrecht",
        paragraphs: [
          "Die durch den Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der vorherigen schriftlichen Zustimmung. Soweit Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden oder auf begutachtete Fachpublikationen und Open-Source-Projekte verwiesen wird, werden die Urheberrechte und jeweiligen Lizenzbedingungen Dritter beachtet.",
        ],
      },
    ],
  },

  privacy: {
    lastUpdated: "Stand: 10. Dezember 2026",
    sections: [
      {
        id: "controller",
        heading: "1. Verantwortlicher",
        paragraphs: [
          "Verantwortlicher im Sinne der Datenschutz-Grundverordnung (DSGVO) und anderer nationaler Datenschutzgesetze ist:",
        ],
        addressLines: formatOperatorAddressLines("de"),
        definitions: [
          {
            term: "E-Mail",
            value: legalOperator.email,
            href: `mailto:${legalOperator.email}`,
          },
          {
            term: "Telefon",
            value: legalOperator.phoneDisplay,
            href: legalOperator.phoneHref,
          },
        ],
      },
      {
        id: "overview",
        heading: "2. Überblick zur Datenverarbeitung",
        paragraphs: [
          `Diese Website (${legalOperator.websiteDomain}) dient ausschließlich der Information über meinen akademischen Werdegang, meine klimawissenschaftliche Forschung, Publikationen, Projekte und Kontaktmöglichkeiten.`,
          "Es werden keine Nutzerkonten angelegt, keine Kontaktformulare betrieben, keine Cookies gesetzt und keine Webanalyse-, Werbe- oder Tracking-Dienste eingesetzt (insbesondere kein Netlify Web Analytics, kein Cloudflare, kein Google Analytics und keine eingebetteten Social-Media-Widgets). Die Übertragung aller Inhalte erfolgt verschlüsselt über HTTPS (TLS).",
        ],
      },
      {
        id: "hosting",
        heading: "3. Hosting und Server-Logfiles (Netlify)",
        paragraphs: [
          "Diese Website wird ausschließlich über den Hosting-Dienstleister Netlify, Inc., 512 2nd Street, Suite 200, San Francisco, CA 94107, USA, bereitgestellt.",
          "Beim Aufruf dieser Website erhebt und speichert Netlify aus technischen Gründen automatisch Informationen in sogenannten Server-Logfiles, die Ihr Browser übermittelt:",
        ],
        items: [
          "IP-Adresse des anfragenden Endgeräts",
          "Datum und Uhrzeit der Anfrage",
          "Aufgerufene Seite bzw. abgerufene Datei und HTTP-Statuscode",
          "Übertragene Datenmenge",
          "Referrer-URL (sofern vom Browser übermittelt)",
          "Browsertyp, Browserversion und Betriebssystem",
        ],
        definitions: [
          {
            term: "Zweck",
            value:
              "Technische Auslieferung der Website, Gewährleistung von Stabilität, Systemsicherheit und Abwehr von Missbrauch.",
          },
          {
            term: "Rechtsgrundlage",
            value:
              "Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der sicheren und zuverlässigen Bereitstellung dieser Website).",
          },
          {
            term: "Speicherdauer",
            value:
              "Die Server-Logfiles werden von Netlify nach den dortigen Aufbewahrungsfristen (in der Regel innerhalb von 30 Tagen) automatisch gelöscht, sofern keine sicherheitsrelevante Auswertung eine längere Aufbewahrung erfordert.",
          },
          {
            term: "Drittlandübermittlung (USA)",
            value:
              "Eine Verarbeitung in den USA kann stattfinden. Netlify ist nach dem EU-US Data Privacy Framework (DPF) zertifiziert (Angemessenheitsbeschluss gemäß Art. 45 DSGVO) und stützt Übermittlungen zusätzlich auf EU-Standardvertragsklauseln (Art. 46 Abs. 2 lit. c DSGVO).",
          },
        ],
        links: [
          { label: "Datenschutzerklärung von Netlify", href: "https://www.netlify.com/privacy/" },
          {
            label: "Netlify DSGVO- & DPA-Informationen",
            href: "https://www.netlify.com/gdpr-ccpa/",
          },
        ],
      },
      {
        id: "storage-fonts",
        heading: "4. Cookies, lokaler Speicher und Schriftarten",
        paragraphs: [
          "Diese Website setzt keine Cookies.",
          "Zur technisch notwendigen Bereitstellung der Benutzeroberfläche nutzt die Website ausschließlich drei Einträge im lokalen Speicher Ihres Browsers gemäß § 25 Abs. 2 Nr. 2 TDDDG (unbedingt erforderlich für den ausdrücklich gewünschten digitalen Dienst; keine Einwilligung erforderlich):",
        ],
        items: [
          "localStorage (Schlüssel „locale“): Speichert lokal in Ihrem Browser die von Ihnen gewählte Anzeigesprache (en, de oder es), damit diese bei weiteren Seitenaufrufen erhalten bleibt. Es findet keine Übertragung an einen Server statt.",
          "localStorage (Schlüssel „theme“): Speichert lokal in Ihrem Browser das von Ihnen gewählte Farbschema (hell oder dunkel), damit Ihre Anzeigeeinstellung bei weiteren Seitenaufrufen ohne Darstellungswechsel erhalten bleibt. Es findet keine Übertragung an einen Server statt.",
          "sessionStorage (Schlüssel „route-chunk-reload“): Temporärer, sitzungsbezogener technischer Marker, um nach einer Aktualisierung der Website im Falle einer veralteten Skriptdatei genau einmalig neu zu laden und Endlosschleifen zu vermeiden. Der Eintrag wird automatisch beim Navigieren oder Schließen des Browser-Tabs gelöscht.",
        ],
        definitions: [
          {
            term: "Schriftarten (Self-Hosting)",
            value:
              "Alle verwendeten Schriftarten (Source Sans 3 und Merriweather) sind lokal im Rahmen dieses Webangebots eingebunden (@fontsource) und werden direkt über diese Website ausgeliefert. Es werden keine Verbindungen zu Google Fonts oder anderen externen Schriftarten-Servern aufgebaut.",
          },
        ],
      },
      {
        id: "contact-processing",
        heading: "5. Kontaktaufnahme per E-Mail oder Telefon",
        paragraphs: [
          "Wenn Sie mich per E-Mail (einschließlich über die „mailto:“-Verknüpfung) oder telefonisch kontaktieren, werden die von Ihnen übermittelten personenbezogenen Daten (z. B. Name, E-Mail-Adresse, Telefonnummer und Inhalt Ihrer Nachricht) ausschließlich zur Bearbeitung und Beantwortung Ihres Anliegens verarbeitet.",
        ],
        definitions: [
          {
            term: "Rechtsgrundlage",
            value:
              "Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage auf den Abschluss oder die Durchführung eines Vertrags oder einer konkreten Kooperation gerichtet ist; im Übrigen Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung eingehender Anfragen).",
          },
          {
            term: "Speicherdauer",
            value:
              "Die Daten werden gelöscht, sobald Ihre Anfrage abschließend bearbeitet wurde und keine gesetzlichen Aufbewahrungspflichten (z. B. handels- oder steuerrechtlicher Art) entgegenstehen.",
          },
        ],
      },
      {
        id: "external-links",
        heading: "6. Externe Links",
        paragraphs: [
          "Diese Website enthält einfache Hyperlinks zu externen Angeboten (u. a. ORCID, Google Scholar, GitHub, LinkedIn, b-tu.de, DOI-/Verlagsseiten wissenschaftlicher Publikationen, Projektwebsites sowie garden.benrlschmidt.de). Es sind keine externen Plugins, Iframes oder Tracking-Skripte eingebettet.",
          "Durch den bloßen Besuch dieser Website werden keine Daten an diese Drittanbieter übertragen. Erst wenn Sie einen externen Link aktiv anklicken, verlassen Sie diese Website; ab diesem Zeitpunkt gilt die Datenschutzerklärung des jeweiligen Betreibers.",
        ],
      },
      {
        id: "rights",
        heading: "7. Ihre Rechte als betroffene Person",
        paragraphs: [
          "Sie haben nach der DSGVO folgende Rechte hinsichtlich der Sie betreffenden personenbezogenen Daten:",
        ],
        items: [
          "Recht auf Auskunft über die verarbeiteten personenbezogenen Daten (Art. 15 DSGVO)",
          "Recht auf Berichtigung unrichtiger oder Vervollständigung unvollständiger Daten (Art. 16 DSGVO)",
          "Recht auf Löschung Ihrer gespeicherten Daten (Art. 17 DSGVO)",
          "Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)",
          "Recht auf Datenübertragbarkeit in einem strukturierten, gängigen und maschinenlesbaren Format (Art. 20 DSGVO)",
          "Recht auf Widerspruch gegen die Verarbeitung aus Gründen Ihrer besonderen Situation, soweit diese auf Art. 6 Abs. 1 lit. f DSGVO beruht (Art. 21 DSGVO)",
          "Recht auf jederzeitigen Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)",
        ],
        definitions: [
          {
            term: "Ausübung Ihrer Rechte",
            value: `Eine formlose Mitteilung per E-Mail an ${legalOperator.email} genügt.`,
            href: `mailto:${legalOperator.email}`,
          },
        ],
      },
      {
        id: "supervisory-authority",
        heading: "8. Beschwerderecht bei einer Aufsichtsbehörde (Art. 77 DSGVO)",
        paragraphs: [
          "Unbeschadet anderweitiger verwaltungsrechtlicher oder gerichtlicher Rechtsbehelfe steht Ihnen das Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde zu. Die für Berlin zuständige Aufsichtsbehörde ist:",
        ],
        addressLines: [
          "Berliner Beauftragte für Datenschutz und Informationsfreiheit",
          "Alt-Moabit 59–61",
          "10555 Berlin",
          "Deutschland",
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
        heading: "9. Aktualität und Änderung dieser Datenschutzerklärung",
        paragraphs: [
          "Diese Datenschutzerklärung entspricht dem aktuellen technischen Stand dieser Website. Durch Weiterentwicklungen der Website oder aufgrund geänderter gesetzlicher beziehungsweise behördlicher Vorgaben kann eine Anpassung erforderlich werden. Die jeweils aktuelle Fassung ist jederzeit unter /privacy abrufbar.",
        ],
      },
    ],
  },

  terms: {
    lastUpdated: "Stand: 10. Dezember 2026",
    sections: [
      {
        id: "scope",
        heading: "1. Geltungsbereich",
        paragraphs: [
          `Diese Nutzungsbedingungen regeln die Nutzung des persönlichen Webangebots ${legalOperator.websiteDomain}, betrieben von ${legalOperator.name}. Die Website dient der rein informatorischen Darstellung meines akademischen und beruflichen Werdegangs, meiner klimawissenschaftlichen Forschung, Publikationen, Forschungssoftware sowie meiner Kontaktmöglichkeiten.`,
        ],
      },
      {
        id: "no-contract",
        heading: "2. Kein Vertrags- oder Beratungsverhältnis",
        paragraphs: [
          "Alle Inhalte dieser Website – einschließlich wissenschaftlicher Zusammenfassungen, Projektbeschreibungen und des Lebenslaufs (einschließlich ausgedruckter oder als PDF gespeicherter Fassungen) – dienen ausschließlich der allgemeinen Information und stellen kein rechtlich verbindliches Angebot sowie keine wissenschaftliche, technische oder geschäftliche Beratung im Einzelfall dar.",
          "Durch den bloßen Besuch der Website, das Ausdrucken oder Speichern von Seiten oder eine unverbindliche Kontaktaufnahme per E-Mail oder Telefon kommt weder ein Beratungs-, Dienstleistungs- noch ein Kooperationsvertrag zustande. Etwaige Aufträge oder Kooperationen bedürfen stets einer gesonderten schriftlichen Vereinbarung.",
        ],
      },
      {
        id: "intellectual-property",
        heading: "3. Urheber- und Nutzungsrechte",
        paragraphs: [
          "Sämtliche vom Betreiber erstellten Texte, Strukturen, Gestaltungen, Grafiken, Fotografien und Lebenslauf-Inhalte auf dieser Website unterliegen dem deutschen Urheberrecht (UrhG).",
          "Eine Vervielfältigung, Bearbeitung, Verbreitung oder kommerzielle Nutzung über die gesetzlich zulässigen Schranken hinaus (insbesondere Privatgebrauch gemäß § 53 UrhG oder ordnungsgemäße wissenschaftliche Zitierung gemäß § 51 UrhG) bedarf der vorherigen schriftlichen Zustimmung des Betreibers.",
          "Verlinkte wissenschaftliche Fachpublikationen, Datensätze und Open-Source-Software-Repositories unterliegen den jeweils angegebenen Verlags-, Nutzungs- oder Open-Source-Lizenzbedingungen.",
        ],
      },
      {
        id: "availability",
        heading: "4. Verfügbarkeit und Änderungen",
        paragraphs: [
          "Der Betreiber bemüht sich um eine sorgfältige Pflege, Aktualität und möglichst unterbrechungsfreie Erreichbarkeit dieser Website, übernimmt jedoch keine Gewähr für eine dauerhafte Verfügbarkeit, Vollständigkeit oder Fehlerfreiheit. Inhalte sowie der Umfang des Angebots können jederzeit ohne vorherige Ankündigung geändert, ergänzt oder eingestellt werden.",
        ],
      },
      {
        id: "liability",
        heading: "5. Haftung",
        paragraphs: [
          "Der Betreiber haftet unbeschränkt für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit sowie für Schäden, die auf Vorsatz oder grober Fahrlässigkeit beruhen.",
          "Bei einfacher Fahrlässigkeit haftet der Betreiber – außer bei der Verletzung von Leben, Körper oder Gesundheit – nur bei Verletzung einer wesentlichen Pflicht, deren Erfüllung die ordnungsgemäße Nutzung erst ermöglicht und auf deren Einhaltung regelmäßig vertraut werden darf (Kardinalpflicht), und zwar der Höhe nach begrenzt auf den typischerweise vorhersehbaren Schaden. Im Übrigen ist eine Haftung für einfache Fahrlässigkeit ausgeschlossen.",
          "Eine zwingende gesetzliche Haftung bleibt unberührt.",
        ],
      },
      {
        id: "external-links",
        heading: "6. Externe Links",
        paragraphs: [
          "Diese Website enthält Verweise (Hyperlinks) auf externe Websites Dritter, auf deren Inhalte der Betreiber keinen Einfluss hat. Für die Inhalte und Verfügbarkeit der verlinkten Seiten sind ausschließlich deren jeweilige Betreiber verantwortlich. Verlinkte Seiten wurden zum Zeitpunkt der Verlinkung auf offensichtliche Rechtsverstöße geprüft; bei Bekanntwerden von Rechtsverletzungen werden entsprechende Links unverzüglich entfernt.",
        ],
      },
      {
        id: "governing-law",
        heading: "7. Anwendbares Recht und Schlussbestimmungen",
        paragraphs: [
          "Es gilt das Recht der Bundesrepublik Deutschland unter Ausschluss des UN-Kaufrechts. Zwingende Verbraucherschutzvorschriften des Staates, in dem ein Verbraucher seinen gewöhnlichen Aufenthalt hat, bleiben unberührt.",
          "Sollten einzelne Bestimmungen dieser Nutzungsbedingungen ganz oder teilweise unwirksam sein oder werden, bleibt die Wirksamkeit der übrigen Bestimmungen hiervon unberührt.",
        ],
      },
    ],
  },
};
