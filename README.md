# Barkeeper Event-Kalkulation

Eine produktionsnahe Vanilla-JavaScript-Webanwendung zur Kalkulation von Barkeeper-Events mit Rezeptkosten, Personal, Equipment, Nebenkosten, Pufferberechnung, Internationalisierung, lokaler Speicherung sowie Excel- und PDF-Export.

## Funktionen

- Eventdaten: Gästezahl, Eventdauer, Cocktails pro Gast und Puffer für Bruch/Schwund
- Personal: Barkeeper-Honorar pro Stunde oder pauschal sowie zusätzliches Personal
- Rezepte: Cocktailanteile, Zutatenmengen pro Drink, Gebindegrößen und Einkaufspreise
- Rezept-Slider: geplante Cocktailanzahl pro Sorte einstellen; der Prozentanteil wird automatisch berechnet
- Automatischer Wareneinsatz pro Cocktail und für die geplante Gesamtmenge
- Equipment: Gläser, Barequipment, mobile Bar, Kühlung und Beleuchtung
- Neben- und Logistikkosten: Aufbau/Abbau, Transport, Wartezeiten, Verbrauchsmaterial und Dekoration
- Live-Kostenübersicht mit Gesamtbudget
- Preiskalkulation pro Cocktail: kostendeckender Mindestpreis, Angebotspreis mit Gewinnaufschlag und erwarteter Gewinn
- Probabilistische Eisplanung pro Rezept mit Eissorte (`Cubes`, `Crushed`, `Beides`) und Sicherheitsmenge
- Eingabevalidierung mit klaren Fehlermeldungen
- Internationalisierung mit deutscher und englischer Oberfläche inklusive Validierung, Excel-Export und PDF-Zusammenfassung
- Speichern und Laden mehrerer Kalkulationen im Browser über `localStorage`
- Excel-Export über SheetJS mit getrennten Arbeitsblättern für Übersicht, Eventdaten, Personal, Rezepte, Equipment und Nebenkosten
- PDF-Export als gestaltete Kalkulationszusammenfassung mit Budget, Preiskalkulation, Cocktailmix, Personal, Equipment, Nebenkosten, Einkaufsliste und Eisplanung

## Verwendung

Die Anwendung ist statisch und benötigt keinen Build-Prozess.

```bash
python3 -m http.server 8000
```

Danach im Browser öffnen:

```text
http://localhost:8000
```

Alternativ kann `index.html` direkt geöffnet werden. SheetJS ist lokal unter `vendor/xlsx.full.min.js` eingebunden, damit der Excel-Export nicht von einem CDN-Abruf zur Laufzeit abhängt.

## Internationalisierung

Die App unterstützt Deutsch und Englisch. Die Sprache kann oben rechts im Header umgestellt werden und wird im Browser gespeichert.

Die Übersetzungen decken ab:

- statische Oberfläche, Formularlabels, Platzhalter und ARIA-Labels
- dynamisch erzeugte Rezept-, Zutaten-, Personal-, Equipment- und Nebenkostenzeilen
- Validierungs- und Statusmeldungen
- Zahlen-, Währungs- und Datumsformatierung je Sprache
- Excel-Arbeitsblätter, Spaltenüberschriften und Zusammenfassungszeilen
- PDF-Zusammenfassung inklusive Tabellen, Kennzahlen und Metadaten

## Kalkulationslogik

Die geplante Cocktailmenge ergibt sich aus:

```text
Gästezahl * Cocktails pro Gast
```

Jedes Rezept besitzt einen Anteil am Cocktailmix in Prozent. Bei 100 Gästen, 3 Cocktails pro Gast und 50 % Rezeptanteil werden für dieses Rezept 150 Drinks kalkuliert.

In jeder Rezeptkarte gibt es zusätzlich einen Slider für die geplante Drink-Anzahl dieser Sorte. Wenn der Slider bewegt wird, rechnet die App den Wert automatisch in den passenden Prozentanteil um. Die Slider sind gegenseitig begrenzt: Ein Rezept kann nur bis zur freien Restmenge erhöht werden, sodass über die Slider nie mehr als 100 % der geplanten Cocktailmenge verteilt werden.

Zutatenkosten werden aus Menge pro Drink, Einkaufspreis und Gebindegröße berechnet. Die App unterstützt kompatible Einheiten:

- Volumen: `ml`, `cl`, `l`
- Masse: `g`, `kg`
- Stück: `Stk`

Die Einheiten von Menge pro Drink und Gebinde müssen zueinander passen, sonst meldet die Validierung einen Fehler.

## Preiskalkulation pro Cocktail

