# Catch It, Captain! – Webseite

Platzhalter für **[captain.multifredding.de](https://captain.multifredding.de)**, die Webseite zum
Kartenwurfspiel *Catch It, Captain!* von Frederik Konopka. Bald gibt es hier den Schnellstart als
Story, die Spielregel und die ganze Crew.

Die Seite ist statisch und wird über GitHub Pages veröffentlicht (Branch `main`, Ordner `/`,
eigene Domain in `CNAME`). Sie wird nicht hier bearbeitet: Alle Dateien außer dieser README
erzeugt der Generator des Spiels (`make_seite.py --platzhalter`) aus Vorlagen, die zusammen mit den
Kartengrafiken in einem privaten Repository liegen.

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
