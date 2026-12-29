# Plan: MOVA Cockpit für Home Assistant

Ziel: die MOVA-App für Roboter am Add-on [MOVA Local](https://github.com/JustAnotherPU/mova-local-ha) ersetzen.
Das Add-on bringt die Roboter über MQTT nach Home Assistant (rund 150 Entitäten je Roboter, `discovery_set: all`).
Diese Integration legt keine Roboter an, sondern ergänzt die Oberfläche und das, was Home Assistant sich merken muss.

## 1. Aufbau (ab 0.7.0b1)

| Teil | Aufgabe |
|---|---|
| **Integration „MOVA Cockpit“** (Domain `mova_cockpit`, bis 0.9 „MOVA“/`mova`) | Ein Eintrag für das Add-on, die Adresse der Add-on-API wird einmal angegeben. Die Roboter erkennt sie selbst und nimmt neue automatisch auf. Pro Roboter führt sie Favoriten, geplante Läufe, Benachrichtigungen und das Archiv. Dazu kommen Aktionen für Automationen. |
| **Seitenleiste „MOVA Cockpit“** (`/mova-cockpit`, für alle Benutzer) | Ersetzt die App. Reiter: **Steuerung** (Karte der Wohnung, Räume, Zonen, Start, Favoriten, Planen), **Pflege** (Station und Verbrauchsteile), **Einstellungen**, **Statistik** |
| **Dashboard-Karte** (`custom:mova-card`) | Gebaut aus denselben Bausteinen wie die Seitenleiste. Ansicht **voll** (wie bisher) oder **kompakt**: Status, Akku, Start/Pause/Station, Favoriten, nächster Plan. Was die Karte nicht zeigt, öffnet die Seitenleiste. |
| **Entitäten** | Nur die zusätzlichen, direkt am Robotergerät des Add-ons: „Favoriten“, „Nächster geplanter Lauf“ |
| **Frontend** | Eine Datei `mova.js` für Karte und Seitenleiste. Die Integration lädt sie selbst. |

Damit gibt es eine Stelle für alles (die Seitenleiste) und auf dem Dashboard nur das, was man täglich braucht.

### Integration

- **Einrichtung:** Nur ein Eintrag (`single_config_entry`). Das Formular nennt die gefundenen Roboter und fragt die
  Adresse der Add-on-API (Vorgabe `http://127.0.0.1:8099`). Vor dem Anlegen wird geprüft, dass die API antwortet
  und mindestens ein Roboter da ist. „Neu konfigurieren“ ändert die Adresse, „Konfigurieren“ die
  Benachrichtigungen.
- **Roboter erkennen:** Das Add-on legt je Roboter ein MQTT-Gerät mit der Kennung `mova_local_<did>` an. Jedes
  solche Gerät mit einer Sauger-Entität ist ein Roboter. Kommt ein Roboter dazu, fällt einer weg oder wird ein
  Sauger umbenannt, lädt der Eintrag neu.
- **Speicher je Roboter:** `.storage/mova_cockpit.<did>` (Favoriten, Pläne) und `.storage/mova_cockpit.<did>.archiv`.
  Die Kennung `did` bleibt auch dann gleich, wenn der Sauger umbenannt wird.
- **Entitäten am Robotergerät:** Die Entitäten hängen am Gerät des Add-ons (`device_entry`), wie bei
  Hilfsentitäten von Home Assistant. Die Integration legt kein eigenes Gerät an.
- **Add-on-API:** Sie wird nur für die Raumeinstellungen gebraucht (Schritt 7). Favoriten, Pläne, Meldungen und
  Archiv laufen auch, wenn die API gerade nicht antwortet.
- **Umstieg von „MOVA“ (`mova`, 0.7 bis 0.9):**
  - Die Einrichtung übernimmt die Adresse und zeigt einen Schritt „„MOVA“ übernehmen“. Er entlädt „MOVA“ (dabei
    sichert es sein Archiv), kopiert Favoriten, Pläne und Archiv je Roboter, übernimmt die Benachrichtigungen und
    entfernt dann den alten Eintrag und seine Seitenleiste. Eine Meldung bittet um den Neustart.
- **Umstieg von „MOVA Vacuum Card“ (`mova_vacuum_card`):**
  - Beim ersten Start übernimmt MOVA Cockpit Favoriten, Pläne und Archiv aus den alten Einträgen.
  - Eine Reparaturmeldung bietet an, die alten Einträge zu entfernen. Dabei verschwindet auch die alte Seitenleiste.
  - Dashboards mit `custom:mova-vacuum-card` laufen weiter: Der Name ist ein zweiter Name für die neue Karte.

### Oberfläche

```
Seitenleiste „MOVA Cockpit“                        Karte „kompakt“
┌─ ≡ MOVA Cockpit ─────────────────────────────┐   ┌───────────────────────────────┐
│ [E40 Ultra] [E30 Ultra]                       │   │ MOVA E40 Ultra        ↗       │
│ Steuerung │ Pflege │ Einstellungen │ Statistik│   │ ● Lädt · 86 %                 │
├───────────────────────────┬───────────────────┤   │ ★ Küche  ★ Flur 2×            │
│                           │ Modus, Saugkraft, │   │ [▶ Alles reinigen]  ⏹  ⌂      │
│     K A R T E             │ Wasser, ×1–3      │   │ 📅 Morgen 09:00 Küche          │
│                           │ [▶ Starten] 📅    │   └───────────────────────────────┘
│ Räume ▢ ▢ ▢   Favoriten ★ │ geplante Läufe    │
└───────────────────────────┴───────────────────┘
```

- **Bausteine:** Die Steuerung (Karte, Räume, Zonen, Punkt, Einstellungen des Laufs, Knöpfe, Favoriten, Planen
  samt Dialogen) ist ein eigenes Element. Karte und Seitenleiste nutzen es; auf breiten Bildschirmen steht die Karte
  links und die Steuerung rechts.
- **Karte „voll“:** Kopf mit Status und Akku, Steuerung darunter. Die Symbole für Pflege und Statistik öffnen die
  Seitenleiste am richtigen Reiter, eigene Dialoge dafür gibt es nicht mehr.
- **Pflege:** Station mit Zustand und Knöpfen (waschen, trocknen, absaugen) und ihren Einstellungen,
  darunter die Verbrauchsteile mit Zeichnung, Schätzung und „Gewechselt“.
- **Statistik:** Summen, Durchschnitt, Diagramm und Liste der letzten Reinigungen, Stand des Archivs. Die
  ausführliche Auswertung kommt in Schritt 6.

## 2. Was das Add-on liefert

`<P>` ist der Gerätename aus den Add-on-Optionen als Slug: `vacuum.mova_e40_ultra`, `sensor.mova_e40_ultra_…`. Karte
und Seitenleiste finden die Entitäten selbst über das Gerät des Saugers.

| Bereich | Entitäten (Suffix nach `<P>_`) | Steuerung |
|---|---|---|
| Sauger | `vacuum.<P>`: `cleaning`, `docked`, `returning`, `paused`, `idle`, `error` | `vacuum.start`, `pause`, `stop`, `return_to_base`, `locate`, `send_command` |
| Reinigung | `select.cleaning_mode`, `suction_level`, `mop_pad_humidity`, `cleangenius`, `cleaning_route`, `mop_temperature`, `switch.max_suction_power`, `number.wetness_level` | `select.select_option` |
| Status | `sensor.state`, `task_status`, `battery_level`, `cleaning_progress`, `cleaning_time`, `cleaned_area`, `current_room`, `error`, `binary_sensor.problem` | |
| Karte | `camera.<P>_map`: PNG mit Räumen; Attribute `rooms`, `calibration_points`, `vacuum_position`, `charger_position`, `completed_segments`, `pending_segments` | `send_command` `clean_segment`, `clean_zone`, `clean_spot`, `goto` |
| Station | `sensor.self_wash_base_status`, `clean_water_tank_status`, `dirty_water_tank_status`, `dust_bag_status`, `detergent_status`, `drying_progress`, `drying_left` | `button.self_clean`, `manual_drying`, `start_auto_empty` |
| Verbrauchsteile | `sensor.*_left` und `*_time_left` (% und h), `sensor.antiscalant` | `button.reset_*` (im Add-on standardmäßig deaktiviert) |
| Statistik | `sensor.cleaning_count`, `total_cleaned_area`, `total_cleaning_time`, `first_cleaning_date`, `cleaning_history` (letzte 20) | |
| Einstellungen | rund 90 `switch`, `select`, `number`, `text` mit `entity_category: config`, darunter `dnd_start`/`dnd_end` | |

## 3. Grenzen

1. **Wiederholungen je Raum:** `clean_segment` kennt nur einen `repeats`-Wert für alle gewählten Räume.
2. **Add-on-API (ursprüngliches Add-on; mit dem Fork ab 0.4.0 aufgehoben):** Raumeinstellungen, Reihenfolge, weitere Nicht-stören-Zeiträume gibt es nur über die HTTP-API des
   Add-ons. Sie antwortet nur HA Core, Loopback und Ingress und spricht bei `extra_robots` nur für den ersten
   Roboter. Welcher das ist, sagt sie nicht (`/api/state` ohne DID); die Integration erkennt ihn an den Räumen
   (Nummer und Name aus `/api/rooms` müssen in der Karte genau eines Roboters stehen).
3. **CleanGenius an:** Saugkraft, Wasser und Route sind dann `unavailable`; die Steuerung zeigt das an.
4. **Kartenbild:** nur Räume, Wände und Boden. Roboter, Station, Namen und Auswahl zeichnet die Oberfläche selbst.
5. **Verlauf des Add-ons:** nur die letzten 20 Reinigungen, ohne Räume. Deshalb das Archiv der Integration.

## 4. Entwicklung und Prüfung

- Tests: `pytest` für die Integration, Vitest für die Logik der Oberfläche. Ruff, mypy, Hassfest, HACS-Prüfung in
  der CI; dazu der Test, dass die gebaute `mova.js` zum Quelltext passt.
- **Simulator** (`dev/simulator.py`): MQTT-Broker und Nachbau des Add-ons mit zwei Robotern (E40 Ultra, E30 Ultra),
  gleiche Discovery wie das Add-on, Attrappe der API.
- **Sandkasten** (`dev/ha_sandbox.py`): echtes Home Assistant mit Simulator, Einrichtung über die Oberfläche,
  Dashboard mit beiden Ansichten der Karte, Screenshots für Handy (390×844) und Tablet (820×1180).
- **Vorschau** (`dev/screenshot.py`): Seitenleiste mit simuliertem `hass`, schnelle Screenshots.
- **Langzeitdaten** (`dev/langzeit.py`): erfundene Reinigungen über gut ein Jahr für Summen, Archiv und Langzeitstatistik in Simulator, Vorschau und Sandkasten.

## 5. Schritte

| Schritt | Inhalt | Version |
|---|---|---|
| 0–4 ✓ | Karte mit Steuerung, Zonen, Station, Wartung, Statistik; Favoriten, Planen, Benachrichtigungen; Seitenleiste mit Verbrauchsteilen, Einstellungen, Archiv | bis 0.6.0b1 |
| 5 ✓ | Umbau: Integration „MOVA“ (ein Eintrag, Roboter erkannt, Entitäten am Robotergerät, Übernahme der alten Daten), Seitenleiste mit Steuerung und Pflege, Karte voll und kompakt aus gemeinsamen Bausteinen, eine Datei | 0.7.0b1 |
| 7 ✓ | Raumeinstellungen: Art, Saugkraft, Wasser, Durchgänge und Reihenfolge je Raum über die Add-on-API (nur der erste Roboter, erkannt an den Räumen seiner Karte), in der Seitenleiste unter „Einstellungen“ | 0.8.0b1 |
| 6 ✓ | Statistik: Langzeitstatistik von HA (Fläche, Zeit, Anzahl je Woche und Monat), Auswertung des Archivs, je Raum zuletzt gereinigt, Wochentag × Uhrzeit, beide Roboter im Vergleich | 0.9.0b1 |
| ✓ | Stabile Version mit allem aus 5 bis 7 | 0.9.0 |
| ✓ | Umbenennung in „MOVA Cockpit“ (`mova_cockpit`) mit Übernahme aus „MOVA“ | 1.0.0 |
| ✓ | Karteneditor im Reiter „Karte“, genaue Fahrspur, Räume für alle Roboter; mit dem eigenen Fork des Add-ons | 1.5.0 |

Jeder Schritt ist eine Beta, die du an der Anlage prüfst; danach eine stabile Version.

## 6. Entscheidungen

| Frage | Entscheidung |
|---|---|
| Roboter (10.12.2026) | MOVA E40 Ultra (mit Reinigungsmittelfach) und MOVA E30 Ultra, in einer Add-on-Instanz (`extra_robots`) |
| Wiederholungen je Raum (10.12.2026) | ein Wert für alle gewählten Räume |
| Kamera (10.12.2026) | keine; Live-Bild, Fotos und Fernsteuerung entfallen |
| Zeitpläne, Kurzbefehle der App (13.12.2026) | gestrichen; stattdessen Favoriten und einmaliges Planen in Home Assistant |
| Seitenleiste (13.12.2026) | für alle Benutzer; Einstellungen über die Entitäten (gilt für beide Roboter) |
| Bilder der Teile (13.12.2026) | eigene schematische Zeichnungen, keine Fotos des Herstellers |
| Aufbau (13.12.2026) | Integration „MOVA“, Domain `mova`, ein Eintrag für das Add-on; die Seitenleiste ersetzt die App (auch die Steuerung); die Karte gibt es voll und kompakt |
| Name (13.12.2026) | „MOVA“. Bekommt Home Assistant selbst einmal eine Integration `mova`, muss die Domain noch einmal wechseln. |
| Reihenfolge der Schritte (14.12.2026) | Raumeinstellungen (7) vor der Statistik (6) |
| Name (15.12.2026) | „MOVA Cockpit“, Domain `mova_cockpit`, Seitenleiste `/mova-cockpit`. „MOVA“ allein klang offiziell; die eigene Domain vermeidet einen Konflikt, falls Home Assistant selbst einmal `mova` bekommt. Die Einrichtung übernimmt die Daten aus `mova`. |
