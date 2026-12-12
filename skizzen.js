// Eigene, vereinfachte Skizzen (SVG). Nicht maßstäblich.
const F = { navy: "#0f2340", blau: "#2f6db5", amber: "#f2a900", gruen: "#2e8b57", rot: "#c0392b", grau: "#8a96a8", hell: "#e8eef6" };
const T = (x, y, t, o = "") => `<text x="${x}" y="${y}" font-size="13" fill="${F.navy}" ${o}>${t}</text>`;
const PFEIL = `<defs><marker id="pf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${F.navy}"/></marker>
<marker id="pfa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${F.amber}"/></marker>
<marker id="pfr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${F.rot}"/></marker>
<marker id="pfb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${F.blau}"/></marker></defs>`;

const SKIZZEN = {
  achsen: {
    titel: "Die drei Achsen und ihre Ruder",
    svg: `<svg viewBox="0 0 520 300" role="img" aria-label="Flugzeug von oben mit Längs-, Quer- und Hochachse">${PFEIL}
      <g fill="${F.hell}" stroke="${F.navy}" stroke-width="2">
        <path d="M260 40 C270 40 274 60 274 90 L274 200 L262 250 L258 250 L246 200 L246 90 C246 60 250 40 260 40 z"/>
        <path d="M246 110 L80 135 L80 150 L246 145 z"/><path d="M274 110 L440 135 L440 150 L274 145 z"/>
        <path d="M250 225 L200 238 L200 248 L252 244 z"/><path d="M270 225 L320 238 L320 248 L268 244 z"/>
      </g>
      <g fill="${F.amber}" stroke="${F.navy}" stroke-width="1.5">
        <path d="M80 140 L140 133 L140 148 L80 150 z"/><path d="M440 140 L380 133 L380 148 L440 150 z"/>
        <path d="M200 243 L252 240 L252 245 L200 248 z"/><path d="M320 243 L268 240 L268 245 L320 248 z"/>
        <rect x="257" y="236" width="6" height="16"/>
      </g>
      <line x1="260" y1="20" x2="260" y2="285" stroke="${F.blau}" stroke-width="2" stroke-dasharray="6 4"/>
      <line x1="50" y1="128" x2="470" y2="128" stroke="${F.gruen}" stroke-width="2" stroke-dasharray="6 4"/>
      <circle cx="260" cy="128" r="7" fill="${F.rot}"/>
      ${T(268, 22, "Längsachse → Rollen (Querruder)", `fill="${F.blau}"`)}
      ${T(330, 180, "Querachse → Nicken", `fill="${F.gruen}"`)}
      ${T(330, 196, "(Höhenruder)", `fill="${F.gruen}"`)}
      ${T(20, 200, "Hochachse (durch den roten Punkt)", `fill="${F.rot}"`)}
      ${T(20, 218, "→ Gieren (Seitenruder)", `fill="${F.rot}"`)}
      ${T(20, 280, "Gelb: Ruderflächen", `fill="${F.grau}"`)}
    </svg>`,
  },
  kurve: {
    titel: "Kräfte im Kurvenflug",
    svg: `<svg viewBox="0 0 520 300" role="img" aria-label="Flugzeug von vorne in Querlage mit Auftrieb, Gewicht und Zentripetalkraft">${PFEIL}
      <line x1="40" y1="250" x2="480" y2="250" stroke="${F.grau}" stroke-dasharray="4 4"/>
      <g transform="rotate(-30 260 170)">
        <rect x="120" y="164" width="280" height="10" rx="5" fill="${F.hell}" stroke="${F.navy}" stroke-width="2"/>
        <circle cx="260" cy="170" r="20" fill="${F.hell}" stroke="${F.navy}" stroke-width="2"/>
        <line x1="260" y1="170" x2="260" y2="40" stroke="${F.blau}" stroke-width="3" marker-end="url(#pfb)"/>
      </g>
      <line x1="260" y1="170" x2="260" y2="265" stroke="${F.rot}" stroke-width="3" marker-end="url(#pfr)"/>
      <line x1="260" y1="170" x2="260" y2="58" stroke="${F.navy}" stroke-width="1.5" stroke-dasharray="5 4" marker-end="url(#pf)"/>
      <line x1="260" y1="170" x2="196" y2="170" stroke="${F.amber}" stroke-width="3" marker-end="url(#pfa)"/>
      ${T(140, 60, "Auftrieb", `fill="${F.blau}" font-weight="600"`)}
      ${T(270, 70, "senkrechter Anteil = Gewicht")}
      ${T(90, 160, "Zentripetalkraft", `fill="#a77400"`)}
      ${T(270, 285, "Gewicht", `fill="${F.rot}" font-weight="600"`)}
      ${T(330, 215, "Querneigung 30°")}
      ${T(20, 18, "Mehr Querneigung → mehr Auftrieb nötig", `font-size="12"`)}
      ${T(20, 34, "→ Lastvielfaches steigt (45°: 1,4 g · 60°: 2 g)", `font-size="12"`)}
    </svg>`,
  },
  anstellwinkel: {
    titel: "Anstellwinkel und Strömungsabriss",
    svg: `<svg viewBox="0 0 520 300" role="img" aria-label="Flügelprofil bei normalem und kritischem Anstellwinkel">${PFEIL}
      <g transform="translate(20 20)">
        ${T(0, 14, "Normaler Anstellwinkel", `font-weight="600"`)}
        <path d="M30 80 C60 52 140 50 210 74 C140 82 60 88 30 80 z" fill="${F.hell}" stroke="${F.navy}" stroke-width="2" transform="rotate(-5 120 75)"/>
        <path d="M0 62 C60 40 160 38 230 60" fill="none" stroke="${F.blau}" stroke-width="2" marker-end="url(#pfb)"/>
        <path d="M0 98 C70 96 160 92 230 84" fill="none" stroke="${F.blau}" stroke-width="2" marker-end="url(#pfb)"/>
        ${T(10, 130, "Strömung liegt an → Auftrieb", `fill="${F.gruen}"`)}
      </g>
      <g transform="translate(270 20)">
        ${T(0, 14, "Kritischer Anstellwinkel überschritten", `font-weight="600"`)}
        <path d="M30 80 C60 52 140 50 210 74 C140 82 60 88 30 80 z" fill="${F.hell}" stroke="${F.navy}" stroke-width="2" transform="rotate(-18 120 75)"/>
        <path d="M0 70 C30 40 60 30 90 34" fill="none" stroke="${F.blau}" stroke-width="2"/>
        <path d="M100 36 q15 -20 30 0 q15 20 30 0 q15 -20 30 0" fill="none" stroke="${F.rot}" stroke-width="2"/>
        <path d="M0 110 C70 112 160 112 230 110" fill="none" stroke="${F.blau}" stroke-width="2" marker-end="url(#pfb)"/>
        ${T(10, 145, "Strömung reißt ab → Auftrieb bricht ein", `fill="${F.rot}"`)}
      </g>
      <rect x="20" y="190" width="480" height="92" rx="8" fill="${F.hell}"/>
      ${T(36, 214, "Beenden (allgemein, Details nach AFM/POH):", `font-weight="600"`)}
      ${T(36, 236, "1. Anstellwinkel verringern – Höhenruder nachlassen")}
      ${T(36, 256, "2. Flächen mit Seitenruder gerade halten (kein Querruder)")}
      ${T(36, 276, "3. Leistung setzen, Fahrt aufholen, sanft abfangen")}
    </svg>`,
  },
  platzrunde: {
    titel: "Linksplatzrunde (Standard)",
    svg: `<svg viewBox="0 0 520 300" role="img" aria-label="Schema einer Linksplatzrunde mit Abflug, Querabflug, Gegenanflug, Queranflug und Endanflug">${PFEIL}
      <rect x="150" y="214" width="220" height="22" fill="${F.grau}"/>
      <line x1="160" y1="225" x2="360" y2="225" stroke="#fff" stroke-width="2" stroke-dasharray="12 8"/>
      ${T(232, 252, "Piste", `fill="${F.grau}"`)}
      <path d="M360 225 L460 225 Q480 225 480 205 L480 80 Q480 60 460 60 L80 60 Q60 60 60 80 L60 205 Q60 225 80 225 L150 225" fill="none" stroke="${F.blau}" stroke-width="3"/>
      <line x1="420" y1="225" x2="440" y2="225" stroke="${F.blau}" stroke-width="3" marker-end="url(#pfb)"/>
      <line x1="480" y1="150" x2="480" y2="130" stroke="${F.blau}" stroke-width="3" marker-end="url(#pfb)"/>
      <line x1="280" y1="60" x2="260" y2="60" stroke="${F.blau}" stroke-width="3" marker-end="url(#pfb)"/>
      <line x1="60" y1="130" x2="60" y2="150" stroke="${F.blau}" stroke-width="3" marker-end="url(#pfb)"/>
      <line x1="100" y1="225" x2="120" y2="225" stroke="${F.blau}" stroke-width="3" marker-end="url(#pfb)"/>
      ${T(380, 245, "Abflug (Upwind)")}
      ${T(470, 142, "Querabflug", `text-anchor="end"`)}
      ${T(300, 48, "Gegenanflug (Downwind)")}
      ${T(300, 82, "Checks, Funk")}
      ${T(72, 142, "Queranflug (Base)")}
      ${T(60, 272, "Endanflug (Final) – stabilisiert?")}
      <circle cx="160" cy="60" r="6" fill="${F.amber}"/>
      <line x1="160" y1="68" x2="160" y2="210" stroke="${F.amber}" stroke-dasharray="3 4"/>
      ${T(172, 98, "querab Aufsetzpunkt:", `font-size="12"`)}
      ${T(172, 114, "Leistung reduzieren, Klappen", `font-size="12"`)}
      ${T(20, 22, "Höhen und Verfahren gemäß Sichtanflugkarte des Flugplatzes", `fill="${F.grau}" font-size="12"`)}
    </svg>`,
  },
  notlandung: {
    titel: "Notlandung ohne Motorleistung – Planung",
    svg: `<svg viewBox="0 0 520 300" role="img" aria-label="Notlandeplanung mit Landefeld, High Key und Low Key Position">${PFEIL}
      <rect x="250" y="190" width="200" height="50" fill="#cfe8d6" stroke="${F.gruen}" stroke-width="2"/>
      ${T(300, 220, "Landefeld", `fill="${F.gruen}" font-weight="600"`)}
      <line x1="470" y1="150" x2="440" y2="150" stroke="${F.navy}" stroke-width="2" marker-end="url(#pf)"/>
      ${T(458, 140, "Wind")}
      <path d="M120 60 Q60 60 60 120 Q60 215 150 215 L250 215" fill="none" stroke="${F.blau}" stroke-width="3" stroke-dasharray="8 5" marker-end="url(#pfb)"/>
      <circle cx="160" cy="60" r="9" fill="${F.amber}"/>${T(176, 56, "High Key – Ausgangspunkt", `font-weight="600"`)}
      ${T(176, 72, "(Fahrt, Feld, Plan)")}
      <circle cx="60" cy="150" r="9" fill="${F.amber}"/>${T(78, 154, "Low Key")}
      <rect x="20" y="250" width="480" height="40" rx="6" fill="${F.hell}"/>
      ${T(32, 275, "Fahrt → Feld → Fehlersuche → MAYDAY → Sichern → Landung", `font-size="12.5"`)}
      ${T(20, 22, "Gegen den Wind landen · Feld in Gleitreichweite · Ausweichfeld im Kopf", `fill="${F.grau}" font-size="12"`)}
    </svg>`,
  },
  winddreieck: {
    titel: "Winddreieck",
    svg: `<svg viewBox="0 0 520 300" role="img" aria-label="Winddreieck mit Steuerkurs, Windvektor und Kurs über Grund">${PFEIL}
      <line x1="80" y1="250" x2="380" y2="60" stroke="${F.blau}" stroke-width="3" marker-end="url(#pfb)"/>
      <line x1="380" y1="60" x2="440" y2="150" stroke="${F.amber}" stroke-width="3" marker-end="url(#pfa)"/>
      <line x1="80" y1="250" x2="440" y2="150" stroke="${F.gruen}" stroke-width="3" marker-end="url(#pf)"/>
      ${T(160, 175, "Steuerkurs (TH, TAS)", `fill="${F.blau}" font-weight="600" transform="rotate(-32 130 140)"`)}
      ${T(420, 95, "Wind", `fill="#a77400" font-weight="600"`)}
      ${T(200, 238, "Kurs über Grund / Grundgeschw. (TC, GS)", `fill="${F.gruen}" font-weight="600" transform="rotate(-15 200 238)"`)}
      <path d="M135 239 A60 60 0 0 0 130 218" fill="none" stroke="${F.navy}" stroke-width="1.5"/>
      ${T(142, 232, "WCA", `font-size="12"`)}
      ${T(20, 18, "Vorhalten gegen den Wind (Luvwinkel/WCA),", `fill="${F.grau}" font-size="12"`)}
      ${T(20, 34, "damit der gewünschte Kurs über Grund gehalten wird.", `fill="${F.grau}" font-size="12"`)}
    </svg>`,
  },
  papi: {
    titel: "PAPI – Gleitwinkelbefeuerung",
    svg: (() => {
      const zeilen = [
        ["WWWW", "zu hoch"], ["WWWR", "etwas zu hoch"], ["WWRR", "auf dem Gleitweg"], ["WRRR", "etwas zu tief"], ["RRRR", "zu tief – sofort korrigieren"],
      ];
      let out = `<svg viewBox="0 0 520 300" role="img" aria-label="PAPI-Anzeigen von zu hoch bis zu tief">`;
      out += `<rect x="0" y="0" width="520" height="300" rx="10" fill="#0f2340"/>`;
      zeilen.forEach(([m, t], i) => {
        const y = 40 + i * 52;
        if (i === 2) out += `<rect x="18" y="${y - 22}" width="484" height="44" rx="8" fill="none" stroke="${F.amber}" stroke-width="2"/>`;
        [...m].forEach((c, j) => {
          out += `<circle cx="${50 + j * 40}" cy="${y}" r="13" fill="${c === "W" ? "#ffffff" : "#e5484d"}"/>`;
        });
        out += `<text x="230" y="${y + 5}" font-size="16" fill="#ffffff"${i === 2 ? ' font-weight="700"' : ""}>${t}</text>`;
      });
      out += `</svg>`;
      return out;
    })(),
  },
  lichter: {
    titel: "Positionslichter anderer Flugzeuge deuten",
    svg: `<svg viewBox="0 0 520 300" role="img" aria-label="Flugzeug von oben mit rotem Licht links, grünem rechts und weißem hinten">${PFEIL}
      <rect x="0" y="0" width="520" height="300" rx="10" fill="#0f2340"/>
      <g fill="#1b3a63" stroke="#8a96a8" stroke-width="1.5">
        <path d="M130 50 C138 50 141 66 141 90 L141 180 L132 220 L128 220 L119 180 L119 90 C119 66 122 50 130 50 z"/>
        <path d="M119 105 L30 122 L30 134 L119 130 z"/><path d="M141 105 L230 122 L230 134 L141 130 z"/>
        <path d="M122 200 L95 210 L95 218 L123 215 z"/><path d="M138 200 L165 210 L165 218 L137 215 z"/>
      </g>
      <circle cx="30" cy="128" r="8" fill="#e5484d"/><circle cx="230" cy="128" r="8" fill="#3ccf6e"/><circle cx="130" cy="224" r="7" fill="#ffffff"/>
      <text x="16" y="160" font-size="13" fill="#ffffff">rot · links</text>
      <text x="190" y="160" font-size="13" fill="#ffffff">grün · rechts</text>
      <text x="104" y="250" font-size="13" fill="#ffffff">weiß · hinten</text>
      <text x="275" y="50" font-size="14" fill="#f2a900" font-weight="700">Was du siehst:</text>
      <circle cx="285" cy="80" r="6" fill="#e5484d"/><circle cx="301" cy="80" r="6" fill="#3ccf6e"/>
      <text x="316" y="85" font-size="12.5" fill="#ffffff">Rot + Grün: kommt auf dich zu</text>
      <circle cx="285" cy="120" r="6" fill="#e5484d"/>
      <text x="316" y="125" font-size="13" fill="#ffffff">nur Rot: fliegt nach links</text>
      <circle cx="285" cy="160" r="6" fill="#3ccf6e"/>
      <text x="316" y="165" font-size="13" fill="#ffffff">nur Grün: fliegt nach rechts</text>
      <circle cx="285" cy="200" r="6" fill="#ffffff"/>
      <text x="316" y="205" font-size="13" fill="#ffffff">nur Weiß: fliegt von dir weg</text>
      <text x="275" y="250" font-size="12" fill="#c9d4e3">Dazu: rotes Beacon, weiße Blitzer</text>
      <text x="275" y="268" font-size="12" fill="#c9d4e3">Licht steht still im Fenster:</text>
      <text x="275" y="284" font-size="12" fill="#f2a900" font-weight="700">Kollisionskurs!</text>
    </svg>`,
  },
};
