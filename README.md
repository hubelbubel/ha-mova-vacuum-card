# MOVA Vacuum Card

Dashboard-Karte für MOVA-Saugroboter, die über das Add-on [MOVA Local](https://github.com/JustAnotherPU/mova-local-ha) lokal in Home Assistant laufen. Ziel: alles Wichtige der MOVA-App in einer Karte – Karte der Wohnung, Reinigungsart, Räume und Zonen, Station, Wartung und Statistik.

> [!TIP]
> **Ohne MOVA Local gäbe es diese Karte nicht.** Die ganze Arbeit, die MOVA-Roboter ohne Cloud und ohne App mit Home Assistant sprechen zu lassen – Protokoll, Entitäten, Kartenbild, Befehle für Räume, Zonen und Station –, steckt im Add-on [MOVA Local](https://github.com/JustAnotherPU/mova-local-ha) von [JustAnotherPU](https://github.com/JustAnotherPU). Diese Karte ist nur die Oberfläche darauf. Wenn dir die Karte gefällt, lass dort einen ⭐ da.

> [!WARNING]
> **Nutzung auf eigene Gefahr.** Privates, inoffizielles Projekt, nicht verbunden mit MOVA, Dreame oder dem Add-on MOVA Local. Für Probleme, Fehlfunktionen oder Schäden an Geräten, Anlagen, Gebäuden oder anderen Dingen, die durch die Nutzung entstehen, wird keine Haftung und keine Verantwortung übernommen. Es gilt die MIT-Lizenz ohne jede Gewährleistung (siehe `LICENSE`).

## Was es ist

Eine kleine Integration, die die Karte mitbringt. Sie legt keine Sauger-Entitäten an; die kommen vom Add-on über MQTT. Die Integration

- lädt die Karte automatisch im Frontend (keine Ressource von Hand eintragen),
- verbindet je Roboter den Sauger mit der HTTP-API seiner Add-on-Instanz (für Raumeinstellungen, Zeitpläne und Kurzbefehle in späteren Versionen),
- meldet als Diagnose, ob der Roboter mit dem Add-on verbunden ist.

## Voraussetzungen

| Was | Wert |
|---|---|
| Home Assistant | ab 2026.10, mit MQTT |
| Add-on MOVA Local | `discovery_set: all`, je Roboter eine Instanz |
| Mehrere Roboter | ab MOVA Local 0.3.13 in **einem** Add-on über `extra_robots`, jeder mit eigenem `device_name` (z. B. „MOVA E40 Ultra“, „MOVA E30 Ultra“) |
| Getestet | nur im Sandkasten mit simulierten Robotern (E40 Ultra, E30 Ultra) |

## Installation

1. HACS → Benutzerdefinierte Repositories → `https://github.com/hubelbubel/ha-mova-vacuum-card`, Typ „Integration“.
2. „MOVA Vacuum Card“ installieren, Home Assistant neu starten.
3. Einstellungen → Geräte & Dienste → Integration hinzufügen → „MOVA Vacuum Card“.
4. Sauger wählen und die Adresse der Add-on-API angeben. Der zweite Roboter wird genauso als zweiter Eintrag hinzugefügt, mit derselben Adresse, wenn beide im selben Add-on laufen.

| Feld | Bedeutung | Standard |
|---|---|---|
| Sauger | Sauger-Entität des Add-ons, z. B. `vacuum.mova_e40_ultra` | – |
| Adresse der Add-on-API | Adresse der Add-on-Instanz aus Sicht von Home Assistant (Option `web_port` des Add-ons) | `http://127.0.0.1:8099` |

Die Einrichtung prüft beides. Ändern über „Neu konfigurieren“ am Eintrag. Entfernen: Eintrag löschen, dann in HACS deinstallieren.

## Karte

Im Dashboard „Karte hinzufügen“ → „MOVA Vacuum Card“, Sauger auswählen. Je Roboter eine Karte. In YAML:

```yaml
type: custom:mova-vacuum-card
entity: vacuum.mova_e40_ultra
name: Erdgeschoss   # optional
```

Die Karte findet die übrigen Entitäten selbst: Das Add-on benennt sie `<domain>.<P>_<suffix>`, wobei `<P>` der Objekt-Teil des Saugers ist (`vacuum.mova_e40_ultra` → `sensor.mova_e40_ultra_battery_level`). Umbenannte Entitäten findet sie über das Gerät.

### Stand der Karte

| Funktion | Stand |
|---|---|
| Status, Akku, Fehlermeldung mit „Bestätigen“; Symbole für Wartung, Station und Statistik | vorhanden |
| Karte mit Räumen, Roboter und Station, in eigenen Farben (hell und dunkel) | vorhanden |
| Räume auf der Karte oder als Chips wählen, Durchgänge ×1 bis ×3 (ein Wert für alle Räume) | vorhanden |
| Reinigungsart, CleanGenius, Saugkraft (mit Max), Wasser | vorhanden |
| Alles reinigen / Räume reinigen, Pause, Fortsetzen, Stopp, Zur Station, Finden | vorhanden |
| Fortschritt mit Fläche, Zeit, aktuellem Raum, „Bereich überspringen“ | vorhanden |
| Übersicht, welche Entitäten gefunden wurden | nur wenn wichtige fehlen |
| Zonen aufziehen (bis zu 10, verschieben, Größe ändern), Punkt reinigen oder anfahren | vorhanden |
| Wartung: Verschleißteile in % und Stunden, fällige Teile markiert, Zurücksetzen | vorhanden |
| Station: Wasser, Staubbeutel, Reinigungsmittel, Mopps; waschen, trocknen, absaugen; Einstellungen | vorhanden |
| Statistik: Summen, Durchschnitt, Diagramm und Liste der letzten 20 Reinigungen | vorhanden |
| Raumeinstellungen, Zeitpläne, Kurzbefehle, weitere Einstellungen | Phase 4 |

Der vollständige Plan steht in `PLAN.md`.

## Entitäten der Integration

| Entität | Bedeutung |
|---|---|
| `binary_sensor.add_on_verbindung_<name>_roboter_verbunden` | An, wenn der Sauger vom Add-on als verfügbar gemeldet wird (MQTT, je Roboter). Nicht verfügbar, wenn die Add-on-API nicht antwortet (Abfrage jede Minute). |

## Bekannte Grenzen

- Die Statistik zeigt die letzten 20 Reinigungen, die das Add-on speichert; ältere nur in den Summen.

- Mit mehreren Robotern in einem Add-on (`extra_robots`) spricht die Add-on-API nur für den ersten Roboter. Die Karte ist davon nicht betroffen; sie arbeitet über die Entitäten.
- Sind raumweise Einstellungen an (Customized Cleaning), sperrt das Add-on Modus, Saugkraft und Wasser für die ganze Wohnung; die Karte zeigt dann einen Hinweis.

- Die Knöpfe zum Zurücksetzen der Verschleißteile legt das Add-on deaktiviert an. Die Karte zeigt „Zurücksetzen“ erst, wenn sie am Gerät unter „Entitäten“ aktiviert sind. Der Knopf für den Entkalker ist immer aktiv.
- Eine Zone muss auf jeder Seite länger als 10 cm sein; die Karte vergrößert kleinere Zonen.

- Mit dem Add-on kann ein Auftrag für mehrere Räume nur eine gemeinsame Zahl an Durchgängen haben.
- Bei eingeschaltetem CleanGenius sind Modus, Saugkraft und Wasser gesperrt (Vorgabe des Add-ons).
- Das Kartenbild des Add-ons zeigt nur Räume, Wände und Boden; keine Fahrspur, keine Sperrzonen.

## Fehlersuche

| Meldung | Ursache |
|---|---|
| „Das Add-on antwortet unter dieser Adresse nicht.“ | Add-on läuft nicht, falscher Port (`web_port`), oder die Adresse ist aus Sicht von Home Assistant nicht erreichbar. |
| Karte: „Entität … nicht gefunden“ | Falscher Sauger in der Kartenkonfiguration. |
| Karte: „Wichtige Entitäten fehlen“ | Add-on läuft mit `discovery_set: extras` statt `all`. |
| Karte: „Noch keine Karte“ | Der Roboter hat seine gespeicherte Karte noch nicht hochgeladen. |

Diagnose: Gerät „Add-on-Verbindung …“ → Diagnose herunterladen.

## Dank

- [JustAnotherPU/mova-local-ha](https://github.com/JustAnotherPU/mova-local-ha) – das Add-on MOVA Local, ohne das diese Karte nichts zu steuern hätte. Entitätsnamen, Befehle und Grenzen der Karte folgen seiner Dokumentation (`docs/ENTITIES.md`, `mova_local/tasks.py`, `station.py`).
- [Tasshack/dreame-vacuum](https://github.com/Tasshack/dreame-vacuum) – auf dessen Tabellen das Add-on aufbaut (siehe dort `THIRD_PARTY_NOTICES.md`).

## Entwicklung

```bash
bash dev/setup.sh && source .venv/bin/activate   # macht der Sitzungsstart von selbst
pytest tests -q
ruff check custom_components tests dev && ruff format --check custom_components tests && mypy
(cd frontend && npm run check && npm test && npm run build)
python dev/build_translations.py
python dev/brand.py
python dev/ha_sandbox.py /tmp/ha-shots   # echtes HA mit Simulator, Screenshots
python dev/simulator.py                  # nur der Simulator (MQTT-Broker + zwei Roboter)
```

## Stand

Version 0.4.0b1.