Die App berechnet zusätzlich, für welchen Preis ein Cocktail angeboten werden muss:

```text
Kostendeckender Preis pro Cocktail = Gesamtbudget / geplante Cocktails
```

Für Gewinn kann ein Gewinnaufschlag in Prozent angegeben werden:

```text
Angebotspreis mit Gewinn = kostendeckender Preis * (1 + Gewinnaufschlag / 100)
```

Der erwartete Gewinn wird aus dem Angebotspreis, der geplanten Cocktailmenge und dem Gesamtbudget berechnet.

## Eisplanung

Eis wird zentral aus der geplanten Cocktailmenge berechnet. Pro Rezept kann ausgewählt werden, ob `Cubes`, `Crushed`, `Beides` oder kein Eis benötigt wird.

Die App nutzt Planungsprofile mit Durchschnittsverbrauch und Streuung pro Drink. Aus der Anzahl der geplanten Drinks pro Rezept wird eine erwartete Menge und eine Sicherheitsmenge berechnet. Das Sicherheitsniveau kann auf 50 %, 80 %, 90 % oder 95 % gestellt werden.

Die hinterlegten Standardprofile sind:

- `Cubes`: durchschnittlich 0,18 kg pro Drink
- `Crushed`: durchschnittlich 0,22 kg pro Drink
- `Beides`: durchschnittlich 0,10 kg Cubes und 0,10 kg Crushed pro Drink

Die Eiskosten werden über die kg-Preise für Cubes und Crushed Ice berechnet und in den Wareneinsatz übernommen. Zutaten mit dem Namen `Eis`, `Ice`, `Eiswürfel` oder `Crushed Ice` werden nicht zusätzlich als normale Zutat kalkuliert, damit Eis nicht doppelt in die Kosten eingeht.

## Excel-Export

Der Export enthält alle Eingaben und berechneten Werte:

- `Übersicht`: Gesamtwareneinsatz, Personal, Equipment, Nebenkosten, Puffer, Gesamtbudget
- `Eventdaten`: Gästezahl, Dauer, Cocktailmenge, Preiskalkulation und Notizen
- `Personal`: Barkeeper-Honorar und zusätzliche Rollen
- `Rezepte`: alle Zutaten, Gebinde, Kosten pro Drink und Gesamtkosten
- `Einkaufsliste`: aggregierte Gesamtmengen aller Zutaten, benötigte Gebinde, Verbrauchskosten und aufgerundete Einkaufskosten
- `Eisplanung`: erwartete Eisbedarfe, Sicherheitsmengen und Eiskosten nach Sorte und Cocktail
- `Equipment`: Gläser, Barequipment und optionale Mietposten
- `Nebenkosten`: Logistik und sonstige Kosten

Vor dem Export prüft die App die Eingaben. Bei Validierungsfehlern wird kein Export erzeugt.

## PDF-Export

Mit **PDF exportieren** erstellt die App eine kompakte, druckoptimierte Zusammenfassung der aktuellen Kalkulation. Der Browser öffnet dafür den Druckdialog, über den die Zusammenfassung als PDF gespeichert werden kann.

Die PDF-Zusammenfassung enthält:

- Gesamtbudget, kostendeckenden Preis pro Cocktail, Angebotspreis mit Gewinn und erwarteten Gewinn
- Eventdaten, Puffer, Gewinnaufschlag und Eis-Sicherheitsniveau
- Kostenstruktur mit Wareneinsatz, Personal, Equipment/Miete, Nebenkosten und Puffer
- Cocktailmix mit geplanten Drinks, Eisprofil und Rezeptkosten
- Personal-, Equipment- und Nebenkostenübersicht
- kompakte Einkaufsliste inklusive Eisbedarf und aufgerundeter Einkaufsmengen

## Lokale Speicherung

Mit **Speichern** wird die aktuelle Kalkulation unter ihrem Kalkulationsnamen in `localStorage` abgelegt. Gespeicherte Kalkulationen können über die Auswahl in der linken Seitenleiste geladen oder gelöscht werden.

Zusätzlich wird der aktuelle Entwurf automatisch lokal gespeichert, damit Eingaben beim Neuladen der Seite erhalten bleiben.

## Dateien

- `index.html`: Struktur und Einbindung von CSS, JavaScript und SheetJS
- `styles.css`: responsives Layout und UI-Styling
- `app.js`: State-Management, Internationalisierung, Berechnung, Validierung, Speicherung sowie Excel- und PDF-Export
- `vendor/xlsx.full.min.js`: SheetJS Community Edition für den Excel-Export
- `.gitignore`: typische Ignorierregeln für HTML/JavaScript-Projekte
