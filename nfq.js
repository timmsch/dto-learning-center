// Ausbildungsgang Nachtflugberechtigung (NFQ) – nach dem Ausbildungsprogramm Nachtflug der DTO
// (Ausgabe 1, Revision 0, 30.03.2024) und FCL.810 / AMC1 FCL.810.
// Verfahren und Geschwindigkeiten immer nach AFM/POH des Schulflugzeugs.

const KURS_NFQ = {
  id: "nfq",
  kurz: "Nachtflug",
  programm: {
    titel: "Nachtflugberechtigung (NFQ)",
    organisation: "TSC Aviation Services",
    stand: "Ausgabe 1, Revision 0 · 30.03.2024",
    ziel: "Erwerb der Nachtflugberechtigung für Flugzeuge oder TMG nach VO (EU) Nr. 1178/2011 (Teil-FCL, FCL.810) – für Inhaber einer PPL(A) oder LAPL(A) oder begleitend zur laufenden Ausbildung.",
  },
  eckdaten: [
    { wert: "5 h", label: "Flugausbildung bei Nacht gesamt" },
    { wert: "3 h", label: "mind. am Doppelsteuer" },
    { wert: "1 h", label: "mind. Überland-Navigation am Doppelsteuer" },
    { wert: "27 NM", label: "Überlandflug bei Nacht (50 km)" },
    { wert: "5", label: "Starts und Landungen allein bis zum Stillstand" },
    { wert: "5 h", label: "Theorieunterricht" },
  ],
  uebungen: {
    "1": { name: "Platzrundenflüge bei Nacht", klasse: "dual" },
    "2": { name: "Notverfahren bei Nacht", klasse: "dual" },
    "3": { name: "Solo-Platzrunden bei Nacht", klasse: "solo" },
    "4": { name: "Überlandflug am Doppelsteuer bei Nacht", klasse: "dual" },
  },
  reihenfolge: ["1", "2", "3", "4"],
  klassenText: { dual: "am Doppelsteuer", solo: "überwachter Alleinflug" },
  klassenSpalte: "Durchführung",
  phasenWort: "Abschnitt",
  ablauf: [
    {
      typ: "phase", id: "n1", nr: 1, titel: "Platzrunden und Notverfahren am Doppelsteuer", dauer: "Doppelsteuer",
      uebungen: ["1", "2"],
      inhalt: "Starts, Platzrunden, Anflüge mit und ohne visuelle Anflughilfen und Landungen bei Nacht; simulierte Triebwerksausfälle, simulierter ungewollter Einflug in Wolken, Ausfall der Innenbeleuchtung und weitere Notverfahren.",
      theorie: ["Theorieunterricht begonnen – vor allem Beleuchtung, Luftrecht für Nachtsichtflüge und Physiologie des Nachtsehens"],
    },
    {
      typ: "check", id: "nAllein", buchstabe: "✓", label: "Feststellung", titel: "Alleinflugreife bei Nacht", dauer: "",
      punkte: [
        "Platzrunden, Anflüge und Landungen bei Nacht werden sicher und selbständig geflogen",
        "Notverfahren bei Nacht werden beherrscht",
        "Gültiges Medical, Funkzeugnis und Sprachkompetenz (Language Proficiency) vorhanden",
        "Wetter, Verkehr und Flugplatzbeleuchtung lassen den Alleinflug zu",
      ],
      hinweis: "Wird dafür ein Progress Check durchgeführt, darf er nicht von einem Fluglehrer mit eingeschränkten Rechten abgenommen werden.",
    },
    {
      typ: "phase", id: "n2", nr: 2, titel: "Solo-Platzrunden bei Nacht", dauer: "mind. 5 Landungen",
      uebungen: ["3"],
      inhalt: "Mindestens 5 Starts und Landungen im überwachten Alleinflug – jede Landung bis zum vollständigen Stillstand (kein Touch-and-go).",
      theorie: ["Luftrecht für Nachtsichtflüge, Beleuchtung, Notverfahren bei Nacht"],
    },
    {
      typ: "phase", id: "n3", nr: 3, titel: "Überlandflug am Doppelsteuer", dauer: "mind. 1 h",
      uebungen: ["4"],
      inhalt: "Navigation bei Nacht nach Sicht, mit Funknavigation und GNSS; Funk und Radarinformationen; simulierter Einflug in Wolken auf der Strecke und Flug nach Instrumenten. Mindestens ein Überlandflug von 27 NM (50 km).",
      theorie: ["Gesamter Theorieunterricht (spätestens nach der Hälfte der Ausbildungsflüge abgeschlossen)"],
    },
    {
      typ: "check", id: "nAbschluss", buchstabe: "✓", label: "Abschluss", titel: "Bestätigung durch die DTO", dauer: "",
      punkte: [
        "Mindestens 5 h Flugausbildung bei Nacht, davon mindestens 3 h am Doppelsteuer",
        "Mindestens 1 h Überland-Navigation mit einem Überlandflug von mindestens 27 NM (50 km)",
        "Mindestens 5 Starts und Landungen bis zum Stillstand im überwachten Alleinflug",
        "Theorie (mind. 5 h) mit bestandenem Zwischentest bzw. Fachgespräch abgeschlossen",
        "Alle Übungen mindestens mit STANDARD bewertet",
      ],
      hinweis: "Keine Prüfung durch einen Prüfer (FE) und keine behördliche Theorieprüfung. Die DTO bestätigt den Abschluss – über die Bewertung der einzelnen Flüge oder einen abschließenden Progress Check mit einem Fluglehrer.",
    },
  ],
  ablaufFussnote: "Die Reihenfolge der Abschnitte legt die DTO fest. Allein-Überlandflüge sind in der Nachtflugausbildung nicht vorgesehen. Wird die Ausbildung als Block in einer Nacht durchgeführt, ist vorher auf ausreichende Ruhezeit zu achten.",
  uebungenFussnote: "Simulatoren (FSTD) werden in der Nachtflugausbildung nicht eingesetzt – ausgenommen die PPL(A)-Übung 19 (Instrumentenflug), die LAPL(A)-Inhaber vorab nachholen. Das Luftfahrzeug muss die nach Teil-NCO für Nachtflüge vorgeschriebene Ausrüstung haben.",
  theorie: {
    gruppen: [
      { titel: "1 · Luftrecht für Sichtflüge bei Nacht", punkte: [
        "Mindestwetterbedingungen für Nachtsichtflüge", "Mindestflughöhe bei Nacht", "Flüge über geschlossenen Wolkendecken bei Nacht",
        "ATC-Verfahren und Freigaben für Nachtflüge", "Flugplanaufgabe für Nachtflüge", "Verfügbare Flugverkehrsdienste bei Nacht",
        "Nachtsichtflüge im kontrollierten und unkontrollierten Luftraum", "Rechte der Nachtflugberechtigung", "90-Tage-Regel für Nachtflüge mit Passagieren",
      ] },
      { titel: "2 · Physiologie des Fliegens bei Nacht", punkte: ["Nachtsehen", "Einfluss der Flughöhe", "Orientierung bei Nacht"] },
      { titel: "3 · Gefahren, Systemausfälle, Notfälle", punkte: [
        "Vorgeschriebene Ausrüstung nach Teil-NCO", "Orientierungsverlust bei Nacht", "Unvorhergesehene Wetteränderungen",
        "Ausfall von Beleuchtung (innen/außen), Funk, Transponder, Fluglageinstrumenten",
        "Triebwerksausfall: Wahl von Landeflächen, Gleitstrecke, weitere Notverfahren",
      ] },
      { titel: "4 · Beleuchtung", punkte: [
        "Flugplatzbeleuchtung: Vorfeld, Rollwege, Pisten unterschiedlicher Größe und Beschaffenheit", "Hindernisbefeuerung",
        "Beleuchtung des Flugzeugs außen und innen (Instrumente, Karte, Notbeleuchtung)",
        "Lichter anderer Luftfahrzeuge richtig deuten – Kollisionsvermeidung",
      ] },
      { titel: "5 · Navigation und Flugplanung bei Nacht", punkte: [
        "Sichtnavigation bei Nacht: geeignete Routen, Leit- und Auffanglinien",
        "Funknavigation (Wiederholung PPL-Übung 19/18C): VOR, NDB, GNSS",
        "Sichere Flughöhe wählen", "Geeignete Ausweich- und Notlandeplätze", "Kraftstoff inkl. Reserven nach Teil-NCO für Nachtflüge",
      ] },
      { titel: "6 · Notverfahren bei Nacht", punkte: [
        "Ungeplanter Einflug in Wolken", "Ungeplanter Einflug in Vereisung",
        "Verlust der Sicht nach draußen: Fluglage halten, Funk und Radarführung, Umkehrkurve",
      ] },
    ],
    summe: "Gesamt: mindestens 5 Stunden",
    phasenTitel: "Theorie im Ablauf",
    fussnote: "Keine behördliche Theorieprüfung – die Theorie endet mit einem Zwischentest oder Fachgespräch der DTO. Wird ein Fachgespräch nicht zufriedenstellend abgeschlossen oder ein Zwischentest auch im zweiten Versuch nicht bestanden, legt der Ausbildungsleiter eine Nachschulung fest. Eine Anrechnung von Theoriekenntnissen ist nicht vorgesehen. CBT ist mit begleitendem Unterricht möglich.",
  },
  voraussetzungen: [
    { titel: "Lizenz und Berechtigung", punkte: [
      "Inhaber einer PPL(A) oder LAPL(A) – oder Flugschüler in einer laufenden PPL(A)/LAPL(A)-Ausbildung (die Ausbildung verlängert sich entsprechend)",
      "Klassenberechtigung für das verwendete Luftfahrzeug vor Beginn; Unterschiedsschulung oder Vertrautmachen abgeschlossen",
      "LAPL(A)-Inhaber: vor den Nachtflügen PPL(A)-Übung 19 (Grundlagen Instrumentenflug) mit mindestens 2 h – auch im Simulator möglich",
      "Start direkt nach Abschluss der PPL-Ausbildung möglich",
    ] },
    { titel: "Medical, Funk, Sprache", punkte: [
      "Während der gesamten Ausbildung gültiges Medical: Klasse 2 oder 1 (PPL), Klasse LAPL, 2 oder 1 (LAPL)",
      "Flugfunkzeugnis spätestens vor dem ersten Alleinflug",
      "Sprachkompetenz (Language Proficiency) vor Alleinflügen",
    ] },
    { titel: "Wetter und Flugsicherheit", punkte: [
      "VFR-Wetterminima einhalten; Wind, Sicht, Wolken und Turbulenz dürfen den Ausbildungserfolg nicht gefährden",
      "Keine Sondersichtflüge (Special VFR) bei Nacht, keine Nachtsichtflüge über geschlossenen Wolkendecken",
      "Mindestflughöhe bei Nacht nur für Anflug, Landung oder simulierte Notlandeanflüge auf Flugplätze unterschreiten",
      "Triebwerk wird nie abgestellt – auch nicht beim TMG",
      "Keine Passagiere auf Alleinflügen; mit Passagieren keine simulierten Notverfahren",
      "Alle Ausbildungsflüge mit Headset und Intercom",
    ] },
    { titel: "Nach der Ausbildung", punkte: [
      "Die Berechtigung erlaubt Sichtflüge bei Nacht mit Flugzeug bzw. TMG",
      "Passagiere bei Nacht: als verantwortlicher Pilot in den letzten 90 Tagen mindestens ein Start, ein Anflug und eine Landung bei Nacht (Inhalt des Theorieunterrichts)",
    ] },
  ],
  bewertung: null, // gleiche Bewertungsstufen wie PPL – wird in kurse.js gesetzt
  toleranzen: null,
  inhalte: {
    "1": {
      ziel: "Du startest, fliegst die Platzrunde und landest sicher bei Nacht – mit und ohne visuelle Anflughilfen.",
      inhalte: [
        "Vorflugkontrolle mit Taschenlampe; alle Außenlichter (Positionslichter, Beacon/Blitzer, Lande- und Rollscheinwerfer) und Innenbeleuchtung prüfen",
        "Dunkeladaption: helles Licht vor dem Flug meiden, Cockpitbeleuchtung so schwach wie möglich",
        "Rollen bei Nacht: Rollwegbefeuerung, langsamer rollen, Rollscheinwerfer nutzen",
        "Start bei Nacht: Richtung an der Pistenrandbefeuerung halten; nach dem Abheben fehlt oft ein Horizont – Steigfluglage am künstlichen Horizont, positive Steigrate am Variometer",
        "Platzrunde bei Nacht: Orientierung an Pisten- und Ortsbeleuchtung, Abstand zur Piste anhand der Befeuerung beurteilen",
        "Anflug mit visuellen Anflughilfen (z. B. PAPI, VASI)",
        "Anflug ohne Anflughilfen: Pistenperspektive, Täuschungen (z. B. dunkle Umgebung ohne Lichter)",
        "Landung: Landescheinwerfer, Abfangen mit Blick weit nach vorn entlang der Pistenbefeuerung",
        "Üben von Starts, Platzrunden, Anflügen und Landungen bei Nacht",
      ],
      erwartung: [
        "Lichtercheck vollständig vor jedem Flug; Taschenlampe und Ersatz griffbereit",
        "Nach dem Start konsequenter Wechsel zwischen Blick nach draußen und Fluglageinstrumenten",
        "PAPI: auf dem Gleitweg zwei rote und zwei weiße Lichter – nie unter den Gleitweg sinken",
        "Stabilisierter Anflug, sonst Durchstarten",
        "Sichere Landung auf der Mittellinie mit und ohne Anflughilfe",
      ],
      vorbereitung: [
        "Theorie Beleuchtung: Flugplatz-, Hindernis- und Flugzeugbeleuchtung",
        "Befeuerung und Nachtverfahren des Heimatflugplatzes (Öffnungszeiten, Pilot-Controlled Lighting falls vorhanden)",
        "Taschenlampe (möglichst mit Rotlicht) und Ersatzbatterien",
      ],
      skizze: "papi",
      videos: [
        { id: "d8ueomUQGT8", titel: "Nacht-Sichtflug: Platzrunde in Speyer (Cessna 172)", sprache: "DE" },
        { id: "-aSyEkDpVRA", titel: "PAPI-Lichter verstehen", sprache: "EN" },
      ],
    },
    "2": {
      ziel: "Du handelst bei Nacht richtig, wenn das Triebwerk ausfällt, du unbeabsichtigt in Wolken gerätst oder die Beleuchtung ausfällt.",
      inhalte: [
        "Simulierter Triebwerksausfall in der Platzrunde oder in Gleitreichweite eines Flugplatzes; Anflug mit Leerlauf",
        "Simulierter Triebwerksausfall nach dem Abheben, in der Platzrunde und außerhalb der Gleitreichweite eines Flugplatzes",
        "Simulierter ungewollter Einflug in Wolken (IMC): Fluglage und Höhe halten, Umkehrkurve fliegen",
        "Ausfall der Innenbeleuchtung",
        "Weitere Notverfahren und Systemausfälle je nach Flugzeug (z. B. Elektrik, Funk)",
      ],
      erwartung: [
        "Triebwerksausfall: sofort Gleitgeschwindigkeit, Flugplatz in Reichweite? – sonst geplantes Ausweichfeld; Notverfahren nach AFM/POH",
        "Einflug in Wolken: ruhig auf den künstlichen Horizont, Flächen gerade, Höhe halten, dann Standard-Umkehrkurve",
        "Lichtausfall: Taschenlampe ohne Zögern zur Hand, Flugzeug weiter sauber fliegen",
        "Erst fliegen, dann navigieren, dann sprechen",
      ],
      vorbereitung: ["AFM/POH Kapitel 3 (Notverfahren)", "Theorie: Notverfahren bei Nacht, Instrumentenflug-Grundlagen (PPL-Übung 19)"],
      sicherheit: "Der simulierte Einflug in Wolken wird nie im Queranflug oder Endanflug geübt. Anflüge bei simuliertem Triebwerksausfall werden oberhalb der Mindestflughöhe für Nachtsichtflüge abgebrochen. Das Triebwerk wird nie abgestellt – auch nicht beim TMG. Keine Passagiere an Bord.",
    },
    "3": {
      ziel: "Du fliegst mindestens fünf Platzrunden allein bei Nacht – jede bis zum vollständigen Stillstand.",
      inhalte: [
        "Briefing durch den Fluglehrer: Anzahl Landungen, Grenzen für Wetter und Wind, Verhalten bei instabilem Anflug",
        "Mindestens 5 Starts und Landungen im überwachten Alleinflug",
        "Jede Landung bis zum vollständigen Stillstand – kein Touch-and-go, kein Aufsetzen und Durchstarten",
        "Überwachung durch den Fluglehrer per Funk oder Telefon und Sichtkontakt bei Start und Landung",
      ],
      erwartung: [
        "Du hältst dich genau an das Briefing",
        "Im Zweifel Durchstarten",
        "Abbruch, sobald Sicht, Wolken oder Wind nicht mehr passen",
      ],
      vorbereitung: ["Übung 1 und 2 sicher beherrscht", "Funkausfallverfahren und Lichtsignale des Turms"],
      sicherheit: "Keine Passagiere. Kein Sondersichtflug.",
      videos: [{ id: "d8ueomUQGT8", titel: "Nacht-Sichtflug: Platzrunde in Speyer (Cessna 172)", sprache: "DE" }],
    },
    "4": {
      ziel: "Du planst einen Überlandflug bei Nacht und führst ihn mit Sichtnavigation, Funknavigation und GNSS durch – und beherrschst den Übergang auf Instrumentenflug.",
      inhalte: [
        "Planung: Route entlang beleuchteter Leitlinien (Autobahnen, Ortschaften), Auffanglinien, sichere Flughöhe, bei Nacht geöffnete Ausweichflugplätze, Kraftstoff mit Nachtreserve nach Teil-NCO, Flugplan nach nationalen Vorschriften",
        "Navigation nach Sicht bei Nacht",
        "Navigation mit Bodenstationen (VOR, NDB) und GNSS, sofern vorhanden",
        "Funkverfahren und Radarinformationen",
        "Simulierter Einflug in Wolken auf der Strecke: plötzlicher Wechsel auf Instrumentenflug aus Geradeaus- und leichtem Kurvenflug",
        "Flug nach Instrumenten: Fluglage halten, leicht sinken, Umkehrkurven; Navigation mit VOR, NDB oder GNSS; ungewöhnliche Fluglagen erkennen und beenden",
        "Mindestens 1 h Überland-Navigation mit einem Überlandflug von mindestens 27 NM (50 km)",
      ],
      erwartung: [
        "Vollständige Nachtflugplanung inkl. Kraftstoff, Ausweichplätzen und Sicherheitshöhen",
        "Position jederzeit bekannt; Funknavigation bestätigt die Sichtnavigation",
        "Sauberer Übergang auf Instrumentenflug und sichere Umkehrkurve",
        "Lichter anderer Flugzeuge richtig gedeutet (Flugrichtung, Kollisionsgefahr)",
      ],
      vorbereitung: ["Theorie Navigation und Flugplanung bei Nacht", "PPL-Übungen 18A–C und 19 wiederholen", "Karte mit beleuchteten Merkmalen und Hindernissen vorbereiten"],
      sicherheit: "Bei den Instrumentenflugübungen wird die Sicht nach draußen mit IFR-Brille oder Sichtschutzkappe eingeschränkt – der Fluglehrer übernimmt die Luftraumbeobachtung.",
      skizze: "lichter",
    },
  },
  fiQuellen: "Grundlage: Ausbildungsprogramm Nachtflug der DTO (Rev. 0), FCL.810 / AMC1 FCL.810 und allgemeine Ausbildungspraxis. Eigene Zusammenfassung.",
  fiGrundsaetze: [
    { titel: "Planung der Nachtflugausbildung", punkte: [
      "Theorie möglichst vor oder parallel zu den ersten Flügen; spätestens nach der Hälfte der Flüge abgeschlossen.",
      "Wetter für Nachtflüge besonders kritisch beurteilen: Sicht, Wolken, Taupunktdifferenz (Nebel), Wind.",
      "Öffnungszeiten und Befeuerung von Heimat- und Ausweichflugplätzen prüfen.",
      "Blockausbildung in einer Nacht: auf ausreichende Ruhezeit von Schüler und Fluglehrer achten.",
    ] },
    { titel: "Vor jedem Nachtflug", punkte: [
      "Vorflugkontrolle möglichst noch bei Tageslicht beginnen; Lichtercheck immer im Dunkeln wiederholen.",
      "Ausrüstung nach Teil-NCO für Nachtflug vorhanden und funktionsfähig.",
      "Taschenlampen (Schüler und Fluglehrer) mit Ersatzbatterien griffbereit.",
      "Cockpitbeleuchtung vor dem Start einstellen – so dunkel wie möglich, Instrumente noch gut lesbar.",
    ] },
    { titel: "Vorgaben aus dem Ausbildungsprogramm der DTO", punkte: [
      "Bewertung jeder Übung: BELOW STANDARD, STANDARD oder ABOVE STANDARD; bei BELOW STANDARD konkrete Anmerkung.",
      "Notverfahren nur nach AFM/POH; keine Sicherungen ziehen; bei simulierten Notverfahren keine weiteren Personen an Bord.",
      "Triebwerk wird nie abgestellt – auch nicht beim TMG.",
      "Kein Special VFR bei Nacht, keine Nachtsichtflüge über geschlossenen Wolkendecken.",
      "Mindestflughöhe bei Nacht nur für Anflug, Landung oder simulierte Notlandeanflüge auf Flugplätze unterschreiten.",
      "Simulierter Einflug in Wolken nie im Quer- oder Endanflug; Abbruch simulierter Notanflüge oberhalb der Mindestflughöhe bei Nacht.",
      "Keine Allein-Überlandflüge in der Nachtflugausbildung.",
      "Abschluss: Bestätigung durch die DTO über die Flugbewertungen oder einen abschließenden Progress Check; Feststellung der Alleinflugreife nicht durch Fluglehrer mit eingeschränkten Rechten.",
    ] },
  ],
  fiLektionenHinweis: "Vorschlag für die Aufteilung. Insgesamt mindestens 5 h Flugausbildung bei Nacht, davon mindestens 3 h am Doppelsteuer. Zeiten sind Richtwerte.",
  fiLektionen: [
    { phase: "Theorie", lektionen: [
      ["T", "Theorieunterricht in 6 Themen, Abschluss mit Zwischentest oder Fachgespräch", "–", "mind. 5:00"],
    ] },
    { phase: "Flugausbildung (Vorschlag)", lektionen: [
      ["N1", "Platzrunden bei Nacht mit und ohne PAPI", "1", "1:00"],
      ["N2", "Platzrunden und Notverfahren (Triebwerksausfall, simulierter Wolkeneinflug, Lichtausfall)", "1, 2", "1:00"],
      ["N3", "Überlandflug am Doppelsteuer (mind. 27 NM) mit Funknavigation und Instrumentenflug", "4, 2", "1:15"],
      ["N4", "Kurze Kontrollplatzrunden dual, dann 5 Landungen allein bis zum Stillstand", "1, 3", "0:30 + 0:45"],
      ["N5", "Weitere Platzrunden oder Navigation nach Bedarf, bis mind. 5 h erreicht sind", "1, 4", "nach Bedarf"],
    ], check: "Bestätigung des Abschlusses durch die DTO" },
  ],
  fi: {
    "1": {
      dauer: "ca. 1–2 Lektionen",
      aufbau: [
        "Briefing: Nachtsehen und Dunkeladaption, Flugplatz- und Flugzeugbeleuchtung, Besonderheiten bei Start, Platzrunde und Landung.",
        "Rollen mit Erklärung der Befeuerung; Lichtercheck.",
        "Erste Platzrunde vorführen, dann Schüler fliegen lassen.",
        "Anflüge mit PAPI, danach ohne (PAPI-freie Piste oder Anflughilfe bewusst nicht nutzen).",
      ],
      tipps: [
        "Die erste Platzrunde in der Dämmerung beginnen – der Übergang in die Nacht erleichtert die Gewöhnung.",
        "Nach dem Abheben aktiv auf den künstlichen Horizont hinweisen: Ohne Horizont droht eine zu flache oder zu steile Lage.",
        "Täuschung bei dunkler Umgebung (Black Hole) zeigen: Der Anflug wirkt zu hoch, der Schüler sinkt zu tief.",
        "Beim Abfangen den Blick weit nach vorn lenken – der Landescheinwerfer verleitet zum Blick direkt vors Flugzeug.",
      ],
      fehler: ["Zu helle Cockpitbeleuchtung", "Zu tiefer Anflug ohne PAPI", "Abfangen zu früh oder zu spät", "Nach dem Start Fluglage nicht kontrolliert"],
      tem: ["Andere Flugzeuge bei Nacht schwer zu erkennen – Lichter deuten und Funk mithören.", "Wildtiere auf Pisten ohne Zaun."],
      weiter: ["Sichere Platzrunden und Landungen mit und ohne Anflughilfe."],
    },
    "2": {
      dauer: "in Lektionen eingebaut",
      aufbau: [
        "Simulierten Triebwerksausfall zuerst in der Platzrunde bzw. in Gleitreichweite des Flugplatzes üben, dann außerhalb.",
        "Simulierten Wolkeneinflug in sicherer Höhe auf dem Weg ins Übungsgebiet oder im Gegenanflug – nie im Quer- oder Endanflug.",
        "Lichtausfall im Cockpit simulieren (Instrumentenbeleuchtung herunterdrehen), Schüler mit Taschenlampe weiterfliegen lassen.",
      ],
      tipps: [
        "Deutlich machen: Eine Notlandung bei Nacht abseits eines Flugplatzes ist sehr riskant – deshalb Routen und Höhen so planen, dass möglichst immer ein Flugplatz in Gleitreichweite ist.",
        "Bei der Umkehrkurve auf Standardkurvenrate, konstante Höhe und ruhige Steuereingaben achten.",
      ],
      fehler: ["Fixierung nach draußen beim simulierten Wolkeneinflug", "Zu große Querneigung in der Umkehrkurve", "Taschenlampe nicht griffbereit"],
      tem: ["Simulierte Notanflüge oberhalb der Mindestflughöhe bei Nacht abbrechen.", "Triebwerk nie abstellen; keine Passagiere an Bord."],
      weiter: ["Alle Notverfahren sicher und strukturiert durchgeführt."],
    },
    "3": {
      dauer: "ca. 0:45",
      aufbau: [
        "Vorher einige Platzrunden dual zur Kontrolle.",
        "Briefing: 5 Landungen bis zum Stillstand, Rückrollen, Grenzen für Wetter und Wind, Funkausfall, Abbruchkriterien.",
        "Überwachung per Funk/Telefon und mit Sichtkontakt zu Start und Landung.",
      ],
      tipps: [
        "Vor dem Alleinflug das Flugzeug selbst kurz prüfen (Lichter, Kraftstoff).",
        "Bei nachlassender Konzentration lieber abbrechen und an einem anderen Abend fortsetzen.",
      ],
      fehler: ["Touch-and-go statt Landung bis zum Stillstand", "Zu schnell rollen auf dem Rückweg"],
      tem: ["Keine Passagiere, kein Special VFR.", "Feststellung der Alleinflugreife nicht durch Fluglehrer mit eingeschränkten Rechten."],
      weiter: ["Fünf sichere Landungen bis zum Stillstand im überwachten Alleinflug."],
    },
    "4": {
      dauer: "mind. 1:00",
      aufbau: [
        "Planung gemeinsam am Boden: Route mit beleuchteten Leitlinien, Sicherheitshöhen, nachts geöffnete Ausweichplätze, Kraftstoff, Flugplan.",
        "Auf der Strecke: Sichtnavigation, dann Funknavigation und GNSS; Radarinformationen einholen.",
        "Simulierten Wolkeneinflug mit IFR-Brille aus Geradeaus- und leichtem Kurvenflug; Umkehrkurve; Navigation nach Instrumenten; ungewöhnliche Fluglagen.",
      ],
      tipps: [
        "Bei Nacht wirken Entfernungen zu Lichtern täuschend – Ortschaften mit der Karte abgleichen.",
        "Lichter anderer Flugzeuge deuten lassen: Rot links, Grün rechts, Weiß hinten.",
        "Wetterverschlechterung (z. B. Dunst, Nebel) früh erkennen und umkehren – das ist die wichtigste Entscheidung bei Nacht.",
      ],
      fehler: ["Unzureichende Sicherheitshöhe", "Ausweichplatz nachts geschlossen", "Kopf zu lange im Cockpit"],
      tem: ["Mit IFR-Brille übernimmt der Fluglehrer die Luftraumbeobachtung.", "Keine Allein-Überlandflüge bei Nacht."],
      weiter: ["Mindestens 1 h Überland-Navigation mit 27 NM Überlandflug auf STANDARD-Niveau."],
    },
  },
};
