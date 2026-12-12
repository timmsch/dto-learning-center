// Inhalte des PPL(A)-Ausbildungsprogramms der TSC Aviation Services (Rev. 0, 30.03.2024).
// Maßgeblich ist immer das freigegebene Ausbildungsprogramm.

const PROGRAMM = {
  titel: "Privatpilotenlizenz PPL(A)",
  organisation: "TSC Aviation Services",
  stand: "Ausgabe 1, Revision 0 · 30.03.2024",
  ziel:
    "Erwerb der Privatpilotenlizenz für Flugzeuge PPL(A) nach VO (EU) Nr. 1178/2011 (Teil-FCL, FCL.210.A) mit Klassenberechtigung SEP(land) und/oder TMG.",
};

const ECKDATEN = [
  { wert: "45 h", label: "Flugausbildung gesamt" },
  { wert: "25 h", label: "mind. mit Fluglehrer (Doppelsteuer)" },
  { wert: "10 h", label: "mind. überwachter Alleinflug" },
  { wert: "5 h", label: "mind. Allein-Überlandflug" },
  { wert: "150 NM", label: "Allein-Dreiecksflug mit 2 Landungen" },
  { wert: "100 h", label: "Theorieunterricht in 9 Fächern" },
];

const UEBUNGEN = {
  "1A": { name: "Vertrautmachen mit dem Luftfahrzeug", klasse: "jede" },
  "1B": { name: "Notverfahrensübungen", klasse: "jede" },
  "2": { name: "Flugvor- und -nachbereitung", klasse: "eine" },
  "3": { name: "Erfahrung sammeln in der Luft", klasse: "eine" },
  "4": { name: "Auswirkungen der Steuerung", klasse: "eine" },
  "5A": { name: "Rollen", klasse: "eine" },
  "5B": { name: "Notfälle: Brems- und Steuerungsausfall", klasse: "eine" },
  "6": { name: "Geradeausflug", klasse: "eine" },
  "7": { name: "Steigflug", klasse: "eine" },
  "8": { name: "Sinkflug", klasse: "eine" },
  "9": { name: "Kurvenflug", klasse: "eine" },
  "10A": { name: "Langsamflug", klasse: "jede" },
  "10B": { name: "Strömungsabriss", klasse: "jede" },
  "11": { name: "Vermeidung von Trudeln", klasse: "jede" },
  "12": { name: "Start und Anfangssteigflug bis zum Gegenanflug", klasse: "jede" },
  "13": { name: "Platzrunde, Anflug und Landung", klasse: "jede" },
  "12/13": { name: "Notfälle (in der Platzrunde)", klasse: "jede" },
  "14": { name: "Erster Alleinflug", klasse: "eine" },
  "15": { name: "Fortgeschrittener Kurvenflug", klasse: "eine" },
  "16": { name: "Notlandung ohne Motorleistung", klasse: "eine" },
  "17": { name: "Vorsorgliche Landung", klasse: "eine" },
  "18A": { name: "Navigation", klasse: "eine" },
  "18B": { name: "Navigationsaufgaben in niedriger Höhe und bei reduzierter Sicht", klasse: "eine" },
  "18C": { name: "Grundlagen der Funknavigation", klasse: "fstd" },
  "19": { name: "Grundlagen des Instrumentenflugs", klasse: "fstd" },
};

// Reihenfolge wie im Ausbildungsprogramm (Objekt-Schlüssel wie "2" würden sonst vorgezogen)
const REIHENFOLGE = ["1A", "1B", "2", "3", "4", "5A", "5B", "6", "7", "8", "9", "10A", "10B", "11",
  "12", "13", "12/13", "14", "15", "16", "17", "18A", "18B", "18C", "19"];

const KLASSEN_TEXT = {
  jede: "auf jeder zu erwerbenden Klasse",
  eine: "TMG oder SEP(land)",
  fstd: "TMG, SEP(land) oder FSTD",
};

