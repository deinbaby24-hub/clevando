# Clevando

Statische Website ohne Build-Schritt. Läuft direkt auf Netlify.

## Vor dem Start

Die CHECK24-Partner-ID 277016 ist in `assets/config.js` eingetragen.

1. **Impressum und Datenschutz:** Alle gelb markierten Stellen in `impressum.html` und `datenschutz.html` ersetzen und die Texte rechtlich prüfen lassen.

## Auf GitHub laden

1. Auf github.com ein neues Repository anlegen.
2. „Add file“, dann „Upload files“ wählen.
3. Den **Inhalt** dieses Ordners hochladen, mit den Ordnern `assets` und `netlify`. `index.html` muss ganz oben im Repository liegen.
4. „Commit changes“ drücken.

## Mit Netlify verbinden

1. Auf app.netlify.com ein neues Projekt aus einem bestehenden Repository anlegen.
2. GitHub wählen und das Repository freigeben.
3. Build command leer lassen, Publish directory ist `.` (steht schon in `netlify.toml`).
4. Veröffentlichen. Jede spätere Änderung auf GitHub geht automatisch online.

## Dateien

| Datei | Zweck |
| --- | --- |
| `index.html` | Startseite mit Kategorien und CHECK24-Vergleich |
| `reiseziele.html`, `familie.html`, `hacks.html`, `spartipps.html`, `rechte.html`, `packliste.html` | Die sechs Themenseiten |
| `all-inclusive.html`, `fliegen-mit-baby.html` | Ausführliche Ratgeber |
| `assets/config.js` | CHECK24-Partner-ID und Ansicht der Maske |
| `assets/app.js` | Einwilligung und Laden von CHECK24 |
| `assets/ferien.js` | Ferien-Countdown, „Jetzt“-Markierung, Teilen-Link |
| `assets/reiter.js` | Menü mit den Reitern, Filter der Hacks |
| `assets/style.css` | Gestaltung |
| `assets/logo.svg`, `logo-hell.svg`, `icon.svg` | Logo für hellen und dunklen Grund, Symbol im Browser-Tab |
| `assets/banner.jpg`, `wasser.jpg` | Bild im oberen Banner und Hintergrund |
| `assets/ziel-*.jpg`, `quer-*.jpg`, `kat-*.jpg`, `kopf-*.jpg` | Fotos der Reiseziele, Kategorien und Seitenköpfe (Nachweis im Impressum) |
| `packliste-familienurlaub.pdf` | Packliste zum Herunterladen |
| `netlify/edge-functions/bundesland.js` | Schätzt das Bundesland für den Countdown (läuft nur bei Netlify über GitHub) |
| `netlify.toml` | Netlify-Einstellungen |

Zeigt CHECK24 dir im Partnerbereich einen anderen Einbindungscode, passe Adresse und `data-`Angaben am Ende von `assets/app.js` an.

## Einmal im Jahr aktualisieren

Ferientermine stehen in `reiseziele.html` und in der oberen Leiste jeder Seite. Reiseziele und „Stand“ stehen in `reiseziele.html`, `familie.html` und `rechte.html`. Neue Ferientermine gibt es bei der Kultusministerkonferenz (kmk.org).
