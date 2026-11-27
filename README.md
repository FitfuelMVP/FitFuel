# FitFuel – GitHub Pages MVP (mehrseitig)

## Dateien
- `index.html` – Startseite
- `plan.html` – Fuel-Check (15 Sportarten, 12 Ziele, 8 Ernährungsweisen)
- `rezepte.html` – Rezeptbibliothek mit 51 Gerichten, Filtern und Nährwerten
- `timing.html` – Essen vor, während und nach dem Training
- `einkauf.html` – Einkaufszettel mit Zutaten-Zusammenfassung
- `tarife.html` – beispielhafte Tarifmodelle
- `kontakt.html` – Calendly-Platzhalter und Pitch/Projektinformationen
- `style.css`, `app.js`, `recipes-data.js`

## GitHub Pages
Alle Dateien in das Hauptverzeichnis (root) eures Repositorys hochladen. In Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save wählen.

## Calendly-Link ergänzen
In `kontakt.html` den Platzhalter durch einen Calendly-Embed ersetzen. Calendly stellt unter Share/Einbetten den HTML-Code bereit. Alternativ kann ein Link auf eure persönliche Buchungsseite eingefügt werden.

## Pitch-Video
In `index.html` den Block `.video-placeholder` durch den YouTube-Embed-Code ersetzen (Teilen → Einbetten).

## Hinweise
- Der Einkaufszettel wird lokal im Browser via `localStorage` gespeichert. Keine Anmeldung oder Datenbank.
- Nährwerte sind Schätzwerte pro Portion und können je nach Marke, Menge und Zubereitung abweichen.
- Allergene und Zertifizierungen müssen vor Veröffentlichung geprüft werden.
- Tarife sind reine Konzeptpreise; es gibt keine Zahlungsfunktion.
- Fuel-Check ist eine Demonstration, kein medizinischer oder individuell berechneter Ernährungsplan.
