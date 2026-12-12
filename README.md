# DTO Learning Center

Web-App mit den Ausbildungsschritten des PPL(A)-Ausbildungsprogramms der TSC Aviation Services: 5 Phasen, 4 Progress Checks, Flugübungen, Theoriefächer, Voraussetzungen und Fristen.

Statische Seite ohne Build-Schritt – läuft direkt über GitHub Pages.

## Dateien

- `index.html` – Seitengerüst
- `data.js` – alle Inhalte (Phasen, Übungen, Theorie, Fristen). Hier werden Änderungen am Programm gepflegt.
- `inhalte.js` – Inhalte jeder Flugübung für Flugschüler
- `skizzen.js` – eigene Skizzen (SVG)
- `fluglehrer.js` – Hinweise für Fluglehrer je Übung (in Anlehnung an Veröffentlichungen von The Honourable Company of Air Pilots)
- `app.js` – Darstellung und Fortschritt (wird nur im Browser per localStorage gespeichert)
- `styles.css` – Gestaltung

## GitHub Pages aktivieren

Settings → Pages → Source: „Deploy from a branch“ → Branch `main`, Ordner `/ (root)` → Save.

Das Ausbildungshandbuch selbst liegt bewusst **nicht** in diesem Repository.