// Ablauf der praktischen Ausbildung: 5 Phasen, 4 Progress Checks
const ABLAUF = [
  {
    typ: "phase",
    id: "p1",
    nr: 1,
    titel: "Basis-Flugübungen",
    dauer: "7,0 h",
    uebungen: ["1A", "1B", "2", "3", "4", "5A", "5B", "6", "7", "8", "9", "10A", "10B", "11"],
    hinweisUebungen: "Übung 19 (Instrumentenflug) soweit in den Übungen 1–11 anwendbar.",
    inhalt:
      "Flugvorbereitung, Verwendung der Checkliste, grundlegende Flugübungen, Halten von Höhe und Kurs, Steig- und Sinkflug, normale, abnormale und Notverfahren, Fliegen nach Instrumenten soweit in den Übungen 1–11 anwendbar.",
    theorie: ["Keine"],
  },
  {
    typ: "check",
    id: "pcA",
    buchstabe: "A",
    titel: "Beherrschen grundlegender Flugmanöver",
    dauer: "0,5 h",
    punkte: [
      "Flugübungen 1–11 werden beherrscht",
      "Überzogene Flugzustände erkennen, vermeiden und beenden",
      "Theoriefächer „Aerodynamik“ und „Allgemeine Luftfahrzeugkunde“ vollständig absolviert",
    ],
  },
  {
    typ: "phase",
    id: "p2",
    nr: 2,
    titel: "Platzrundenflüge",
    dauer: "8,0 h",
    uebungen: ["12", "13", "12/13", "15", "16", "17"],
    inhalt:
      "Landetechnik inklusive simulierter Notlandungen (Signallandung) und Sicherheitslandungen, Wiederholung der Flugübungen, Steilkurven, Erkennen und Beenden ungewöhnlicher Flugzustände, Überziehübungen.",
    theorie: ["Aerodynamik", "Allgemeine Luftfahrzeugkenntnisse"],
  },
  {
    typ: "check",
    id: "pcB",
    buchstabe: "B",
    titel: "Alleinflugreife",
    dauer: "0,5 h",
    punkte: [
      "Umfang von Progress Check A wird beherrscht",
      "Starts und Landungen werden sicher durchgeführt",
      "Überzogene Flugzustände in Start- und Landekonfiguration sowie im Kurvenflug erkennen, vermeiden und beenden",
      "Umgang mit „Motorausfall nach dem Start“ und „Motorausfall in der Platzrunde“",
      "Einfliegen in eine geeignete Warterunde (Holding) am Heimatflugplatz; Übungen 12, 13, 12/13E und 15–17 werden beherrscht",
      "Mind. 1 Landung am Doppelsteuer auf einem geeigneten Ausweichflugplatz (sofern am Heimatflugplatz nicht mind. 2 Landebahnen vorhanden sind)",
      "Funkzeugnis und Medical (Klasse 2 oder 1) vorhanden, mindestens 16 Jahre alt",
      "Vertraut mit den wesentlichen Teilen des AFM / POH",
    ],
    hinweis: "Darf nicht von Fluglehrern mit eingeschränkten Rechten durchgeführt werden.",
  },
  {
    typ: "phase",
    id: "p3",
    nr: 3,
    titel: "Alleinflüge im Übungsbereich",
    dauer: "3,0 h",
    uebungen: ["14"],
    inhalt: "Alleinflüge im Platzbereich: erfolgreiche und selbständige Durchführung von Platzrundenflügen.",
    theorie: ["Aerodynamik", "Allgemeine Luftfahrzeugkenntnisse", "Kenntnis des AFM / POH"],
  },
  {
    typ: "phase",
    id: "p4",
    nr: 4,
    titel: "Navigation",
    dauer: "16,0 h",
    dauerHinweis: "davon bis zu 5,0 h auf einem Synthetischen Flugübungsgerät (FSTD)",
    uebungen: ["18A", "18B", "18C", "19"],
    inhalt:
      "Überlandnavigationsflüge mit Höhenflug (mind. 8000 ft) und Alpeneinweisung, Flüge zu mindestens 3 anderen Flugplätzen (kontrollierte und nicht kontrollierte Plätze, befestigte Pisten und Grasplätze, Flughäfen), Radionavigation mit VOR, ADF, DME oder GNSS, Grundlagen des Instrumentenfluges.",
    theorie: ["Aerodynamik", "Allgemeine Luftfahrzeugkenntnisse", "Navigation", "Flugleistung und Flugplanung"],
  },
  {
    typ: "check",
    id: "pcC",
    buchstabe: "C",
    titel: "Alleinflugreife Überland",
    dauer: "1,5 h",
    punkte: [
      "Umfang der Progress Checks A und B wird beherrscht",
      "Übungen 18A–C und 19 werden beherrscht",
      "Selbständige, komplette Flugvorbereitung",
      "Selbständige Aufgabe von Flugplänen",
      "Alle Funkverfahren für Überlandflüge",
      "Tankvorgang",
      "Umplanung, Abbruch oder Flug zum Ausweichflugplatz in jeder Flugphase",
      "Gesamter Theoriekurs abgeschlossen",
    ],
    hinweis: "Darf nicht von Fluglehrern mit eingeschränkten Rechten durchgeführt werden.",
  },
  {
    typ: "phase",
    id: "p5",
    nr: 5,
    titel: "Allein-Überlandflüge",
    dauer: "7,0 h",
    uebungen: [],
    inhalt:
      "Flüge außerhalb des Platzbereiches sowie Dreiecksflug über mindestens 150 NM (270 km) mit Landungen bis zum vollständigen Stillstand auf 2 vom Startflugplatz verschiedenen Flugplätzen. Der Dreiecksflug ist innerhalb eines Kalendertages zu absolvieren.",
    theorie: ["Gesamter Theoriekurs"],
  },
  {
    typ: "check",
    id: "pcD",
    buchstabe: "D",
    titel: "Prüfungsreife",
    dauer: "1,5 h",
    punkte: [
      "Umfang der Progress Checks A, B und C wird beherrscht",
      "Alle Übungen werden beherrscht",
      "Alle Fähigkeiten für die Aufgaben eines Privatpiloten",
      "Gesamtstunden (45 h) erfüllt",
      "Doppelsteuer (25 h) erfüllt",
      "Mind. 10 h Alleinflug",
      "Mind. 5 h Allein-Überlandflug",
      "150 NM (270 km) Dreiecksflug mit 2 Landungen absolviert",
      "Theoretische Prüfung bestanden",
    ],
  },
];

