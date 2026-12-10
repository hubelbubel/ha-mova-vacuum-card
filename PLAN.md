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
| Kamera (optional) | Live-Bild über den Video-Hub des Add-ons (eigene Kamera-Entität, siehe VIDEO.md des Add-ons), `image.last_photo`, `button.take_photo`, `send_command` `remote_control_move_step` | |

## 2. Grenzen, die die Karte berücksichtigen muss

1. **Wiederholungen je Raum:** `clean_segment` kennt nur einen `repeats`-Wert für alle gewählten Räume. Das
   Robot-Protokoll kann es je Raum (`[raum, wiederholungen, saugkraft, wasser, 1]`), das Add-on reicht es aber
   nicht durch. Siehe offene Frage 1.
2. **Raumeinstellungen, Zeitpläne, Kurzbefehle anlegen, Reinigungsreihenfolge:** gibt es nur als HTTP-API des
   Add-ons (`/api/rooms/…`, `/api/extras/schedule`, `/api/shortcuts`). Aus dem Browser kommt die Karte nur über
   Ingress dran, und das darf nur ein HA-Admin. Lesen geht über die Sensoren.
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

## 4. Technik

- TypeScript + [Lit](https://lit.dev), gebaut mit Rollup zu einer Datei `dist/mova-vacuum-card.js`.
- HACS-Frontend-Plugin (`hacs.json`), Release mit angehängter JS-Datei durch GitHub Actions, Beta-Versionen
  (`0.1.0b1`) zum Testen an der Anlage.
- Visueller Editor: Sauger auswählen, alles andere wird erkannt. Optional: Räume ausblenden, Standardansicht,
  Akzentfarbe, Kompaktmodus.
- Sprachen: Deutsch und Englisch, Raumtypen und Zustände übersetzt.
- Tests: Vitest für Logik (Entitätserkennung, Koordinaten, Befehle, Statusableitung).
- Demo-Seite mit simuliertem `hass` und einer synthetischen Wohnung (Zustände umschaltbar). Damit entstehen bei jeder
  Oberflächenänderung Screenshots für Handy (390×844) und Tablet (820×1180) per Playwright, ohne echtes Gerät.
- Konfiguration:

```yaml
type: custom:mova-vacuum-card
entity: vacuum.mova_v50_ultra
```

## 5. Phasen

| Phase | Inhalt | Ergebnis |
|---|---|---|
| 0 | Gerüst: Build, HACS, CI, Demo-Seite, Screenshots, Entitätserkennung | leere Karte, die alle Entitäten findet |
| 1 | Kopf mit Status und Akku, Karte mit Räumen, Roboter und Station, Modus, Saugkraft, Wasser, CleanGenius, Start/Pause/Stopp/Station, Raumauswahl mit ×1–3, Fortschritt, Fehlerbanner | Alltag ohne App möglich, erste Beta |
| 2 | Zonen aufziehen, Punkt anfahren, Spot; Wartungs-Dialog mit Zurücksetzen; Stations-Dialog | |
| 3 | Statistik-Dialog mit Verlauf und Diagrammen | |
| 4 | Raumeinstellungen und Reihenfolge, Zeitpläne, Kurzbefehle, Nicht stören, weitere Einstellungen; Live-Kamera und Fernsteuerung, falls der Video-Hub läuft; letztes Foto | volle App-Abdeckung |

Jede Phase endet mit Screenshots an dich und einer Beta, die du an der Anlage prüfst.

## 6. Offene Fragen

1. **Unterschiedliche Wiederholungen je Raum** (z. B. Küche ×2, Flur ×1): Das Add-on kann das heute nicht in einem
   Auftrag. Möglichkeiten:
   - a) In Phase 1 ein Wert für alle gewählten Räume; wählt man verschiedene, fragt die Karte nach.
   - b) Über "Individuelle Reinigung" (Raumeinstellungen bleiben am Roboter gespeichert, wie in der App), über die
     Add-on-API per Ingress. Nur für HA-Admins.
   - c) Beim Add-on einen Wunsch (Issue) einreichen: `repeats` je Raum in `clean_segment`. Das Protokoll kann es.

   Vorschlag: a jetzt, c parallel, b in Phase 4.
2. **Gerätename:** Welchen `device_name` hast du im Add-on gesetzt, und ist `camera.<P>_map` bei dir vorhanden?
   Ein Screenshot der Entitätenliste des Geräts hilft für die Demo-Daten.
3. **Video-Hub:** Läuft bei dir Live-Video (`hub: true`)? Sonst lasse ich Kamera und Fernsteuerung weg.
4. **HA-Benutzer:** Nutzt du das Dashboard als Admin? Davon hängen Raumeinstellungen und Zeitpläne (Phase 4) ab.
