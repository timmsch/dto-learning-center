// Register aller Ausbildungsgänge im Learning Center.
const KURS_PPL = {
  id: "ppl",
  kurz: "PPL(A)",
  programm: PROGRAMM,
  eckdaten: ECKDATEN,
  uebungen: UEBUNGEN,
  reihenfolge: REIHENFOLGE,
  klassenText: KLASSEN_TEXT,
  klassenSpalte: "Durchzuführen auf",
  phasenWort: "Phase",
  ablauf: ABLAUF,
  ablaufFussnote: "Die Phasenzeiten gelten mit einer Toleranz von 15 %, solange 45 h gesamt, 25 h Doppelsteuer, 10 h Alleinflug und 5 h Allein-Überland eingehalten werden. Sprechfunk wird in allen Phasen geübt.",
  uebungenFussnote: "Bei Erwerb von SEP(land) und TMG: mind. 3 h überwachter Alleinflug auf jeder Klasse, die Übungen „auf jeder Klasse“ auf beiden Klassen abschließen und je ein Prüfungsflug pro Klasse. Übungen 18C und 19 dürfen auf einem zugelassenen FSTD (BITD, FNPT I/II, FFS) durchgeführt werden – insgesamt bis zu 5 h.",
  theorie: {
    gruppen: [
      { titel: "Gemeinsame Fächer", faecher: THEORIE.gemeinsam },
      { titel: "PPL(A)-spezifische Fächer", faecher: THEORIE.spezifisch },
    ],
    summe: "Gesamt: " + [...THEORIE.gemeinsam, ...THEORIE.spezifisch].reduce((a, f) => a + f.h, 0) + " Stunden Mindestumfang",
    phasenTitel: "Erforderliche Theorie vor jeder Phase",
    fussnote: "Der Lernerfolg wird durch schriftliche Zwischentests überprüft. Wird ein Zwischentest auch im zweiten Versuch nicht bestanden, legt der Ausbildungsleiter eine Nachschulung fest. Vor der Theorieprüfung ist ein schriftlicher Vortest abzulegen.",
  },
  voraussetzungen: VORAUSSETZUNGEN,
  toleranzen: TOLERANZEN,
  bewertung: BEWERTUNG,
  inhalte: INHALTE,
  fi: FI,
  fiGrundsaetze: FI_GRUNDSAETZE,
  fiLektionen: FI_LEKTIONEN,
  fiQuellen: FI_QUELLEN,
  fiLektionenHinweis: "Lektionen nach dem Air-Pilots-Programm, geordnet nach den Phasen und Progress Checks des DTO-Programms. Zeiten sind Richtwerte.",
};

KURS_NFQ.bewertung = BEWERTUNG;

const KURSE = { ppl: KURS_PPL, nfq: KURS_NFQ };
const KURS_STANDARD = "ppl";
