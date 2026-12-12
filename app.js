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
          liU.className = "haken-zeile";
          const info = el("a", "info-link", "Details");
          info.href = "#uebung/" + encodeURIComponent(u);
          liU.append(checkbox("u:" + u, u + " · " + UEBUNGEN[u].name, true), info);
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
      tr.className = "klickbar" + (u.klasse === "jede" ? " jede" : "");
      tr.tabIndex = 0;
      tr.addEventListener("click", () => (location.hash = "uebung/" + encodeURIComponent(nr)));
      tr.addEventListener("keydown", (e) => { if (e.key === "Enter") location.hash = "uebung/" + encodeURIComponent(nr); });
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
  {
    const k = el("div", "karte");
    k.append(el("h3", null, "Toleranzen in der praktischen Prüfung"));
    const ul = el("ul", "stunden");
    TOLERANZEN.forEach(([a, b]) => { const li = el("li"); li.append(el("span", null, a), el("b", null, b)); ul.append(li); });
    k.append(ul, el("p", "hinweis-klein", "Nach AMC1 FCL.235 – unter Berücksichtigung von Turbulenz, Flugeigenschaften und Leistung des Flugzeugs."));
    $("#voraussetzungen").append(k);
  }
  BEWERTUNG.forEach((b) => {
    const li = el("li", "stufe-" + b.stufe.split(" ")[0].toLowerCase());
    li.append(el("b", null, b.stufe), el("span", null, b.text));
    $("#bewertung").append(li);
  });

  // ---- Detailansicht einer Übung ----
  function liste(titel, punkte, cls) {
    const box = el("div", "detail-block " + (cls || ""));
    box.append(el("h3", null, titel));
    const ul = el("ul", "punkte");
    punkte.forEach((p) => ul.append(el("li", null, p)));
    box.append(ul);
    return box;
  }

  function videoKarte(v) {
    const k = el("figure", "video");
    const knopf = el("button", "video-vorschau");
    knopf.type = "button";
    knopf.setAttribute("aria-label", "Video abspielen: " + v.titel);
    const img = document.createElement("img");
    img.src = "https://i.ytimg.com/vi/" + v.id + "/hqdefault.jpg";
    img.alt = "";
    img.loading = "lazy";
    knopf.append(img, el("span", "play", "▶"));
    knopf.addEventListener("click", () => {
      const f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + v.id + "?autoplay=1&rel=0";
      f.title = v.titel;
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      knopf.replaceWith(f);
    });
    const cap = el("figcaption");
    const a = el("a", null, "Auf YouTube öffnen");
    a.href = "https://www.youtube.com/watch?v=" + v.id;
    a.target = "_blank";
    a.rel = "noopener";
    cap.append(el("span", "sprache", v.sprache), document.createTextNode(" " + v.titel + " · "), a);
    k.append(knopf, cap);
    return k;
  }

  function detailZeigen(nr) {
    const u = UEBUNGEN[nr];
    const d = INHALTE[nr];
    const sec = $("#detail");
    sec.textContent = "";
    if (!u || !d) { location.hash = ""; return; }

    const zurueck = el("a", "zurueck", "← Zurück zu den Flugübungen");
    zurueck.href = "#uebungen";
    sec.append(zurueck);

    const kopf = el("div", "detail-kopf");
    kopf.append(el("span", "detail-nr", nr));
    const tw = el("div");
    tw.append(el("h2", null, u.name));
    const meta = [];
    if (phaseVonUebung[nr]) meta.push("Phase " + phaseVonUebung[nr]);
    meta.push(KLASSEN_TEXT[u.klasse]);
    tw.append(el("p", "detail-meta", meta.join(" · ")));
    kopf.append(tw);
    sec.append(kopf);

    sec.append(el("p", "detail-ziel", d.ziel));
    if (d.sicherheit) {
      const s = el("div", "sicherheit");
      s.append(el("b", null, "Sicherheit: "), document.createTextNode(d.sicherheit));
      sec.append(s);
    }

    const grid = el("div", "karten-2");
    grid.append(liste("Was dich erwartet", d.inhalte), liste("Was der Fluglehrer erwartet", d.erwartung, "erwartung"));
    sec.append(grid);
    sec.append(el("p", "hinweis-klein", "Die Erwartungen sind Richtwerte. Den genauen Standard legt dein Fluglehrer fest; Verfahren und Geschwindigkeiten gelten immer nach AFM/POH."));
    if (d.vorbereitung) sec.append(liste("Vorbereitung", d.vorbereitung, "vorbereitung"));

    if (d.skizze && SKIZZEN[d.skizze]) {
      const fig = el("figure", "skizze");
      const box = el("div");
      box.innerHTML = SKIZZEN[d.skizze].svg; // eigene, statische SVG-Inhalte
      fig.append(box, el("figcaption", null, SKIZZEN[d.skizze].titel + " (vereinfachte Skizze)"));
      sec.append(el("h3", null, "Skizze"), fig);
    }

    if (d.videos && d.videos.length) {
      sec.append(el("h3", null, "Videos"));
      d.videos.forEach((v) => sec.append(videoKarte(v)));
      sec.append(el("p", "hinweis-klein", "Externe Videos dienen der Veranschaulichung. Maßgeblich sind die Verfahren der DTO und das AFM/POH deines Schulflugzeugs."));
    }

    if (FI[nr]) {
      const fl = el("a", "fi-link", "Hinweise für Fluglehrer zu dieser Übung →");
      fl.href = "#fi/" + encodeURIComponent(nr);
      sec.append(fl);
    }

    // Vor/Zurück
    const idx = REIHENFOLGE.indexOf(nr);
    const nav = el("div", "detail-nav");
    if (idx > 0) { const a = el("a", null, "← " + REIHENFOLGE[idx - 1]); a.href = "#uebung/" + encodeURIComponent(REIHENFOLGE[idx - 1]); nav.append(a); }
    nav.append(el("span"));
    if (idx < REIHENFOLGE.length - 1) { const a = el("a", null, REIHENFOLGE[idx + 1] + " →"); a.href = "#uebung/" + encodeURIComponent(REIHENFOLGE[idx + 1]); nav.append(a); }
    sec.append(nav);
  }

  // ---- Fluglehrer-Bereich ----
  FI_GRUNDSAETZE.forEach((g, i) => {
    const d = document.createElement("details");
    if (i === 0) d.open = true;
    d.className = "karte fi-g";
    const su = document.createElement("summary");
    su.textContent = g.titel;
    const ul = el("ul", "punkte");
    g.punkte.forEach((p) => ul.append(el("li", null, p)));
    d.append(su, ul);
    $("#fi-grundsaetze").append(d);
  });
  FI_LEKTIONEN.forEach((ph) => {
    const d = document.createElement("details");
    d.className = "karte fi-g";
    const su = document.createElement("summary");
    su.textContent = ph.phase;
    const wrap = el("div", "tabelle-wrap fi-tab");
    const t = el("table", "tabelle");
    const th = el("tr");
    ["Lektion", "Inhalt", "Übung", "Zeit"].forEach((h) => th.append(el("th", null, h)));
    const thead = document.createElement("thead");
    thead.append(th);
    const tb = document.createElement("tbody");
    ph.lektionen.forEach(([nr, titel, ueb, zeit]) => {
      const tr = el("tr");
      const tdU = el("td");
      ueb.split(",").map((x) => x.trim()).forEach((x, i) => {
        if (i) tdU.append(document.createTextNode(", "));
        if (FI[x]) { const a = el("a", null, x); a.href = "#fi/" + encodeURIComponent(x); tdU.append(a); }
        else tdU.append(document.createTextNode(x));
      });
      tr.append(el("td", "nr", nr), el("td", null, titel), tdU, el("td", "zeit", zeit));
      tb.append(tr);
    });
    t.append(thead, tb);
    wrap.append(t);
    d.append(su, wrap);
    if (ph.check) d.append(el("p", "pc-hinweis", "→ anschließend " + ph.check));
    $("#fi-lektionen").append(d);
  });
  REIHENFOLGE.forEach((nr) => {
    if (!FI[nr]) return;
    const li = el("li");
    const a = el("a");
    a.href = "#fi/" + encodeURIComponent(nr);
    a.append(el("span", "nr", nr), el("span", null, UEBUNGEN[nr].name));
    if (phaseVonUebung[nr]) a.append(el("small", null, "Phase " + phaseVonUebung[nr]));
    li.append(a);
    $("#fi-liste").append(li);
  });
  $("#fi-quellen").textContent = FI_QUELLEN;

  function fiZeigen(nr) {
    const u = UEBUNGEN[nr], f = FI[nr], sec = $("#fidetail");
    sec.textContent = "";
    if (!u || !f) { location.hash = "fluglehrer"; return; }
    const z = el("a", "zurueck", "← Alle Fluglehrer-Hinweise");
    z.href = "#fluglehrer";
    sec.append(z);
    const kopf = el("div", "detail-kopf");
    kopf.append(el("span", "detail-nr fi", nr));
    const tw = el("div");
    tw.append(el("h2", null, u.name));
    const meta = ["Fluglehrer-Hinweise"];
    if (phaseVonUebung[nr]) meta.push("Phase " + phaseVonUebung[nr]);
    if (f.dauer) meta.push(f.dauer);
    tw.append(el("p", "detail-meta", meta.join(" · ")));
    kopf.append(tw);
    sec.append(kopf);
    const sl = el("a", "fi-link", "Schüler-Seite dieser Übung ansehen →");
    sl.href = "#uebung/" + encodeURIComponent(nr);
    sec.append(sl);
    sec.append(liste("Lektionsaufbau", f.aufbau, "fi-aufbau"));
    const grid = el("div", "karten-2 abstand");
    grid.append(liste("Lehrtipps", f.tipps, "fi-tipps"), liste("Typische Fehler", f.fehler, "fi-fehler"));
    sec.append(grid);
    const grid2 = el("div", "karten-2 abstand");
    grid2.append(liste("Sicherheit / TEM", f.tem, "fi-tem"), liste("Weiter, wenn …", f.weiter, "erwartung"));
    sec.append(grid2);
    const idx = REIHENFOLGE.indexOf(nr);
    const nav = el("div", "detail-nav");
    if (idx > 0) { const a = el("a", null, "← " + REIHENFOLGE[idx - 1]); a.href = "#fi/" + encodeURIComponent(REIHENFOLGE[idx - 1]); nav.append(a); }
    nav.append(el("span"));
    if (idx < REIHENFOLGE.length - 1) { const a = el("a", null, REIHENFOLGE[idx + 1] + " →"); a.href = "#fi/" + encodeURIComponent(REIHENFOLGE[idx + 1]); nav.append(a); }
    sec.append(nav, el("p", "fussnote", FI_QUELLEN));
  }

  // ---- Tabs & Navigation über die Adresse (#ablauf, #uebungen, #uebung/10B …) ----
  function bereichZeigen(id, tabId) {
    document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("aktiv", x.dataset.ziel === tabId));
    document.querySelectorAll(".bereich").forEach((b) => b.classList.toggle("aktiv", b.id === id));
    $("#eckdaten").hidden = ["detail", "fidetail", "fluglehrer"].includes(id);
  }
  function route() {
    const h = decodeURIComponent(location.hash.slice(1));
    if (h.startsWith("uebung/")) {
      detailZeigen(h.slice(7));
      bereichZeigen("detail", "uebungen");
      window.scrollTo(0, 0);
    } else if (h.startsWith("fi/")) {
      fiZeigen(h.slice(3));
      bereichZeigen("fidetail", "fluglehrer");
      window.scrollTo(0, 0);
    } else if (["ablauf", "uebungen", "theorie", "regeln", "fluglehrer"].includes(h)) {
      bereichZeigen(h, h);
    } else {
      bereichZeigen("ablauf", "ablauf");
    }
  }
  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => (location.hash = t.dataset.ziel)));
  window.addEventListener("hashchange", route);
  route();

  aktualisieren();
})();
