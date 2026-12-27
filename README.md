# Gina Brew

Web-App für die **Goat Story Gina Smart**, weil die offizielle App nicht mehr im Play Store ist.

**App öffnen: https://heavykick.github.io/gina/** · [English below](#english)

<img src="screenshot.png" width="280" alt="Gina Brew während einer Brühung im Demo-Modus">

## Funktionen

- Live-Gewicht, Tara und Akkustand über Bluetooth
- Wasserziel aus Kaffeemenge und Verhältnis (Standard 1:16)
- Timer startet beim Aufgießen von selbst, dazu Zielzeit, Flussrate und Gewichtskurve
- Kalibrierung mit einem bekannten Gewicht
- Verlauf der letzten Brühungen
- Als App installierbar, läuft danach auch offline
- Demo-Modus ohne Waage

## Voraussetzungen

- Goat Story Gina **Smart** (die Basic hat keine Waage)
- Ein Browser mit Web Bluetooth. Benutzt wird die App mit Chrome auf Android. In Samsung Internet ließ sich keine Verbindung herstellen, Safari auf dem iPhone unterstützt Web Bluetooth nicht.

## Benutzung

1. Die offizielle App schließen, die Gina erlaubt nur eine Verbindung gleichzeitig.
2. Seite in Chrome öffnen, **Mit Gina verbinden** tippen und die Gina auswählen.
3. Leere Gina mit Filter aufstellen, **Tara**.
4. Kaffee einfüllen, **Kaffee übernehmen**. Die App zeigt das Wasserziel.
5. Aufgießen, die Uhr startet von selbst. Wenn alles durchgelaufen ist: **Fertig**.

Verhältnis, Zielzeit und Kalibrierung stehen unter „Rezept und Kalibrierung“, die Installation unter „Als App installieren“.

## Gut zu wissen

- Die App schreibt keine Werte auf die Gina. Auch die Kalibrierung bleibt im Browser.
- Es gibt kein Konto und keinen eigenen Server. Einstellungen und Verlauf liegen nur im Browser des Geräts.
- Direkt nach dem Verbinden meldet die Gina immer 100 % Akku. Darum steht dort bis zu einer Minute „Akku …“.
- Zeigt die Waage falsche Werte, hilft die Kalibrierung.

## Technik

Statische Dateien ohne Build und ohne Abhängigkeiten. Die ganze App steckt in `index.html`, `sw.js` sorgt für den Offline-Betrieb. Zum Entwickeln reicht `python3 -m http.server` und http://localhost:8000.

Die Gina sendet etwa 10-mal pro Sekunde ihr Rohgewicht. Tara, Verhältnis und Timer rechnet die App selbst.

## Dank

Das Bluetooth-Protokoll hat [zrrbite/gina](https://github.com/zrrbite/gina) entschlüsselt und dokumentiert, mit Vorarbeit von [djgrant/coffee-app](https://github.com/djgrant/coffee-app).

Inoffizielles Hobbyprojekt, ohne Verbindung zu Goat Story. Benutzung auf eigene Gefahr.

---

## English

Unofficial web app for the **Goat Story Gina Smart** coffee maker, made because the official app is no longer on the Play Store. The interface is in German.

**Open the app: https://heavykick.github.io/gina/**

It shows live weight, water target, brew timer, target time, flow rate and a weight curve. It can be installed as an app and then works offline. You need a browser with Web Bluetooth; it is used with Chrome on Android. Safari on iPhone does not support Web Bluetooth.

1. Close the official app. The Gina accepts one connection at a time.
2. Tap **Mit Gina verbinden** (connect) and pick your Gina.
3. Put the empty Gina with its filter in place and tap **Tara** (tare).
4. Add coffee and tap **Kaffee übernehmen** (use this dose).
5. Pour. The timer starts by itself. Tap **Fertig** (done) when it has drained.

**Demo** runs without a scale. The app writes no values to the Gina, and settings and history stay in your browser.

Protocol documentation: [zrrbite/gina](https://github.com/zrrbite/gina). Not affiliated with Goat Story.