const THEORIE = {
  gemeinsam: [
    { fach: "Luftrecht", h: 15 },
    { fach: "Menschliches Leistungsvermögen", h: 7 },
    { fach: "Meteorologie", h: 10 },
    { fach: "Funkkommunikation", h: 2 },
  ],
  spezifisch: [
    { fach: "Aerodynamik", h: 10 },
    { fach: "Flugbetriebliche Verfahren", h: 10 },
    { fach: "Flugleistungen und Flugplanung", h: 7 },
    { fach: "Allgemeine Luftfahrzeugkenntnisse", h: 14 },
    { fach: "Navigation", h: 25 },
  ],
};

const VORAUSSETZUNGEN = [
  {
    titel: "Vor dem ersten Alleinflug",
    punkte: [
      "Mindestalter 16 Jahre",
      "Medizinisches Tauglichkeitszeugnis Klasse 2 oder 1 (Teil-MED)",
      "Flugfunkzeugnis (oder anerkanntes ausländisches Zeugnis)",
      "Ermächtigung durch einen Fluglehrer der DTO und Überwachung durch einen Fluglehrer",
    ],
  },
  {
    titel: "Wetterminima für Alleinflüge",
    punkte: [
      "Im Flugplatzbereich: Wolkenuntergrenze mind. 1000 ft über Platzrundenhöhe, Sicht 10 km oder mehr",
      "Überland: Sicht 10 km oder mehr, Wolkenuntergrenze mind. 2000 ft über dem höchsten Punkt des Streckenabschnitts, keine außergewöhnlichen Wettergefahren (z. B. Gewitter, Starkregen, Sturm)",
      "Keine Alleinflüge als Sondersichtflug (Special VFR)",
      "Auf allen Allein-Überlandflügen ist ein schriftlicher Flugauftrag mitzuführen",
    ],
  },
  {
    titel: "Fristen",
    punkte: [
      "Theorieprüfung innerhalb von 12 Monaten nach der Empfehlung der DTO",
      "Praktische Prüfung innerhalb von 6 Monaten nach Abschluss der praktischen Ausbildung",
      "Praktische Prüfung spätestens 24 Monate nach Bestehen der Theorieprüfung",
    ],
  },
  {
    titel: "Zur praktischen Prüfung",
    punkte: [
      "Theorieprüfung bestanden (nicht älter als 24 Monate)",
      "Praktische Ausbildung abgeschlossen und Progress Check D bestanden",
      "Empfehlung durch die DTO",
      "Schulungsaufzeichnungen werden dem Flugprüfer vorgelegt",
    ],
  },
];

const BEWERTUNG = [
  { stufe: "BELOW STANDARD", text: "Unterdurchschnittlich – Übung muss wiederholt werden, detaillierte Anmerkung des Fluglehrers erforderlich." },
  { stufe: "STANDARD", text: "Durchschnitt – Übung wird beherrscht, Abschluss in Regeldauer wahrscheinlich." },
  { stufe: "ABOVE STANDARD", text: "Überdurchschnittlich – schnell und/oder gut beherrscht." },
];
