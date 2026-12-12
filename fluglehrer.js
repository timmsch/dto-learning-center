// Hinweise für Fluglehrer – je Flugübung.
// Erarbeitet in Anlehnung an Veröffentlichungen von The Honourable Company of Air Pilots
// (EASA PPL(A) Instructor's Lesson Guide 2018; Teaching Stalling; Teaching Forced Landings 2022;
// Teaching Navigation 2021; Unusual Attitude and Spin Recognition and Recovery Training 2022)
// sowie AMC1 FCL.210.A und das Ausbildungsprogramm der DTO. Eigene, gekürzte Zusammenfassung.
//
// Felder je Übung:
//   aufbau   – Vorschlag für den Ablauf der Lektion(en)
//   tipps    – Hinweise zur Vermittlung
//   fehler   – typische Fehler des Flugschülers
//   tem      – Threat & Error Management / Sicherheit
//   weiter   – woran du erkennst, dass der Schüler weiter kann
//   dauer    – Richtwert (optional)

const FI_QUELLEN =
  "In Anlehnung an: The Honourable Company of Air Pilots – EASA PPL(A) Instructor's Lesson Guide (2018), PPL(A) Training Programme SEP/TMG (2019), LAPL(A) and Upgrade Training Programme (2019), Teaching Stalling, Teaching Forced Landings (2022), Teaching Navigation (2021), Unusual Attitude and Spin Recognition and Recovery Training (2022); EASA AMC1 FCL.210.A. Eigene, gekürzte Bearbeitung.";

const FI_GRUNDSAETZE = [
  {
    titel: "Lektionsaufbau",
    punkte: [
      "Langes Briefing (Theorie, am Vortag oder vor dem Flugtag) – kurzes Vorflugbriefing (Ablauf, Rollen, Sicherheit) – Flug – Debriefing.",
      "In der Luft: Vorführen – Erklären – Schüler übt – Korrigieren. Nicht mehr als ein neues Hauptthema pro Flug.",
      "Jeder Flug endet mit einem Debriefing: Was lief gut, was wird wiederholt, was ist für die nächste Stunde vorzubereiten.",
      "Die Reihenfolge der Übungen ist ein Leitfaden. Wetter, Fortschritt und Verkehr entscheiden über die tatsächliche Abfolge.",
    ],
  },
  {
    titel: "Steuerübergabe",
    punkte: [
      "Immer laut und eindeutig: „Du hast die Steuer“ – „Ich habe die Steuer“. Erst nach der Bestätigung loslassen.",
      "Vor jedem Flug klären, wer verantwortlicher Pilot ist und wie bei Intercom-Ausfall übernommen wird.",
      "Bei Vorführungen kann der Schüler „mitgehen“ (Hände locker an der Steuerung).",
    ],
  },
  {
    titel: "Threat & Error Management",
    punkte: [
      "Bedrohungen (Wetter, Verkehr, Gelände, Luftraum) sind extern – sie werden erkannt und gemieden.",
      "Fehler (vergessene Checks, falsche Einstellungen, Fixierung) sind intern – Checklisten, Abläufe und Lookout fangen sie ab.",
      "Plane in jede Stunde mindestens eine passende Bedrohung oder einen simulierten Fehler ein, damit der Schüler Entscheidungen übt.",
    ],
  },
  {
    titel: "Checks vor Überzieh-, Steilkurven- und Trudelübungen (HASELL)",
    punkte: [
      "Height – genug Höhe, um spätestens in ca. 3000 ft AGL ausgeleitet zu sein",
      "Airframe – Klappen wie benötigt",
      "Security – keine losen Gegenstände, Gurte fest, Türen zu",
      "Engine – Temperaturen und Drücke im grünen Bereich, Gemisch reich, Vergaservorwärmung prüfen, Kraftstoff ausreichend",
      "Location – nicht über aktiven Flugplätzen, Ortschaften, kontrolliertem Luftraum, Wolken oder Gefahrengebieten",
      "Lookout – Kontrollkurven (2 × 90° oder 1 × 180°); Lookout vor Kurvengenauigkeit",
      "Nach der Übung: FREDA-Check (Fuel, Radio, Engine, Direction/Kurskreisel, Altimeter)",
    ],
  },
  {
    titel: "Theorie-Kontrollpunkte (Empfehlung)",
    punkte: [
      "Vor dem ersten Alleinflug: Luftrecht und Funk – Prüfung bestanden oder interner Test auf gleichem Niveau.",
      "Vor Alleinflügen außerhalb der Platzrunde: Betriebliche Verfahren, Meteorologie und Menschliches Leistungsvermögen.",
      "Vor Allein-Navigationsflügen: Navigation; vor dem Allein-Dreiecksflug: Flugleistung und Flugplanung.",
      "Vor der Empfehlung zur praktischen Prüfung: alle Theorieprüfungen bestanden.",
      "Ergänzt die Tabelle „Erforderliche Theorie vor jeder Phase“ des DTO-Programms; maßgeblich bleibt das DTO-Programm.",
    ],
  },
  {
    titel: "Nach jedem Flug: TEM-Rückblick",
    punkte: [
      "Gemeinsam ein paar Minuten überlegen: Welche Bedrohungen, Fehler oder unerwünschten Flugzustände gab es? Wie gut wurden sie gemanagt? Was machen wir nächstes Mal anders?",
      "Wo sinnvoll, eine Sicherheitsmeldung schreiben, damit andere in der DTO davon lernen.",
    ],
  },
  {
    titel: "LAPL(A)-Inhaber (Aufstieg zur PPL)",
    punkte: [
      "Verringerter Umfang nach Kapitel 1.3.4 des DTO-Programms: mind. 10 h Ausbildung, davon 4 h überwachter Alleinflug mit 2 h Allein-Überland und dem 150-NM-Dreiecksflug.",
      "Schwerpunkt: Übungen 18 und 19 (Navigation inkl. Funknavigation, Instrumentenflug) sowie Wiederholung der übrigen Übungen auf Prüfungsniveau.",
      "Theorie wurde in der LAPL-Ausbildung bereits abgelegt – Inhalte zu Instrumenten und Funknavigation trotzdem auffrischen.",
    ],
  },
  {
    titel: "Stabilisierter Anflug",
    punkte: [
      "Spätestens 300 ft AGL erfüllt, sonst Durchstarten:",
      "auf dem vorgesehenen Anflugweg · in Landekonfiguration · Geschwindigkeit + 10 / – 0 kt · Freigabe (falls nötig) · richtige Piste und frei.",
      "Ein Durchstarten wird nie kritisiert – nur ein Weiterfliegen trotz instabilem Anflug.",
    ],
  },
  {
    titel: "Vorgaben aus dem Ausbildungsprogramm der DTO",
    punkte: [
      "Bewertung jeder Übung im Ausbildungsnachweis: BELOW STANDARD, STANDARD oder ABOVE STANDARD; bei BELOW STANDARD eine konkrete Anmerkung, was verbessert werden muss.",
      "Andere Fluglehrer müssen aus den Aufzeichnungen erkennen können, was in der nächsten Stunde dran ist.",
      "Notverfahren nur nach AFM/POH; keine Sicherungen ziehen; bei simulierten Notverfahren keine weiteren Personen an Bord.",
      "Triebwerk wird nicht absichtlich abgestellt; keine Außenlandungen; Notlandeübungen nur auf freigegebenen Feldern; Durchstarten unterhalb der Mindestflughöhe durch den Fluglehrer.",
      "Progress Checks B und C dürfen nicht von Fluglehrern mit eingeschränkten Rechten durchgeführt werden.",
      "Alle Ausbildungsflüge mit Headset und Intercom; Flüge (außer Überland) ca. 40–60 Minuten; nicht mehr als 10 Platzrunden pro Flug.",
    ],
  },
];

