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

## Veröffentlichung bei STRATO (tsc-aviation.de/learning)

Bei jedem Push auf `main` lädt die GitHub Action `.github/workflows/strato.yml` die Seitendateien per SFTP auf den STRATO-Webspace. Auf dem Server wird nichts gelöscht.

Einmalig einrichten unter Settings → Secrets and variables → Actions:

| Secret | Inhalt |
| --- | --- |
| `STRATO_SFTP_HOST` | Servername aus dem STRATO-Kundenlogin (»Datenbanken und Webspace« → »SFTP & SSH«) |
| `STRATO_SFTP_USER` | SFTP-Benutzername |
| `STRATO_SFTP_PASSWORD` | Passwort des SFTP-Zugangs |
| `STRATO_ZIELORDNER` | Unterordner `learning` im Ordner der Domain tsc-aviation.de, relativ zum Startverzeichnis (z. B. `learning` oder `tsc-aviation/learning`) |
| `STRATO_KNOWN_HOSTS` | empfohlen: Host-Key des Servers (`ssh-keyscan <host>`) |

Erster Start: Actions → „Auf STRATO veröffentlichen“ → Run workflow (Probelauf ist vorausgewählt).
