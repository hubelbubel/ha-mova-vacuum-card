# MOVA

Integration für MOVA-Saugroboter, die über das Add-on [MOVA Local](https://github.com/JustAnotherPU/mova-local-ha) lokal in Home Assistant laufen. Ziel: alles Wichtige der MOVA-App in Home Assistant – die Seitenleiste „MOVA“ als App (Steuerung, Pflege, Einstellungen, Statistik) und eine Dashboard-Karte in zwei Größen.

> [!TIP]
> **Ohne MOVA Local gäbe es diese Integration nicht.** Die ganze Arbeit, die MOVA-Roboter ohne Cloud und ohne App mit Home Assistant sprechen zu lassen – Protokoll, Entitäten, Kartenbild, Befehle für Räume, Zonen und Station –, steckt im Add-on [MOVA Local](https://github.com/JustAnotherPU/mova-local-ha) von [JustAnotherPU](https://github.com/JustAnotherPU). Diese Integration ist nur die Oberfläche darauf. Wenn sie dir gefällt, lass dort einen ⭐ da.

> [!WARNING]
> **Nutzung auf eigene Gefahr.** Privates, inoffizielles Projekt, nicht verbunden mit MOVA, Dreame oder dem Add-on MOVA Local. Für Probleme, Fehlfunktionen oder Schäden an Geräten, Anlagen, Gebäuden oder anderen Dingen, die durch die Nutzung entstehen, wird keine Haftung und keine Verantwortung übernommen. Es gilt die MIT-Lizenz ohne jede Gewährleistung (siehe `LICENSE`).

## Was es ist

Ein Eintrag für das Add-on MOVA Local. Die Roboter erkennt die Integration selbst über MQTT, auch solche, die später dazukommen. Sie legt keine Sauger-Entitäten an; die kommen vom Add-on. Die Integration

- bringt die Seitenleiste „MOVA“ mit (für alle Benutzer),
- lädt die Dashboard-Karte automatisch im Frontend (keine Ressource von Hand eintragen),
- speichert Favoriten und geplante Läufe und startet sie,
- sammelt ein Archiv der Reinigungen und Teilewechsel,
- verschickt auf Wunsch Benachrichtigungen,
- hängt ihre Entitäten an das Gerät des Roboters, das das Add-on anlegt.

## Voraussetzungen

| Was | Wert |
|---|---|
| Home Assistant | ab 2026.10, mit MQTT |
| Add-on MOVA Local | `discovery_set: all` |
| Mehrere Roboter | ab MOVA Local 0.3.13 in **einem** Add-on über `extra_robots`, jeder mit eigenem `device_name` (z. B. „MOVA E40 Ultra“, „MOVA E30 Ultra“) |
| Getestet | nur im Sandkasten mit simulierten Robotern (E40 Ultra, E30 Ultra) |

## Installation

1. HACS → Benutzerdefinierte Repositories → `https://github.com/hubelbubel/ha-mova-vacuum-card`, Typ „Integration“.
2. „MOVA“ installieren, Home Assistant neu starten.
3. Einstellungen → Geräte & Dienste → Integration hinzufügen → „MOVA“.
4. Die Einrichtung zeigt die gefundenen Roboter. Adresse der Add-on-API bestätigen, fertig.

| Feld | Bedeutung | Standard |
|---|---|---|
| Adresse der Add-on-API | Adresse des Add-ons aus Sicht von Home Assistant (Option `web_port` des Add-ons). Wird erst für Raumeinstellungen in einer späteren Version gebraucht. | `http://127.0.0.1:8099` |

Die Einrichtung bricht ab, wenn das Add-on unter der Adresse nicht antwortet oder kein Roboter gefunden wird. Es gibt nur einen Eintrag. Ändern über „Neu konfigurieren“ am Eintrag. Entfernen: Eintrag löschen, dann in HACS deinstallieren.

### Umstieg von „MOVA Vacuum Card“ (bis 0.6)

Die Integration hieß früher „MOVA Vacuum Card“ (`mova_vacuum_card`) und hatte einen Eintrag je Roboter. HACS installiert „MOVA“ als neue Integration in `custom_components/mova`; der alte Ordner bleibt liegen.

| Schritt | Was passiert |
|---|---|
| MOVA einrichten | Die Adresse kommt aus dem alten Eintrag. Favoriten, geplante Läufe und das Archiv werden je Roboter übernommen. |
| Reparatur „MOVA Vacuum Card entfernen“ | Erscheint unter Einstellungen → Reparaturen. „Absenden“ entfernt die alten Einträge und die alte Seitenleiste. Danach Home Assistant neu starten. |
| Dashboards | Karten mit `custom:mova-vacuum-card` laufen weiter; der alte Name ist ein zweiter Name für die neue Karte. |
| Automationen | Aktionen heißen jetzt `mova.starten` statt `mova_vacuum_card.starten` usw.; von Hand ändern. |
| Entitäten | Favoriten und nächster Lauf hängen jetzt am Robotergerät (`sensor.mova_e40_ultra_favoriten`). Die alten Entitäten am Gerät „Add-on-Verbindung …“ und der Sensor „Roboter verbunden“ fallen weg. |
| Alter Ordner | `custom_components/mova_vacuum_card` und den alten Eintrag in HACS nach dem Neustart löschen. |

## Seitenleiste „MOVA“

Erscheint nach der Einrichtung links in der Seitenleiste, für alle Benutzer. Oben die Roboter zum Umschalten, darunter vier Reiter. Auf breiten Bildschirmen (Tablet quer) stehen die Wohnungskarte und die Bedienung nebeneinander. Direkt verlinken: `/mova?sauger=vacuum.mova_e40_ultra&tab=pflege` (`steuerung`, `pflege`, `einstellungen`, `statistik`).

| Reiter | Inhalt |
|---|---|
| Steuerung | Status, Karte der Wohnung, Räume, Zonen, Punkt, Reinigungsart, Saugkraft, Wasser, Favoriten, Planen, Fortschritt. Dasselbe wie die große Karte. |
| Pflege | Station (Frischwasser, Schmutzwasser, Staubbeutel, Reinigungsmittel) mit Mopps waschen, trocknen und Absaugen; dazu alle Teile, die der Roboter meldet, fällige zuerst. Je Teil eine Zeichnung, wo es sitzt, Prozent, Reststunden, ob wechseln, reinigen oder nachfüllen, ein Hinweis und der Knopf zum Zurücksetzen mit Rückfrage. |
| Einstellungen | Alle Einstellungen des Roboters nach Themen (Reinigung, Teppich, Hindernisse, Station, Nicht stören, Akku, Roboter), mit einem Satz Erklärung. Was die Steuerung schon hat (Modus, Saugkraft, Max, Wasser, CleanGenius), fehlt hier. Unbekannte Einstellungen stehen unter „Weitere“. |
| Statistik | Summen, Durchschnitt, Diagramm und Liste der letzten 20 Reinigungen, darunter Stand des Archivs. Auswertungen nach Wochen, Räumen und Uhrzeit folgen. |

Die Zeichnungen sind eigene Skizzen, keine Bilder des Herstellers; sie zeigen die Lage eines Teils, nicht genau dein Modell.

| Angabe | Woher |
|---|---|
| Fällig etwa am | Reststunden ÷ Minuten Reinigung pro Tag. Gemittelt über die Reinigungen der letzten 30 Tage (Archiv und Verlauf des Add-ons); erst ab Reinigungen an mindestens 3 Tagen. Bei 5 % oder weniger: „Fällig“. |
| Zuletzt gewechselt am | Die Integration merkt sich, wenn ein Teil um mindestens 20 Prozentpunkte auf 90 % oder mehr springt (Zurücksetzen in der Seitenleiste oder der App). Vorher steht hier nichts. |
| Bald fällig | 20 % oder weniger |

### Archiv

| Was | Wert |
|---|---|
| Läufe | jede Reinigung aus dem Verlauf des Add-ons, mit Start, Dauer, Fläche, Art, abgebrochen, nicht erreichten Räumen und den gereinigten Räumen |
| Höchstens | 5000 Läufe je Roboter, danach fallen die ältesten weg |
| Teilewechsel | die letzten 20 je Teil |
| Gespeichert | in Home Assistant (`.storage/mova.<roboter>.archiv`), gelöscht mit dem Eintrag |

Beim ersten Start übernimmt die Integration die 20 Reinigungen, die das Add-on gerade kennt; ältere gibt es nur in den Summen.

## Karte

Im Dashboard „Karte hinzufügen“ → „MOVA“, Sauger und Ansicht wählen. Je Roboter eine Karte.

| Ansicht | Inhalt | Breite im Raster |
|---|---|---|
| `voll` (Standard) | Status, Karte der Wohnung, Räume, Zonen, Punkt, Reinigungsart, Favoriten, Planen, Fortschritt | 12 Spalten |
| `kompakt` | Status, Störung, Fortschritt, Favoriten, Start/Pause/Stopp/Zur Station, geplante Läufe | 6 Spalten |

Oben rechts führen Symbole in die Seitenleiste: der Schraubenschlüssel zu „Pflege“ (mit Punkt, wenn etwas fällig ist), bei `voll` das Diagramm zu „Statistik“, bei `kompakt` der Pfeil zu „Steuerung“.

```yaml
type: custom:mova-card
entity: vacuum.mova_e40_ultra
ansicht: kompakt     # optional, Standard voll
name: Erdgeschoss    # optional
```

Die Karte findet die übrigen Entitäten selbst: Das Add-on benennt sie `<domain>.<P>_<suffix>`, wobei `<P>` der Objekt-Teil des Saugers ist (`vacuum.mova_e40_ultra` → `sensor.mova_e40_ultra_battery_level`). Umbenannte Entitäten findet sie über das Gerät.

### Stand

| Funktion | Stand |
|---|---|
| Status, Akku, Fehlermeldung mit „Bestätigen“ | vorhanden |
| Karte mit Räumen, Roboter und Station, in eigenen Farben (hell und dunkel) | vorhanden |
| Räume auf der Karte oder als Chips wählen, Durchgänge ×1 bis ×3 (ein Wert für alle Räume) | vorhanden |
| Reinigungsart, CleanGenius, Saugkraft (mit Max), Wasser | vorhanden |
| Alles reinigen / Räume reinigen, Pause, Fortsetzen, Stopp, Zur Station, Finden | vorhanden |
| Fortschritt mit Fläche, Zeit, aktuellem Raum, „Bereich überspringen“ | vorhanden |
| Zonen aufziehen (bis zu 10, verschieben, Größe ändern), Punkt reinigen oder anfahren | vorhanden |
| Favoriten: Auswahl mit Einstellungen speichern, starten, planen | vorhanden (Beta) |
| Planen: einmaliger Lauf zu Datum und Uhrzeit, Liste der geplanten Läufe | vorhanden (Beta) |
| Benachrichtigungen (Integration → Konfigurieren) | vorhanden (Beta) |
| Seitenleiste mit Steuerung, Pflege, Einstellungen, Statistik | vorhanden (Beta) |
| Statistik nach Wochen, Räumen und Uhrzeit | geplant |
| Raumeinstellungen und Reihenfolge | geplant |

Der vollständige Plan steht in `PLAN.md`.

### Favoriten und Planen

Favoriten und geplante Läufe speichert die Integration in Home Assistant, nicht der Roboter; sie sind deshalb nicht in der MOVA-App zu sehen. Ausgeführt wird zum Startzeitpunkt in Home Assistant: erst die gespeicherten Einstellungen setzen (CleanGenius, Modus, Max, Saugkraft, Wasser), eine Sekunde warten, dann starten. Geplante Läufe bleiben über einen Neustart von Home Assistant erhalten.

| Grenze | Wert |
|---|---|
| Favoriten je Roboter | 20 |
| Geplante Läufe je Roboter | 20 |
| Länge eines Namens | 40 Zeichen |
| Ein Lauf, den Home Assistant verpasst hat (etwa Neustart), startet noch bis | 15 Minuten später |
| Ist der Sauger zur Startzeit nicht verfügbar (etwa direkt nach einem Neustart), wartet der Lauf auf ihn bis | 10 Minuten, dann entfällt er mit Meldung |
| Kein Start, wenn der Sauger ist | `cleaning`, `paused` |

## Benachrichtigungen

Einstellungen → Geräte & Dienste → MOVA → Zahnrad. Gilt für alle Roboter. „Senden an“: ein oder mehrere `notify.*`-Dienste, etwa `notify.mobile_app_<handy>` der Companion-App. Leer heißt: keine Meldungen.

| Ereignis | Wann | Beispiel |
|---|---|---|
| Reinigung fertig oder abgebrochen | neuer Eintrag im Reinigungsverlauf | „MOVA E40 Ultra: Reinigung fertig – 42 m² in 38 min.“ |
| Fehler | `binary_sensor.<P>_problem` wird an mit Typ Fehler oder Warnung | „Festgefahren“ |
| Wartung fällig | ein Verschleißteil fällt von über 5 % auf 5 % oder weniger | „Filter: noch 5 %.“ |
| Station | Frischwasser fast leer oder fehlt, Schmutzwasser voll, Reinigungsmittel fast leer, Staubbeutel fehlt oder prüfen | „Frischwasser fast leer“ |
| Geplanter Lauf | gestartet, übersprungen oder verpasst | „Küche, Bad: Der Roboter war beschäftigt …“ |
| Roboter nicht erreichbar (aus) | Sauger 10 Minuten nicht verfügbar | |

Jede Meldung kommt einmal beim Übergang und erst wieder, wenn der Zustand zwischendurch behoben war. In der Companion-App ersetzt eine neue Meldung zum gleichen Thema die alte.

## Aktionen

Alle mit `sauger: vacuum.…`. Ein Auftrag besteht aus `ziel` (`alles`, `raeume`, `zonen`, `punkt`), `raeume`, `zonen` (`[[x0, y0, x1, y1]]` in mm), `punkt` (`[x, y]`), `wiederholungen` (1–3) und `einstellungen` (ohne: wie gerade am Roboter).

| Aktion | Zweck |
|---|---|
| `mova.starten` | Favorit (`favorit`) oder Auftrag sofort starten |
| `mova.planen` | einmal zu `zeitpunkt` starten; gibt die ID des Plans zurück |
| `mova.plan_loeschen` | geplanten Lauf löschen (`plan`) |
| `mova.favorit_speichern` | Auftrag unter `name` speichern; gleicher Name ersetzt |
| `mova.favorit_loeschen` | Favorit löschen (`favorit`) |

```yaml
action: mova.starten
data:
  sauger: vacuum.mova_e40_ultra
  ziel: raeume
  raeume: [3]
  wiederholungen: 2
  einstellungen:
    cleaning_mode: sweeping
    suction_level: strong
```

## Entitäten der Integration

Je Roboter, am Gerät des Roboters (das das Add-on anlegt):

| Entität | Bedeutung |
|---|---|
| `sensor.<P>_favoriten` | Zahl der Favoriten; die Liste steht im Attribut `favoriten`. |
| `sensor.<P>_nachster_geplanter_lauf` | Zeit des nächsten geplanten Laufs; alle im Attribut `plaene`. |

## Bekannte Grenzen

- Die Statistik zeigt die letzten 20 Reinigungen, die das Add-on speichert; ältere nur in den Summen. Das Archiv sammelt erst ab dem Einrichten.
- Nicht stören: Die Seitenleiste zeigt den ersten Zeitraum (Entitäten des Add-ons). Weitere Zeiträume aus der MOVA-App bleiben unverändert und sind hier nicht zu sehen.

- Mit mehreren Robotern in einem Add-on (`extra_robots`) spricht die Add-on-API nur für den ersten Roboter. Karte und Seitenleiste sind davon nicht betroffen; sie arbeiten über die Entitäten.
- Sind raumweise Einstellungen an (Customized Cleaning), sperrt das Add-on Modus, Saugkraft und Wasser für die ganze Wohnung; die Karte zeigt dann einen Hinweis.

- Die Knöpfe zum Zurücksetzen der Verschleißteile legt das Add-on deaktiviert an. Die Seitenleiste zeigt „Zurücksetzen“ erst, wenn sie am Gerät unter „Entitäten“ aktiviert sind. Der Knopf für den Entkalker ist immer aktiv.
- Eine Zone muss auf jeder Seite länger als 10 cm sein; die Karte vergrößert kleinere Zonen.

- Mit dem Add-on kann ein Auftrag für mehrere Räume nur eine gemeinsame Zahl an Durchgängen haben.
- Bei eingeschaltetem CleanGenius sind Modus, Saugkraft und Wasser gesperrt (Vorgabe des Add-ons).
- Das Kartenbild des Add-ons zeigt nur Räume, Wände und Boden; keine Fahrspur, keine Sperrzonen.

## Fehlersuche

| Meldung | Ursache |
|---|---|
| „Das Add-on antwortet unter dieser Adresse nicht.“ | Add-on läuft nicht, falscher Port (`web_port`), oder die Adresse ist aus Sicht von Home Assistant nicht erreichbar. |
| „Kein Roboter von MOVA Local gefunden.“ | MQTT ist nicht eingerichtet, oder das Add-on hat die Roboter noch nicht gemeldet. |
| Seitenleiste: kein Roboter | Die Roboter sind beim Start von Home Assistant noch nicht da; sie erscheinen von selbst, sobald das Add-on sie meldet. |
| Karte: „Entität … nicht gefunden“ | Falscher Sauger in der Kartenkonfiguration. |
| Karte: „Wichtige Entitäten fehlen“ | Add-on läuft mit `discovery_set: extras` statt `all`. |
| Karte: „Noch keine Karte“ | Der Roboter hat seine gespeicherte Karte noch nicht hochgeladen. |

Diagnose: Einstellungen → Geräte & Dienste → MOVA → ⋮ → Diagnose herunterladen.

## Dank

- [JustAnotherPU/mova-local-ha](https://github.com/JustAnotherPU/mova-local-ha) – das Add-on MOVA Local, ohne das diese Integration nichts zu steuern hätte. Entitätsnamen, Befehle und Grenzen folgen seiner Dokumentation (`docs/ENTITIES.md`, `mova_local/tasks.py`, `station.py`).
- [Tasshack/dreame-vacuum](https://github.com/Tasshack/dreame-vacuum) – auf dessen Tabellen das Add-on aufbaut (siehe dort `THIRD_PARTY_NOTICES.md`).

## Entwicklung

```bash
bash dev/setup.sh && source .venv/bin/activate   # macht der Sitzungsstart von selbst
pytest tests -q
ruff check custom_components tests dev && ruff format --check custom_components tests && mypy
(cd frontend && npm run check && npm test && npm run build)
python dev/build_translations.py
python dev/brand.py
python dev/ha_sandbox.py /tmp/ha-shots   # echtes HA mit Simulator, Screenshots (--nur <name>, --offen)
python dev/screenshot.py /tmp/shots      # Vorschau der Seitenleiste ohne HA (dev/vorschau/)
python dev/simulator.py                  # nur der Simulator (MQTT-Broker + zwei Roboter)
```

## Stand

Version 0.7.0b1 (Beta).