const FI = {
  "1A": {
    aufbau: [
      "Am Boden am Flugzeug: Aufbau, Systeme und Bedienelemente zeigen und vom Schüler erklären lassen.",
      "Im Cockpit: „Blind-Cockpit-Übung“ – Schüler zeigt auf Ansage Hebel, Schalter und Instrumente.",
      "Checkliste gemeinsam durchgehen; Prinzip „Lesen – Ausführen – Bestätigen“ einführen.",
    ],
    tipps: [
      "Systeme immer an der realen Maschine zeigen, nicht nur im Handbuch.",
      "Kleine Häppchen: lieber in mehreren Stunden wiederholen als alles auf einmal.",
      "Den Schüler das AFM/POH selbst aufschlagen lassen – er soll wissen, wo was steht.",
    ],
    fehler: ["Checkliste wird abgehakt statt gelesen", "Bedienelemente werden verwechselt (Gemisch/Gas/Vergaservorwärmung)"],
    tem: ["Propellerbereich und Sicherheit am Flugzeug ansprechen (Magnetschalter aus, Gemisch arm, Hauptschalter aus)."],
    weiter: ["Schüler findet alle Bedienelemente sicher und erklärt die Hauptsysteme in eigenen Worten."],
  },
  "1B": {
    aufbau: [
      "Notverfahren aus dem AFM/POH als Touch Drill im Cockpit üben (Handgriffe zeigen, laut sprechen).",
      "Schrittweise über die Ausbildung verteilen: Triebwerksbrand beim Anlassen, Kabinen- und Elektrikbrand, Ausfall Lichtmaschine, Öldruck- und Kraftstoffdruckverlust, Rauch im Cockpit.",
      "Notausstieg, Feuerlöscher, ELT und Erste-Hilfe-Ausrüstung am Flugzeug zeigen.",
    ],
    tipps: [
      "Memory Items regelmäßig abfragen – kurz und ohne Vorwarnung, z. B. beim Rollen.",
      "Erst den Ablauf am Boden sicher machen, dann in der Luft simulieren.",
      "Passagierbriefing (Gurte, Türen, Feuerlöscher, Notausstieg) ab der ersten Stunde vom Schüler sprechen lassen.",
    ],
    fehler: ["Hektik statt strukturiertem Vorgehen", "Memory Items in falscher Reihenfolge"],
    tem: ["Keine Sicherungen ziehen, keine weiteren Personen an Bord bei simulierten Notverfahren (Vorgabe der DTO)."],
    weiter: ["Alle Notverfahren vor dem ersten Alleinflug gelehrt, geübt und im Ausbildungsnachweis abgezeichnet."],
  },
  "2": {
    aufbau: [
      "Erste Stunden: Fluglehrer zeigt Flugauftrag, Bordbuch, Außencheck, Cockpitvorbereitung und Anlassen.",
      "Danach übernimmt der Schüler Schritt für Schritt – der Fluglehrer beobachtet und fragt nach.",
      "Wetter- und NOTAM-Briefing früh einführen und ab der dritten Stunde vom Schüler vortragen lassen.",
    ],
    tipps: [
      "Beim Außencheck Fragen stellen („Was suchst du hier?“) statt nur zuzusehen.",
      "Masse und Schwerpunkt mit der echten Beladung des Tages rechnen lassen.",
      "Nachbereitung (Bordbuch, Flugbuch, Beanstandungen) genauso ernst nehmen wie die Vorbereitung.",
      "Persönliche Vorbereitung früh zum Thema machen: Fit zum Fliegen? (Krankheit, Medikamente, Stress, Alkohol, Müdigkeit, Essen)",
    ],
    fehler: ["Kraftstoffprobe vergessen oder nicht bewertet", "Ölstand nicht geprüft oder Deckel nicht gesichert", "Kontrollschloss/Pitotabdeckung nicht entfernt"],
    tem: ["Mängel vor dem Flug ernst nehmen – „Im Zweifel nicht fliegen“ vorleben."],
    weiter: ["Schüler führt die komplette Vorflugvorbereitung selbständig und zügig durch."],
  },
  "3": {
    dauer: "ca. 0:30",
    aufbau: [
      "Kurzes Sicherheitsbriefing in und um das Flugzeug, einfache Notfall- und Evakuierungsinfos.",
      "Steuerübergabe-Verfahren erklären.",
      "In der Luft: Orientierung, Stabilität des Flugzeugs zeigen, erste Fluglagen (Lage über dem Horizont) erleben lassen.",
    ],
    tipps: [
      "Ziel ist Freude und Vertrauen – keine Überforderung mit Details.",
      "Ruhig und positiv auftreten; der Schüler orientiert sich an deiner Haltung.",
      "Heizung/Belüftung erklären – ein frierender oder schwitzender Schüler lernt schlecht.",
    ],
    fehler: ["Verkrampfte Hände an der Steuerung – zum Lockern ermutigen"],
    tem: ["Klar regeln, wer die Steuer hat."],
    weiter: ["Schüler fühlt sich wohl und möchte weitermachen."],
  },
  "4": {
    dauer: "2 Lektionen à ca. 0:45–1:00",
    aufbau: [
      "Teil 1: Bezugsfluglage (Horizontbild) festlegen; Hauptwirkung von Höhen-, Quer- und Seitenruder; Wirkung von Fahrt und Propellerstrahl; Nebenwirkungen; negatives Wendemoment und koordinierter Rudereinsatz.",
      "Prinzip „Lage wählen – halten – trimmen“ einführen.",
      "Teil 2: Gas und Motorinstrumente; Wirkung von Leistung, Fahrt und Klappen auf den Trimmzustand; Klappen mit „Limitation – Operation – Indication“; Gemisch und Vergaservorwärmung.",
    ],
    tipps: [
      "Genauigkeit ist hier zweitrangig – Verständnis der Zusammenhänge steht im Vordergrund.",
      "Immer zuerst nach draußen schauen (Horizontbild), Instrumente nur zur Bestätigung.",
      "Rollen nach der Landung als Einstieg in Übung 5 nutzen.",
    ],
    fehler: ["Trimmen statt Lage halten (Trimmung als Steuer missbraucht)", "Blick klebt an den Instrumenten", "Querruder ohne Seitenruder"],
    tem: ["Klappen nur unterhalb VFE – Grenzwert vor jeder Betätigung prüfen.", "Drehzahlgrenzen des Motors beachten."],
    weiter: ["Schüler kann eine Fluglage wählen, halten und austrimmen und erklärt Haupt- und Nebenwirkungen."],
  },
  "5A": {
    aufbau: [
      "Erst nach der Landung beim Zurückrollen einführen, dann bei jeder Stunde ausbauen.",
      "Bremstest direkt nach dem Anrollen, Geschwindigkeit kontrollieren, Kurven auf engem Raum.",
      "Ruderstellung bei Wind am Boden erklären, Rollhalte und Funk am Boden üben.",
    ],
    tipps: [
      "Geschwindigkeit mit Gas regeln, nicht gegen die Bremse rollen.",
      "Beim Rollen Instrumente prüfen lassen (Kreisel, Wendezeiger, Kompass).",
      "Bei Seitenwind: „In den Wind drehen – Querruder hoch, vom Wind weg – Querruder runter (Höhenruder entsprechend).“",
    ],
    fehler: ["Zu schnell rollen", "Bremsen dauerhaft schleifen lassen", "Rollhalt überfahren", "Engstellen zwischen abgestellten Flugzeugen unterschätzen"],
    tem: ["Kollisionen am Boden: Abstand halten, im Zweifel anhalten oder schieben."],
    weiter: ["Schüler rollt sicher, langsam, auf der Mittellinie und hält sich an alle Rollhalte und Freigaben."],
  },
  "5B": {
    aufbau: ["Im Rahmen der Rollübungen besprechen und am Stand simulieren (Handgriffe zeigen)."],
    tipps: ["Verbindung zu „langsam rollen“ herstellen: Ein Ausfall ist nur bei niedriger Geschwindigkeit beherrschbar."],
    fehler: ["Ablauf nicht parat"],
    tem: ["Nicht bei realer Rollgeschwindigkeit nahe Hindernissen simulieren."],
    weiter: ["Verfahren sitzt vor dem ersten Alleinflug."],
  },
  "6": {
    dauer: "2 Lektionen à ca. 1:00",
    aufbau: [
      "Teil 1: Geradeausflug, dann Horizontalflug, dann beides zusammen bei konstanter Leistung; gezielt grobe und leichte Schiebeflugzustände zeigen.",
      "Lookout-Technik (Sektoren-Scan) lehren; Ablauf „Lookout – Lage – Instrumente“.",
      "Teil 2: Verzögern und Beschleunigen; verschiedene Leistungen und Geschwindigkeiten; beste Reichweite und Flugdauer; Langsam-Sicher-Reiseflug mit Klappen; Geschwindigkeitsinstabilität im unteren Bereich.",
    ],
    tipps: [
      "Merksatz: Leistung + Fluglage = Flugleistung.",
      "Datum vorgeben (z. B. Höhe ± 100 ft, Kurs ± 10°) und den Schüler selbst korrigieren lassen.",
      "Den „langsamen, sicheren Reiseflug“ hier schon einführen – er wird später bei schlechtem Wetter und Sicherheitslandung gebraucht.",
      "Reiseflugchecks (FREDA) ab dieser Lektion zur Routine machen.",
    ],
    fehler: ["Höhe wird mit Gas statt mit Fluglage korrigiert (und umgekehrt)", "Nach Änderungen nicht nachgetrimmt", "Kugel nicht in der Mitte"],
    tem: ["Grenzgeschwindigkeiten (VNO, VNE, VFE) im Blick", "Totwinkel – Lookout über und unter der Tragfläche."],
    weiter: ["Geradeaus- und Horizontalflug wird nach Störungen selbständig wiederhergestellt; Fahrt- und Konfigurationswechsel werden sauber ausgetrimmt."],
  },
  "7": {
    aufbau: [
      "Mit Übung 8 und 9 kombinierbar.",
      "Teil 1: Steigflug mit Vy – einleiten, halten (Fahrt, Motorüberwachung), abfangen in vorgegebener Höhe.",
      "Teil 2: Steigkurven mit Lookout; Steigen mit Klappen; Durchstarten am Übungsplatz in sicherer Höhe vorbereiten; Vx später (Kurzstart) vertiefen.",
    ],
    tipps: [
      "Einleiten: Leistung – Lage – Trimmen; Abfangen: Lage – (Fahrt aufholen) – Leistung – Trimmen.",
      "Im Steigflug regelmäßig leichte Kurven fliegen oder „weben“, um den Bereich vor der Nase zu prüfen.",
    ],
    fehler: ["Fahrt wird mit Gas statt mit Lage gehalten", "Abfangen zu spät – Höhe überschossen", "Seitenruder im Steigflug vergessen"],
    tem: ["Motortemperaturen im längeren Steigflug beobachten.", "Vor Einflug in Wolkennähe: Wolkenabstände einhalten."],
    weiter: ["Steigflug mit Vy ± 5 kt, sauberes Abfangen in der Zielhöhe."],
  },
  "8": {
    aufbau: [
      "Gleitflug mit bester Gleitgeschwindigkeit; Übergang Gleitflug–Steigflug.",
      "Sinkflug mit Leistung und Reisesinkflug; Wirkung der Klappen im Sinkflug.",
      "In sicherer Höhe eine „Übungsplatzrunde“ mit Anflug- und Landekonfiguration fliegen – Vorbereitung auf Übung 13.",
    ],
    tipps: [
      "Im Gleitflug Motor regelmäßig „anwärmen“ (kurz Gas geben) und Vergaservorwärmung nach AFM/POH nutzen.",
      "Zeigen, dass im Anflug die Fluglage die Fahrt und die Leistung die Sinkrate bestimmt.",
    ],
    fehler: ["Vergaservorwärmung vergessen", "Fahrt im Gleitflug schwankt", "Abfangen zu spät"],
    tem: ["Höhenmessereinstellung vor dem Sinkflug prüfen (Hindernisse, Mindesthöhen)."],
    weiter: ["Gleitflug ± 5 kt, Übergang in Steig- und Horizontalflug sauber."],
  },
  "9": {
    aufbau: [
      "Kurven mit 30° Querneigung: einleiten, halten, ausleiten – zuerst auf Landmarken, dann auf Kurse.",
      "Steig- und Sinkkurven; Kurven nach Kurskreisel und Magnetkompass.",
    ],
    tipps: [
      "Lookout vor der Kurve – in Kurvenrichtung zuletzt schauen.",
      "Horizontbild der Kurve (Lage der Motorhaube zum Horizont) einprägen lassen.",
      "Beim Ausleiten ca. die Hälfte der Querneigung als Vorhalt vor dem Zielkurs.",
    ],
    fehler: ["Nase fällt in der Kurve (fehlender Höhenruderzug)", "Seitenruder nicht koordiniert", "Querneigung wandert"],
    tem: ["Kollisionsgefahr bei Kurven ohne Lookout."],
    weiter: ["Koordinierte Kurven mit konstanter Querneigung, Ausrollen auf Kurs ± 10°."],
  },
  "10A": {
    aufbau: [
      "Langsamflug nicht als lange Übung mit dauernd tönender Überziehwarnung fliegen – das gewöhnt den Schüler daran, die Warnung zu ignorieren.",
      "Besser verteilt einbauen: langsamer sicherer Reiseflug (Übung 6), Kurven bei niedriger Fahrt (Übung 9), Anflüge (Übung 13), Schlechtwetterplatzrunde (18B), Sicherheitslandung (17).",
      "Kurzstart mit Vx: Fehlbedienung im Steigflug nach dem Start in sicherer Höhe zeigen und Beenden im Anfangsstadium üben.",
    ],
    tipps: [
      "Reaktion auf jede Überziehwarnung: sofort Anstellwinkel verringern – das muss Reflex werden.",
      "Bei niedriger Fahrt Seitenruder aktiv nutzen, Querruder sparsam.",
    ],
    fehler: ["Querruder statt Seitenruder bei niedriger Fahrt", "Zu langes Fliegen am Rand des Flugbereichs"],
    tem: ["Hohe Nase verdeckt die Sicht – vor und während der Übung Lookout.", "HASELL wie bei Übung 10B."],
    weiter: ["Schüler erkennt unbeabsichtigten Langsamflug und kehrt mit Leistung und richtiger Lage zur Normalfahrt zurück."],
  },
  "10B": {
    dauer: "3 Lektionen à ca. 1:00",
    aufbau: [
      "Teil 1 (Reiseflugkonfiguration): HASELL lehren; Einleiten (Gas raus, mit Seitenruder geradehalten, Nase langsam anheben, trimmen); Anzeichen des beginnenden Strömungsabrisses (abnehmende Fahrt, weiche Ruder, hohe Nase, Überziehwarnung, leichtes Schütteln); Merkmale des vollen Strömungsabrisses (starkes Schütteln, Nase fällt, Sinken, evtl. abkippende Fläche).",
      "Teil 1 weiter: zuerst Beenden im Anfangsstadium (bei Warnung/Schütteln), dann Standard-Ausleitung aus dem vollen Strömungsabriss, dann Ausleiten ohne Leistung mit Übergang in Gleitflug. FREDA danach.",
      "Teil 2 (Leistung und Klappen): Vergleichsstall als Bezug; Wirkung von Leistung und Klappen; abkippende Fläche mit Seitenruder abfangen; Szenarien: zu tief im Endanflug, Überschießen der Pistenachse im Kurvenflug Queranflug–Endanflug, Steigkurve nach dem Start (Kurzstartkonfiguration).",
      "Teil 3 (vor dem Alleinflug): Beenden im Anfangsstadium in den drei Platzrunden-Szenarien wiederholen; danach Platzrunden. Bei längerer Pause bis zum Alleinflug Teil 3 wiederholen.",
    ],
    tipps: [
      "Positive Haltung zeigen – Unsicherheit des Lehrers überträgt sich sofort.",
      "Einen vollen Strömungsabriss möglichst schon in einer früheren Stunde einmal vorführen, das nimmt die Angst.",
      "Zuerst die richtige Technik, dann den minimalen Höhenverlust – nicht im ersten Flug perfektionieren wollen.",
      "Höhe bei Warnung notieren lassen – der Unterschied im Höhenverlust zwischen frühem und spätem Ausleiten überzeugt.",
      "Den Schwerpunkt auf das Beenden im Anfangsstadium legen; volle Strömungsabrisse mit Leistung/Klappen nicht endlos üben.",
      "Den vollen Strömungsabriss in der Steigkurve nach dem Start nur vorführen, nicht vom Schüler üben lassen.",
      "Nach jedem Ausleiten im Platzrunden-Szenario: Durchstarten statt Weiterlanden.",
    ],
    fehler: ["Zu viel Nachdrücken (negativ g) oder zu frühes Ziehen (Folgestall)", "Querruder bei abkippender Fläche", "Gas ohne Seitenruder – Gieren", "HASELL-Lookout als Pflichtkurve statt echtem Lookout"],
    tem: ["HASELL vollständig; ausleiten spätestens in ca. 3000 ft AGL.", "Lose Gegenstände sichern – sie können die Steuerung blockieren.", "Bei längerer Übung Luftkrankheit beachten und Pausen machen."],
    weiter: ["Schüler leitet aus allen geübten Konfigurationen im Anfangsstadium sofort, ausbalanciert und mit geringem Höhenverlust aus."],
  },
  "11": {
    dauer: "ca. 1:00",
    aufbau: [
      "Am Boden die zentrale Stellung aller Ruder einüben („Zentralisieren“) – sie ist nicht die kräftefreie Trimmstellung.",
      "Ungewöhnliche Fluglagen zuerst: Nase hoch – Vollgas, Flächen gerade, dann Nase auf den Horizont; Nase tief – Gas raus, Flächen gerade, dann abfangen.",
      "Anfangsstadium des Trudelns erkennen: Schütteln und ungewollte Rollbewegung (über 45° oder Querruder wirkt nicht wie erwartet).",
      "Beenden: Ruder zentralisieren, sobald die Rollbewegung endet, aus der ungewöhnlichen Fluglage ausleiten.",
      "Szenarien: Strömungsabriss in der Steigkurve mit Vollgas, in der steilen Horizontalkurve und mit Ablenkung durch den Fluglehrer.",
    ],
    tipps: [
      "Schwerpunkt ist das Vermeiden – der Schüler soll erkennen, welche Situationen zum Trudeln führen.",
      "Zeigen, dass ein Trudeln auch ohne volle Ruderausschläge entstehen kann (steile, leicht nasenhohe Kurve bis zum Schütteln).",
      "Ein voll entwickeltes Trudeln ist für die PPL nicht vorgeschrieben. Eine Vorführung nur, wenn das Flugzeug laut AFM dafür zugelassen ist, Masse/Schwerpunkt im zulässigen Bereich liegen und die DTO es vorsieht.",
      "Nicht zu viel in einen Flug packen – Pausen gegen Luftkrankheit.",
    ],
    fehler: ["Querruder oder Seitenruder gegen die abkippende Fläche", "Ausleiten aus dem Sturz zu früh oder zu hart (Überlastung)", "Verwechslung Trudeln und Spiralsturz (Spiralsturz: Fahrt steigt)"],
    tem: ["Erweiterte HASELL-Checks: guter Horizont, keine geschlossene Wolkendecke oder spiegelnde Wasserfläche unter dem Flugzeug, klar vereinbart, wer einleitet und wer ausleitet.", "VA beachten – kein voller Querruderausschlag oberhalb VA."],
    weiter: ["Schüler erkennt das Anfangsstadium sicher und leitet durch Zentralisieren und anschließendes Ausleiten aus der Fluglage aus."],
  },
  "12": {
    aufbau: [
      "Normaler Start früh vorführen (ab ca. Lektion 3), dann vom Schüler fliegen lassen.",
      "Startbriefing einführen: Startabbruch-Kriterien, Verhalten bei Triebwerksausfall vor/nach dem Abheben.",
      "Seitenwindstart, Kurz- und Weichfeldstart mit Leistungsberechnung nach dem ersten Alleinflug vertiefen.",
    ],
    tipps: [
      "Startstrecke immer mit der Pistenlänge vergleichen lassen (TODR vs. TODA).",
      "Bei Seitenwind vorbereitet sein – in den ersten Stunden keinen starken Seitenwind, das kostet Selbstvertrauen.",
    ],
    fehler: ["Abheben vor Vr", "Mittellinie verloren", "Klappen zu früh oder zu tief eingefahren (Durchsacken)", "Checks nach dem Start vergessen"],
    tem: ["Leistungsdaten für kurze/weiche Pisten; nasse Pisten und hohe Temperaturen berücksichtigen.", "Lärmminderungsverfahren des Platzes."],
    weiter: ["Sicherer Start bei normalen Bedingungen und klares Startbriefing."],
  },
  "13": {
    dauer: "mehrere Lektionen à ca. 1:00",
    aufbau: [
      "Lektion 1: Standardplatzrunde und normale Landung – Abflug, Querabflug, Gegenanflug (Abstand, Bezugspunkte, Funk), Queranflug (Konfiguration, Sinkrate), Endanflug (stabil?), Abfangen (wohin schauen), Ausrollen, Touch-and-go.",
      "Lektion 2: Landung ohne Klappen (höhere Fahrt, längerer Endanflug, anderes Abfangen) und Gleitanflug (wo Gas raus, fester Bezugspunkt, Korrekturen mit Klappen/Kurven/Slip, Fahrtkontrolle).",
      "Danach: Seitenwind (Vorhaltewinkel oder hängende Fläche, kurz vor dem Aufsetzen ausrichten), Kurz- und Weichfeldlandung, Durchstarten.",
      "Platzrundenarbeit so oft wiederholen, bis der Standard für den Alleinflug erreicht ist.",
    ],
    tipps: [
      "Stabilisierten Anflug konsequent fordern – Kriterien siehe Grundsätze; Durchstarten loben.",
      "Beim Abfangen den Blick ans Pistenende lenken.",
      "Gleitanflug ist der Endteil der Notlandung – sauber üben zahlt sich in Übung 16 aus.",
      "Nach dem ersten Alleinflug alle Platzrundenarten auch allein üben lassen (flexibel gestalten).",
      "Schlechtwetterplatzrunde und Einflugverfahren (auch Überkopf-Einflug, falls am Platz üblich) einplanen.",
      "Seitenwind: persönliche Grenzen des Schülers besprechen und im Ausbildungsnachweis vermerken.",
    ],
    fehler: ["Zu hoch oder zu tief in den Endanflug", "Fahrt wird nicht gehalten", "Zu frühes oder zu spätes Abfangen", "Driften beim Aufsetzen", "Funk lenkt vom Fliegen ab"],
    tem: ["Verkehr in der Platzrunde: Abstand, Lookout, Hörbereitschaft; bei zu geringem Abstand verlängern oder durchstarten.", "Wirbelschleppen beachten.", "Springen oder Ballonieren bei der Landung: Durchstarten."],
    weiter: ["Konstant sichere Platzrunden und Landungen, alle Platzrunden-Notfälle beherrscht, Funk sicher."],
  },
  "12/13": {
    aufbau: [
      "Nach den ersten Platzrunden-Lektionen einführen und bis zum Alleinflug alle Notfälle mindestens einmal üben.",
      "Startabbruch, Triebwerksausfall nach dem Start (Fahrt halten, Feld geradeaus, Konfiguration, Checks, MAYDAY), teilweiser Leistungsverlust, Fehllandung mit Durchstarten (Springen/Ballonieren), Fehlanflug.",
      "Funkausfall-Verfahren ebenfalls vor dem ersten Alleinflug.",
    ],
    tipps: [
      "Triebwerksausfall nach dem Start nur in sicherer Höhe bzw. nach Verfahren der DTO simulieren und rechtzeitig abbrechen.",
      "Teilweiser Leistungsausfall: Entscheidungen bewusst machen (Landen geradeaus oder Platzrunde mit Restleistung?).",
    ],
    fehler: ["Umkehrkurve zur Piste in geringer Höhe", "Fahrt fällt beim Ausfall ab", "Klappen beim Durchstarten auf einmal eingefahren"],
    tem: ["Durchstarten unterhalb der Mindestflughöhe führt der Fluglehrer durch (DTO-Vorgabe).", "Triebwerk nie absichtlich abstellen."],
    weiter: ["Alle Platzrunden-Notfälle gelehrt, geübt und im Ausbildungsnachweis abgezeichnet."],
  },
  "14": {
    dauer: "Alleinflug ca. 0:20",
    aufbau: [
      "Vorher prüfen: Progress Check B bestanden, Medical Klasse 2 oder 1, Funkzeugnis, Mindestalter 16, Ausbildungsnachweis vollständig, Notfälle abgezeichnet.",
      "Wetter und Verkehr müssen passen; Sicht und Wolken laut DTO-Minima; Ausweichmöglichkeit bei Pistensperrung.",
      "Briefing: genau eine Platzrunde mit Landung bis zum Stillstand; Verhalten bei instabilem Anflug oder Fehllandung.",
      "Flug von geeigneter Stelle beobachten, möglichst vom Turm/Funk aus; danach Debriefing und Nachbereitung prüfen.",
    ],
    tipps: [
      "Nicht ankündigen, dass der Alleinflug bevorsteht – das erzeugt Druck und schlechtere Leistung.",
      "Bei Fluglehrern mit eingeschränkten Rechten: Alleinflugreife stellt ein Fluglehrer ohne Einschränkung fest (Progress Check B) – als normalen Standardisierungsflug darstellen.",
      "„Im Zweifel nicht“: Wenn der Standard danach wieder sinkt, keine weiteren Alleinflüge, bis er wieder erreicht ist – und den Schüler beruhigen, das ist normal.",
      "Anschließende Alleinflüge: Verlassen und Einfliegen in die Platzrunde, Übungsgebiet (Sektor-Erkundung), Kompasskurven, Funkpeilung.",
    ],
    fehler: ["Ohne Fluglehrer anderes Flugverhalten (leichteres Flugzeug, steigt besser) – vorher ansprechen"],
    tem: ["Keine Passagiere, kein Sondersichtflug; Funkausfallverfahren sitzt."],
    weiter: ["Erster Alleinflug sicher durchgeführt; Platzrunden-Festigung allein (ca. 3 h laut Phase 3)."],
  },
  "15": {
    dauer: "ca. 1:00",
    aufbau: [
      "Wiederholung 30°-Kurven; Steilkurven 45° horizontal und im Sinkflug.",
      "Kurven nach Magnetkompass (simulierter Kurskreiselausfall).",
      "Strömungsabriss in der Kurve und Ausleiten (erst entlasten, dann Flächen gerade).",
      "Ungewöhnliche Fluglagen und Spiralsturz: Gas raus – Seitenruder neutral – Flächen gerade – sanft abfangen.",
    ],
    tipps: [
      "Lastvielfaches und steigende Überziehgeschwindigkeit im Briefing erklären.",
      "Ab ca. 45° deutlich mehr Höhenruderzug und meist etwas mehr Leistung nötig.",
      "Spiralsturz klar vom Trudeln abgrenzen: Fahrt und g steigen.",
    ],
    fehler: ["Nase fällt in der Steilkurve", "Beim Ausrollen nicht nachgelassen – Steigen", "Spiralsturz: zuerst gezogen statt Flächen gerade"],
    tem: ["Lookout (besonders in Kurvenrichtung und darunter)", "VA und Lastgrenzen beachten."],
    weiter: ["45° ± 5°, Höhe ± 150 ft, sicheres Ausleiten aus Spiralsturz und Strömungsabriss in der Kurve."],
  },
  "16": {
    dauer: "2 Lektionen à ca. 1:00",
    aufbau: [
      "Langes Briefing: Ziel (sichere Landung, von der alle weggehen), Feldwahl, Gleitstrecke, Sinkflugplan mit Schlüsselpositionen, Checks und Wiederanlassversuch, Funk, Endanflug, Maßnahmen nach der Landung, typische Fehler.",
      "Auf dem Weg ins Übungsgebiet: Feldwahl beibringen (Wind, Größe/Form, Neigung, Oberfläche, Hindernisse, Sonne, Zugang).",
      "Lektion 1: idealer Ablauf aus großer Höhe zeigen, dann vom Schüler fliegen lassen. Checks und Funk erst einbauen, wenn Fliegen und Plan sitzen.",
      "Lektion 2: aus geringeren Höhen (z. B. 2000 ft, 1000 ft AGL) – Verfahren entsprechend kürzen; teilweiser Leistungsverlust.",
      "Später Symptome beschreiben statt nur Gas rauszunehmen (z. B. Rütteln, Leistungsabfall) – so werden auch Checks geübt.",
    ],
    tipps: [
      "Zuerst: Flugzeug fliegen – Gleitgeschwindigkeit, austrimmen. Überschussfahrt kann in Höhe umgesetzt werden.",
      "Vor dem Gas-Rausnehmen gemeinsam ein Zielfeld vereinbaren, damit beide dasselbe meinen.",
      "Altimeter zeigt meist QNH – Geländehöhe abziehen; besser lernen, nach Sicht zu beurteilen.",
      "Zielpunkt etwa ein Drittel ins Feld legen; Korrekturen über Richtung von Queranflug/Endanflug und Klappen.",
      "Feld nie aus den Augen verlieren; vor dem Wegdrehen Merkmale einprägen.",
      "Kritik positiv formulieren – es ist eine Übung im Urteilsvermögen.",
      "Teilweiser Leistungsverlust: Restleistung nutzen, um eine gute Ausgangsposition zu erreichen – dann Gas raus und den Plan konsequent fliegen, statt mit Restleistung einen Flugplatz zu erzwingen.",
    ],
    fehler: ["Fahrt nicht gehalten (Gefahr Strömungsabriss)", "Feld aus den Augen verloren", "Rückenwindlandung", "Spätes Kurven im Endanflug mit Fahrtabfall", "Zu viel Zeit für Fehlersuche statt für den Plan"],
    tem: ["Motor regelmäßig anwärmen und Vergaservorwärmung konsequent nutzen – sonst wird aus der Übung ein echter Ausfall.", "Leitungen, militärische Tiefflieger, unmarkierte Landeplätze; Lärm und Tiere – Felder nicht zweimal pro Flug anfliegen.", "Nur freigegebene Übungsfelder; Abbruch in sicherer Höhe; Durchstarten unterhalb der Mindestflughöhe durch den Fluglehrer.", "Fluglehrer übernimmt anfangs Lookout, Funk, Motorpflege und Mindesthöhe – erst wenn das sitzt, simulierte Ausfälle im Alleinflug."],
    weiter: ["Strukturierter Ablauf mit sicherer Erreichbarkeit des Feldes aus verschiedenen Höhen und Lagen."],
  },
  "17": {
    dauer: "ca. 1:00",
    aufbau: [
      "Gründe besprechen: Wetterverschlechterung, Dunkelheit, Kraftstoffmangel, Orientierungsverlust, technische Probleme.",
      "Schlechtwetterkonfiguration (langsamer sicherer Reiseflug mit Klappen) fliegen.",
      "Feldwahl vom Schüler erarbeiten lassen (Wind, Oberfläche, Größe, Neigung, Tiere, Umgebung).",
      "Feld überfliegen und begutachten, Platzrunde und Anflug wie bei einer Kurzlandung; Abbruch in sicherer Höhe.",
      "Das Air-Pilots-Programm sieht für TMG das Abstellen und Wiederanlassen im Flug vor – laut DTO-Programm ist das Abstellen des Triebwerks (auch bei TMG) in der PPL-Ausbildung nicht vorgesehen.",
    ],
    tipps: [
      "Die Übung als Erweiterung der Schlechtwetterplatzrunde darstellen.",
      "Verschiedene Szenarien an verschiedenen Orten simulieren.",
      "Frühe Entscheidung loben – nicht erst, wenn alle Optionen weg sind.",
    ],
    fehler: ["Zu spät entschieden", "Feld nicht ausreichend begutachtet", "Fahrt im langsamen Flug nicht gehalten"],
    tem: ["Wie Übung 16: nur freigegebene Felder, keine Außenlandungen."],
    weiter: ["Sichere Entscheidung und strukturierte Durchführung bis zur Abbruchhöhe."],
  },
  "18A": {
    dauer: "mehrere Lektionen (Dual 1–3, Alleinflüge, Dreiecksflug)",
    aufbau: [
      "Dual 1: Dreiecksstrecke von ca. 1 h (Schenkel 15–20 min) gemeinsam planen; Karte vorbereiten, Fixpunkte alle 6–9 Minuten wählen.",
      "In der Luft: am Startpunkt WHAT-Check (Wetter voraus, Heading, Altitude, Time), Uhr starten, Grobfehlerkontrolle; Karte weg und Schüler fliegen lassen; ca. 2 Minuten vor dem Fix übernehmen und Fixieren lehren (Uhr – Karte – Boden, große vor kleinen Merkmalen); Kurs und ETA korrigieren.",
      "Zweiter Schenkel: Schüler navigiert, Fluglehrer fliegt; dritter Schenkel: Schüler macht beides.",
      "Dual 2: Ausweichen vor Hindernis/Wetter (Dog-Leg) und Umleitung zu einem neuen Ziel im Flug planen.",
      "Dual 3: Landung auf fremdem Platz (Leistung berechnen, Einflug, Tanken, An-/Abmelden), Durchflug Kontrollzone, Verfahren bei Positionsunsicherheit und Orientierungsverlust.",
    ],
    tipps: [
      "Die Qualität des Bodenbriefings entscheidet über den Erfolg in der Luft.",
      "Orientierungsverlust: vom Boden zur Karte lesen; Koppelort aus Kurs und Zeit, Unsicherheitskreis (ca. 10 % der Strecke seit dem letzten Fix); markante Linie außerhalb ansteuern; Hilfe über Funk anfordern.",
      "Erste Allein-Überlandstrecke vorher dual geflogen haben; Strecken mit klaren Merkmalen und wenig Luftraum wählen.",
      "Vor jedem Allein-Überlandflug schriftliches Briefing/Flugauftrag (DTO-Vorgabe) – auch das Debriefing so gründlich wie bei Dualflügen.",
      "Dreiecksflug (150 NM, 2 Landungen): fremde Plätze vorher möglichst dual angeflogen oder unproblematisch wählen.",
      "Notfälle unterwegs einplanen: Ausweichen zum Ausweichflugplatz, Verlust der Bodensicht, Ausfall von Elektrik, Funk, Instrumenten oder Systemen.",
    ],
    fehler: ["Kopf zu lange in der Karte – Lookout und Fluggenauigkeit leiden", "Merkmal passend „gemacht“ statt sicher identifiziert", "Keine Grobfehlerkontrolle nach dem Kurswechsel", "Kraftstoff nicht mitgerechnet"],
    tem: ["Alleinflug-Wetterminima Überland laut DTO (Sicht ≥ 10 km, Wolken ≥ 2000 ft über höchstem Punkt).", "Luftraumverletzungen vermeiden – Lufträume auf der Karte markieren."],
    weiter: ["Progress Check C: selbständige Flugvorbereitung, Flugplan, Funk, Tanken, Umplanung/Abbruch in jeder Flugphase."],
  },
  "18B": {
    dauer: "ca. 1:00 (+ ggf. Navigation bei schlechter Sicht)",
    aufbau: [
      "Langsamer sicherer Reiseflug und Beenden eines beginnenden Strömungsabrisses darin wiederholen.",
      "Checks vor dem Sinken in geringe Höhe; Navigation in geringer Höhe (Merkmale mit Höhenausdehnung, Sicht durch Gelände eingeschränkt).",
      "Windeinfluss in Bodennähe: Kurven bei Wind (Fahrt halten, Leistung erhöhen) – Illusion von Fahrt und Schiebeflug.",
      "Schlechtwetter-Einflug und Schlechtwetterplatzrunde mit Kurzlandung.",
    ],
    tipps: [
      "Kernbotschaft: Solche Bedingungen meiden – rechtzeitig umkehren, ausweichen oder landen.",
      "Querneigung über 20° in geringer Höhe/bei schlechter Sicht vermeiden; Höhe nach Sicht und mit Instrumenten gegenprüfen.",
      "Nicht in echtem Schlechtwetter üben; Fluglehrer hält eine sichere Mindesthöhe (z. B. 600 ft AGL) und Hindernisse sicher in Sicht.",
    ],
    fehler: ["Höhe nur nach Höhenmesser", "Zu spät steigen vor Gelände", "Fahrt fällt in Kurven mit Rückenwind-Illusion"],
    tem: ["Hindernisse (Masten, Windräder), Vogelschlag, militärischer Tiefflug, Funk- und Navigationsabschattung, wenig Zeit bei Triebwerksausfall."],
    weiter: ["Sichere Entscheidungen und kontrollierter Flug in geringer Höhe; saubere Schlechtwetterplatzrunde."],
  },
  "18C": {
    dauer: "ca. 1:00 je Thema (VOR/NDB/DME bzw. GNSS)",
    aufbau: [
      "Gutes Bodenbriefing zu den Anzeigen – sonst wird es in der Luft langwierig.",
      "VOR: einstellen, identifizieren, Radial bestimmen, Standort aus zwei VORs, Radial abfangen und halten TO/FROM, Überflug.",
      "NDB/ADF (falls vorhanden): Orientierung, Anflug; DME: Entfernung, Grundgeschwindigkeit, Zeit.",
      "GNSS: Datenbank und Empfang prüfen, Route laden und kontrollieren, „Direct-To“, Integration in die Sichtnavigation; simulierter GNSS-Ausfall – weiter nach Sicht.",
      "Höhenflug (mind. 8000 ft) laut DTO-Programm einplanen.",
    ],
    tipps: [
      "Kurse fliegen, um die Anzeige zu erreichen – nicht der Nadel hinterherjagen.",
      "Funknavigation ergänzt die Sichtnavigation unter VFR – Lookout geht vor.",
      "Kann auf einem zugelassenen FSTD durchgeführt werden (max. 5 h insgesamt).",
      "Inhalt richtet sich nach der Ausrüstung: CDI, HSI, RMI, bewegte Karte – nur trainieren, was im Flugzeug vorhanden ist.",
    ],
    fehler: ["Sender nicht identifiziert", "Kopf im Cockpit", "Blindes Vertrauen ins GPS"],
    tem: ["GNSS-Ausfall, leere Akkus, veraltete Datenbank – Plan B ist immer die Karte."],
    weiter: ["Standortbestimmung mit VOR/GNSS und sinnvolle Nutzung zur Bestätigung der Sichtnavigation."],
  },
  "19": {
    dauer: "2–3 Lektionen à ca. 1:00",
    aufbau: [
      "Lektion 1: Sinnestäuschungen; Instrumentenkunde und Fluglageflug mit dem künstlichen Horizont; Grundmanöver (Geradeaus, Steigen, Sinken, Standardkurven); einfache ungewöhnliche Fluglagen; 180°-Umkehrkurve bei simuliertem Wolkeneinflug.",
      "Lektion 2: selektiver Radial-Scan festigen, Leistung auf Prüfungsniveau.",
      "Lektion 3 (empfohlen): Fliegen bei Mindestsicht – Sicht- und Instrumentenflug kombiniert (integrierter Scan), Verkehrsinformationen nutzen.",
    ],
    tipps: [
      "Instrumentenflug als Fortsetzung des Fluglagefluges nach Sicht vermitteln.",
      "Ehrlich vermitteln: Die 180°-Kurve ist eine Notfalltechnik – das Ziel ist, gar nicht erst in Wolken zu geraten.",
      "Kann auf einem zugelassenen FSTD durchgeführt werden.",
    ],
    fehler: ["Fixierung auf ein Instrument", "Dem Gleichgewichtssinn statt den Instrumenten vertrauen", "Querneigung zu groß in der Umkehrkurve"],
    tem: ["Mit Sichtbegrenzung übernimmt der Fluglehrer den gesamten Lookout.", "Instrumente beim Rollen prüfen; Vereisung und Flug oberhalb der Nullgradgrenze meiden."],
    weiter: ["Kontrolle des Flugzeugs nur nach Instrumenten, 180°-Kurve auf Prüfungsniveau."],
  },
};

