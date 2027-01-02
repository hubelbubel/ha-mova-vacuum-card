# Änderungen

## 1.8.1 – 02.01.2027

- Steuerung und Dashboard-Karte: Hinter der Startzeit der letzten Reinigung steht jetzt die Gesamtdauer. Bei „Erst saugen, dann wischen“ zählt sie vom Start des Saugens bis zum Ende des Wischens, mit der Mopp-Wäsche dazwischen. Was er getan hat, steht in der Legende darüber.

## 1.8.0 – 02.01.2027

- Steuerung und Dashboard-Karte: Nach „Erst saugen, dann wischen“ liegen Saugweg und Wischweg übereinander auf der Karte, mit Legende. Gewischtes hat ein helles blaues Band in der Breite der Mopps. Auch während der Reinigung sind die Wege nach Saugen und Wischen getrennt.
- Die Raumnamen stehen jetzt über dem Fahrweg und bleiben lesbar.
- Statistik: Im Verlauf bleiben es zwei Reinigungen, jede mit ihrem eigenen Weg, jetzt in denselben Farben und mit Legende.
- Die Farben brauchen die genaue Spur (MOVA Hub ab 0.4.0). Ohne sie bleibt es bei der goldenen Linie.

## 1.7.0 – 02.01.2027

- Steuerung, Wasser: Regler von 1 bis 32 wie in der MOVA-App, mit den Bereichen „Leicht feucht“, „Feucht“ und „Nass“ zum Antippen. Favoriten und geplante Läufe merken sich den genauen Wert.
- Steuerung, neue Zeile „Mopps waschen“: nach wie viel m² der Roboter zur Station fährt und die Mopps wäscht (10 bis 35 m²), wahlweise nach Zeit, Raum oder intelligent.
- CleanGenius steht jetzt unter „Mehr“, mit einem „i“ und einer kurzen Erklärung. Ist es an, bleibt „Mehr“ offen.
- Die Route „Gründlich“ heißt „Tiefenreinigung“ wie in der MOVA-App.
- Behoben: Bei „Erst saugen, dann wischen“ fehlte der zweiten Reinigung der Fahrweg. Fehlt er einer früheren Reinigung, holt die Statistik ihn beim Antippen nach, solange MOVA Hub ihn noch kennt.
- Steuerung und Karte zeigen jetzt auch nach der Fahrt den Weg der letzten Reinigung, darunter steht, welche es war.
- Letzte Reinigungen: Neben der Uhrzeit steht „Gesaugt“, „Gewischt“ oder „Gesaugt und gewischt“, wenn es die genaue Spur gibt (MOVA Hub ab 0.4.0). Das Wegsymbol entfällt.
- Letzte Reinigungen: „Raumweise“ entfällt. E40 und E30 melden das bei jeder Reinigung, auch wenn „Raumweise Einstellungen“ aus ist.

## 1.6.0 – 30.12.2026

- Neuer Umschalter „Aufgeräumte Karte“ unter der Karte in der Steuerung: zeigt die Wohnung ohne die falschen Flächen, die der Laser hinter Spiegeln und Fenstern sieht. Auch die Karte früherer Reinigungen in der Statistik folgt der Wahl. Er erscheint mit MOVA Hub ab 0.4.6, wenn dort die Option `map_clean` eingeschaltet ist, und gilt je Gerät (Handy, Tablet).
- Pflege: Der Entkalker zeigt jetzt auch die Restzeit in Stunden und wann er voraussichtlich fällig ist, mit MOVA Hub ab 0.4.7 und wenn der Roboter sie zählt.
- Der Reiter „Karte“ mit dem Karteneditor zeigt weiter die Karte, die der Roboter gespeichert hat.

## 1.5.2 – 29.12.2026

- Das Add-on „MOVA Local (Fork)“ heißt ab Version 0.4.2 „MOVA Hub“. Texte und Anleitung nennen den neuen Namen, der Eintrag unter „Geräte & Dienste“ wird umbenannt, wenn er noch „MOVA Local“ heißt.
- An Entitäten, Einstellungen, Favoriten und Archiv ändert sich nichts. Das ursprüngliche Add-on MOVA Local läuft weiter wie bisher.

