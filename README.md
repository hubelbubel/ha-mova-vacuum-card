# MOVA Cockpit

Integration für MOVA-Saugroboter, die über das Add-on [MOVA Hub](https://github.com/hubelbubel/ha-mova-local) (Fork von MOVA Local) lokal in Home Assistant laufen. Ziel: alles Wichtige der MOVA-App in Home Assistant – die Seitenleiste „MOVA Cockpit“ als App (Steuerung, Karte, Pflege, Einstellungen, Statistik) und eine Dashboard-Karte in zwei Größen.

> [!TIP]
> **Ohne MOVA Local gäbe es diese Integration nicht.** Die ganze Arbeit, die MOVA-Roboter ohne Cloud und ohne App mit Home Assistant sprechen zu lassen – Protokoll, Entitäten, Kartenbild, Befehle für Räume, Zonen und Station –, steckt im Add-on [MOVA Local](https://github.com/JustAnotherPU/mova-local-ha) von [JustAnotherPU](https://github.com/JustAnotherPU). Diese Integration ist nur die Oberfläche darauf. Wenn sie dir gefällt, lass dort einen ⭐ da.

> [!WARNING]
> **Nutzung auf eigene Gefahr.** Privates, inoffizielles Projekt, nicht verbunden mit MOVA, Dreame oder den Add-ons MOVA Hub und MOVA Local. Für Probleme, Fehlfunktionen oder Schäden an Geräten, Anlagen, Gebäuden oder anderen Dingen, die durch die Nutzung entstehen, wird keine Haftung und keine Verantwortung übernommen. Es gilt die MIT-Lizenz ohne jede Gewährleistung (siehe `LICENSE`).

## Was es ist

Ein Eintrag für das Add-on MOVA Hub. Die Roboter erkennt die Integration selbst über MQTT, auch solche, die später dazukommen. Sie legt keine Sauger-Entitäten an; die kommen vom Add-on. Die Integration

- bringt die Seitenleiste „MOVA Cockpit“ mit (für alle Benutzer),
- lädt die Dashboard-Karte automatisch im Frontend (keine Ressource von Hand eintragen),
- speichert Favoriten und geplante Läufe und startet sie,
- sammelt ein Archiv der Reinigungen und Teilewechsel,
- verschickt auf Wunsch Benachrichtigungen,
- hängt ihre Entitäten an das Gerät des Roboters, das das Add-on anlegt.

## So sieht es aus

Aufnahmen aus einem echten Home Assistant mit dem Simulator aus `dev/`: Roboter, Wohnung und Zahlen sind erfunden.

| Steuerung | Pflege | Einstellungen · Räume | Statistik |
|---|---|---|---|
| <img src="https://raw.githubusercontent.com/hubelbubel/ha-mova-vacuum-card/main/docs/bilder/steuerung.png" alt="Seitenleiste, Steuerung" width="190"> | <img src="https://raw.githubusercontent.com/hubelbubel/ha-mova-vacuum-card/main/docs/bilder/pflege.png" alt="Seitenleiste, Pflege" width="190"> | <img src="https://raw.githubusercontent.com/hubelbubel/ha-mova-vacuum-card/main/docs/bilder/raeume.png" alt="Seitenleiste, Räume" width="190"> | <img src="https://raw.githubusercontent.com/hubelbubel/ha-mova-vacuum-card/main/docs/bilder/statistik.png" alt="Seitenleiste, Statistik" width="190"> |

| Karteneditor | Karte voll und kompakt | Karte, dunkles Design |
|---|---|---|
| <img src="https://raw.githubusercontent.com/hubelbubel/ha-mova-vacuum-card/main/docs/bilder/karteneditor.png" alt="Seitenleiste, Karteneditor" width="190"> | <img src="https://raw.githubusercontent.com/hubelbubel/ha-mova-vacuum-card/main/docs/bilder/karte.png" alt="Dashboard-Karte voll und kompakt" width="190"> | <img src="https://raw.githubusercontent.com/hubelbubel/ha-mova-vacuum-card/main/docs/bilder/karte-dunkel.png" alt="Dashboard-Karte im dunklen Design" width="190"> |

| Tablet: Steuerung | Tablet: Statistik |
|---|---|
| <img src="https://raw.githubusercontent.com/hubelbubel/ha-mova-vacuum-card/main/docs/bilder/tablet-steuerung.png" alt="Seitenleiste auf dem Tablet, Steuerung" width="390"> | <img src="https://raw.githubusercontent.com/hubelbubel/ha-mova-vacuum-card/main/docs/bilder/tablet-statistik.png" alt="Seitenleiste auf dem Tablet, Statistik" width="390"> |

## Aussehen

Ab 1.2.0 nutzt MOVA Cockpit das Design „Anthrazit & Gold“, das nach und nach alle Integrationen von hubelbubel bekommen. Es folgt der Einstellung hell/dunkel von Home Assistant, nicht dessen Farbthema.

| Rolle | Dunkel | Hell |
|---|---|---|
| Seite | #151412 | #f3efe6 |
| Karte | #1f1e1b | #fffdf8 |
| Text / Nebentext | #f5f2eb / #bdb7ab | #1f1d19 / #5c574d |
| Signal (gewählt, läuft) | #edc96e | #e2b54d |
| In Ordnung / bald / fällig | #7cc59a / #e9a95a / #e8735f | #2f8a57 / #b86a12 / #c2412d |

Roboter und Stationen sind gezeichnete, plastische Bilder nach dem Vorbild des MOVA E40 Ultra (hohe weiße Station, Roboter mit schwarzer Kamerablende); der E30 Ultra nutzt dieselben Bilder. Kein Foto und kein genaues Abbild. Tokens und Regeln: `frontend/src/design.ts`, Bilder: `frontend/src/bilder.ts`.

## Voraussetzungen

| Was | Wert |
|---|---|
| Home Assistant | ab 2026.10, mit MQTT |
| Add-on | [MOVA Hub](https://github.com/hubelbubel/ha-mova-local) ab 0.4.0 oder das ursprüngliche [MOVA Local](https://github.com/JustAnotherPU/mova-local-ha), jeweils mit `discovery_set: all`. Was nur mit MOVA Hub geht, steht in der Tabelle darunter. |
| Mehrere Roboter | ab MOVA Local 0.3.13 in **einem** Add-on über `extra_robots`, jeder mit eigenem `device_name` (z. B. „MOVA E40 Ultra“, „MOVA E30 Ultra“) |
| Getestet | nur im Sandkasten mit simulierten Robotern (E40 Ultra, E30 Ultra) |

| Funktion | MOVA Hub ab 0.4.0 | Ursprüngliches Add-on |
|---|---|---|
| Steuerung, Pflege, Einstellungen, Statistik, Favoriten, Planen | ja | ja |
| Karteneditor (Reiter „Karte“) | ja, für jeden Roboter | nein, der Reiter zeigt einen Hinweis |
| Fahrweg | genaue Spur, nach Saugen und Wischen getrennt | aus den Positionen gesammelt |
| Räume und Reihenfolge | für jeden Roboter | nur für den ersten |

Wer macht was:

| Teil | Aufgabe |
|---|---|
| MOVA Hub (Add-on) | Verbindung zu den Robotern ohne Cloud, Roboter hinzufügen und entfernen, Zertifikat, DNS, Prüfungen. Im Alltag nicht nötig; „In Seitenleiste anzeigen“ kann in den Einstellungen des Add-ons aus sein. |
| MOVA Cockpit (diese Integration) | Bedienung: Steuerung, Karte und Karteneditor, Räume, Favoriten, Planen, Pflege, Statistik, Benachrichtigungen |
| Seite „Seltene Kartenfunktionen“ im MOVA Hub (englisch) | neu kartieren, Karte löschen, Etagen, Wände verschieben, Kurzbefehle, weitere Ruhezeiten |

Welches Add-on läuft, erkennt die Integration selbst. Einzustellen ist nichts.

## Installation

1. HACS → Benutzerdefinierte Repositories → `https://github.com/hubelbubel/ha-mova-vacuum-card`, Typ „Integration“.
2. „MOVA Cockpit“ installieren, Home Assistant neu starten.
3. Einstellungen → Geräte & Dienste → Integration hinzufügen → „MOVA Cockpit“.
4. Die Einrichtung zeigt die gefundenen Roboter. Adresse der Add-on-API bestätigen, fertig.

| Feld | Bedeutung | Standard |
|---|---|---|
| Adresse der Add-on-API | Adresse des Add-ons aus Sicht von Home Assistant (Option `web_port` des Add-ons). Gebraucht für Karteneditor, genauen Fahrweg und Raumeinstellungen. | `http://127.0.0.1:8099` |

Die Einrichtung bricht ab, wenn das Add-on unter der Adresse nicht antwortet oder kein Roboter gefunden wird. Es gibt nur einen Eintrag. Ändern über „Neu konfigurieren“ am Eintrag. Entfernen: Eintrag löschen, dann in HACS deinstallieren.

### Umstieg von „MOVA“ (0.7 bis 0.9)

Die Integration hieß von 0.7 bis 0.9 „MOVA“ (`mova`). Der Name klang nach einer offiziellen Integration, deshalb heißt sie jetzt „MOVA Cockpit“ (`mova_cockpit`). HACS installiert sie als neue Integration in `custom_components/mova_cockpit`; der alte Ordner bleibt liegen, und „MOVA“ läuft weiter, bis MOVA Cockpit eingerichtet ist.

| Schritt | Was passiert |
|---|---|
| MOVA Cockpit einrichten | Die Adresse kommt aus dem Eintrag von „MOVA“. Ein zweiter Schritt „„MOVA“ übernehmen“ nennt, was übernommen wird: je Roboter Favoriten, geplante Läufe und das Archiv, dazu die Benachrichtigungen. „OK“ übernimmt alles und entfernt danach den Eintrag von „MOVA“ samt seiner Seitenleiste. |
| Meldung „Home Assistant neu starten“ | Erscheint unter Einstellungen → Reparaturen. Bis zum Neustart lädt das Frontend noch die alte Karte und Seitenleiste. |
| Seitenleiste | heißt „MOVA Cockpit“, Adresse `/mova-cockpit` statt `/mova`. Lesezeichen anpassen. |
| Dashboards | Karten mit `custom:mova-card` (und `custom:mova-vacuum-card`) laufen weiter. |
| Automationen | Aktionen heißen jetzt `mova_cockpit.starten` statt `mova.starten` usw.; von Hand ändern. |
| Entitäten | `sensor.<P>_favoriten` und `sensor.<P>_nachster_geplanter_lauf` behalten ihre Namen. |
| Alter Ordner | `custom_components/mova` nach dem Neustart löschen. |

### Umstieg von „MOVA Vacuum Card“ (bis 0.6)

Die Integration hieß früher „MOVA Vacuum Card“ (`mova_vacuum_card`) und hatte einen Eintrag je Roboter.

| Schritt | Was passiert |
|---|---|
| MOVA Cockpit einrichten | Die Adresse kommt aus dem alten Eintrag. Favoriten, geplante Läufe und das Archiv werden je Roboter übernommen. |
| Reparatur „Alte Integration entfernen“ | Erscheint unter Einstellungen → Reparaturen. „Absenden“ entfernt die alten Einträge und die alte Seitenleiste. Danach Home Assistant neu starten. |
| Dashboards | Karten mit `custom:mova-vacuum-card` laufen weiter; der alte Name ist ein zweiter Name für die neue Karte. |
| Automationen | Aktionen heißen jetzt `mova_cockpit.starten` statt `mova_vacuum_card.starten` usw.; von Hand ändern. |
| Entitäten | Favoriten und nächster Lauf hängen jetzt am Robotergerät (`sensor.mova_e40_ultra_favoriten`). Die alten Entitäten am Gerät „Add-on-Verbindung …“ und der Sensor „Roboter verbunden“ fallen weg. |
| Alter Ordner | `custom_components/mova_vacuum_card` und den alten Eintrag in HACS nach dem Neustart löschen. |

## Seitenleiste „MOVA Cockpit“

Erscheint nach der Einrichtung links in der Seitenleiste, für alle Benutzer. Oben die Roboter zum Umschalten, darunter fünf Reiter. Auf breiten Bildschirmen (Tablet quer) stehen die Wohnungskarte und die Bedienung nebeneinander. Direkt verlinken: `/mova-cockpit?sauger=vacuum.mova_e40_ultra&tab=pflege` (`steuerung`, `karte`, `pflege`, `einstellungen`, `statistik`).

| Reiter | Inhalt |
|---|---|
| Steuerung | Status, Karte der Wohnung mit dem Fahrweg der laufenden, sonst der letzten Reinigung, Räume, Zonen, Punkt, Reinigungsart, Saugkraft, Wasser, Route, Mopps waschen, unter „Mehr“ CleanGenius mit Ablauf, Favoriten, Planen, Fortschritt. Dasselbe wie die große Karte. |
| Karte | Karteneditor (siehe unten): ansehen mit Fahrspur, bearbeiten, Räume. Braucht das Add-on MOVA Hub. |
| Pflege | Station (Frischwasser, Schmutzwasser, Staubbeutel, Reinigungsmittel) mit Mopps waschen, trocknen, Absaugen und Waschbrett reinigen (Stationsreinigung, wenn MOVA Hub den Knopf „Base Station Cleaning“ anbietet); dazu alle Teile, die der Roboter meldet, fällige zuerst. Je Teil eine Zeichnung, wo es sitzt, Prozent, Reststunden, ob wechseln, reinigen oder nachfüllen, ein Hinweis und der Knopf zum Zurücksetzen mit Rückfrage. |
| Einstellungen | Zuerst die Räume (siehe unten), dann alle Einstellungen des Roboters nach Themen (Reinigung, Teppich, Hindernisse, Station, Nicht stören, Akku, Roboter), mit einem Satz Erklärung. Was die Steuerung schon hat (Modus, Saugkraft, Max, Wasser, CleanGenius mit Ablauf, Route bzw. Wischart), fehlt hier. Unbekannte Einstellungen stehen unter „Weitere“. |
| Statistik | Summen und Durchschnitt, Verlauf nach Wochen oder Monaten mit Vergleich der Roboter, Räume mit „zuletzt gereinigt“, Wochentag × Uhrzeit, die letzten 20 Reinigungen und der Stand des Archivs (siehe unten). |

Die Zeichnungen sind eigene Skizzen, keine Bilder des Herstellers; sie zeigen die Lage eines Teils, nicht genau dein Modell.

| Angabe | Woher |
|---|---|
| Fällig etwa am | Reststunden ÷ Minuten Reinigung pro Tag. Gemittelt über die Reinigungen der letzten 30 Tage (Archiv und Verlauf des Add-ons); erst ab Reinigungen an mindestens 3 Tagen. Bei 5 % oder weniger: „Fällig“. |
| Zuletzt gewechselt am | Die Integration merkt sich, wenn ein Teil um mindestens 20 Prozentpunkte auf 90 % oder mehr springt (Zurücksetzen in der Seitenleiste oder der App). Vorher steht hier nichts. |
| Bald fällig | 20 % oder weniger |

### Karteneditor

Braucht das Add-on MOVA Hub ab 0.4.0. Jeder Roboter hat seine eigene Karte. Ansehen dürfen alle Benutzer, ändern nur Administratoren von Home Assistant.

| Ansicht | Inhalt |
|---|---|
| Ansehen | Karte mit allen Sperrzonen und Möbeln, Station, Roboter und Fahrspur der letzten oder einer früheren Fahrt |
| Bearbeiten | Teil antippen, ziehen, an den Ecken in der Größe ändern, kopieren, löschen; „Hinzufügen“ legt ein neues in die Mitte. Geht für Sperrzonen, Wischverbote, virtuelle Wände, Schwellen, Rampen, Vorhänge, niedrige Stellen, Teppiche und Möbel. Mit Rückgängig und Wiederholen. |
| Räume | Raum antippen: Reinigungswerte, Name oder Art, Boden, ausblenden, teilen, mit Nachbarn verbinden |
| ⋯ | Karte umbenennen, drehen (90 Grad), wechseln, sichern und zurückholen; letzte Änderungen zurücknehmen |

| Regel | Wert |
|---|---|
| Speichern | erst mit „Speichern“; vorher ändert sich am Roboter nichts. Beim Verlassen mit offenen Änderungen fragt die Seite nach. |
| Dauer | je Art von Teil eine Übertragung; dazwischen wartet die Seite, bis der Roboter die neue Karte geschickt hat |
| Name und Art eines Raums | schließen sich aus: Mit einer Art benennt der Roboter den Raum selbst |
| Teilen, Verbinden, Zurückholen | nur mit der Option `map_destructive` des Add-ons, mit dem Roboter in der Station und nach Eintippen des Namens. Vorher legt das Add-on eine Sicherung an. |

### Räume

Unter „Einstellungen“ → „Räume“ bekommt jeder Raum eigene Werte und alle Räume eine Reihenfolge. Die Werte liegen im Roboter, so wie in der MOVA-App, und gelten auch für Starts aus der App.

| Schalter „Raumweise Einstellungen“ | Wirkung |
|---|---|
| an | Jeder Raum reinigt mit seinen eigenen Werten. In der Steuerung sind Reinigungsart, Saugkraft und Wasser dann gesperrt, CleanGenius und Route ausgeblendet; der Hinweis dort führt mit „Räume einstellen“ hierher. |
| aus | Für alle Räume gelten die Werte der Steuerung. Die Werte der Räume bleiben gespeichert, lassen sich aber nicht ändern. |

Raum antippen öffnet seine Werte:

| Wert | Stufen |
|---|---|
| Art | Saugen, Wischen, Saugen & Wischen |
| Saugkraft (nicht bei „Wischen“) | Leise, Standard, Stark, Turbo |
| Wasser (nicht bei „Saugen“) | Leicht feucht, Feucht, Nass |
| Durchgänge | 1×, 2×, 3× |

Hat die MOVA-App einen feineren Wasserwert gesetzt (1 bis 32), zeigt die Zeile „Wasser 10 von 32“, bis eine der drei Stufen gewählt wird.

Die Reihenfolge ändern die Pfeile neben jedem Raum. Sie gilt, wenn die ganze Wohnung oder mehrere Räume auf einmal gereinigt werden, und geht auch bei ausgeschaltetem Schalter. „Reihenfolge zurücksetzen“ löscht die eigene Reihenfolge; je nach Modell reinigt der Roboter dann wieder in seiner eigenen Reihenfolge oder nach Raumnummer.

Der Roboter übernimmt eine Änderung sofort, bestätigt sie aber erst mit der nächsten Karte, die er hochlädt. Bis dahin steht „Wird übernommen …“ unter den Räumen; die Seitenleiste fragt höchstens eine Minute lang alle 4 Sekunden nach.

Räume, die der Roboter als ausgeblendet meldet, fehlen hier.

### Statistik

| Teil | Inhalt | Woher |
|---|---|---|
| Verlauf | Fläche, Zeit oder Anzahl je Woche (Montag bis Sonntag) oder Kalendermonat, die letzten 12. Gestrichelt der Durchschnitt der abgeschlossenen Wochen bzw. Monate (ab 2), blass die laufende. Säule antippen zeigt alle drei Werte; „Tabelle“ zeigt sie als Liste. | Langzeitstatistik von Home Assistant für die Sensoren `sensor.<P>_total_cleaned_area`, `_total_cleaning_time` und `_cleaning_count` des Add-ons. Fehlt sie, das Archiv. |
| Vergleich der Roboter | Summe der letzten 12 Wochen bzw. Monate je Roboter, der gewählte farbig | Langzeitstatistik; nur bei mindestens 2 Robotern |
| Räume | Wie oft jeder Raum in den letzten 30 Tagen gereinigt wurde und wann zuletzt; am längsten nicht gereinigte zuerst | Archiv (gereinigte Räume je Lauf) |
| Wann gereinigt wird | Starts je Wochentag und Zeitfeld, je dunkler, desto mehr. Feld antippen zeigt die Zahl. | Archiv und Verlauf des Add-ons |
| Letzte Reinigungen | Diagramm und Liste der letzten 20; mit genauer Spur steht „Gesaugt“, „Gewischt“ oder „Gesaugt und gewischt“ dabei (eine Art zählt ab 10 % der Strecke). Angetippt zeigt eine Karte den Weg (grün der Start, gold das Ende, Farben wie unter „Fahrweg“). Das Verfahren „Customized cleaning“ bleibt weg, weil E40 und E30 es bei jeder Reinigung melden | Verlauf des Add-ons, Fahrweg aus dem Archiv |

| Schwelle | Wert |
|---|---|
| Wochen bzw. Monate im Verlauf | 12 |
| Zeitraum für „wie oft“ je Raum | 30 Tage |
| Hinweis „lange nicht gereinigt“ (Uhr-Symbol, Warnfarbe) | ab 7 Tagen |
| Zeitfeld in „Wann gereinigt wird“ | 2 Stunden (12 Felder je Tag) |
| Durchschnittslinie im Verlauf | ab 2 abgeschlossenen Wochen bzw. Monaten |

Wochen und Monate richten sich nach der Zeitzone von Home Assistant. Die Langzeitstatistik reicht so weit zurück wie der Recorder die Sensoren schon aufzeichnet, also meist bis zum Einrichten des Add-ons; das Archiv erst bis zum Einrichten dieser Integration (ab 0.6).

### Archiv

| Was | Wert |
|---|---|
| Läufe | jede Reinigung aus dem Verlauf des Add-ons, mit Start, Dauer, Fläche, Art, abgebrochen, nicht erreichten Räumen und den gereinigten Räumen |
| Höchstens | 5000 Läufe je Roboter, danach fallen die ältesten weg |
| Teilewechsel | die letzten 20 je Teil |
| Fahrwege | die der letzten 60 Reinigungen (siehe „Fahrweg“) |
| Gespeichert | in Home Assistant (`.storage/mova_cockpit.<roboter>.archiv`, Fahrwege in `.storage/mova_cockpit.<roboter>.wege`), gelöscht mit dem Eintrag |

Beim ersten Start übernimmt die Integration die 20 Reinigungen, die das Add-on gerade kennt; ältere gibt es nur in den Summen.

### Fahrweg

Mit MOVA Hub ab 0.4.0 zeigt die Integration die Spur, die der Roboter selbst aufzeichnet: in der Steuerung während der Reinigung und danach die der letzten, in der Statistik je Lauf und im Reiter „Karte“ mit Farben für Saugen, Wischen und beides. Nach jeder Reinigung merkt sie sich die Spur im Archiv. Fehlt sie dort, fragt sie beim Antippen noch einmal das Add-on.

„Erst saugen, dann wischen“ meldet der Roboter als zwei Reinigungen, deshalb stehen zwei Einträge im Verlauf. Jeder bekommt nur seinen Teil der Spur. Die Karte in der Steuerung und auf dem Dashboard zeigt beide übereinander, mit Legende:

| Linie | Bedeutung |
|---|---|
| Textfarbe (hell im dunklen, dunkel im hellen Aussehen) | Saugen |
| Blau mit hellem Band, 220 mm breit | Wischen |
| Gold mit hellem Band, 220 mm breit | Saugen und Wischen in einer Fahrt |

Darunter stehen Startzeit und Gesamtdauer der letzten Reinigung. Bei „Erst saugen, dann wischen“ zählt die Dauer vom Start des Saugens bis zum Ende des Wischens, mit der Pause in der Station dazwischen. Das Ende des letzten Laufs ist sein Start plus die Reinigungszeit, die der Roboter meldet.

Zusammen gehören Saugen und Wischen, wenn MOVA Hub die zweite Spur an die erste gehängt hat oder das Wischen höchstens 30 Minuten nach dem Ende des Saugens begann. Die Statistik zeigt in denselben Farben nur den Weg der angetippten Reinigung.

Fehlt die genaue Spur oder läuft das ursprüngliche Add-on, gilt der gesammelte Weg: Dieses Add-on gibt nur seine Position heraus (`vacuum_position` der Kartenkamera, etwa alle 2 Sekunden neu). Die Integration sammelt diese Positionen, solange der Sauger reinigt, pausiert, zurückfährt oder einen Fehler meldet, und gibt den Weg dem Lauf, der danach im Verlauf des Add-ons erscheint. Steuerung und Karte zeigen ihn während der Reinigung als goldene Linie bis zum Roboter, die Statistik je gespeicherter Reinigung.

| Schwelle | Wert |
|---|---|
| Neuer Punkt | ab 80 mm Abstand zum letzten |
| Punkte je Reinigung | höchstens 4000; darüber fällt jeder zweite weg |
| Gemerkte Fahrwege | die letzten 60 Reinigungen |
| Offener Weg ohne Eintrag im Verlauf | wird nach 12 Stunden verworfen |
| Zweiter Lauf nach „Erst saugen, dann wischen“ | der gesammelte Weg beginnt neu, sobald der Sauger höchstens 600 mm von der Station entfernt ist |
| Anderer Kartenstand (Etage) | der Weg beginnt neu; gespeicherte Wege anderer Karten zeigt die Statistik nicht |

Weil beim gesammelten Weg nur alle paar Sekunden eine Position kommt, sind Ecken abgerundet und schmale Bahnen nicht genau getroffen. Reinigungen vor dieser Version haben keinen Fahrweg.

## Karte

Im Dashboard „Karte hinzufügen“ → „MOVA Cockpit“, Sauger und Ansicht wählen. Je Roboter eine Karte.

| Ansicht | Inhalt | Breite im Raster |
|---|---|---|
| `voll` (Standard) | Status, Karte der Wohnung mit Fahrweg, Räume, Zonen, Punkt, Reinigungsart, Favoriten, Planen, Fortschritt | 12 Spalten |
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
| Umschalter „Aufgeräumte Karte“ (MOVA Hub ab 0.4.6 mit Option `map_clean`), gemerkt je Gerät | vorhanden, an echten Robotern noch nicht geprüft |
| Räume auf der Karte oder als Chips wählen (alphabetisch), Durchgänge ×1 bis ×3 (ein Wert für alle Räume) | vorhanden |
| Wassermenge als Regler, 1 bis 32 (bis 5 „Leicht feucht“, 6 bis 26 „Feucht“, ab 27 „Nass“; Antippen setzt 5, 16 oder 27) | vorhanden |
| Mopps waschen nach Fläche (10 bis 35 m²), Zeit (10 bis 50 min), Raum oder intelligent | vorhanden |
| Reinigungsart, CleanGenius (Routine, Gründlich) mit Ablauf, Saugkraft (mit Max), Wasser, Route bzw. Wischart | vorhanden |
| Fahrweg der laufenden Reinigung auf der Karte, gespeicherte Fahrwege in der Statistik | vorhanden |
| Alles reinigen / Räume reinigen, Pause, Fortsetzen, Stopp, Zur Station, Finden | vorhanden |
| Fortschritt mit Fläche, Zeit, aktuellem Raum, „Bereich überspringen“ | vorhanden |
| Zonen aufziehen (bis zu 10, verschieben, Größe ändern), Punkt reinigen oder anfahren | vorhanden |
| Favoriten: Auswahl mit Einstellungen speichern, starten, planen | vorhanden |
| Planen: einmaliger Lauf zu Datum und Uhrzeit, Liste der geplanten Läufe | vorhanden |
| Benachrichtigungen (Integration → Konfigurieren) | vorhanden |
| Seitenleiste mit Steuerung, Pflege, Einstellungen, Statistik | vorhanden |
| Raumeinstellungen (Art, Saugkraft, Wasser, Durchgänge) und Reihenfolge, mit MOVA Hub für alle Roboter | vorhanden |
| Karteneditor in der Seitenleiste, mit MOVA Hub | vorhanden, an echten Robotern noch nicht geprüft |
| Statistik nach Wochen, Räumen und Uhrzeit, Vergleich der Roboter | vorhanden |

Der vollständige Plan steht in `PLAN.md`.

### Favoriten und Planen

Favoriten und geplante Läufe speichert die Integration in Home Assistant, nicht der Roboter; sie sind deshalb nicht in der MOVA-App zu sehen. Ausgeführt wird zum Startzeitpunkt in Home Assistant: erst die gespeicherten Einstellungen setzen (CleanGenius mit Ablauf, Modus, Route, Max, Saugkraft, Wasser), eine Sekunde warten, dann starten. Geplante Läufe bleiben über einen Neustart von Home Assistant erhalten.

| Grenze | Wert |
|---|---|
| Favoriten je Roboter | 20 |
| Geplante Läufe je Roboter | 20 |
| Länge eines Namens | 40 Zeichen |
| Ein Lauf, den Home Assistant verpasst hat (etwa Neustart), startet noch bis | 15 Minuten später |
| Ist der Sauger zur Startzeit nicht verfügbar (etwa direkt nach einem Neustart), wartet der Lauf auf ihn bis | 10 Minuten, dann entfällt er mit Meldung |
| Kein Start, wenn der Sauger ist | `cleaning`, `paused` |

## Benachrichtigungen

Einstellungen → Geräte & Dienste → MOVA Cockpit → Zahnrad. Gilt für alle Roboter. „Senden an“: ein oder mehrere `notify.*`-Dienste, etwa `notify.mobile_app_<handy>` der Companion-App. Leer heißt: keine Meldungen.

| Ereignis | Wann | Beispiel |
|---|---|---|
| Reinigung fertig oder abgebrochen | neuer Eintrag im Reinigungsverlauf | „MOVA E40 Ultra: Reinigung fertig – 42 m² in 38 min.“ |
| Fehler | `binary_sensor.<P>_problem` wird an mit Typ Fehler oder Warnung | „Festgefahren“ |
| Ungeplante Pause | der Sauger pausiert 5 Minuten, ohne dass in den 60 Sekunden davor Pause oder Stopp aus Home Assistant kam | „Pausiert seit 5 Minuten, ohne Befehl aus Home Assistant. …“ |
| Wartung fällig | ein Verschleißteil fällt von über 5 % auf 5 % oder weniger | „Filter: noch 5 %.“ |
| Station | Frischwasser fast leer oder fehlt, Schmutzwasser voll, Reinigungsmittel fast leer, Staubbeutel fehlt oder prüfen | „Frischwasser fast leer“ |
| Geplanter Lauf | gestartet, übersprungen oder verpasst | „Küche, Bad: Der Roboter war beschäftigt …“ |
| Roboter nicht erreichbar (aus) | Sauger 10 Minuten nicht verfügbar | |

Jede Meldung kommt einmal beim Übergang und erst wieder, wenn der Zustand zwischendurch behoben war. In der Companion-App ersetzt eine neue Meldung zum gleichen Thema die alte.

Zur ungeplanten Pause:

- Als gewollt gilt eine Pause aus der Karte, der Seitenleiste oder einer Automation. Eine Pause am Roboter selbst oder in der MOVA-App erkennt Home Assistant nicht als gewollt, sie wird nach 5 Minuten gemeldet.
- Fällt die Verbindung während der Pause aus, läuft die Zeit weiter. Die Meldung kommt dann, wenn der Sauger wieder erreichbar ist und noch pausiert.
- Pausiert er wegen eines Fehlers, der schon gemeldet ist, kommt keine zweite Meldung.
- Eine Pause, die beim Start von Home Assistant schon besteht, wird nicht gemeldet.
- Beim Update auf 1.4 wird das Ereignis eingeschaltet, wenn „Fehler“ gewählt ist. Abwählen geht über das Zahnrad.

## Aktionen

Alle mit `sauger: vacuum.…`. Ein Auftrag besteht aus `ziel` (`alles`, `raeume`, `zonen`, `punkt`), `raeume`, `zonen` (`[[x0, y0, x1, y1]]` in mm), `punkt` (`[x, y]`), `wiederholungen` (1–3) und `einstellungen` (ohne: wie gerade am Roboter).

| Aktion | Zweck |
|---|---|
| `mova_cockpit.starten` | Favorit (`favorit`) oder Auftrag sofort starten |
| `mova_cockpit.planen` | einmal zu `zeitpunkt` starten; gibt die ID des Plans zurück |
| `mova_cockpit.plan_loeschen` | geplanten Lauf löschen (`plan`) |
| `mova_cockpit.favorit_speichern` | Auftrag unter `name` speichern; gleicher Name ersetzt |
| `mova_cockpit.favorit_loeschen` | Favorit löschen (`favorit`) |

```yaml
action: mova_cockpit.starten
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

- Einzelne Reinigungen gibt es nur aus dem Archiv (ab dem Einrichten) und aus dem Verlauf des Add-ons (die letzten 20). „Räume“ und „Wann gereinigt wird“ füllen sich deshalb erst mit der Zeit.
- Der Verlauf nach Wochen und Monaten braucht den Recorder von Home Assistant. Sind die drei Summen-Sensoren dort ausgeschlossen, zeigt er nur, was das Archiv seit dem Einrichten kennt (Hinweis unter dem Diagramm).
- Nicht stören: Die Seitenleiste zeigt den ersten Zeitraum (Entitäten des Add-ons). Weitere Zeiträume aus der MOVA-App bleiben unverändert und sind hier nicht zu sehen.

- Nur ursprüngliches Add-on: Mit mehreren Robotern (`extra_robots`) spricht die Add-on-API nur für den ersten Roboter. Raumeinstellungen und Reihenfolge gibt es deshalb nur für ihn; bei den anderen steht ein Hinweis. Welcher es ist, erkennt die Integration an den Räumen: Name und Nummer jedes Raums aus der API müssen in der Karte genau eines Roboters stehen. Nennt die API die Räume nur „Room 1“, „Room 2“, zählt die Firmware: Sie muss zu genau einem Roboter passen, dessen Karte alle Raumnummern kennt. Alles andere in Karte und Seitenleiste läuft über die Entitäten und geht für alle Roboter.
- Sind raumweise Einstellungen an (Customized Cleaning), sperrt das Add-on Modus, Saugkraft und Wasser für die ganze Wohnung; die Karte zeigt dann einen Hinweis.

- Die Knöpfe zum Zurücksetzen der Verschleißteile legt das Add-on deaktiviert an. Die Seitenleiste zeigt „Zurücksetzen“ erst, wenn sie am Gerät unter „Entitäten“ aktiviert sind. Der Knopf für den Entkalker ist immer aktiv.
- Eine Zone muss auf jeder Seite länger als 10 cm sein; die Karte vergrößert kleinere Zonen.

- Mit dem Add-on kann ein Auftrag für mehrere Räume nur eine gemeinsame Zahl an Durchgängen haben.
- Bei eingeschaltetem CleanGenius sind Modus, Saugkraft, Wasser und Route gesperrt (Vorgabe des Add-ons). Dann stellt die Steuerung den Ablauf ein: „Saugen & Wischen“ oder „Erst saugen, dann wischen“.
- Gründliches Wischen (Route „Intensiv“ und „Tiefenreinigung“, in der MOVA-App nur bei „Wischen“ und „Erst saugen, dann wischen“) bietet das ursprüngliche MOVA Local bis 0.3.20 nur beim V50 Ultra an, MOVA Hub ab 0.4.0 auch beim E40 Ultra und E30 Ultra. Die Steuerung zeigt sie nur in diesen beiden Reinigungsarten. CleanGenius „Gründlich“ ist etwas anderes: Dabei wählt der Roboter Saugkraft und Wasser selbst.
- Die Karte in Steuerung und Dashboard zeigt nur Räume, Wände und Boden; Sperrzonen und Möbel stehen im Reiter „Karte“. Den Fahrweg zeichnet die Oberfläche darüber (siehe „Fahrweg“).

## Fehlersuche

| Meldung | Ursache |
|---|---|
| „Das Add-on antwortet unter dieser Adresse nicht.“ | Add-on läuft nicht, falscher Port (`web_port`), oder die Adresse ist aus Sicht von Home Assistant nicht erreichbar. |
| „Kein Roboter von MOVA Hub gefunden.“ | MQTT ist nicht eingerichtet, oder das Add-on hat die Roboter noch nicht gemeldet. |
| Seitenleiste: kein Roboter | Die Roboter sind beim Start von Home Assistant noch nicht da; sie erscheinen von selbst, sobald das Add-on sie meldet. |
| Karte: „Entität … nicht gefunden“ | Falscher Sauger in der Kartenkonfiguration. |
| Karte: „Wichtige Entitäten fehlen“ | Add-on läuft mit `discovery_set: extras` statt `all`. |
| Karte: „Noch keine Karte“ | Der Roboter hat seine gespeicherte Karte noch nicht hochgeladen. |
| Räume: „Das Add-on MOVA Hub antwortet nicht.“ | Adresse der Add-on-API falsch oder Add-on aus. Ändern über „Neu konfigurieren“ am Eintrag. |
| Räume: „Unklar, für welchen Roboter …“ | Die Räume der API passen zu keiner oder zu mehreren Karten, etwa bei zwei Robotern mit gleicher Wohnung und gleicher Firmware. Diagnose herunterladen: Sie enthält `raeume` (aus der API) und je Roboter `karten_raeume`. |
| Räume: „„Raumweise Einstellungen“ ist am Roboter aus.“ | Schalter oben in „Räume“ einschalten; der Roboter nimmt Werte je Raum nur dann an. |
| Karte: „Dafür braucht es das neue Add-on“ | Es läuft das ursprüngliche MOVA Local oder MOVA Hub vor 0.4.0. |
| Räume: „Der Roboter hat die Änderung abgelehnt: …“ | Der Roboter oder das Add-on hat den Befehl zurückgewiesen; dahinter steht die Antwort des Add-ons (englisch). Später noch einmal versuchen; bleibt es so, Diagnose schicken. |

Die Diagnose-Datei (Einstellungen → Geräte & Dienste → MOVA Cockpit → ⋮ → Diagnose herunterladen) reicht für eine Fehlersuche ohne weitere Angaben:

| Inhalt | Umfang |
|---|---|
| MOVA Cockpit | Antworten der Add-on-API, je Roboter Räume, Favoriten, Pläne, Archiv, Fahrwege, alle Entitäten des Add-ons |
| Entitäten | eigene und gewählte mit Zustand, Attributen und Gerät; fehlende mit ähnlichen Namen |
| Verlauf | 48 Stunden, Zahlen als Viertelstunden-Mittel, höchstens 80 Entitäten |
| Statistik | Tageswerte der letzten 14 Tage |
| Automationen, Skripte | die eine dieser Entitäten benutzen, mit Konfiguration |
| Protokoll | Warnungen und Fehler seit dem Start von Home Assistant, höchstens 30 |

Geschwärzt sind IP- und MAC-Adressen, Zugangsdaten, E-Mail-Adressen und Standort. Vor dem Veröffentlichen, etwa in einem Issue, trotzdem durchsehen: Der Verlauf zeigt, wann jemand zu Hause war.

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
python dev/bilder.py /tmp/ha-shots       # Bilder für dieses README nach docs/bilder/
python dev/screenshot.py /tmp/shots      # Vorschau der Seitenleiste ohne HA (dev/vorschau/)
python dev/simulator.py                  # nur der Simulator (MQTT-Broker + zwei Roboter), --alt: ursprüngliches Add-on
```

## Stand

Version 1.8.1: Gesamtdauer der letzten Reinigung, an echten Robotern noch nicht geprüft. Seit 1.8.0: Saug- und Wischweg übereinander mit Legende, an echten Robotern noch nicht geprüft. Seit 1.7.0: Wasserregler, „Mopps waschen“ und CleanGenius unter „Mehr“ in der Steuerung, Fahrweg auch für den zweiten Lauf bei „Erst saugen, dann wischen“, letzter Weg in der Steuerung, „Gesaugt“/„Gewischt“ im Verlauf, an echten Robotern noch nicht geprüft. Seit 1.6.0: Umschalter „Aufgeräumte Karte“ und Restzeit des Entkalkers, an echten Robotern noch nicht geprüft. Seit 1.5.2: Das Add-on heißt MOVA Hub. Seit 1.5.1: Raumnamen überall deutsch, Fahrspur gehört zur richtigen Karte. Seit 1.5.0: Karteneditor für jeden Roboter, genaue Fahrspur und Räume für alle Roboter, zusammen mit dem Add-on MOVA Hub ab 0.4.0. Geprüft mit simulierten Robotern, nicht an echten. Seit 1.4.2: Kopf der Seitenleiste bleibt am iPhone beim Scrollen sichtbar. Seit 1.4.1: Favoriten und geplante Läufe erscheinen und verschwinden sofort, Pop-ups im Design der Seitenleiste. Seit 1.4.0: Benachrichtigung bei ungeplanter Pause. Seit 1.3.2: Diagnose-Datei mit allen Entitäten und Verlauf. Seit 1.3.1: Räume alphabetisch in der Steuerung. Seit 1.3.0: Fahrweg auf der Karte und je Reinigung, Route und CleanGenius-Ablauf in der Steuerung. Aussehen „Anthrazit & Gold“.
