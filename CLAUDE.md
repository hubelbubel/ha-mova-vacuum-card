# CLAUDE.md

Home-Assistant-Integration „MOVA Cockpit“ (Domain `mova_cockpit`, per HACS installierbar) für MOVA-Roboter am Add-on MOVA Hub (bis 0.4.1 „MOVA Local (Fork)“, Kürzel weiter `mova_local`): Seitenleiste als App (Steuerung, Karte, Pflege, Einstellungen, Statistik) und Dashboard-Karte (voll/kompakt). Bis 0.6 hieß sie „MOVA Vacuum Card“ (`mova_vacuum_card`), von 0.7 bis 0.9 „MOVA“ (`mova`). Entstanden aus der Vorlage `hubelbubel/ha-integration-vorlage`. Beschreibung für Nutzer: `README.md`, Plan und Phasen: `PLAN.md`.

## Aufbau

- `custom_components/mova_cockpit/`: Integration. Ein Eintrag für das Add-on (nur Adresse der API), die Roboter erkennt `roboter.py` über die MQTT-Geräte (`mova_local_<did>`). Eigene Entitäten hängen am Robotergerät des Add-ons (`device_entry`). Liefert eine gebaute Datei aus (`frontend/mova.js`): per `add_extra_js_url` für die Karte und als Modul der Seitenleiste `/mova-cockpit`. Die Roboter-Entitäten kommen vom Add-on über MQTT, nicht von hier.
- Umstieg von `mova`: Die Einrichtung übernimmt Speicher und Optionen und entfernt den alten Eintrag (`reparatur.py`, Schritt `uebernehmen` in `config_flow.py`).
- Umstieg von `mova_vacuum_card`: Speicher je Roboter werden beim ersten Laden übernommen (`planer.py`, `archiv.py`), die Reparatur in `reparatur.py`/`repairs.py` entfernt die alten Einträge.
- `geraet/`: Client für die HTTP-API des Add-ons (nur aus HA Core erreichbar, nicht aus dem Browser). `raeume.py` reicht die Räume per Websocket an die Seitenleiste weiter.
- **Zwei Add-ons:** Der Fork `hubelbubel/ha-mova-local` ab 0.4.0 antwortet mit `?robot=<Präfix>` für jeden Roboter (`zuordnung.py` findet das Präfix über `/api/robots`), nur er kann Karteneditor (`karte.py`, WS `karte_lesen`/`karte_aendern`, Ändern nur für Administratoren) und genaue Spur (`spur.py`). Das ursprüngliche Add-on spricht nur für den ersten Roboter, erkannt an den Räumen seiner Karte; es muss weiter laufen (Fixture `altes_addon`, Simulator `--alt`).
- Karteneditor: `frontend/src/map-edit.ts` (reine Rechnung) und `map-editor.ts` (Element `mova-map-editor`). Einziger Karteneditor: MOVA Hub hat ab 0.5.0 keinen eigenen mehr (nur noch Roboter, Einrichtung und die alte englische Seite `/map`), nimmt die Änderungen aber an und prüft sie (`mapedit.py`). Was die Seite schickt, steht in `frontend/test/map-edit.test.ts` und im Fork in `tests/test_ui_app.py`, gemeinsam ändern. Nach jeder Änderung nimmt das Add-on die nächste erst an, wenn der Roboter die Karte neu geschickt hat (409).
- `frontend/`: TypeScript + Lit, Einstieg `src/main.ts`. Gemeinsamer Baustein `mova-control` (`robot-control.ts`, Modi voll/kompakt/seite) für Karte (`mova-card.ts`) und Seitenleiste (`mova-panel.ts`). `npm run build` schreibt die gebaute Datei in die Integration. Die gebaute Datei wird mitcommittet; die CI prüft, dass sie aktuell ist.
- `dev/simulator.py` + `dev/kartenbild.py`: MQTT-Broker und Nachbau des Add-ons (zwei Roboter, erfundene Wohnungen, Attrappe der API). `dev/karten_api.py`: Karte, Spur, Änderungen und Sicherungen des Forks als Attrappe, auch für die Vorschau. Entitätsnamen und Themen wie in `discovery.py` des Add-ons halten.
- `dev/langzeit.py`: erfundene Reinigungen über gut ein Jahr für Simulator (Summen, Verlauf), Vorschau (Archiv, Wochen und Monate) und Sandkasten (Archiv vor dem Start, Langzeitstatistik per `recorder/import_statistics`).
- Quelle für die Entitäten des Add-ons: `hubelbubel/ha-mova-local` (Fork von `JustAnotherPU/mova-local-ha`), `docs/ENTITIES.md` und `mova_local/discovery.py`, `entities.py`, `station.py`, `settings.py`, `tasks.py`.
- Die Elemente werden erst angemeldet, wenn das Frontend steht (`home-assistant` definiert): Das Frontend ersetzt beim Start `window.customElements`, früher angemeldete Elemente gehen sonst verloren.

## Wer und wie