## 1.5.1 – 29.12.2026

- Behoben: Räume ohne eigenen Namen heißen jetzt auch in der Steuerung, in den Einstellungen und in der Statistik deutsch, zum Beispiel „Wohnzimmer“ statt „Living Room“.
- Behoben: Bei früheren Fahrten konnte fälschlich stehen, dass sie zu einer anderen Karte gehören. Die Spur wurde dann nicht gezeichnet.
- Dazu gehört MOVA Local (Fork) 0.4.1 mit weiteren Korrekturen an der Fahrspur.

## 1.5.0 – 29.12.2026

- Neuer Reiter „Karte“ mit Karteneditor für jeden Roboter: Sperrzonen, Wischverbote, virtuelle Wände, Schwellen, Rampen, Vorhänge, niedrige Stellen, Teppiche und Möbel antippen, verschieben, in der Größe ändern, kopieren und löschen, mit Rückgängig und Wiederholen.
- Räume direkt auf der Karte umbenennen, einstellen, ausblenden, teilen und verbinden. Dazu Karte umbenennen, drehen, wechseln, sichern und zurückholen. Gespeicherte Änderungen lassen sich zurücknehmen.
- Der Fahrweg ist jetzt die genaue Spur des Roboters, getrennt nach Saugen und Wischen, auch für frühere Fahrten.
- Raumeinstellungen und Reihenfolge gibt es jetzt für alle Roboter, nicht nur für den ersten.
- Diese Neuerungen brauchen das Add-on „MOVA Local (Fork)“ ab 0.4.0 (https://github.com/hubelbubel/ha-mova-local). Mit dem bisherigen Add-on MOVA Local läuft alles weiter wie vorher.
- Bearbeiten dürfen nur Administratoren von Home Assistant, ansehen dürfen alle.
- Die Routen „Intensiv“ und „Gründlich“ (in der MOVA-App „Tief“) erscheinen nur noch bei „Wischen“ und „Erst saugen, dann wischen“, denn nur dort wirken sie.

## 1.4.2 – 27.12.2026

- Behoben: In der iPhone-App verschwand der Kopf mit Titel und Menüknopf beim Scrollen hinter der Statusleiste. Er bleibt jetzt darunter stehen.

## 1.4.1 – 26.12.2026

- Behoben: Ein gelöschter Favorit verschwindet sofort, ohne dass du die Oberfläche neu laden musst. Dasselbe gilt für neue und ersetzte Favoriten und für geplante Läufe.
- Die Pop-ups für Favoriten und Planen passen jetzt zum übrigen Design: auf dem Handy als Blatt am unteren Rand, auf dem Tablet als Karte in der Mitte.

## 1.4.0 – 23.12.2026

- Neue Benachrichtigung „Ungeplante Pause“: Pausiert ein Roboter 5 Minuten, ohne dass du in Home Assistant auf Pause gedrückt hast, bekommst du eine Meldung. Das gilt auch, wenn er selbst keinen Fehler meldet, etwa nach dem Moppwaschen.
- Hast du bisher „Fehler“ gewählt, ist die neue Meldung nach dem Update schon eingeschaltet. Ändern kannst du das unter Einstellungen → Geräte & Dienste → MOVA Cockpit → Zahnrad.
- Eine Pause am Roboter selbst oder in der MOVA-App wird ebenfalls gemeldet, weil Home Assistant sie nicht von einer ungeplanten unterscheiden kann.

## 1.3.3 – 22.12.2026

- Behoben: Mit zwei Robotern fehlten die Raumeinstellungen und die Reihenfolge, wenn MOVA Local die Räume nur „Room 1“, „Room 2“ nennt. Der passende Roboter wird jetzt auch an seiner Firmware erkannt, und die Räume heißen wie auf der Karte.
- Die Diagnose-Datei enthält den Verlauf für beide Roboter statt fast nur für den ersten.

## 1.3.2 – 22.12.2026

- Die Diagnose-Datei reicht jetzt für eine Fehlersuche ohne Rückfragen: mit allen Entitäten der Roboter aus dem Add-on, den letzten 20 Reinigungen und den gespeicherten Fahrwegen.
- Dazu gehören jetzt: alle eigenen und gewählten Entitäten mit Werten, der Verlauf der letzten 48 Stunden, Tageswerte der letzten 14 Tage, Automationen, die diese Entitäten benutzen, und Warnungen und Fehler aus dem Protokoll von Home Assistant.
- Gewählte Entitäten, die es nicht mehr gibt, stehen mit ähnlich heißenden Vorschlägen darin.
- Die Datei lässt sich auch herunterladen, wenn die Einrichtung gerade scheitert. Adressen, Zugangsdaten und Standort sind geschwärzt.

## 1.3.1 – 20.12.2026

- Die Räume zum Antippen in der Steuerung stehen jetzt alphabetisch, Umlaute und Zahlen richtig einsortiert („Kinderzimmer 2“ vor „Kinderzimmer 10“). Die Reinigungsreihenfolge unter Einstellungen bleibt, wie sie ist.

## 1.3.0 – 19.12.2026

Fahrweg auf der Karte und je Reinigung, Route und CleanGenius-Ablauf in der Steuerung.

- Während einer Reinigung zeigt die Karte als goldene Linie, wo der Roboter schon gefahren ist, in der Seitenleiste und auf der Dashboard-Karte.
- Die Integration speichert den Fahrweg jeder Reinigung (die letzten 60). In der Statistik unter „Letzte Reinigungen“ tragen solche Reinigungen ein Wegsymbol; angetippt zeigt eine Karte den Weg mit Start und Ende.
- Der Fahrweg entsteht aus der Position, die MOVA Local etwa alle 2 Sekunden meldet. Ecken sind deshalb abgerundet; die genaue Spur der MOVA-App gibt das Add-on nicht heraus. Reinigungen vor dieser Version haben keinen Fahrweg.
- Die Route steht jetzt direkt in der Steuerung (ohne CleanGenius). Die gründlichen Wischrouten „Intensiv“ und „Gründlich“ erscheinen dort, sobald MOVA Local sie für dein Modell anbietet (bisher nur beim V50).
- Bei eingeschaltetem CleanGenius wählst du in der Steuerung den Ablauf „Saugen & Wischen“ oder „Erst saugen, dann wischen“.
- Favoriten und geplante Läufe merken sich auch den CleanGenius-Ablauf und die Route.

## 1.2.2 – 17.12.2026

- Die schwebende Reiterleiste am Handy sitzt tiefer, näher am unteren Rand. Der Abstand zum Rand wurde bisher doppelt gerechnet.

## 1.2.1 – 17.12.2026

- Neue Bilder von Station und Roboter nach dem Vorbild des E40 Ultra: hohe weiße Station mit Schublade und offener Einfahrt samt Rampe, flacher Roboter mit niedrigem Laserturm und schwarzer Kamerablende vorn. Der E30 Ultra zeigt dieselben Bilder.

## 1.2.0 – 17.12.2026

Neues Aussehen „Anthrazit & Gold“, der Anfang eines gemeinsamen Designs für alle Integrationen.

- Seitenleiste und Karte in warmem Anthrazit mit Gold als Signal für Gewähltes und Laufendes. Steht Home Assistant auf hell, erscheint alles in warmem Hell mit demselben Gold.
- Oben in der Steuerung ein großer Kopf mit der Station samt Roboter als plastisches Bild, dem Zustand und dem Akku als große Zahl mit Balken. Fährt der Roboter, steht die Station leer, er selbst fährt davor ins Bild und sein Laserturm leuchtet gold.
- E40 und E30 haben eigene Bilder (dunkle Blende an der Station des E40, helle beim E30). Die Roboterwahl und der Kopf der Karte zeigen den Roboter als kleines Bild.
- Die Reiter sind eine Pillenleiste mit goldenem gewähltem Reiter. Am Handy schwebt sie unten als Glasleiste; nur der gewählte Reiter zeigt seinen Namen.
- Grauer Text ist heller als vorher, damit er auf dunklem Grund gut lesbar bleibt.

## 1.1.0 – 17.12.2026

- Pflege: neuer Knopf „Waschbrett reinigen“ bei der Station. Er startet die Stationsreinigung von MOVA Local (Knopf „Base Station Cleaning“), die Waschbrett und Wanne der Station spült. Der Knopf erscheint nur, wenn MOVA Local ihn für den Roboter anbietet, und ist nur drückbar, wenn der Roboter in der Station steht und nichts anderes läuft.

## 1.0.0 – 15.12.2026

Erste Version unter dem Namen „MOVA Cockpit“. „MOVA“ allein klang nach einer offiziellen Integration. Wer „MOVA“ (0.7 bis 0.9) nutzt, richtet MOVA Cockpit einmal ein; die Hinweise zum Umstieg stehen im README. Wer von 0.4.0 oder älter kommt, findet unter 0.9.0 alles, was seitdem dazugekommen ist.

- Beim Einrichten übernimmt MOVA Cockpit aus „MOVA“ die Adresse, je Roboter Favoriten, geplante Läufe und das Archiv sowie die Benachrichtigungen. Danach entfernt es den alten Eintrag. Eine Meldung unter „Reparaturen“ erinnert an den Neustart; danach kann der Ordner `custom_components/mova` weg.
- Die Seitenleiste heißt „MOVA Cockpit“ und liegt unter `/mova-cockpit`.
- Aktionen heißen jetzt `mova_cockpit.starten`, `mova_cockpit.planen`, `mova_cockpit.plan_loeschen`, `mova_cockpit.favorit_speichern` und `mova_cockpit.favorit_loeschen`. Automationen bitte anpassen.
- Dashboards mit `custom:mova-card` laufen weiter, ebenso die Sensoren „Favoriten“ und „Nächster geplanter Lauf“ unter ihren bisherigen Namen.
- Die Reparatur „Alte Integration entfernen“ räumt Einträge von „MOVA“ und von „MOVA Vacuum Card“ ab.
- Deutsche Texte für die Neuerungen aus MOVA Local 0.3.17: die Routen „Intensiv“ und „Tief“ beim V50 Ultra und die Einstellung „Wischart“ (Täglich, Genau, Tief) bei Robotern ohne Route.

## 0.10.0b1 – 15.12.2026

Die Integration heißt jetzt „MOVA Cockpit“. „MOVA“ allein klang nach einer offiziellen Integration. Wer „MOVA“ (0.7 bis 0.9) nutzt, richtet MOVA Cockpit einmal ein; die Hinweise zum Umstieg stehen im README.

- Beim Einrichten übernimmt MOVA Cockpit aus „MOVA“ die Adresse, je Roboter Favoriten, geplante Läufe und das Archiv sowie die Benachrichtigungen. Danach entfernt es den alten Eintrag. Eine Meldung unter „Reparaturen“ erinnert an den Neustart.
- Die Seitenleiste heißt „MOVA Cockpit“ und liegt unter `/mova-cockpit`.
- Aktionen heißen jetzt `mova_cockpit.starten`, `mova_cockpit.planen`, `mova_cockpit.plan_loeschen`, `mova_cockpit.favorit_speichern` und `mova_cockpit.favorit_loeschen`. Automationen bitte anpassen.
- Dashboards mit `custom:mova-card` laufen weiter, ebenso die Sensoren „Favoriten“ und „Nächster geplanter Lauf“ unter ihren bisherigen Namen.
- Die Reparatur „Alte Integration entfernen“ räumt jetzt Einträge von „MOVA“ und von „MOVA Vacuum Card“ ab.

## 0.9.0 – 14.12.2026

Zweite stabile Version, mit allem aus den Betas seit 0.4.0. Wer von 0.4.0 kommt: Die Integration heißt jetzt „MOVA“ und wird einmal neu eingerichtet. Bitte vorher die Hinweise zum Umstieg im README lesen.

Umstieg
- Ein Eintrag für das Add-on statt einer je Roboter: Die Einrichtung fragt nur die Adresse des Add-ons und findet alle Roboter selbst, auch später hinzukommende. Eine Reparatur „MOVA Vacuum Card entfernen“ räumt danach die alten Einträge ab.
- Favoriten, geplante Läufe und das Archiv aus einer Beta von „MOVA Vacuum Card“ werden beim ersten Start übernommen.
- Aktionen heißen `mova.starten`, `mova.planen`, `mova.plan_loeschen`, `mova.favorit_speichern` und `mova.favorit_loeschen`. Automationen mit `mova_vacuum_card.*` bitte anpassen.
- Die Dashboard-Karte heißt `custom:mova-card`; bestehende Karten `custom:mova-vacuum-card` laufen weiter.

Neu seit 0.4.0
- Seitenleiste „MOVA“ als App für alle Benutzer, mit allen Robotern zum Umschalten. Auf breiten Bildschirmen stehen Wohnungskarte und Bedienung nebeneinander.
- Steuerung: wie die große Karte, mit Wohnungskarte, Räumen, Zonen, Punkt, Favoriten und Planen.
- Pflege: Station (Frischwasser, Schmutzwasser, Staubbeutel, Reinigungsmittel) mit Mopps waschen, trocknen und Absaugen. Dazu alle Verbrauchsteile mit Zeichnung, Prozent, Reststunden, „Fällig etwa am …“, „Zuletzt gewechselt am …“ und Zurücksetzen mit Rückfrage.
- Einstellungen: alle Einstellungen des Roboters nach Themen, jeweils mit einem Satz Erklärung, dazu „Nicht stören“ mit Zeitraum.
- Räume: je Raum Art, Saugkraft, Wasser und Durchgänge sowie die Reihenfolge der Räume, wie in der MOVA-App. Das geht nur beim ersten Roboter des Add-ons.
- Statistik: Verlauf nach Wochen oder Monaten aus der Langzeitstatistik von Home Assistant, mit Durchschnitt und Tabelle. Dazu ein Vergleich der Roboter, je Raum „zuletzt gereinigt“, eine Übersicht „Wann gereinigt wird“ nach Wochentag und Uhrzeit und die letzten 20 Reinigungen.
- Die Dashboard-Karte gibt es in zwei Ansichten: `voll` und `kompakt` (Status, Favoriten, Start und Stopp, geplante Läufe). Wartung, Station und Statistik sind aus der Karte in die Seitenleiste gewandert.
- Favoriten: die aktuelle Auswahl mit ihren Einstellungen unter einem Namen speichern, starten oder planen.
- Planen: ein Lauf einmal zu Datum und Uhrzeit, auch bei geschlossenem Dashboard und über einen Neustart von Home Assistant hinweg. Meldet das Add-on den Roboter nach einem Neustart noch nicht, wartet der Lauf bis zu 10 Minuten auf ihn.
- Benachrichtigungen (Integration → Konfigurieren): Reinigung fertig oder abgebrochen, Fehler, Wartung fällig, Station, geplanter Lauf, Roboter nicht erreichbar.
- Archiv: Die Integration sammelt jede Reinigung mit den gereinigten Räumen, auch über die 20 des Add-ons hinaus, dazu die Teilewechsel.
- Neue Sensoren je Roboter: „Favoriten“ und „Nächster geplanter Lauf“.

## 0.9.0b1 – 14.12.2026

- Statistik in der Seitenleiste ausgebaut. Der neue Abschnitt „Verlauf“ zeigt gereinigte Fläche, Reinigungszeit oder Anzahl je Woche oder Monat, die letzten 12, aus der Langzeitstatistik von Home Assistant. Gestrichelt ist der Durchschnitt, Säule antippen zeigt die Werte, „Tabelle“ zeigt alles als Liste. Ohne Langzeitstatistik rechnet er mit dem Archiv.
- Vergleich der Roboter: Summe der letzten 12 Wochen bzw. Monate für jeden Roboter.
- „Räume“: wie oft jeder Raum in den letzten 30 Tagen gereinigt wurde und wann zuletzt. Räume, die seit 7 Tagen oder länger nicht dran waren, sind markiert.
- „Wann gereinigt wird“: Starts nach Wochentag und Uhrzeit (2-Stunden-Felder).
- Die letzten 20 Reinigungen stehen jetzt in einem eigenen Abschnitt.

## 0.8.0b1 – 14.12.2026

- Raumeinstellungen in der Seitenleiste unter „Einstellungen“ → „Räume“: je Raum Art (Saugen, Wischen, beides), Saugkraft, Wasser und Durchgänge, wie in der MOVA-App. Die Werte liegen im Roboter.
- Reihenfolge der Räume mit Pfeilen ändern oder zurücksetzen.
- Der Schalter „Raumweise Einstellungen“ steht jetzt bei den Räumen. Ist er an, führt der Hinweis in der Steuerung mit „Räume einstellen“ direkt dorthin.
- Nur für den ersten Roboter des Add-ons: MOVA Local liefert die Räume bei mehreren Robotern nur für ihn. Bei den anderen steht ein Hinweis.
- Bis der Roboter eine Änderung mit seiner nächsten Karte bestätigt, steht „Wird übernommen …“ unter den Räumen.
- Die Diagnose enthält die Räume aus dem Add-on und aus den Karten der Roboter.

## 0.7.0b1 – 13.12.2026

Die Integration heißt jetzt „MOVA“ und wird neu eingerichtet. Bitte die Hinweise zum Umstieg im README lesen.

- Ein Eintrag für das Add-on statt einer je Roboter: Die Einrichtung fragt nur noch die Adresse des Add-ons und findet alle Roboter selbst, auch später hinzukommende.
- Favoriten, geplante Läufe und das Archiv aus „MOVA Vacuum Card“ werden beim ersten Start übernommen. Eine Reparatur „MOVA Vacuum Card entfernen“ räumt danach die alten Einträge und die alte Seitenleiste ab.
- Die Seitenleiste „MOVA“ ist jetzt die ganze App mit vier Reitern: Steuerung (Wohnungskarte, Räume, Zonen, Favoriten, Planen), Pflege (Station mit Mopps waschen, trocknen und Absaugen, dazu alle Verbrauchsteile), Einstellungen und Statistik (Diagramm und Liste der letzten Reinigungen). Auf breiten Bildschirmen stehen Wohnungskarte und Bedienung nebeneinander.
- Die Dashboard-Karte heißt `custom:mova-card` und gibt es in zwei Ansichten: `voll` wie bisher und `kompakt` (Status, Favoriten, Start und Stopp, geplante Läufe). Die Symbole oben rechts öffnen Pflege, Statistik oder Steuerung in der Seitenleiste. Bestehende Karten `custom:mova-vacuum-card` laufen weiter.
- Wartung, Station und Statistik sind aus der Karte in die Seitenleiste gewandert.
- Die Sensoren „Favoriten“ und „Nächster geplanter Lauf“ hängen jetzt am Gerät des Roboters, z. B. `sensor.mova_e40_ultra_favoriten`. Der Sensor „Roboter verbunden“ und das Gerät „Add-on-Verbindung“ entfallen.
- Aktionen heißen jetzt `mova.starten`, `mova.planen`, `mova.plan_loeschen`, `mova.favorit_speichern`, `mova.favorit_loeschen`. Automationen mit `mova_vacuum_card.*` bitte anpassen.
- Benachrichtigungen gelten für alle Roboter des Eintrags.
- Geplante Läufe nach einem Neustart von Home Assistant: Meldet das Add-on den Roboter zur Startzeit noch nicht, wartet der Lauf bis zu 10 Minuten auf ihn, statt sofort zu entfallen. Ein Lauf, der während des Neustarts fällig war, startet so, sobald der Roboter wieder da ist (bis 15 Minuten nach der geplanten Zeit).

## 0.6.0b1 – 13.12.2026

- Neue Seitenleiste „MOVA“ für alle Benutzer, mit beiden Robotern zum Umschalten.
- Verbrauchsteile mit Zeichnung: Zu jedem Teil zeigt eine Skizze von Roboter (unten oder oben) oder Station, wo es sitzt. Dazu Prozent, Reststunden, ob wechseln, reinigen oder nachfüllen, ein kurzer Hinweis und der Knopf „Gewechselt“, „Gereinigt“ oder „Nachgefüllt“ mit Rückfrage.
- Schätzung „Fällig etwa am …“ aus den Reinigungen der letzten 30 Tage, und „Zuletzt gewechselt am …“, sobald die Integration einen Wechsel gesehen hat.
- Station auf einen Blick: Frischwasser, Schmutzwasser, Staubbeutel und Reinigungsmittel mit Zeichnung und Zustand.
- Geräteeinstellungen nach Themen (Reinigung, Teppich, Hindernisse und KI, Station, Nicht stören, Akku und Laden, Roboter), jeweils mit einem Satz Erklärung. Schalter, Auswahl, Schieberegler und Uhrzeit wirken sofort.
- Nicht stören: an/aus und Zeitraum (von – bis); ebenso der Zeitraum für Laden außerhalb der Spitzenzeit.
- Archiv: Die Integration sammelt ab jetzt jede Reinigung (auch über die 20 des Add-ons hinaus), die gereinigten Räume und Teilewechsel. Die Statistik der Seitenleiste zeigt vorerst Summen und den Stand des Archivs; Auswertungen folgen.
- In der Karte führen Wartung und Statistik über „Mehr in der Seitenleiste“ direkt zur Seitenleiste.

## 0.5.0b1 – 13.12.2026

- Favoriten: Die aktuelle Auswahl (Räume, Zone oder Punkt, Modus, Saugkraft, Wasser, Durchgänge) unter einem Namen speichern. Die Favoriten stehen als Sterne unter den Räumen; Antippen zeigt Starten, Planen und Löschen.
- Planen: Neben „Starten“ öffnet das Kalender-Symbol Datum und Uhrzeit (mit „+1 Std.“, „+3 Std.“, „Morgen 09:00“). Der Lauf startet einmal zu dieser Zeit mit den Einstellungen von jetzt, auch wenn das Dashboard geschlossen ist und nach einem Neustart von Home Assistant. Geplante Läufe stehen unter den Knöpfen und lassen sich löschen.
- Ist der Roboter zum geplanten Zeitpunkt beschäftigt, entfällt der Lauf (mit Meldung).
- Benachrichtigungen (Integration → Zahnrad „Konfigurieren“): Ziel wählen, etwa die Companion-App, und die Ereignisse: Reinigung fertig oder abgebrochen (mit Fläche und Dauer), Fehler, Wartung fällig (ab 5 %), Station (Frischwasser, Schmutzwasser, Reinigungsmittel, Staubbeutel), geplanter Lauf, Roboter 10 Minuten nicht erreichbar. Jede Meldung kommt einmal und erst wieder, wenn das Problem zwischendurch behoben war.
- Neue Aktionen für Automationen: `mova_vacuum_card.starten`, `planen`, `plan_loeschen`, `favorit_speichern`, `favorit_loeschen`.
- Neue Sensoren je Roboter: „Favoriten“ und „Nächster geplanter Lauf“.

## 0.4.0 – 10.12.2026

Erste stabile Version. Die Karte ersetzt im Alltag die MOVA-App für Roboter am Add-on MOVA Local (ab 0.3.13, auch mehrere Roboter in einem Add-on).

- Karte der Wohnung in eigenen Farben (hell und dunkel) mit Roboter, Station, erledigten Räumen und Fortschritt.
- Räume auf der Karte oder als Liste wählen, Zonen aufziehen, Punkt reinigen oder anfahren; ×1 bis ×3 Durchgänge.
- Reinigungsart, CleanGenius, Saugkraft mit Max und Wassermenge direkt umschalten; Hinweise, wenn CleanGenius oder raumweise Einstellungen sie steuern.
- Start, Pause, Fortsetzen, Stopp, Zur Station, Finden, Bereich überspringen.
- Wartung: alle Verschleißteile mit Prozent und Reststunden, fällige zuerst, Zurücksetzen mit Rückfrage.
- Station: Wasser, Staubbeutel, Reinigungsmittel und Mopps; waschen, trocknen, absaugen; Einstellungen der Station.
- Statistik: Summen, Durchschnitt, Diagramm und Liste der letzten 20 Reinigungen.
- Fehler und Warnungen der Station als deutscher Hinweis mit „Bestätigen“.
- Einrichtung über die Oberfläche, je Roboter ein Eintrag; die Karte wird automatisch geladen.

## 0.4.0b1 – 10.12.2026

- Statistik (Balkensymbol oben): Reinigungen, Fläche und Zeit gesamt, erste Reinigung, Durchschnitt von Fläche und Dauer.
- Diagramm der gereinigten Fläche der letzten 20 Reinigungen; abgebrochene sind schraffiert, Antippen zeigt Datum, Fläche, Dauer und Art.
- Liste der letzten Reinigungen mit Art (ganze Wohnung, Räume, Zone), Verfahren, abgebrochen und nicht erreichten Räumen.
- Der Akkustand steht jetzt in der Statuszeile, damit Name und Symbole auch auf dem Handy Platz haben.

## 0.3.0b2 – 10.12.2026

- Passend zu MOVA Local 0.3.13: Die Wartung zeigt auch die neuen Teile (Flusenwalze, Rollenmopp-Filter, Schmutzwassertank im Roboter, Schienen-, Waschbrett- und Filterreinigung), sobald der Roboter sie meldet.
- Mehrere Roboter in einem Add-on (`extra_robots`): beide Roboter mit derselben Adresse einrichten. „Roboter verbunden“ folgt jetzt dem jeweiligen Sauger statt der Add-on-API, die nur für den ersten Roboter spricht.
- Sind raumweise Einstellungen an, erklärt ein Hinweis, warum Modus, Saugkraft und Wasser gesperrt sind.
- Wechselt der Roboter die Etage, wird die Auswahl von Räumen, Zonen und Punkt geleert.

## 0.3.0b1 – 10.12.2026

- Unter der Karte umschalten zwischen Räumen, Zone und Punkt.
- Zonen auf der Karte aufziehen oder antippen, verschieben, in der Größe ändern und löschen; bis zu 10 Zonen mit ×1 bis ×3.
- Punkt antippen: dort reinigen oder den Roboter hinfahren lassen.
- Wartung (Schraubenschlüssel oben): alle Verschleißteile mit Prozent und Reststunden, fällige Teile zuerst, Zurücksetzen mit Rückfrage. Ein Punkt am Symbol zeigt, wenn etwas fällig ist.
- Station (Symbol oben): Frisch- und Schmutzwasser, Staubbeutel, Reinigungsmittel, Mopps; Mopps waschen, trocknen, absaugen; Absaugen, Mopp-Wäsche, Wassertemperatur, Trockenzeit und Reinigungsmittel einstellen.
- Warnungen der Station (etwa wenig Frischwasser) erscheinen als deutscher Hinweis.
- Dank an das Add-on MOVA Local von JustAnotherPU in README, Einrichtung und Karten-Editor.

## 0.2.0b1 – 10.12.2026

- Steuerung in der Karte: Reinigungsart, CleanGenius, Saugkraft mit Max und Wassermenge direkt umschalten.
- Räume auf der Karte antippen oder als Chips wählen, Durchgänge ×1 bis ×3; die Zahlen auf der Karte zeigen die Reihenfolge.
- „Alles reinigen“ bzw. „N Räume reinigen“, Pause, Fortsetzen, Stopp, Zur Station und Roboter finden.
- Während der Reinigung: Fortschritt, Fläche, Zeit, aktueller Raum, erledigte Räume grün, „Bereich überspringen“.
- Fehler des Roboters und Warnungen der Station als Hinweis oben, mit „Bestätigen“.
- Die Karte der Wohnung erscheint in eigenen Farben, passend zu hellem und dunklem Design.
- Die Übersicht der gefundenen Entitäten erscheint nur noch, wenn wichtige fehlen.

## 0.1.0b1 – 10.12.2026

- Erste Vorabversion: Integration einrichten (Sauger wählen, Add-on-Adresse prüfen), mehrere Roboter möglich.
- Die Karte wird automatisch geladen und zeigt Status, Akku und die Karte der Wohnung mit Räumen, Roboter und Station.
- Die Karte zeigt vorübergehend, welche Entitäten des Add-ons sie gefunden hat.
