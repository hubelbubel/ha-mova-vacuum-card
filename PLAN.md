# Plan: MOVA Vacuum Card für Home Assistant

Eine Lovelace-Karte, die die MOVA-App ersetzt. Grundlage sind die Entitäten des Add-ons
[MOVA Local](https://github.com/JustAnotherPU/mova-local-ha) (Version 0.3.12, `discovery_set: all`).
Das Add-on veröffentlicht rund 150 Entitäten über MQTT-Discovery. Eine eigene Integration ist nicht nötig.

## 1. Was das Add-on liefert

`<P>` ist der Gerätename aus den Add-on-Optionen als Slug. Beim Standard `MOVA V50 Ultra` heißt der Sauger
`vacuum.mova_v50_ultra`, die Sensoren `sensor.mova_v50_ultra_…`. Die Karte findet die Entitäten selbst über das
Gerät des Saugers, man gibt nur `entity: vacuum.…` an.

| Bereich | Entitäten (Suffix nach `<P>_`) | Steuerung |
|---|---|---|
| Sauger | `vacuum.<P>`: Zustände `cleaning`, `docked`, `returning`, `paused`, `idle`, `error`; Saugstufe `silent`/`standard`/`strong`/`turbo` | `vacuum.start`, `pause`, `stop`, `return_to_base`, `locate`, `set_fan_speed`, `send_command` |
| Reinigungsmodus | `select.cleaning_mode`: `sweeping`, `mopping`, `sweeping_and_mopping`, `mopping_after_sweeping` | `select.select_option` |
| Saugkraft | `select.suction_level` (`quiet` … `turbo`), `switch.max_suction_power` | |
| Wischintensität | `select.mop_pad_humidity` (`slightly_dry`, `moist`, `wet`), fein: `number.wetness_level` 1–32 | |
| Weitere Reinigung | `select.cleangenius` (aus / Routine / Tiefenreinigung), `select.cleangenius_mode`, `select.cleaning_route`, `select.mop_temperature`, `select.carpet_cleaning` | |
| Status | `sensor.state`, `task_status`, `battery_level`, `charging_status`, `cleaning_progress`, `cleaning_time`, `cleaned_area`, `current_room`, `error`, `binary_sensor.problem` | |
| Karte | `camera.<P>_map`: PNG mit Räumen; Attribute `rooms` (Name, Box in mm, Farbindex), `calibration_points`, `vacuum_position`, `charger_position`, `completed_segments`, `pending_segments` | |
| Räume | `send_command` `clean_segment` mit `segments` und `repeats` 1–3 | |
| Zone, Punkt | `send_command` `clean_zone` (bis 10 Rechtecke in mm, `repeats` 1–3), `clean_spot`, `goto` | |
| Station | `sensor.self_wash_base_status`, `clean_water_tank_status`, `dirty_water_tank_status`, `dust_bag_status`, `detergent_status`, `drying_progress`, `drying_left`, `auto_empty_status`, `mop_pad` | `button.self_clean` (Mopps waschen), `button.manual_drying`, `button.start_auto_empty`, `button.base_station_cleaning`, `button.water_tank_draining` |
| Wartung | `sensor.main_brush_left`, `side_brush_left`, `filter_left`, `sensor_dirty_left`, `wheel_dirty_left` (je % und `*_time_left` in h), `sensor.antiscalant`, `binary_sensor.maintenance` (Attribut `items`: fällige Teile) | `button.reset_<teil>` (im Add-on standardmäßig deaktiviert), `button.reset_antiscalant` |
| Statistik | `sensor.cleaning_count`, `total_cleaned_area`, `total_cleaning_time` (alle `total_increasing`, also mit HA-Langzeitstatistik), `first_cleaning_date`, `cleaning_history` (letzte 20 Reinigungen mit Dauer, Fläche, Abschluss, Art, blockierten Räumen) | |
| Während der Reinigung | `button.skip_current_area`, `button.mop_again_dirty_areas`, `sensor.second_clean_status` | |
| Komfort | `sensor.shortcuts` (Kurzbefehle), `sensor.schedules` (Zeitpläne), `switch.dnd` + `text.dnd_start/end`, `number.volume`, `switch.child_lock`, `select.auto_empty_mode`, `select.drying_time`, `select.washing_mode`, `select.water_temperature` | `send_command` `start_shortcut` |
| Kamera (entfällt, die Roboter haben keine) | Live-Bild über den Video-Hub des Add-ons (eigene Kamera-Entität, siehe VIDEO.md des Add-ons), `image.last_photo`, `button.take_photo`, `send_command` `remote_control_move_step` | |

## 2. Grenzen, die die Karte berücksichtigen muss

1. **Wiederholungen je Raum:** `clean_segment` kennt nur einen `repeats`-Wert für alle gewählten Räume. Das
   Robot-Protokoll kann es je Raum (`[raum, wiederholungen, saugkraft, wasser, 1]`), das Add-on reicht es aber
   nicht durch. Siehe offene Frage 1.
2. **Raumeinstellungen, Zeitpläne, Kurzbefehle anlegen, Reinigungsreihenfolge:** gibt es nur als HTTP-API des
   Add-ons (`/api/rooms/…`, `/api/extras/schedule`, `/api/shortcuts`). Das Add-on lässt dort nur Loopback, HA Core
   und den Ingress-Proxy zu. Aus dem Browser käme die Karte nur über Ingress dran, und das darf nur ein HA-Admin.
   Deshalb baut die Integration aus der Vorlage (Abschnitt 4) diese Aufrufe als Dienste nach, die aus HA Core
   laufen.
3. **CleanGenius an:** Modus, Saugkraft, Wasser, Route und Mopp-Temperatur sind dann `unavailable`. Die Karte zeigt
   die Werte nur an ("von CleanGenius gesteuert") und bietet einen Schalter zum Ausschalten.
4. **Kartenbild:** nur Räume, Wände und Boden. Kein Fahrweg, keine No-Go-Zonen, keine Teppiche. Roboter, Station,
   Raumnamen und Auswahl zeichnet die Karte selbst darüber. Den Fahrweg kann sie aus `vacuum_position` mitschreiben,
   solange die Seite offen ist.
5. **Weitere Verbrauchsteile** (Mopp-Pads, Silberionen, Reinigungsmittel …) gibt es nicht als Prozentsensor, nur
   als "fällig" in `binary_sensor.maintenance`.
6. **Laufender Auftrag:** Während einer Reinigung sperrt das Add-on CleanGenius, Wasser und Route.

## 3. Aufbau der Karte

Mobil zuerst (390 px), auf dem Tablet zweispaltig (Karte links, Steuerung rechts). Hell und dunkel nach dem HA-Theme.

```
┌─────────────────────────────────────┐
│ MOVA V50 Ultra          🔧•  📊  ⋯   │  Wartung (Punkt = fällig), Statistik, Mehr
│ ● Lädt · 86 %  ·  Station bereit    │  Status-Chip, Akku, Stations-Hinweise
├─────────────────────────────────────┤
│                                     │
│              K A R T E              │  Räume antippen, Zone aufziehen,
│        🤖              ⌂            │  Roboter + Station live
│                                     │
├─────────────────────────────────────┤
│  Ganzes Haus │ Räume │ Zone         │  Auswahlart
│  [Saugen] [Wischen] [Beides] [1→2]  │  Reinigungsmodus
│  Saugkraft  ○ Leise ● Std ○ Stark ○ Max
│  Wasser     ○ Leicht ● Mittel ○ Nass │
│  ✨ CleanGenius            [ aus ]   │
├─────────────────────────────────────┤
│  [ ▶  Alles reinigen ]   ⏸   ⏹   ⌂   │  Start passt sich an: "2 Räume reinigen",
└─────────────────────────────────────┘  "Zone reinigen"
```

- **Räume:** Antippen auf der Karte oder in einer Chip-Liste darunter. Jeder gewählte Raum bekommt ×1/×2/×3. Die
  Reihenfolge der Auswahl wird angezeigt (1, 2, 3 …).
- **Zone:** Rechteck aufziehen, verschieben, Größe ändern, bis zu 10 Zonen, je ×1–3. Dazu "Hierhin fahren" (Punkt
  antippen) und "Spot-Reinigung".
- **Während der Reinigung:** Fortschrittsbalken, Fläche, Zeit, aktueller Raum. Erledigte Räume werden auf der Karte
  eingefärbt. Knöpfe "Bereich überspringen" und "Schmutzige Stellen nachwischen".
- **Fehler und Hinweise:** Banner oben (Wassertank leer, Schmutzwassertank voll, Staubbeutel, Fehlercode) mit
  "Warnung bestätigen".
- **Dialoge (Bottom-Sheets):**
  - Wartung: Teile mit Ring (%) und Reststunden, fällige Teile oben, Zurücksetzen mit Rückfrage.
  - Statistik: Gesamtzahl, Fläche, Zeit, seit wann; letzte 20 Reinigungen als Liste; Fläche und Zeit je Woche/Monat
    als Balken aus der HA-Langzeitstatistik.
  - Station: Mopps waschen, Trocknen (mit Restzeit), Absaugen, Tanks, Reinigungsmittel, Trockenzeit,
    Absaugmodus, Waschmodus, Wassertemperatur.
  - Mehr: Roboter suchen, Kurzbefehle starten, Zeitpläne, Nicht stören, Lautstärke, Kindersicherung, Link zur
    Geräteseite für alle übrigen Einstellungen.

### Karte technisch

Das PNG des Add-ons hat eine Palette: transparent außen, Grau für Wand und Boden, vier Raumfarben (`color_index`).
Die Karte lädt es über den Kamera-Proxy in ein Canvas, ordnet jedes Pixel über Farbe und Raum-Box einem Raum zu und
zeichnet die Karte neu in eigenen Farben: Räume in ruhigen Tönen, gewählte Räume in der Akzentfarbe, erledigte
gedämpft. Umrechnung Pixel ↔ Roboter-mm über die drei `calibration_points` (affine Abbildung). Dieselbe Abbildung
rechnet aufgezogene Zonen in mm für `clean_zone` um. Das Bild wird nur neu geladen, wenn sich `updated_at` ändert;
die Roboterposition kommt aus den Attributen.

## 4. Aufbau des Repos: Integration mit eingebauter Karte

Grundlage ist die Vorlage `hubelbubel/ha-integration-vorlage`. Statt einer reinen Frontend-Karte wird das Repo
eine kleine Integration (Domain `mova_vacuum_card`, Name „MOVA Vacuum Card“), die die Karte mitbringt. Die
Roboter-Entitäten bleiben die des Add-ons; die Integration legt keine eigenen Sauger-Entitäten an.

Warum Integration statt reiner Karte:

| | Reine Karte (HACS „Plugin“) | Integration mit Karte (Vorlage) |
|---|---|---|
| Installation | HACS, Ressource wird eingetragen | HACS, dann Gerät hinzufügen; Karte wird automatisch geladen |
| Raumeinstellungen, Reihenfolge, Zeitpläne, Kurzbefehle anlegen | nur als HA-Admin über Ingress | als Dienste aus HA Core, für jeden Benutzer |
| Screenshots im echten HA (`dev/ha_sandbox.py`) | müsste neu gebaut werden | vorhanden, wird um Simulator und Dashboard erweitert |
| CI, Releases, Beta, CHANGELOG, Version-Test, Sitzungsstart | müsste neu gebaut werden | vorhanden, wird um Node-Build und Node-Tests ergänzt |

### Teile

- **Einrichtung (config_flow):** Sauger des Add-ons auswählen (Entitätsauswahl, nur `vacuum` aus MQTT) und
  Adresse der Add-on-API (Vorgabe `http://127.0.0.1:8099`). Vor dem Anlegen wird beides geprüft; `reconfigure`
  zum Ändern.
- **Bibliothek ohne HA-Importe (`geraet/`):** HTTP-Client für die Add-on-API (Räume, Reihenfolge, Zeitpläne,
  Kurzbefehle, Nicht stören), mit Demo-Modus für Tests.
- **Karte registrieren:** Die gebaute JS-Datei liegt in `custom_components/mova_vacuum_card/frontend/`. Die
  Integration stellt sie bereit und lädt sie im Frontend (`add_extra_js_url`), mit Version in der URL gegen alte
  Stände im Browser-Cache.
- **Dienste (ab Phase 4):** etwa `mova_vacuum_card.raum_einstellungen`, `raum_reihenfolge`, `zeitplan_speichern`,
  `kurzbefehl_speichern`. Lesende Dienste geben Antwortdaten zurück, die die Karte anzeigt.
- **Diagnose:** Erreichbarkeit der Add-on-API, gefundene Entitäten, Versionen.
- **Karte (`frontend/`):** TypeScript + [Lit](https://lit.dev), gebaut mit Rollup. Die gebaute Datei wird
  mitcommittet, weil HACS bei Integrationen den Repo-Inhalt lädt; ein Test prüft, dass sie zum Quelltext passt.
  Visueller Editor (Sauger wählen, Räume ausblenden, Standardansicht, Akzentfarbe). Sprachen Deutsch und Englisch.
  Die Karte funktioniert auch ohne die Dienste; dann fehlen nur die Bearbeiten-Knöpfe von Phase 4.

```yaml
type: custom:mova-vacuum-card
entity: vacuum.mova_v50_ultra
```

### Entwicklung und Prüfung

- `dev/setup.sh` richtet zusätzlich Node und die Frontend-Pakete ein.
- Tests: `pytest` für die Integration, Vitest für die Logik der Karte (Entitätserkennung, Koordinaten, Befehle,
  Statusableitung). Ruff, mypy, Hassfest und HACS-Prüfung wie in der Vorlage.
- **Simulator** (`dev/sandbox.json` → `simulator`): ein MQTT-Broker und ein Nachbau des Add-ons, der dieselben
  Discovery-Entitäten veröffentlicht (gleiche Namen, synthetische Wohnung als Kartenbild) und auf Befehle reagiert
  (Start → Roboter fährt durch die Räume, Station wäscht, Fehler auf Knopfdruck). Dazu eine Attrappe der Add-on-API.
- **Sandkasten:** `dev/ha_sandbox.py` richtet MQTT und die Integration per Config-Flow ein, legt ein Dashboard mit
  der Karte an und macht Screenshots für Handy (390×844) und Tablet (820×1180), auch von geöffneten Dialogen.
- **Vorschau:** eine Seite mit simuliertem `hass` zum schnellen Ausprobieren, ebenfalls mit Screenshots.

## 5. Phasen

| Phase | Inhalt | Ergebnis |
|---|---|---|
| 0 ✓ | Vorlage übernehmen (`dev/neu.py`), Config-Flow, Karte registrieren, Frontend-Build, Simulator, Sandkasten mit Dashboard, CI um Node erweitert, Icon | Integration lässt sich einrichten, leere Karte findet alle Entitäten |
| 1 ✓ | Kopf mit Status und Akku, Karte mit Räumen, Roboter und Station, Modus, Saugkraft, Wasser, CleanGenius, Start/Pause/Stopp/Station, Raumauswahl mit ×1–3, Fortschritt, Fehlerbanner | Alltag ohne App möglich, erste Beta |
| 2 ✓ | Zonen aufziehen, Punkt anfahren, Spot; Wartungs-Dialog mit Zurücksetzen; Stations-Dialog | |
| 3 ✓ | Statistik-Dialog mit Verlauf und Diagrammen | |
| 4a (0.5.0b1) ✓ | Benachrichtigungen (Optionen der Integration); Favoriten und „Planen für“ (Speicher und Zeitsteuerung in der Integration, Aktionen, Bedienung in der Karte) | |
| 4b (0.6.0b1) | Seitenleiste „MOVA“ für alle: Verbrauchsteile mit eigenen Zeichnungen, Schätzung und „zuletzt gewechselt“; Geräteeinstellungen nach Themen mit Nicht stören (über die Entitäten, für beide Roboter); Archiv der Läufe, Räume und Teilewechsel beginnt zu sammeln | |
| 4c (0.6.0b2) | Statistik der Seitenleiste: Langzeitstatistik von HA (Fläche, Zeit, Anzahl je Woche und Monat), Diagramme aus dem Archiv, je Raum zuletzt gereinigt, Wochentag × Uhrzeit, beide Roboter im Vergleich | |
| 5 (0.7.0b1) | Raumeinstellungen und Reihenfolge über die Add-on-API (nur für den ersten Roboter einer Instanz, siehe Grenzen) | volle App-Abdeckung |

Jede Phase endet mit Screenshots an dich und einer Beta (`0.x.0b1`), die du an der Anlage prüfst.

## 6. Entscheidungen

| Frage | Entscheidung (10.12.2026) |
|---|---|
| Aufbau | Integration mit eingebauter Karte, Domain `mova_vacuum_card`, Name „MOVA Vacuum Card“ |
| Wiederholungen je Raum | ein Wert für alle gewählten Räume |
| Gerät | wird je Karte hinterlegt (`entity: vacuum.…`); je Roboter ein Eintrag der Integration mit eigener Add-on-Adresse |
| Roboter | MOVA E40 Ultra (mit Reinigungsmittelfach) und MOVA E30 Ultra, in einer Add-on-Instanz (`extra_robots`) |
| Kamera | keine; Live-Bild, Fotos und Fernsteuerung entfallen |
| Bedienen und Einrichten (13.12.2026) | Karte zum Bedienen, Seitenleiste zum Einrichten, Benachrichtigungen im „Konfigurieren“-Dialog |
| Zeitpläne, Kurzbefehle der App (13.12.2026) | gestrichen; stattdessen Favoriten und einmaliges Planen in Home Assistant |
| Seitenleiste (13.12.2026) | für alle Benutzer; beide Roboter laufen in einer Add-on-Instanz, deshalb Einstellungen nur über Entitäten (weitere Nicht-stören-Zeiträume und Raumeinstellungen bräuchten die API, die nur den ersten Roboter kennt) |
| Bilder der Teile (13.12.2026) | eigene schematische Zeichnungen, keine Fotos des Herstellers |
