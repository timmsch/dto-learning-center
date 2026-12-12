# Learning Center – TSC Aviation Services

Web-App mit den Ausbildungsgängen der DTO TSC Aviation Services – umschaltbar:

- **PPL(A)** – 5 Phasen, 4 Progress Checks, 25 Flugübungen, Theorie, Voraussetzungen, Fluglehrer-Hinweise
- **Nachtflugberechtigung (NFQ)** – 3 Abschnitte, 4 Flugübungen, Theorie, Voraussetzungen, Fluglehrer-Hinweise

Adressen: `#ppl/ablauf`, `#nfq/uebung/2`, `#nfq/fi/4` usw.

Statische Seite ohne Build-Schritt – läuft direkt über GitHub Pages.

## Dateien

- `index.html` – Seitengerüst
- `data.js` – Grunddaten PPL(A) (Phasen, Übungen, Theorie, Fristen)
- `inhalte.js` – Inhalte jeder Flugübung für Flugschüler
- `skizzen.js` – eigene Skizzen (SVG)
- `fluglehrer.js` – Hinweise für Fluglehrer je Übung (in Anlehnung an Veröffentlichungen von The Honourable Company of Air Pilots)
- `nfq.js` – kompletter Ausbildungsgang Nachtflug
- `kurse.js` – Register aller Ausbildungsgänge (neuer Ausbildungsgang = neue Datei + Eintrag hier)
- `app.js` – Darstellung und Navigation
- `styles.css` – Gestaltung

## GitHub Pages aktivieren

Settings → Pages → Source: „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → Save.

Das Ausbildungshandbuch selbst liegt bewusst **nicht** in diesem Repository.