// Vorgeschlagene Lektionsfolge – Air-Pilots-Lektionen A1–A38, geordnet nach den Phasen des DTO-Programms.
// Zeiten sind Richtwerte aus dem Air-Pilots-Programm (Dual/Solo), keine Mindestzeiten.
const FI_LEKTIONEN = [
  { phase: "Phase 1 · Basis-Flugübungen", lektionen: [
    ["A1", "Einweisungsflug", "3, 1B", "0:30"],
    ["A2", "Wirkung der Steuer 1", "1A, 4, 5A", "0:45"],
    ["A3", "Wirkung der Steuer 2", "4, 5A, 5B", "0:45"],
    ["A4", "Geradeaus- und Horizontalflug 1", "6", "0:45"],
    ["A5", "Geradeaus- und Horizontalflug 2 (Fahrtwechsel, Klappen, langsamer sicherer Reiseflug)", "6, 10A, 12", "1:00"],
    ["A6", "Steigen und Sinken 1, Kurven mit 30°", "7, 8, 9", "1:15"],
    ["A7", "Steigen und Sinken 2 (Anflugkonfiguration, Durchstarten)", "7, 8", "1:15"],
    ["A8", "Strömungsabriss 1", "10B", "1:00"],
    ["A9", "Strömungsabriss 2 (Leistung, Klappen, Platzrunden-Szenarien)", "10B", "1:00"],
    ["A19", "Trudelvermeidung – im DTO-Programm vor Progress Check A", "11", "0:45"],
  ], check: "Progress Check A" },
  { phase: "Phase 2 · Platzrundenflüge", lektionen: [
    ["A10", "Platzrunden", "12, 13", "1:00"],
    ["A11", "Platzrunden und Notfälle, Landung ohne Klappen, Gleitanflug", "12/13", "1:00"],
    ["A16", "Seitenwindstart und -landung (wenn das Wetter passt)", "12, 13", "0:30"],
    ["A17", "Kurz- und Weichfeldstart und -landung", "12, 13", "0:30"],
    ["A18", "Steilkurven, Spiralsturz – im DTO-Programm vor Progress Check B", "15", "1:00"],
    ["A20", "Notlandung ohne Motorleistung 1", "16", "1:00"],
    ["A21", "Notlandung ohne Motorleistung 2 (geringe Höhen, Teilausfall)", "16", "1:00"],
    ["A22", "Sicherheitslandung", "17", "1:00"],
    ["A12", "Strömungsabriss 3 (vor dem Alleinflug) und Platzrunden", "10B, 13", "1:15"],
  ], check: "Progress Check B" },
  { phase: "Phase 3 · Alleinflüge im Übungsbereich", lektionen: [
    ["A13", "Erster Alleinflug", "14", "0:15"],
    ["A14", "Landung ohne Klappen – dual, dann allein", "13", "0:30 + 0:40"],
    ["A15", "Gleitanflug – dual, dann allein", "13", "0:30 + 0:40"],
    ["A23", "Allein ins Übungsgebiet und zurück", "14", "1:15"],
  ] },
  { phase: "Phase 4 · Navigation", lektionen: [
    ["A24", "Instrumentenflug 1", "19", "1:00"],
    ["A25", "Instrumentenflug 2", "19", "1:00"],
    ["A26", "Fliegen bei Mindestsicht", "19, 18B", "1:00"],
    ["A27", "Navigation dual 1 (Dreieck, Arbeitszyklus)", "18A", "1:15"],
    ["A28", "Navigation dual 2 (Ausweichen, Umleitung)", "18A", "1:15"],
    ["A29", "Navigation dual 3 (fremder Platz, Luftraum, Orientierungsverlust)", "18A", "2:20"],
    ["A32", "Navigation in geringer Höhe, Schlechtwetterplatzrunde", "18B", "1:00"],
    ["A33", "Funknavigation (VOR, NDB, DME)", "18C", "1:00"],
    ["A35", "GNSS-Navigation", "18C", "1:00"],
    ["A36", "Navigation bei schlechter Sicht", "18B", "1:00"],
  ], check: "Progress Check C" },
  { phase: "Phase 5 · Allein-Überlandflüge", lektionen: [
    ["A30", "Allein-Navigation 1", "18A", "1:15"],
    ["A31", "Allein-Navigation 2", "18A", "1:15"],
    ["A34", "Allein-Dreiecksflug (mind. 150 NM, 2 Landungen)", "18A", "2:30"],
    ["A38", "Allein-Navigation und Wiederholung Flugübungen", "18A, 15, 10B", "1:15"],
  ], check: "Progress Check D" },
  { phase: "Vor der praktischen Prüfung", lektionen: [
    ["A37", "Einführung in die praktische Prüfung (Probeprüfung)", "alle", "2:00"],
  ] },
];
