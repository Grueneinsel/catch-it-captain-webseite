# Catch It, Captain! – Webseite

Platzhalter für **[captain.multifredding.de](https://captain.multifredding.de)**, die Webseite zum
Kartenwurfspiel *Catch It, Captain!* von Frederik Konopka. Bald gibt es hier mehr.

Die Seite ist statisch. Jeder Push auf `main` wird per GitHub Actions auf GitHub Pages
veröffentlicht (`.github/workflows/deploy.yml`, eigene Domain in `CNAME`). Sie wird nicht hier bearbeitet: Alle Dateien außer dieser README
werden erzeugt.

| Datei | Inhalt |
|---|---|
| `index.html` | Startseite: Schriftzug, „Kommt bald“, Crew |
| `impressum.html` | Impressum und Datenschutz |
| `404.html` | Seite für Adressen, die es nicht gibt |
| `stil.css`, `himmel.js` | Gestaltung und der live gezeichnete Sternenhimmel |
| `schrift/` | die Pixelschrift des Spiels als Webschrift |
| `bilder/`, `favicon.png`, `apple-touch-icon.png`, `vorschau.png` | Pixelbilder in Motivpixeln, Favicon, Vorschaubild für geteilte Links |

Ansehen ohne Server: `index.html` im Browser öffnen. Mit Server (dann geht auch die 404-Seite):
`python3 -m http.server`.

© 2026 Multifredding. Alle Rechte vorbehalten. Spiel, Texte, Grafiken und Schrift dürfen ohne
Zustimmung nicht weiterverwendet werden. Kontakt: siehe [Impressum](https://captain.multifredding.de/impressum.html).