- Der Nutzer arbeitet vom Handy aus. Claude Code läuft in der Cloud und erreicht weder sein Home Assistant noch seine Geräte.
- Rückmeldungen von der echten Anlage kommen als Diagnose-Datei oder Screenshot im Chat. Daraus werden Testdaten.
- Neue Funktionen zum Ausprobieren erst als Beta-Version (`0.2.0b1`), stabile Version nach seiner Rückmeldung.
- Keine Pull Requests: Änderungen direkt auf `main`. Gepusht wird erst nach ausdrücklichem „pushen“.
- Zu jeder Änderung an Oberflächen (Panel, Einrichtung, Entitäten) Screenshots schicken: Handy 390×844, Tablet 820×1180, aus `dev/ha_sandbox.py` (echtes HA) und, falls es ein Panel gibt, aus der Vorschau.

## Sprache und Stil

- Alles deutsch: Texte, README, Kommentare, Docstrings, Testnamen, Commit-Messages. Bezeichner im Code und Zustandsschlüssel der Entitäten englisch oder deutsch ohne Umlaute, immer klein mit Unterstrich.
- README sachlich, Schwellen und Bereiche als Tabellen mit echten Zahlen. Ganz oben der Hinweis „Nutzung auf eigene Gefahr“.

## Regeln für Home Assistant

- Einrichtung nur über die Oberfläche (`config_flow`), mit Prüfung vor dem Anlegen und Neu-Konfigurieren (`reconfigure`). Keine YAML-Konfiguration.
- Gerätelogik in einer eigenen Bibliothek ohne HA-Importe (`geraet/`); für Core müsste sie auf PyPI.
- `DataUpdateCoordinator`, `entry.runtime_data`, `has_entity_name`, Namen über `translation_key`, auch der Gerätename. Unique ID aus einer Seriennummer, wenn das Gerät eine liefert.
- Fehler als `UpdateFailed` bzw. `HomeAssistantError` mit `translation_key`. Zähler mit `TOTAL_INCREASING` behalten ihren Wert bei Ausfall (`RestoreSensor`).
- Selten Gebrauchtes `entity_registry_enabled_default=False`, Technisches `EntityCategory.DIAGNOSTIC`, Einstellungen `EntityCategory.CONFIG`, `PARALLEL_UPDATES` je Plattform.
- Diagnose mit geschwärzten Zugangsdaten. `quality_scale.yaml` ehrlich halten.
- Teilt sich das Gerät eine Verbindung mit anderen (Modbus), die gemeinsame Verbindung von HA nutzen (`homeassistant.components.modbus.async_get_unit`).

## Feste Abläufe

- **Texte** nur in `dev/build_translations.py`, dann `python dev/build_translations.py` und alle JSON committen. Ein Test prüft das.
- **Testbibliotheken:** CI und `dev/setup.sh` installieren die `.lock`-Datei. Änderungen nur in der `.txt`, dann `bash dev/sperren.sh` und beide committen; das setzt auch die Version von hassfest in der CI.
- **Gemeinsamer Test:** Die CI startet alle eigenen Integrationen zusammen (`ha-zuhause/tests_gemeinsam`), vor dem Release. Lokal: `cd ../ha-zuhause && pytest tests_gemeinsam -q -n auto`. Schlüssel, Attribute und Zustände, die andere Integrationen lesen, nicht einfach umbenennen.
- **Diagnose:** `diagnose.py` ist der gemeinsame Teil aller Integrationen (Abschrift aus `ha-integration-vorlage`, dort getestet, gemeinsam ändern), `diagnostics.py` ergänzt die eigenen Teile. Der Nutzer schickt nur diese Datei: Neue Zustände und Quellen dort aufnehmen. Teile als `lambda`, weil sie erst bei geladenem Eintrag gerechnet werden.
- **Icon:** Motiv in `dev/brand.py`, dann `python dev/brand.py` und `brand/` committen.
- **Version** in `const.py`, `manifest.json`, `frontend/src/version.ts`, `frontend/package.json` und README „Stand“, dazu „## x.y.z – TT.MM.JJJJ“ in `CHANGELOG.md` mit Punkten für Nutzer (deutsch, ohne Interna). Die CI legt daraus das Release an.
- **Sandkasten:** `dev/sandbox.json` beschreibt Simulator, Einrichtungen (MQTT, dann MOVA Cockpit mit beiden Robotern), das Dashboard mit den Karten und die Seiten für Screenshots (auch mit Knopfdrücken vorher). `vor_dem_start` und `ws_befehle` spielen Archiv und Langzeitstatistik ein (Recorder ist an).

- **Bilder im README:** Auswahl in `dev/bilder.py`, nach dem Sandkasten `python dev/bilder.py /tmp/ha-shots` und `docs/bilder/` committen, wenn sich die Oberfläche sichtbar geändert hat. Im README absolut auf `raw.githubusercontent.com/.../main/` verlinkt, sonst zeigt HACS sie nicht.

## Prüfen (vor jedem Commit)

```bash
pytest tests -q
ruff check custom_components tests dev && ruff format --check custom_components tests && mypy
(cd frontend && npm run check && npm test && npm run build)
python dev/ha_sandbox.py /tmp/ha-shots
```

Grüne Tests heißen nicht „funktioniert an der Anlage“. Sag dem Nutzer, was er an der echten Anlage prüfen soll.
