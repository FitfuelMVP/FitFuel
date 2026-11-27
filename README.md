# FitFuel – moderne mehrseitige Website

## Seiten
- `index.html` – längere Landingpage mit Produktnutzen, Funktionsvorschau, Rezeptteaser, Pitch-Video-Platzhalter und CTAs
- `plan.html` – Fuel-Check mit 15 Sportarten, 12 Zielen und 4 Ernährungsweisen
- `rezepte.html` – 15 ausgewählte Beispielgerichte mit Filtern, Nährwerten und Zutaten
- `einkauf.html` – Einkaufszettel mit addierten Mengen gleicher Zutaten
- `timing.html` – Mahlzeiten-Timing rund ums Training
- `tarife.html` – konzeptionelle App-Tarife
- `ueber-uns.html` – Mission und Projektteam
- `faq.html` – häufige Fragen
- `kontakt.html` – Calendly-Platzhalter

## GitHub Pages
Alle Dateien in das Root-Verzeichnis eures Repositorys laden. In GitHub: Settings → Pages → Deploy from a branch → `main` → `/(root)` → Save.

## Calendly
In `kontakt.html` den Platzhalterbereich `.video-box` durch den von Calendly bereitgestellten Embed-Code ersetzen oder einen Link zur persönlichen Buchungsseite einfügen.

## Pitch-Video
In `index.html` den Platzhalterbereich `.video-box` durch den YouTube-Embed-Code ersetzen.

## Rezept- und Nährwertdaten
`recipes-data.js` enthält 15 Rezepte. Jede Rezeptportion ist mit konkreten Zutatenmengen hinterlegt. Die angezeigten Nährwerte sind Schätzwerte pro Portion und müssen vor einer Veröffentlichung mit verlässlichen Produktdaten bzw. einer Nährwertdatenbank validiert werden. Salz ist angegeben; Mikronährstoffe und Allergene sind nicht vollständig berechnet.

## Einkaufszettel
Die Einkaufsliste speichert die ausgewählten Rezepte lokal im Browser (`localStorage`). Zutaten mit identischem Namen und gleicher Einheit werden addiert. Es gibt keine Anmeldung, Cloud-Synchronisation oder Datenbank.

## Hinweise
- Die Tarife sind Konzeptpreise, kein aktives Abo.
- Die Seite ist ein MVP und ersetzt keine individuelle medizinische oder ernährungswissenschaftliche Beratung.
- Das Layout ist responsiv und für Desktop, Tablet und Smartphone ausgelegt.
