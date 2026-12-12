(function () {
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  };
  const leeren = (sel) => { const n = $(sel); n.textContent = ""; return n; };
  const BEREICHE = ["ablauf", "uebungen", "theorie", "regeln", "fluglehrer"];

  let K = null; // aktueller Ausbildungsgang
  let phaseVonUebung = {};
  const link = (rest) => "#" + K.id + "/" + rest;
  const uLink = (nr) => link("uebung/" + encodeURIComponent(nr));
  const fiLink = (nr) => link("fi/" + encodeURIComponent(nr));
  const phasenName = (nr) => (nr ? K.phasenWort + " " + nr : "–");

  // ---- Kurswahl ----
  Object.values(KURSE).forEach((k) => {
    const b = el("button", "kurs-knopf", k.kurz);
    b.type = "button";
    b.setAttribute("role", "tab");
    b.dataset.kurs = k.id;
    b.addEventListener("click", () => {
      const h = decodeURIComponent(location.hash.slice(1)).split("/");
      const bereich = BEREICHE.includes(h[1]) ? h[1] : "ablauf";
      location.hash = k.id + "/" + bereich;
    });
    $("#kurswahl").append(b);
  });

  // ---- Hilfsbausteine ----
  function liste(titel, punkte, cls) {
    const box = el("div", "detail-block " + (cls || ""));
    box.append(el("h3", null, titel));
    const ul = el("ul", "punkte");
    (punkte || []).forEach((p) => ul.append(el("li", null, p)));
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

  function vorZurueck(nr, zu) {
    const r = K.reihenfolge, idx = r.indexOf(nr);
    const nav = el("div", "detail-nav");
    if (idx > 0) { const a = el("a", null, "← " + r[idx - 1]); a.href = zu(r[idx - 1]); nav.append(a); }
    nav.append(el("span"));
    if (idx < r.length - 1) { const a = el("a", null, r[idx + 1] + " →"); a.href = zu(r[idx + 1]); nav.append(a); }
    return nav;
  }

  // ---- Ausbildungsgang darstellen ----
  function kursZeichnen() {
    document.title = "Learning Center · " + K.programm.titel;
    document.querySelectorAll(".kurs-knopf").forEach((b) => {
      const an = b.dataset.kurs === K.id;
      b.classList.toggle("aktiv", an);
      b.setAttribute("aria-selected", an ? "true" : "false");
    });
    $("#titel").textContent = K.programm.titel;
    $("#ziel").textContent = K.programm.ziel;
    $("#stand").textContent = "Ausbildungsprogramm der DTO · " + K.programm.stand;

    const eck = leeren("#eckdaten");
    K.eckdaten.forEach((d) => {
      const k = el("div", "eck");
      k.append(el("strong", null, d.wert), el("span", null, d.label));
      eck.append(k);
    });

    phaseVonUebung = {};
    K.ablauf.filter((s) => s.typ === "phase").forEach((p) => p.uebungen.forEach((u) => (phaseVonUebung[u] = p.nr)));

    // Zeitleiste
    const zl = leeren("#zeitleiste");
    K.ablauf.forEach((s, idx) => {
      const li = el("li", "station " + s.typ);
      const det = document.createElement("details");
      if (idx === 0) det.open = true;
      const sum = document.createElement("summary");
      const istPhase = s.typ === "phase";
      const marke = el("span", "marke", istPhase ? String(s.nr) : s.buchstabe);
      const titel = el("span", "st-titel");
      titel.append(
        el("small", null, istPhase ? K.phasenWort + " " + s.nr : s.label || "Progress Check " + s.buchstabe),
        el("b", null, s.titel)
      );
      sum.append(marke, titel, el("span", "dauer", s.dauer || ""));
      det.append(sum);
      const body = el("div", "st-body");
      if (istPhase) {
        body.append(el("p", null, s.inhalt));
        if (s.dauerHinweis) body.append(el("p", "hinweis-klein", "* " + s.dauerHinweis));
        const th = el("p", "theorie-zeile");
        th.append(el("b", null, "Theorie: "), document.createTextNode(s.theorie.join(", ")));
        body.append(th);
        if (s.uebungen.length) {
          body.append(el("h4", null, "Flugübungen"));
          const ul = el("ul", "uebungs-links");
          s.uebungen.forEach((u) => {
            const liU = el("li");
            const a = el("a");
            a.href = uLink(u);
            a.append(el("span", "nr", u), el("span", null, K.uebungen[u].name));
            liU.append(a);
            ul.append(liU);
          });
          body.append(ul);
          if (s.hinweisUebungen) body.append(el("p", "hinweis-klein", s.hinweisUebungen));
        }
      } else {
        body.append(el("h4", null, "Der Fluglehrer prüft"));
        const ul = el("ul", "punkte");
        s.punkte.forEach((p) => ul.append(el("li", null, p)));
        body.append(ul);
        if (s.hinweis) body.append(el("p", "hinweis-klein", s.hinweis));
      }
      det.append(body);
      li.append(det);
      zl.append(li);
    });
    $("#ablauf-fussnote").textContent = K.ablaufFussnote || "";

    // Übungstabelle
    $("#spalte-phase").textContent = K.phasenWort;
    $("#spalte-klasse").textContent = K.klassenSpalte;
    const sel = leeren("#phasenfilter");
    sel.append(new Option("Alle " + (K.phasenWort === "Phase" ? "Phasen" : "Abschnitte"), ""));
    K.ablauf.filter((s) => s.typ === "phase" && s.uebungen.length).forEach((p) =>
      sel.append(new Option(K.phasenWort + " " + p.nr + " · " + p.titel, String(p.nr)))
    );
    $("#suche").value = "";
    tabelleZeichnen();
    $("#uebungen-fussnote").textContent = K.uebungenFussnote || "";

    // Theorie
    const tg = leeren("#theorie-gruppen");
    K.theorie.gruppen.forEach((g) => {
      const k = el("div", "karte");
      k.append(el("h3", null, g.titel));
      if (g.faecher) {
        const ul = el("ul", "stunden");
        g.faecher.forEach((f) => { const li = el("li"); li.append(el("span", null, f.fach), el("b", null, f.h + " h")); ul.append(li); });
        k.append(ul);
      } else {
        const ul = el("ul", "punkte");
        g.punkte.forEach((p) => ul.append(el("li", null, p)));
        k.append(ul);
      }
      tg.append(k);
    });
    $("#theorie-summe").textContent = K.theorie.summe;
    $("#theorie-phasen-titel").textContent = K.theorie.phasenTitel;
    const tp = leeren("#theorie-phasen");
    K.ablauf.filter((s) => s.typ === "phase").forEach((p) => {
      const tr = el("tr");
      tr.append(el("td", "nr", K.phasenWort + " " + p.nr), el("td", null, p.titel), el("td", null, p.theorie.join(", ")));
      tp.append(tr);
    });
    $("#theorie-fussnote").textContent = K.theorie.fussnote || "";

    // Voraussetzungen
    const vs = leeren("#voraussetzungen");
    K.voraussetzungen.forEach((v) => {
      const k = el("div", "karte");
      k.append(el("h3", null, v.titel));
      const ul = el("ul", "punkte");
      v.punkte.forEach((p) => ul.append(el("li", null, p)));
      k.append(ul);
      vs.append(k);
    });
    if (K.toleranzen) {
      const k = el("div", "karte");
      k.append(el("h3", null, "Toleranzen in der praktischen Prüfung"));
      const ul = el("ul", "stunden");
      K.toleranzen.forEach(([a, b]) => { const li = el("li"); li.append(el("span", null, a), el("b", null, b)); ul.append(li); });
      k.append(ul, el("p", "hinweis-klein", "Nach AMC1 FCL.235 – unter Berücksichtigung von Turbulenz, Flugeigenschaften und Leistung des Flugzeugs."));
      vs.append(k);
    }
    const bw = leeren("#bewertung");
    (K.bewertung || []).forEach((b) => {
      const li = el("li", "stufe-" + b.stufe.split(" ")[0].toLowerCase());
      li.append(el("b", null, b.stufe), el("span", null, b.text));
      bw.append(li);
    });

    // Fluglehrer-Übersicht
    const fg = leeren("#fi-grundsaetze");
    K.fiGrundsaetze.forEach((g, i) => {
      const d = document.createElement("details");
      if (i === 0) d.open = true;
      d.className = "karte fi-g";
      const su = document.createElement("summary");
      su.textContent = g.titel;
      const ul = el("ul", "punkte");
      g.punkte.forEach((p) => ul.append(el("li", null, p)));
      d.append(su, ul);
      fg.append(d);
    });
    const fl = leeren("#fi-lektionen");
    $("#fi-lektionen-block").hidden = !K.fiLektionen;
    $("#fi-lektionen-hinweis").textContent = K.fiLektionenHinweis || "";
    (K.fiLektionen || []).forEach((ph) => {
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
          if (K.fi[x]) { const a = el("a", null, x); a.href = fiLink(x); tdU.append(a); }
          else tdU.append(document.createTextNode(x));
        });
        tr.append(el("td", "nr", nr), el("td", null, titel), tdU, el("td", "zeit", zeit));
        tb.append(tr);
      });
      t.append(thead, tb);
      wrap.append(t);
      d.append(su, wrap);
      if (ph.check) d.append(el("p", "pc-hinweis", "→ anschließend " + ph.check));
      fl.append(d);
    });
    const fil = leeren("#fi-liste");
    K.reihenfolge.forEach((nr) => {
      if (!K.fi[nr]) return;
      const li = el("li");
      const a = el("a");
      a.href = fiLink(nr);
      a.append(el("span", "nr", nr), el("span", null, K.uebungen[nr].name));
      if (phaseVonUebung[nr]) a.append(el("small", null, phasenName(phaseVonUebung[nr])));
      li.append(a);
      fil.append(li);
    });
    $("#fi-quellen").textContent = K.fiQuellen;
  }

  function tabelleZeichnen() {
    const q = $("#suche").value.trim().toLowerCase();
    const ph = $("#phasenfilter").value;
    const tb = leeren("#uebungsliste");
    K.reihenfolge.forEach((nr) => {
      const u = K.uebungen[nr];
      if (ph && String(phaseVonUebung[nr]) !== ph) return;
      if (q && !(nr.toLowerCase().includes(q) || u.name.toLowerCase().includes(q))) return;
      const tr = el("tr");
      tr.append(el("td", "nr", nr), el("td", null, u.name), el("td", null, phasenName(phaseVonUebung[nr])), el("td", null, K.klassenText[u.klasse]));
      tr.className = "klickbar" + (u.klasse === "jede" || u.klasse === "solo" ? " jede" : "");
      tr.tabIndex = 0;
      tr.addEventListener("click", () => (location.hash = uLink(nr).slice(1)));
      tr.addEventListener("keydown", (e) => { if (e.key === "Enter") location.hash = uLink(nr).slice(1); });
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
  $("#phasenfilter").addEventListener("change", tabelleZeichnen);

  // ---- Detailansicht einer Übung (Schüler) ----
  function detailZeigen(nr) {
    const u = K.uebungen[nr], d = K.inhalte[nr], sec = leeren("#detail");
    if (!u || !d) return false;
    const zurueck = el("a", "zurueck", "← Zurück zu den Flugübungen");
    zurueck.href = link("uebungen");
    sec.append(zurueck);

    const kopf = el("div", "detail-kopf");
    kopf.append(el("span", "detail-nr", nr));
    const tw = el("div");
    tw.append(el("h2", null, u.name));
    const meta = [K.kurz];
    if (phaseVonUebung[nr]) meta.push(phasenName(phaseVonUebung[nr]));
    meta.push(K.klassenText[u.klasse]);
    if (u.ref) meta.push("EASA: " + u.ref);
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
    if (K.fi[nr]) {
      const fl = el("a", "fi-link", "Hinweise für Fluglehrer zu dieser Übung →");
      fl.href = fiLink(nr);
      sec.append(fl);
    }
    sec.append(vorZurueck(nr, uLink));
    return true;
  }

  // ---- Detailansicht einer Übung (Fluglehrer) ----
  function fiZeigen(nr) {
    const u = K.uebungen[nr], f = K.fi[nr], sec = leeren("#fidetail");
    if (!u || !f) return false;
    const z = el("a", "zurueck", "← Alle Fluglehrer-Hinweise");
    z.href = link("fluglehrer");
    sec.append(z);
    const kopf = el("div", "detail-kopf");
    kopf.append(el("span", "detail-nr fi", nr));
    const tw = el("div");
    tw.append(el("h2", null, u.name));
    const meta = ["Fluglehrer-Hinweise", K.kurz];
    if (phaseVonUebung[nr]) meta.push(phasenName(phaseVonUebung[nr]));
    if (f.dauer) meta.push(f.dauer);
    if (u.ref) meta.push("EASA: " + u.ref);
    tw.append(el("p", "detail-meta", meta.join(" · ")));
    kopf.append(tw);
    sec.append(kopf);
    const sl = el("a", "fi-link", "Schüler-Seite dieser Übung ansehen →");
    sl.href = uLink(nr);
    sec.append(sl);
    sec.append(liste("Lektionsaufbau", f.aufbau, "fi-aufbau"));
    const grid = el("div", "karten-2 abstand");
    grid.append(liste("Lehrtipps", f.tipps, "fi-tipps"), liste("Typische Fehler", f.fehler, "fi-fehler"));
    sec.append(grid);
    const grid2 = el("div", "karten-2 abstand");
    grid2.append(liste("Sicherheit / TEM", f.tem, "fi-tem"), liste("Weiter, wenn …", f.weiter, "erwartung"));
    sec.append(grid2, vorZurueck(nr, fiLink), el("p", "fussnote", K.fiQuellen));
    return true;
  }

  // ---- Navigation über die Adresse: #<kurs>/<bereich> oder #<kurs>/uebung/<nr> bzw. #<kurs>/fi/<nr> ----
  function bereichZeigen(id, tabId) {
    document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("aktiv", x.dataset.ziel === tabId));
    document.querySelectorAll(".bereich").forEach((b) => b.classList.toggle("aktiv", b.id === id));
    $("#eckdaten").hidden = ["detail", "fidetail", "fluglehrer"].includes(id);
  }

  function route() {
    let teile = decodeURIComponent(location.hash.slice(1)).split("/").filter(Boolean);
    // Alte Adressen ohne Kurs (z. B. #uebung/16) gehören zur PPL
    if (!KURSE[teile[0]]) teile = [KURS_STANDARD, ...teile];
    const neu = KURSE[teile[0]];
    if (neu !== K) { K = neu; kursZeichnen(); }
    const [, art, ...rest] = teile;
    const nr = rest.join("/");
    if (art === "uebung" && detailZeigen(nr)) {
      bereichZeigen("detail", "uebungen");
      window.scrollTo(0, 0);
    } else if (art === "fi" && fiZeigen(nr)) {
      bereichZeigen("fidetail", "fluglehrer");
      window.scrollTo(0, 0);
    } else if (BEREICHE.includes(art)) {
      bereichZeigen(art, art);
    } else {
      bereichZeigen("ablauf", "ablauf");
    }
  }

  document.querySelectorAll(".tab").forEach((t) => t.addEventListener("click", () => (location.hash = K.id + "/" + t.dataset.ziel)));
  window.addEventListener("hashchange", route);
  route();
})();
