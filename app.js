(function () {
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };

  // ---- Speicher (nur im Browser, robust gegen fehlenden localStorage) ----
  const KEY = "dto-ppl-fortschritt-v1";
  let erledigt = {};
  try { erledigt = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { erledigt = {}; }
  const speichern = () => { try { localStorage.setItem(KEY, JSON.stringify(erledigt)); } catch (e) {} };

  // ---- Kopf ----
  $("#org").textContent = PROGRAMM.organisation;
  $("#titel").textContent = PROGRAMM.titel;
  $("#ziel").textContent = PROGRAMM.ziel;
  $("#stand").textContent = PROGRAMM.stand;

  ECKDATEN.forEach((d) => {
    const k = el("div", "eck");
    k.append(el("strong", null, d.wert), el("span", null, d.label));
    $("#eckdaten").append(k);
  });

  // ---- Zeitleiste ----
  const phaseVonUebung = {};
  ABLAUF.filter((s) => s.typ === "phase").forEach((p) => p.uebungen.forEach((u) => (phaseVonUebung[u] = p.nr)));

  // Abhakbare Einträge: Übungen in Phasen, Phase 5 als Ganzes, Progress Checks
  const schluessel = [];
  ABLAUF.forEach((s) => {
    if (s.typ === "phase") {
      if (s.uebungen.length) s.uebungen.forEach((u) => schluessel.push("u:" + u));
      else schluessel.push("p:" + s.id);
    } else schluessel.push("c:" + s.id);
  });

  function checkbox(key, label, klein) {
    const l = el("label", "haken" + (klein ? " klein" : ""));
    const i = document.createElement("input");
    i.type = "checkbox";
    i.checked = !!erledigt[key];
    i.addEventListener("change", () => {
      if (i.checked) erledigt[key] = true; else delete erledigt[key];
      speichern();
      aktualisieren();
    });
    l.append(i, el("span", null, label));
    return l;
  }

  function stationErledigt(s) {
    if (s.typ === "check") return !!erledigt["c:" + s.id];
    if (!s.uebungen.length) return !!erledigt["p:" + s.id];
    return s.uebungen.every((u) => erledigt["u:" + u]);
  }

  const stationen = [];
  ABLAUF.forEach((s, idx) => {
    const li = el("li", "station " + s.typ);
    const det = document.createElement("details");
    if (idx === 0) det.open = true;
    const sum = document.createElement("summary");
    const marke = el("span", "marke", s.typ === "phase" ? String(s.nr) : s.buchstabe);
    const titel = el("span", "st-titel");
    titel.append(
      el("small", null, s.typ === "phase" ? "Phase " + s.nr : "Progress Check " + s.buchstabe),
      el("b", null, s.titel)
    );
    const status = el("span", "st-status");
    sum.append(marke, titel, el("span", "dauer", s.dauer), status);
    det.append(sum);

    const body = el("div", "st-body");
    if (s.typ === "phase") {
      body.append(el("p", null, s.inhalt));
      if (s.dauerHinweis) body.append(el("p", "hinweis-klein", "* " + s.dauerHinweis));
      const th = el("p", "theorie-zeile");
      th.append(el("b", null, "Theorie vorher: "), document.createTextNode(s.theorie.join(", ")));
      body.append(th);
      if (s.uebungen.length) {
        body.append(el("h4", null, "Flugübungen"));
        const ul = el("ul", "uebungs-haken");
        s.uebungen.forEach((u) => {
          const liU = el("li");
          liU.append(checkbox("u:" + u, u + " · " + UEBUNGEN[u].name, true));
          ul.append(liU);
        });
        body.append(ul);
        if (s.hinweisUebungen) body.append(el("p", "hinweis-klein", s.hinweisUebungen));
      } else {
        body.append(checkbox("p:" + s.id, "Phase abgeschlossen"));
      }
    } else {
      body.append(el("h4", null, "Der Fluglehrer prüft"));
      const ul = el("ul", "punkte");
      s.punkte.forEach((p) => ul.append(el("li", null, p)));
      body.append(ul);
      if (s.hinweis) body.append(el("p", "hinweis-klein", s.hinweis));
      body.append(checkbox("c:" + s.id, "Progress Check " + s.buchstabe + " bestanden"));
    }
    det.append(body);
    li.append(det);
    $("#zeitleiste").append(li);
    stationen.push({ s, li, status });
  });

  function aktualisieren() {
    const n = schluessel.filter((k) => erledigt[k]).length;
    const pct = Math.round((n / schluessel.length) * 100);
    $("#balken").style.width = pct + "%";
    $("#fortschritt-text").textContent = pct + " % erledigt";
    let aktuellGesetzt = false;
    stationen.forEach(({ s, li, status }) => {
      const fertig = stationErledigt(s);
      li.classList.toggle("fertig", fertig);
      const aktuell = !fertig && !aktuellGesetzt;
      if (aktuell) aktuellGesetzt = true;
      li.classList.toggle("aktuell", aktuell);
      status.textContent = fertig ? "✓" : aktuell ? "aktuell" : "";
    });
  }

  $("#zuruecksetzen").addEventListener("click", () => {
    erledigt = {};
    speichern();
    document.querySelectorAll(".haken input").forEach((i) => (i.checked = false));
    aktualisieren();
  });

  // ---- Übungstabelle ----
  const sel = $("#phasenfilter");
  sel.append(new Option("Alle Phasen", ""));
  ABLAUF.filter((s) => s.typ === "phase" && s.uebungen.length).forEach((p) =>
    sel.append(new Option("Phase " + p.nr + " · " + p.titel, String(p.nr)))
  );

  function tabelleZeichnen() {
    const q = $("#suche").value.trim().toLowerCase();
    const ph = sel.value;
    const tb = $("#uebungsliste");
    tb.textContent = "";
    REIHENFOLGE.forEach((nr) => {
      const u = UEBUNGEN[nr];
      if (ph && String(phaseVonUebung[nr]) !== ph) return;
      if (q && !(nr.toLowerCase().includes(q) || u.name.toLowerCase().includes(q))) return;
      const tr = el("tr");
      tr.append(
        el("td", "nr", nr),
        el("td", null, u.name),
        el("td", null, phaseVonUebung[nr] ? "Phase " + phaseVonUebung[nr] : "–"),
        el("td", null, KLASSEN_TEXT[u.klasse])
      );
      if (u.klasse === "jede") tr.className = "jede";
      tb.append(tr);
    });
    if (!tb.children.length) {
      const tr = el("tr");
      const td = el("td", "leer", "Keine Übung gefunden.");
      td.colSpan = 4;
      tr.append(td);
      tb.append(tr);
    }
  }
  $("#suche").addEventListener("input", tabelleZeichnen);
  sel.addEventListener("change", tabelleZeichnen);
  tabelleZeichnen();

  // ---- Theorie ----
  const fach = (liste, ziel) =>
    liste.forEach((f) => {
      const li = el("li");
      li.append(el("span", null, f.fach), el("b", null, f.h + " h"));
      $(ziel).append(li);
    });
  fach(THEORIE.gemeinsam, "#theorie-gemeinsam");
  fach(THEORIE.spezifisch, "#theorie-spezifisch");
  const summe = [...THEORIE.gemeinsam, ...THEORIE.spezifisch].reduce((a, f) => a + f.h, 0);
  $("#theorie-summe").textContent = "Gesamt: " + summe + " Stunden Mindestumfang";

  ABLAUF.filter((s) => s.typ === "phase").forEach((p) => {
    const tr = el("tr");
    tr.append(el("td", "nr", "Phase " + p.nr), el("td", null, p.titel), el("td", null, p.theorie.join(", ")));
    $("#theorie-phasen").append(tr);
  });

  // ---- Voraussetzungen ----
  VORAUSSETZUNGEN.forEach((v) => {
    const k = el("div", "karte");
    k.append(el("h3", null, v.titel));
    const ul = el("ul", "punkte");
    v.punkte.forEach((p) => ul.append(el("li", null, p)));
    k.append(ul);
    $("#voraussetzungen").append(k);
  });
  BEWERTUNG.forEach((b) => {
    const li = el("li", "stufe-" + b.stufe.split(" ")[0].toLowerCase());
    li.append(el("b", null, b.stufe), el("span", null, b.text));
    $("#bewertung").append(li);
  });

  // ---- Tabs ----
  document.querySelectorAll(".tab").forEach((t) =>
    t.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("aktiv", x === t));
      document.querySelectorAll(".bereich").forEach((b) => b.classList.toggle("aktiv", b.id === t.dataset.ziel));
    })
  );

  aktualisieren();
})();
