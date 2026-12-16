/* Resume-only language switching; English remains the default without JavaScript. */
(() => {
  'use strict';
  const layout = document.querySelector('.resume-layout');
  const switcher = document.querySelector('.resume-language-switch');
  if (!layout || !switcher) return;
  const german = {
  "sections": {
    "about": "<h2 id=\"about-title\" class=\"section-title\">Kurzprofil</h2><p>Marketingfachkraft mit einem Bachelor- und drei Masterabschlüssen aus drei Ländern. Fachliche Kompetenzen in Marketing &amp; Business Intelligence, Customer Journey Analytics, Customer &amp; Market Insights, Business Development und generativer KI. Erfahren in der eigenständigen Aneignung technischer Kompetenzen und der Entwicklung datengetriebener digitaler Lösungen.</p>",
    "experience": "<h2 id=\"experience-title\" class=\"section-title\">Berufserfahrung</h2><article class=\"entry featured\"><p class=\"entry-date\">06/2026<br>– 09/2026</p><div class=\"entry-body\"><h3>Marketing Intelligence Consultant | Angewandte Masterarbeit</h3><p class=\"organization\"><a href=\"https://www.sunspectracr.com/\">Sunspectra</a> | Costa Rica &amp; Ingolstadt |Von der bayer Foundation ausgezeichnetes Startup</p><ul class=\"achievement-list\"><li>Direkte Beratung der Gründerin und des Marketingteams zu Social-Media-basierten Customer-Journey-Strategien. Eigenständige Konzeption, Entwicklung und Implementierung von 3 MVP-Lösungen für Customer-Journey-Tracking, Marketingattribution und Erfolgsmessung.</li><li>Aufbau eines integrierten Marketing-Intelligence-Ökosystems zur Verknüpfung von Instagram und WhatsApp mittels Short.io, Google Sheets und Power-BI-Dashboards unter Einsatz von Power Query, Datenmodellierung und DAX.</li><li>Analyse und Visualisierung von 8+ KPIs über 4+ Kampagnenkategorien hinweg. Ableitung datenbasierter Handlungsempfehlungen zur Kampagnenoptimierung und Budgetplanung. Entwicklung eines kosteneffizienten Tracking-Systems ohne komplexe Enterprise-Software. Das entwickelte Ökosystem wird weiterhin operativ vom Unternehmen eingesetzt.</li></ul></div></article><article class=\"entry\"><p class=\"entry-date\">10/2025<br>– 03/2026</p><div class=\"entry-body\"><h3>Pflichtpraktikum | Marketing, Warenwirtschaft &amp; Digitalisierung</h3><p class=\"organization\"><a href=\"https://www.mjunik-textiles.com/\">mjunik Textile GmbH</a> | München, Deutschland | Deutsches KMU (Textilbranche)</p><ul class=\"achievement-list\"><li>Unterstützte den Aufbau und Launch eines B2B-Webshops für die DACH-Region durch professionelle Produktfotografie für über 200 Produkte und die Erstellung von über 100 KI-gestützten Lifestyle-Visuals für E-Commerce und digitales Marketing.</li><li>Entwickelte einen UX-Navigationsleitfaden für den Webshop, saisonale E-Mail-Marketing-Inhalte sowie über 150 Präsentationen, Newsletter, digitale Layouts und Druckmaterialien mithilfe von Canva, generativer KI und Microsoft Office.</li><li>Gestaltete über 100 Merchandise-Designs für Kunden, darunter GLOBUS Deutschland und OTTO’S Schweiz, sowie ein Oktoberfest-T-Shirt-Design mit einer Produktionsauflage von 200 Stück. Pflegte über 100 Produkt-, Bestands- und Logistikdatensätze in ERP-/Logistiksystemen.</li></ul></div></article><article class=\"entry\"><p class=\"entry-date\">04/2025<br>– 07/2025</p><div class=\"entry-body\"><h3>Studentische Hilfskraft | KI-Kompetenz &amp; soziale Wirkung</h3><p class=\"organization\">Katholische Universität Eichstätt–Ingolstadt | <a href=\"https://jwl.org/\">Jesuit Worldwide Learning (JWL)</a></p><ul class=\"achievement-list\"><li>Vermittelte KI-/Digitalgrundlagen an vertriebene und benachteiligte Lernende in 6 Ländern: Kenia, Malawi, Sri Lanka, Philippinen, Myanmar, Syrien, einschließlich Geflüchteter. Leitete zeitzonenübergreifende Kurse; passte ethische KI-Lektionen und Präsentationen kulturell an.</li></ul></div></article><article class=\"entry\"><p class=\"entry-date\">01/2018<br>– 07/2023</p><div class=\"entry-body\"><h3>Business Development &amp; Marketing</h3><p class=\"organization\"><a href=\"https://www.dhcaps.com/\">Dhaka Hats &amp; Caps</a> | Dhaka, Bangladesch | Textilproduktion &amp; export nach Nordamerika</p><ul class=\"achievement-list\"><li>Junior Business Development Manager (01/2020–07/2023): Betreute Excel-CRM für 100+ B2B-Kunden; analysierte 5 Wettbewerber, befragte 50+ Käufer; entwickelte 3 Produkteinführungen und 2 saisonale Marktexpansionen mit.</li><li>Marketing Management Trainee (03/2018–12/2019): Analyzed 3+ social channels and surveyed 20+ B2B clients/retailers to forecast winter demand.</li><li>Marketing-Praktikant (10/2017–01/2018): Betreuung von Social-Media- und Website-Kampagnen für den kanadischen Markt, wodurch der Online-Kundenverkehr um 20 % gesteigert wurde; Bearbeitung von B2B-Anfragen aus Skandinavien.</li></ul></div></article>",
    "education": "<h2 id=\"education-title\" class=\"section-title\">Ausbildung</h2><article class=\"entry\"><p class=\"entry-date\">09/2023<br>– 09/2026</p><div class=\"entry-body\"><h3>Deutsch-französischer Erasmus+ Doppelmaster, 09/2023–09/2026; Deutsch-Französische Hochschule (DFH).</h3></div></article><article class=\"entry\"><p class=\"entry-date\">04/2024<br>– 09/2026</p><div class=\"entry-body\"><h3>M.Sc. Business Administration</h3><p class=\"project-description\">Digital Customer Experience and Service Design (DICE) | Katholische Universität Eichstätt–Ingolstadt, WFI Ingolstadt School of Management, Deutschland | Abschlussnote: 1,6</p></div></article><article class=\"entry\"><p class=\"entry-date\">09/2023<br>– 09/2026</p><div class=\"entry-body\"><h3>Master in International Marketing of Innovation (IMI)</h3><p class=\"project-description\">Université de Toulouse Capitole, Toulouse School of Management, Frankreich | Abschlussprädikat: Très Bien (Sehr gut)</p></div></article><article class=\"entry\"><p class=\"entry-date\">01/2018<br>– 10/2020</p><div class=\"entry-body\"><h3>Master in Business Administration (MBA)</h3><p class=\"project-description\">Marketing | North South University, School of Business &amp; Economics, Dhaka, Bangladesch | Abschlussnote: 3,39/4,00; 1,92 (DE)</p></div></article><article class=\"entry\"><p class=\"entry-date\">01/2013<br>– 12/2017</p><div class=\"entry-body\"><h3>Bachelor in Business Administration (BBA)</h3><p class=\"project-description\">Marketing &amp; International Business | North South University, School of Business &amp; Economics, Dhaka, Bangladesch | Abschlussnote: 3,07/4,00; 2,3 (DE)</p></div></article>",
    "projects": "<h2 id=\"projects-title\" class=\"section-title\">Abschlussarbeiten und Projekte</h2><article class=\"entry\"><p class=\"entry-date\">2026</p><div class=\"entry-body\"><h3>anwendungsorientierte Masterarbeit:</h3><p class=\"project-description\">Social-Media-Kundenstrategie für ein zentralamerikanisches Social-Impact-Startup (Sunspectra): Ein „Action Learning“-Ansatz.</p><p class=\"grade\">Note 1,0 | Ingolstadt &amp; Costa Rica.</p></div></article><article class=\"entry\"><p class=\"entry-date\">2024</p><div class=\"entry-body\"><h3>Forschungsmasterarbeit:</h3><p class=\"project-description\">Akzeptanz von ChatGPT als Einkaufsassistenz für Lebensmittel; UTAUT2-Modell. Note 1,3 | Toulouse, Frankreich.</p></div></article><article class=\"entry\"><p class=\"entry-date\">2024</p><div class=\"entry-body\"><h3>Innovation und Kreativität Projekte:</h3><p class=\"project-description\">Businessplan für solare Ladestation für Alpenvereine, Gemeinden und Reisende in Wald-/Wandergebieten. Note 1,7 | Ingolstadt, Deutschland.</p></div></article>",
    "leadership": "<h2 id=\"leadership-title\" class=\"section-title\">Ehrenamt und Engagement</h2><article class=\"entry\"><p class=\"entry-date\">02/2025<br>– 03/2025</p><div class=\"entry-body\"><h3>KU Winter School | Erasmus+ Blended Programme | Medienteam | Eichstätt–Ingolstadt:</h3><p class=\"project-description\">Dokumentierte 45 Studierende, 9 Teams, 5 Länder (Slowakei, Estland, Polen, Italien, UK). Führte Interviews mit Teilnehmenden und Coaches, übernahm die Regie und den Schnitt des Veranstaltungsfilms, der bei der offiziellen Abschlussveranstaltung präsentiert wurde.</p></div></article><article class=\"entry\"><p class=\"entry-date\">09/2023<br>– 01/2024</p><div class=\"entry-body\"><h3>Toulouse School of Management | Toulouse | Gewählte German Track Studierendenvertretung:</h3><p class=\"project-description\">Vertrat über 25 Studierende aus EU- und Nicht-EU-Ländern gegenüber dem Dekanat und dem Qualitätsbewertungsgremium. Erfasste und analysierte studentisches Feedback, identifizierte Verbesserungspotenziale und präsentierte dem Fachbereich konkrete Handlungsempfehlungen zur Optimierung akademischer Abläufe und zur Verbesserung der Studiengangsqualität. Erhielt Anerkennung und akademische Auszeichnung (Bonification).</p></div></article>",
    "skills": "<h2 id=\"skills-title\" class=\"section-title\">Fähigkeiten und Sprachkenntnisse</h2><div class=\"group\"><h3>Marketingkompetenzen</h3><ul class=\"tags\"><li>Geschäftsprozessanalyse</li><li>Datenmodellierung &amp; Datenvisualisierung</li><li>KPI- und ROI/ROAS-Analyse</li><li>Marketingattribution</li><li>Customer Journey Mapping</li><li>Markt- und Wettbewerbsanalyse</li><li>Implementierung digitaler Lösungen</li><li>MVP-Entwicklung &amp; Validierung</li><li>Marketingstrategie</li><li>ERP-Anwendungen</li><li>Produktkonzeptentwicklung</li><li>Prozessoptimierung</li><li>KI-gestützte Erstellung visueller Inhalte</li></ul></div><div class=\"group\"><h3>Daten/BI</h3><ul class=\"tags\"><li>Power BI</li><li>Power Query</li><li>DAX</li><li>Python (Grundkentnisse)</li><li>Excel</li><li>Jamovi</li><li>SPSS.</li></ul></div><div class=\"group\"><h3>Digital</h3><ul class=\"tags\"><li>Canva</li><li>Figma</li><li>Mailchimp</li><li>PowerPoint</li><li>Salesforce/HubSpot</li><li>Notion</li><li>generativer KI.</li></ul></div>",
    "languages": "<h2 id=\"languages-title\" class=\"section-title\">Sprachkenntnisse</h2><ul class=\"compact-list\"><li>Englisch C2</li><li>Deutsch (A2, derzeit auf dem Weg zu B1)</li><li>Französisch A1</li><li>Bengali Muttersprache</li></ul>",
    "learning": "<h2 id=\"learning-title\" class=\"section-title\">Zertifikate für den Power BI Analyst Track</h2><ul class=\"compact-list\"><li>Introduction to Power BI</li><li>Data Preparation in Power BI</li><li>Data Visualization in Power BI</li><li>Introduction to DAX in Power BI.</li></ul>",
    "awards": "<h2 id=\"awards-title\" class=\"section-title\">Auszeichnungen und Stipendien (4 Leistungsstipendien)</h2><ul class=\"compact-list\"><li>2025: Stipendium des Freistaates Bayern – Für hervorragende akademische Leistungen.</li><li>2024: Erasmus+ | La mobilité internationale des étudiants (Frankreich) | DFH durch Deutschland/Frankreich finanziert.</li></ul>"
  },
  "identity": {
    "eyebrow": "Lebenslauf",
    "positioning": "Marketing & Business Intelligence | Customer Journey Analytics | Customer & Market Insights | Business Development | generativer KI",
    "intro": "Marketingfachkraft mit einem Bachelor- und drei Masterabschlüssen aus drei Ländern.",
    "location": "Ingolstadt, Deutschland"
  },
  "nav": [
    "Kurzprofil",
    "Berufserfahrung",
    "Projekte",
    "Ausbildung",
    "Fähigkeiten",
    "Engagement"
  ]
};
  const sectionElements = [...layout.querySelectorAll('.resume-section')];
  const identityElements = Object.fromEntries(['eyebrow', 'positioning', 'intro', 'location'].map(key => [key, layout.querySelector('.identity .' + key)]));
  const nav = [...layout.querySelectorAll('.section-nav .nav-link')];
  const navContainer = layout.querySelector('.section-nav');
  const visualLink = layout.querySelector('.contact-links a[href="../cv/"]');
  const footerLink = layout.querySelector('.resume-footer a');
  const status = document.querySelector('.resume-language-status');
  const english = {
    sections: Object.fromEntries(sectionElements.map(element => [element.id, element.innerHTML])),
    identity: Object.fromEntries(Object.entries(identityElements).map(([key, element]) => [key, element.innerHTML])),
    nav: nav.map(element => element.textContent),
    navLabel: navContainer.getAttribute('aria-label'),
    visualLink: visualLink.textContent,
    footerLink: footerLink.textContent
  };
  let current = 'en';
  const selectLanguage = language => {
    if (language === current) return;
    const content = language === 'de' ? german : english;
    sectionElements.forEach(element => { element.innerHTML = content.sections[element.id]; });
    Object.entries(identityElements).forEach(([key, element]) => {
      if (language === 'en') element.innerHTML = content.identity[key];
      else if (key === 'intro') {
        const strong = document.createElement('strong');
        strong.textContent = content.identity[key];
        element.replaceChildren(strong);
      } else element.textContent = content.identity[key];
    });
    nav.forEach((element, index) => { element.textContent = content.nav[index]; });
    navContainer.setAttribute('aria-label', language === 'de' ? 'Abschnitte des Lebenslaufs' : english.navLabel);
    visualLink.textContent = language === 'de' ? 'Visueller Lebenslauf ↗' : english.visualLink;
    footerLink.textContent = language === 'de' ? 'Visuellen Lebenslauf ansehen ↗' : english.footerLink;
    layout.lang = language;
    switcher.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.resumeLanguage === language)));
    status.lang = language;
    status.textContent = language === 'de' ? 'Deutsch ausgewählt.' : 'English selected.';
    current = language;
  };
  switcher.addEventListener('click', event => {
    const button = event.target.closest('button[data-resume-language]');
    if (button && switcher.contains(button)) selectLanguage(button.dataset.resumeLanguage);
  });
  switcher.hidden = false;
})();
