(function () {
  "use strict";

  var SUPPORTED = ["de", "en"];
  var DEFAULT = "de";

  var I18N = {
    de: {
      "index.tl.0.p": "AI Engineer für agentische Systeme, LLM-Evaluation und AI Security, ausschließlich remote",
      "index.tl.0.b": "Freiberuflich",
      "index.tl.0.t": "ab Januar 2027",
      "index.ref.sectors": "Automotive, öffentliche Verwaltung, Finanzwesen, Mobilität, Handel und Gesundheitswesen.",
      // shared
      "nav.services": "Leistungen",
      "nav.profile": "Profil",
      "nav.cv": "CV",
      "nav.timeline": "Werdegang",
      "nav.certs": "Zertifikate",
      "nav.articles": "Publikationen",
      "nav.contact": "Kontakt",
      "nav.bookmarks": "Lesezeichen",
      "nav.projects": "Projekte",
      "nav.refs": "Auftraggeber",
      "footer.retro": "Retro-Version (Web 1.0)",
      "footer.imprint": "Impressum",
      "footer.privacy": "Datenschutz",
      "dsg.meta.title": "Datenschutz | Toni Gansel",
      "dsg.h1": "Datenschutzerklärung",
      "dsg.intro": "Diese Website kommt ohne Cookies, Tracking und Analyse-Tools aus. Hier steht, welche Daten trotzdem anfallen, wofür und welche Rechte Sie haben.",
      "dsg.ctrl.h": "1. Verantwortlicher",
      "dsg.host.h": "2. Hosting und Server-Logfiles",
      "dsg.host.p1": "Diese Website wird bei Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA, betrieben. Beim Aufruf jeder Seite verarbeitet Cloudflare technisch notwendige Daten: Ihre IP-Adresse, Datum und Uhrzeit, die aufgerufene Adresse, die zuvor besuchte Seite (Referrer) sowie Browser und Betriebssystem. Das ist nötig, um die Seite auszuliefern und vor Angriffen zu schützen.",
      "dsg.host.p2": "Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; mein berechtigtes Interesse ist eine sichere und schnelle Website. Cloudflare handelt als Auftragsverarbeiter auf Grundlage seines Data Processing Addendum. Für die Übermittlung in die USA ist Cloudflare unter dem EU-US Data Privacy Framework zertifiziert. Ich selbst werte diese Daten nicht aus und führe sie nicht mit anderen Daten zusammen.",
      "dsg.local.h": "3. Schriften, Skripte und Spracheinstellung",
      "dsg.local.p1": "Alle Schriften und Skripte, auch die der App Planets 3D unter /planets, liegen auf diesem Server. Beim Aufruf werden keine Daten an Google Fonts oder andere Content-Delivery-Netze übertragen.",
      "dsg.local.p2": "Wenn Sie die Sprache umschalten, speichert Ihr Browser Ihre Wahl (de oder en) im lokalen Speicher (localStorage). Dieser Wert verlässt Ihr Gerät nicht und dient nur dazu, die gewünschte Sprache beim nächsten Besuch anzuzeigen (§ 25 Abs. 2 Nr. 2 TDDDG). Sie können ihn jederzeit über die Browsereinstellungen löschen.",
      "dsg.links.h": "4. Links zu anderen Diensten",
      "dsg.links.p": "Die Website verlinkt auf LinkedIn, GitHub und X; Zertifikate und Fachartikel liegen als Dateien auf GitHub. Diese Inhalte werden nicht eingebettet. Daten an diese Anbieter fließen erst, wenn Sie einen Link anklicken; dann gilt die Datenschutzerklärung des jeweiligen Anbieters.",
      "dsg.contact.h": "5. Kontaktaufnahme",
      "dsg.contact.p": "Wenn Sie mich per E-Mail, Telefon oder LinkedIn kontaktieren, verarbeite ich Ihre Angaben, um Ihre Anfrage zu beantworten und gegebenenfalls ein Projekt anzubahnen (Art. 6 Abs. 1 lit. b und f DSGVO). Ich lösche die Daten, sobald sie dafür nicht mehr nötig sind und keine gesetzlichen Aufbewahrungspflichten bestehen.",
      "dsg.rights.h": "6. Ihre Rechte",
      "dsg.rights.p1": "Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung, auf Datenübertragbarkeit sowie das Recht, der Verarbeitung auf Grundlage berechtigter Interessen zu widersprechen (Art. 15 bis 21 DSGVO). Eine formlose Nachricht an die oben genannte E-Mail-Adresse genügt.",
      "dsg.rights.p2": "Außerdem können Sie sich bei einer Datenschutz-Aufsichtsbehörde beschweren, zum Beispiel bei der Landesbeauftragten für den Datenschutz Niedersachsen, Prinzenstraße 5, 30159 Hannover.",
      "dsg.date": "Stand: November 2026",
      "imp.meta.title": "Impressum | Toni Gansel",
      "imp.kicker": "Rechtliches",
      "imp.h1": "Impressum",
      "imp.provider": "Angaben gemäß § 5 DDG",
      "imp.contact": "Kontakt",
      "imp.phone": "Telefon",
      "imp.mail": "E-Mail",
      "imp.resp": "Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV",
      "imp.sameAddress": "Anschrift wie oben",
      "imp.links.h": "Haftung für Links",
      "imp.links.p": "Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte ich keinen Einfluss habe. Für diese fremden Inhalte ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Werden mir Rechtsverletzungen bekannt, entferne ich derartige Links umgehend.",
      "footer.backHome": "Zurück zur Startseite",
      "meta.imageAlt": "Portrait von Toni Gansel",

      // index — meta
      "index.meta.title": "Toni Gansel | AI Engineer für agentische Systeme",
      "index.meta.description": "Toni Gansel entwickelt agentische Systeme und prüft LLM-Anwendungen auf Zuverlässigkeit und Sicherheitsrisiken. Ab Januar 2027 ausschließlich remote.",
      "index.meta.ogDescription": "Agentische Systeme entwickeln, LLM-Anwendungen evaluieren und KI-Systeme sicherheitstechnisch prüfen.",
      "index.status": "Freelance · ab Januar 2027 · ausschließlich remote",
      "index.role": "Agentische Systeme, LLM-Evaluation und AI Security",
      "index.lede": "Ich baue KI-Agenten, die mit den Daten und Werkzeugen arbeiten, die Ihr Team schon nutzt. Ich prüfe, wie sich ihr Verhalten bei einem Prompt- oder Modellwechsel verändert und ob sie ihre Berechtigungen einhalten.",
      "index.cta.main": "Projekt anfragen",
      "index.cta.second": "Projekte ansehen",
      "index.f1.n": "22+ Jahre",
      "index.f1.t": "in der IT: Entwicklung, Test, Security, AI",
      "index.f3.n": "Zertifiziert",
      "index.f3.t": "ISTQB Security und AI Testing, Claude Architect",
      "index.f4.n": "Remote",
      "index.f4.t": "ausschließlich, für Kunden weltweit",
      "index.svc.h2": "Was ich für Ihr Team übernehme",
      "index.svc.ai.h": "Agentische Systeme",
      "index.svc.ai.p": "Ich entwickle Arbeitsabläufe, in denen Agenten Informationen aus mehreren Quellen zusammenführen und Werkzeuge für klar umrissene Aufgaben nutzen.",
      "index.svc.ai.1": "Datenquellen und Werkzeuge anbinden, etwa über MCP",
      "index.svc.ai.2": "Aufgaben und Freigaben zwischen Agenten und Menschen aufteilen",
      "index.svc.ai.3": "Prompts versionieren und Agentenschritte nachvollziehbar machen",
      "index.svc.sec.p": "Ich prüfe, was passiert, wenn Agenten auf manipulierte Inhalte treffen oder mehr tun können, als ihre Aufgabe erfordert.",
      "index.svc.sec.1": "Threat Modeling für Agenten und Tool-Anbindungen",
      "index.svc.sec.2": "Tests auf Prompt Injection und Datenabfluss",
      "index.svc.sec.3": "Berechtigungen und Schutzmaßnahmen prüfen",
      "index.svc.qa.h": "LLM-Evaluation",
      "index.svc.qa.p": "Ich definiere Prüffälle und Abnahmekriterien für Modellantworten und für die Schritte, mit denen ein Agent zu seinem Ergebnis kommt.",
      "index.svc.qa.1": "Regressionstests für Prompts und Modellwechsel",
      "index.svc.qa.2": "Werkzeugaufrufe und Zwischenschritte bewerten",
      "index.svc.qa.3": "Regelbasierte Prüfungen und modellgestützte Bewertung kombinieren",
      "index.ref.h2": "Auftraggeber (Auswahl)",
      "index.ref.c1": "Bundesagentur für Arbeit",
      "index.ref.c2": "Schulbehörde Hamburg",
      "index.ref.c3": "Schulbehörde Schleswig-Holstein",
      "index.how.h2": "Wie ich arbeite",
      "index.how.1.h": "Risikobasiert",
      "index.how.1.p": "Ich teste zuerst, was am meisten kosten würde, wenn es bricht.",
      "index.how.2.h": "Entwicklung mit Coding Agents",
      "index.how.2.p": "Claude Code und Codex setze ich für Analyse, Implementierung und Tests ein. Änderungen prüfe ich im Code-Review und führe die Tests selbst aus.",
      "index.how.3.h": "Prüfungen in CI",
      "index.how.3.p": "Wenn sich ein Prompt oder Modell ändert, lasse ich dieselben Prüffälle erneut laufen und vergleiche die Ergebnisse.",
      "index.tools.h": "Womit ich arbeite",
      "index.tools.now": "Aktuell",
      "index.tools.long": "Langjährige Erfahrung",
      "index.tools.more": "Außerdem eingesetzt",
      "index.done.h": "Aus der Praxis",
      "index.done.1": "Claude Code und Codex für Testplanung, Codegenerierung und Ergebnisanalyse evaluiert",
      "index.done.2": "Ein lokales Werkzeug für Sicherheitstests von LLM-Anwendungen entwickelt",
      "index.done.3": "In CVKit einen MCP-Zugang umgesetzt, über den KI-Assistenten Lebenslaufvarianten für Stellenanzeigen anpassen können",
      "index.proj.h2": "Ausgewählte Projekte",
      "index.proj.hamm0r": "Ein lokales Werkzeug für Sicherheitstests von LLM-Anwendungen. Ich habe es mit Rust und Tauri gebaut, um Testfälle auszuführen, Modellantworten zu vergleichen und die Ergebnisse als HTML-Bericht zu dokumentieren.",
      "index.proj.hamm0r.link": "Auf GitHub ansehen",
      "index.proj.cvkit": "Lebensläufe in mehreren Varianten pflegen, auf Stellenausschreibungen zuschneiden und als PDF mit eigenen Vorlagen erzeugen.",
      "index.proj.faktio": "Rechnungen, Belege, Kunden und Steuern an einem Ort. Schlanke Buchhaltung für Freelancer.",
      "index.proj.civde": "Deutschland als Strategiespiel: alle Kreise, 195 Städte und echte Wirtschaftsdaten auf einer Hex-Karte, nach usaciv von Andrej Karpathy.",
      "index.proj.zuloni": "Prüft E-Rechnungen nach EN 16931 (XRechnung, ZUGFeRD, Factur-X) und EDIFACT-Dateien und erstellt XRechnungen aus Vorlagen. Alles läuft im Browser, die Dateien verlassen den Rechner nicht.",
      "index.proj.domus": "Software für die Hausverwaltung, mit Lesezugang für KI-Assistenten über MCP.",
      "index.proj.planets": "Das Sonnensystem in 3D zum Durchfliegen: Planeten, Monde und Zwergplaneten, dazu Sterne, Exoplaneten und Schwarze Löcher.",
      "index.proj.xsability": "Prüft öffentliche Webseiten mit axe-core auf Barrierefreiheit nach WCAG 2.2 und zeigt, welche Elemente betroffen sind und was zu tun ist.",
      "index.proj.grosswerden": "Ein Beirat für Eltern kleiner Kinder: Fünf Figuren mit bewusst unterschiedlichen Werten, von Sport bis Gesundheit, geben jeweils ihren eigenen Rat.",
      "index.tl.h2": "Werdegang",
      "index.tl.p": "Aus Softwareentwicklung, Testautomatisierung und Application Security bringe ich die Erfahrung mit, auf der meine Arbeit an KI-Systemen aufbaut.",
      "index.tl.1.t": "2026",
      "index.tl.1.p": "Softwareentwicklung mit KI-Werkzeugen, Sicherheitstests für LLM-Anwendungen und Lasttests",
      "index.tl.2.p": "Test Engineer: Performance- und E2E-Tests verteilter Systeme, Lasttest-Frameworks auf Kubernetes, Mentoring",
      "index.tl.3.b": "Freiberufler",
      "index.tl.3.p": "Test Engineer: risikobasierte Teststrategien, Security- und Lasttests, CI/CD-nahe QA",
      "index.tl.4.p": "Test Engineer: Penetrations- und Regressionstests, Koordination von Testteams, Fachpublikationen",
      "index.tl.5.p": "Softwareentwickler: JEE-Entwicklung, Performanceoptimierung",
      "index.tl.6.p": "Test Engineer: keyword-basierte und manuelle Tests",
      "index.tl.7.p": "Softwareentwickler: JEE, Build-Automatisierung, Serveradministration",
      "index.cert.h2": "Zertifikate",
      "index.cert.p": "Die sechs wichtigsten zuerst, von ISTQB bis Anthropic. Alle weiteren lassen sich aufklappen.",
      "index.art.h2": "Publikationen",
      "index.art.p": "Ich schreibe über den Bau und die Prüfung von KI-Systemen und über Sicherheitsfragen aus meiner Arbeit.",
      "index.contact.h2": "Was darf bei Ihnen nicht ausfallen?",
      "index.contact.p": "Sie wollen Agenten in Ihre Abläufe einbinden oder die Qualität und Sicherheit einer LLM-Anwendung prüfen? Schreiben Sie mir, woran Ihr Team arbeitet. Ab Januar 2027 frei für neue Projekte, ausschließlich remote.",
      "index.contact.mail": "E-Mail schreiben",
      "index.contact.li": "Auf LinkedIn schreiben",
      "index.contact.gh": "GitHub-Projekte ansehen",













      // bookmarks
      "book.meta.title": "Lesezeichen | Toni Gansel",
      "book.meta.description": "Seiten, die Toni Gansel gerne besucht: AI, Forschung, Security und Weiterbildung.",
      "book.meta.ogDescription": "Eine ehrliche Linksammlung im Web-1.0-Geist.",
      "book.marquee": "*** Hotlist !!! Coole Links !!! Bookmarke diese Seite (Strg+D) !!! ***",
      "book.intro.kicker": "Lesezeichen",
      "book.intro.h1": "Was ich lese und sehe.",
      "book.intro.p": "Seiten, auf denen ich selbst oft bin.",
      "book.cat1.kicker": "Video & Podcast",
      "book.cat1.h2": "Was ich mir ansehe.",
      "book.dwarkesh.blurb": "Lange, ruhige Interviews zu AI und Forschung. Hier versteht man, wie die Menschen hinter den Modellen denken.",
      "book.allin.blurb": "Tech, Geld und Politik, laut und meinungsstark. Nicht immer meine Meinung, aber selten langweilig.",
      "book.twominutepapers.blurb": "Kurze Zusammenfassungen aktueller AI- und Grafik-Paper. In zwei Minuten auf dem Stand der Forschung.",
      "book.cat2.kicker": "Deep Dives",
      "book.cat2.h2": "Wo ich schlauer werde.",
      "book.cat2.p": "Tiefes, aktuelles Wissen. Kein Zertifikat, dafür echtes Verständnis.",
      "book.karpathy.blurb": "Andrej Karpathy erklärt neuronale Netze so klar wie kaum jemand. Seine Videos haben mir mehr gebracht als manche Vorlesung.",
      "book.cleverhans.blurb": "Blog über Adversarial Machine Learning: wie man AI-Systeme angreift und absichert.",
      "book.cat3.kicker": "Lernen & Zertifizierung",
      "book.cat3.h2": "Wo ich lerne.",
      "book.cat3.p": "Strukturierte Kurse mit Zertifikat oder Badge.",
      "book.deeplearning.blurb": "Hier habe ich die meisten meiner AI-Kurse gemacht. Solide, praktisch und ohne Hype.",
      "book.coursera.blurb": "Meine Standard-Anlaufstelle für Weiterbildung. Die Hälfte meiner Zertifikate kommt von hier.",
      "book.owasp.blurb": "Wer mit Security arbeitet, kommt an OWASP nicht vorbei. Die Top 10 sollte jeder Entwickler kennen.",
      "book.istqb.blurb": "Der Standard für Software-Testing-Zertifizierungen. Hier halte ich mein Testwissen aktuell und hole mir neue Module.",

      // 404
      "e404.meta.title": "404 | Toni Gansel",
      "e404.meta.description": "Seite nicht gefunden.",
      "e404.meta.ogDescription": "Seite nicht gefunden.",
      "e404.marquee": "*** ERROR 404 !!! Datei nicht gefunden !!! Vielleicht hat ein Bot sie gefressen !!! Best viewed with Netscape Navigator 4.0 ***",
      "e404.kicker": "Fehler 404",
      "e404.heading": "File not found.",
      "e404.underConstruction": "+++ Diese Seite ist permanent im Umbau +++",
      "e404.copy": "Die angeforderte Datei existiert nicht, wurde umbenannt oder ist irgendwo zwischen zwei Commits verloren gegangen."
    },

    en: {
      "index.tl.0.p": "AI Engineer for agentic systems, LLM evaluation and AI security, remote only",
      "index.tl.0.b": "Freelance",
      "index.tl.0.t": "from January 2027",
      "index.ref.sectors": "Automotive, public administration, finance, mobility, retail and healthcare.",
      // shared
      "nav.services": "Services",
      "nav.profile": "Profile",
      "nav.cv": "CV",
      "nav.timeline": "Career",
      "nav.certs": "Certificates",
      "nav.articles": "Publications",
      "nav.contact": "Contact",
      "nav.bookmarks": "Bookmarks",
      "nav.projects": "Projects",
      "nav.refs": "Clients",
      "footer.retro": "Retro version (Web 1.0)",
      "footer.imprint": "Legal notice",
      "footer.privacy": "Privacy",
      "dsg.meta.title": "Privacy policy | Toni Gansel",
      "dsg.h1": "Privacy policy",
      "dsg.intro": "This website uses no cookies, no tracking and no analytics. This page explains which data is still processed, why, and what your rights are.",
      "dsg.ctrl.h": "1. Controller",
      "dsg.host.h": "2. Hosting and server log files",
      "dsg.host.p1": "This website is hosted by Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA. Whenever a page is requested, Cloudflare processes technically necessary data: your IP address, date and time, the requested address, the previously visited page (referrer) and your browser and operating system. This is required to deliver the site and protect it against attacks.",
      "dsg.host.p2": "The legal basis is Art. 6(1)(f) GDPR; my legitimate interest is a secure and fast website. Cloudflare acts as a processor under its Data Processing Addendum and is certified under the EU-US Data Privacy Framework for transfers to the USA. I do not analyse this data myself or combine it with other data.",
      "dsg.local.h": "3. Fonts, scripts and language setting",
      "dsg.local.p1": "All fonts and scripts, including those of the Planets 3D app under /planets, are served from this server. No data is sent to Google Fonts or other content delivery networks when you visit.",
      "dsg.local.p2": "When you switch the language, your browser stores your choice (de or en) in local storage. This value never leaves your device and is only used to show your preferred language on your next visit (§ 25(2) no. 2 TDDDG). You can delete it at any time in your browser settings.",
      "dsg.links.h": "4. Links to other services",
      "dsg.links.p": "The website links to LinkedIn, GitHub and X; certificates and articles are stored as files on GitHub. None of this content is embedded. Data only reaches these providers when you click a link; their own privacy policies then apply.",
      "dsg.contact.h": "5. Contacting me",
      "dsg.contact.p": "If you contact me by email, phone or LinkedIn, I process your details to answer your request and, where applicable, to prepare a project (Art. 6(1)(b) and (f) GDPR). I delete the data once it is no longer needed for this purpose and no statutory retention obligations apply.",
      "dsg.rights.h": "6. Your rights",
      "dsg.rights.p1": "You have the right to access, rectification, erasure and restriction of processing, to data portability and to object to processing based on legitimate interests (Art. 15 to 21 GDPR). An informal message to the email address above is sufficient.",
      "dsg.rights.p2": "You can also lodge a complaint with a data protection supervisory authority, for example the State Commissioner for Data Protection of Lower Saxony, Prinzenstraße 5, 30159 Hannover, Germany.",
      "dsg.date": "Last updated: November 2026",
      "imp.meta.title": "Legal notice | Toni Gansel",
      "imp.kicker": "Legal",
      "imp.h1": "Legal notice (Impressum)",
      "imp.provider": "Information according to § 5 DDG (German Digital Services Act)",
      "imp.contact": "Contact",
      "imp.phone": "Phone",
      "imp.mail": "Email",
      "imp.resp": "Responsible for content according to § 18 (2) MStV",
      "imp.sameAddress": "Address as above",
      "imp.links.h": "Liability for links",
      "imp.links.p": "This website contains links to external third-party websites whose content I have no influence over. The respective provider or operator is always responsible for that content. If I become aware of any legal violations, I will remove such links immediately.",
      "footer.backHome": "Back to home",
      "meta.imageAlt": "Portrait of Toni Gansel",

      // index — meta
      "index.meta.title": "Toni Gansel | AI Engineer for agentic systems",
      "index.meta.description": "Toni Gansel builds agentic systems and tests LLM applications for reliability and security. Available remotely from January 2027.",
      "index.meta.ogDescription": "Building agentic systems, evaluating LLM applications and testing AI systems for security risks.",
      "index.status": "Freelance · from January 2027 · remote only",
      "index.role": "Agentic systems, LLM evaluation and AI security",
      "index.lede": "I build AI agents that work with the data and tools your team already uses. I test how their behaviour changes when prompts or models change and whether the agents stay within their permissions.",
      "index.cta.main": "Start a project",
      "index.cta.second": "See projects",
      "index.f1.n": "22+ years",
      "index.f1.t": "in IT: development, testing, security, AI",
      "index.f3.n": "Certified",
      "index.f3.t": "ISTQB Security and AI Testing, Claude Architect",
      "index.f4.n": "Remote",
      "index.f4.t": "only, for clients worldwide",
      "index.svc.h2": "What I take on for your team",
      "index.svc.ai.h": "Agentic Systems",
      "index.svc.ai.p": "I build workflows where agents combine information from several sources and use tools for clearly defined tasks.",
      "index.svc.ai.1": "Connect data sources and tools, including through MCP",
      "index.svc.ai.2": "Decide what agents can do and where people need to approve",
      "index.svc.ai.3": "Version prompts and make agent actions traceable",
      "index.svc.sec.p": "I test what happens when agents encounter tampered content or have more permissions than their task requires.",
      "index.svc.sec.1": "Threat modelling for agents and tool integrations",
      "index.svc.sec.2": "Test for prompt injection and data leakage",
      "index.svc.sec.3": "Review access permissions and safeguards",
      "index.svc.qa.h": "LLM Evaluation",
      "index.svc.qa.p": "I define test cases and acceptance criteria for model outputs and for the steps an agent takes to reach them.",
      "index.svc.qa.1": "Regression tests for prompt and model changes",
      "index.svc.qa.2": "Evaluate tool calls and intermediate steps",
      "index.svc.qa.3": "Combine rule-based checks with model-assisted evaluation",
      "index.ref.h2": "Selected clients",
      "index.ref.c1": "German Federal Employment Agency",
      "index.ref.c2": "Hamburg school authority",
      "index.ref.c3": "Schleswig-Holstein school authority",
      "index.how.h2": "How I work",
      "index.how.1.h": "Risk-based",
      "index.how.1.p": "I test first what would cost the most if it broke.",
      "index.how.2.h": "Developing with coding agents",
      "index.how.2.p": "I use Claude Code and Codex for analysis, implementation and testing. I review the changes and run the tests myself.",
      "index.how.3.h": "Checks in CI",
      "index.how.3.p": "When a prompt or model changes, I run the same test cases again and compare the results.",
      "index.tools.h": "What I work with",
      "index.tools.now": "Current",
      "index.tools.long": "Long-standing experience",
      "index.tools.more": "Also used",
      "index.done.h": "From practice",
      "index.done.1": "Evaluated Claude Code and Codex for test planning, code generation and result analysis",
      "index.done.2": "Built a local tool for security testing of LLM applications",
      "index.done.3": "Added an MCP interface to CVKit so AI assistants can tailor CV variants to job postings",
      "index.proj.h2": "Selected projects",
      "index.proj.hamm0r": "A local tool for testing the security of LLM applications. I built it with Rust and Tauri to run test cases, compare model responses and document the results in an HTML report.",
      "index.proj.hamm0r.link": "View on GitHub",
      "index.proj.cvkit": "Maintain CVs in several variants, tailor them to job postings and generate PDFs from your own templates.",
      "index.proj.faktio": "Invoices, receipts, clients and taxes in one place. Lean bookkeeping for freelancers.",
      "index.proj.civde": "Germany as a strategy game: every district, 195 cities and real economic data on a hex map, after Andrej Karpathy's usaciv.",
      "index.proj.zuloni": "Checks e-invoices against EN 16931 (XRechnung, ZUGFeRD, Factur-X) and EDIFACT files, and creates XRechnung invoices from templates. Everything runs in the browser; files never leave your machine.",
      "index.proj.domus": "Property management software, with read access for AI assistants via MCP.",
      "index.proj.planets": "Fly through the solar system in 3D: planets, moons and dwarf planets, plus stars, exoplanets and black holes.",
      "index.proj.xsability": "Checks public websites for accessibility against WCAG 2.2 with axe-core, and shows which elements are affected and what to do.",
      "index.proj.grosswerden": "An advisory board for parents of young children: five characters with deliberately different values, from sport to health, each give their own advice.",
      "index.tl.h2": "Career",
      "index.tl.p": "My work on AI systems builds on experience in software development, test automation and application security.",
      "index.tl.1.t": "2026",
      "index.tl.1.p": "Software development with AI tools, security testing of LLM applications and load testing",
      "index.tl.2.p": "Test engineer: performance and E2E tests of distributed systems, load-test frameworks on Kubernetes, mentoring",
      "index.tl.3.b": "Freelancer",
      "index.tl.3.p": "Test engineer: risk-based test strategies, security and load testing, CI/CD-integrated QA",
      "index.tl.4.p": "Test engineer: penetration and regression testing, coordinating test teams, technical publications",
      "index.tl.5.p": "Software developer: JEE development, performance optimisation",
      "index.tl.6.p": "Test engineer: keyword-driven and manual testing",
      "index.tl.7.p": "Software developer: JEE, build automation, server administration",
      "index.cert.h2": "Certifications",
      "index.cert.p": "The six that matter most first, from ISTQB to Anthropic. The rest unfold below.",
      "index.art.h2": "Publications",
      "index.art.p": "I write about building and testing AI systems and the security questions that come up in my work.",
      "index.contact.h2": "What in your system must not fail?",
      "index.contact.p": "Want to bring agents into your workflows or assess the quality and security of an LLM application? Tell me what your team is working on. Available for new remote projects from January 2027.",
      "index.contact.mail": "Send an email",
      "index.contact.li": "Message me on LinkedIn",
      "index.contact.gh": "See my GitHub projects",













      // bookmarks
      "book.meta.title": "Bookmarks | Toni Gansel",
      "book.meta.description": "Sites Toni Gansel likes to visit: AI, research, security and learning.",
      "book.meta.ogDescription": "An honest link collection in the Web 1.0 spirit.",
      "book.marquee": "*** Hotlist !!! Cool links !!! Bookmark this page (Ctrl+D) !!! ***",
      "book.intro.kicker": "Bookmarks",
      "book.intro.h1": "What I read and watch.",
      "book.intro.p": "Sites I actually visit a lot.",
      "book.cat1.kicker": "Video & Podcast",
      "book.cat1.h2": "What I watch.",
      "book.dwarkesh.blurb": "The long, calm interviews on AI and research. If you want to understand how the people behind the models really think, this is where you start.",
      "book.allin.blurb": "Tech, money and politics, loud and opinionated. Not always my view, but rarely boring.",
      "book.twominutepapers.blurb": "Short, enthusiastic summaries of fresh AI and graphics papers. Perfect if you want to catch up in two minutes on what research just made possible.",
      "book.cat2.kicker": "Deep Dives",
      "book.cat2.h2": "Where I get smarter.",
      "book.cat2.p": "Deep, current knowledge. No certificate, but real understanding.",
      "book.karpathy.blurb": "Andrej Karpathy explains neural networks so well that it's actually fun. His videos taught me more than some lectures did.",
      "book.cleverhans.blurb": "A blog on adversarial machine learning. A must if you want to know how AI systems get attacked and secured.",
      "book.cat3.kicker": "Learning & Certification",
      "book.cat3.h2": "Where I learn.",
      "book.cat3.p": "Structured courses with a certificate or badge.",
      "book.deeplearning.blurb": "Where I did most of my AI courses. Solid, practical and without the hype.",
      "book.coursera.blurb": "My default place for further learning. Half of my certificates come from here.",
      "book.owasp.blurb": "If you do anything with security, you can't get past OWASP. Every developer should know the Top 10.",
      "book.istqb.blurb": "The standard for software testing certifications. This is where I keep my testing knowledge current and pick up new modules.",

      // 404
      "e404.meta.title": "404 | Toni Gansel",
      "e404.meta.description": "Page not found.",
      "e404.meta.ogDescription": "Page not found.",
      "e404.marquee": "*** ERROR 404 !!! File not found !!! Maybe a bot ate it !!! Best viewed with Netscape Navigator 4.0 ***",
      "e404.kicker": "Error 404",
      "e404.heading": "File not found.",
      "e404.underConstruction": "+++ This page is permanently under construction +++",
      "e404.copy": "The requested file doesn't exist, was renamed or got lost somewhere between two commits."
    }
  };

  function detect() {
    try {
      var saved = localStorage.getItem("lang");
      if (saved && SUPPORTED.indexOf(saved) !== -1) {
        return saved;
      }
    } catch (e) {
      /* localStorage may be unavailable */
    }
    var nav = (navigator.language || DEFAULT).slice(0, 2).toLowerCase();
    return SUPPORTED.indexOf(nav) !== -1 ? nav : DEFAULT;
  }

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) {
      el.setAttribute("content", value);
    }
  }

  function apply(lang) {
    var dict = I18N[lang] || I18N[DEFAULT];

    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] != null) {
        el.textContent = dict[key];
      }
    });

    setMeta('meta[name="language"]', lang);
    setMeta('meta[property="og:locale"]', lang === "de" ? "de_DE" : "en_US");
    if (dict["meta.imageAlt"]) {
      setMeta('meta[property="og:image:alt"]', dict["meta.imageAlt"]);
    }

    var page = document.body.getAttribute("data-page") || "";
    var title = dict[page + ".meta.title"];
    var description = dict[page + ".meta.description"];
    var ogDescription = dict[page + ".meta.ogDescription"];

    if (title) {
      document.title = title;
      setMeta('meta[property="og:title"]', title);
      setMeta('meta[name="twitter:title"]', title);
    }
    if (description) {
      setMeta('meta[name="description"]', description);
    }
    if (ogDescription) {
      setMeta('meta[property="og:description"]', ogDescription);
      setMeta('meta[name="twitter:description"]', ogDescription);
    }

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.setAttribute(
        "aria-pressed",
        btn.getAttribute("data-lang") === lang ? "true" : "false"
      );
    });

    try {
      localStorage.setItem("lang", lang);
    } catch (e) {
      /* ignore */
    }
  }

  function init() {
    apply(detect());
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        apply(btn.getAttribute("data-lang"));
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
