Zeugnis+ – Version 0.7
=====================

Installation bei GitHub Pages
1. ZIP entpacken.
2. Alle Dateien direkt in das Hauptverzeichnis des Repositorys hochladen (dort, wo index.html liegt).
3. Vorhandene Dateien gleichen Namens ersetzen.
4. Commit changes.
5. Nach erfolgreichem GitHub-Pages-Build die Website mit Strg+F5 neu laden.

Enthaltene Funktionen
- 15 voreingestellte Fächer mit Haupt-/Nebenfach und Aktiv/Pausiert.
- Noteneingabe mit 1+, 2-, 2,3 usw.; Einträge löschen.
- Fachabhängige Leistungsdiagramme: Vokabeltests nur Englisch, Spanisch und Bilingual; Kunst ohne schriftliche Kategorie; Sport mit Theorie, Praxis, Arbeits- und Sozialverhalten.
- Präsentationen, Hausaufgaben, Material dabei und Fehlerquotient erscheinen als Diagrammkategorie erst nach Aktivierung bzw. erstem Eintrag.
- Mathe: eigene benotete Hausaufgabenkontrolle.
- Hausaufgaben mit Fälligkeit, Materialnotiz und Erledigt-Status.
- Arbeitstermine im Kalender; vergangene Termine werden beim Öffnen der App automatisch entfernt.
- Notenziel, einfache Notenprognose, Notenverlauf sowie Stärken/Verbesserungsmöglichkeiten.
- Die App startet standardmäßig im 2. Halbjahr. Halbjahreswechsel mit Sicherheitsabfrage und Archiv; Zeugnisnoten aus dem 1. Halbjahr können je Fach manuell als Vergleichswert eingetragen werden.
- Daten exportieren/importieren.

Berechnungs-Hinweis
Die angezeigten Durchschnitte sind rechnerische Orientierungswerte. Die tatsächliche Zeugnisnote kann durch die individuelle Bewertung und Gewichtung der Lehrkraft abweichen.

Sport: Arbeits- und Sozialverhalten werden in der rechnerischen Orientierung nur berücksichtigt, wenn die jeweilige Note zwischen Theorie- und Praxisdurchschnitt liegt. Bitte beachte, dass die tatsächliche pädagogische Bewertung der Lehrkraft abweichen kann.

Datenschutz und Datensicherung
Alle Daten werden lokal im Browser (localStorage) gespeichert und nicht automatisch synchronisiert. Vor dem Update und vor dem Halbjahreswechsel wird ein Export der Daten empfohlen. Bei einem normalen Update bleibt der lokale Speicher normalerweise erhalten; bei Browserdaten-Löschung können Daten verloren gehen.

Version 0.6: Großes Leistungsdiagramm im Radar-Stil mit allen aktiven Fächern und exakten Durchschnitten. Jahresrückblick per Button mit Highlights, Fachübersicht und Druck/PDF-Funktion.

Version 0.7: Der sichtbare Hinweis auf die FES-Transparenzkriterien und der entsprechende Quellenlink wurden aus den Einstellungen entfernt. Die vorhandene Berechnungslogik wurde nicht verändert.


DATENSCHUTZ-HINWEISE (Version 0.8)
- Noten und App-Einträge werden lokal im Browser über localStorage gespeichert.
- Die optionale App-PIN ist nur eine einfache Bildschirmsperre. Sie verschlüsselt NICHT den lokalen Browser-Speicher und schützt nicht gegen technisch versierte Personen mit Zugriff auf das Gerät/Browserprofil.
- Exportierte Sicherungen werden mit AES-GCM und einem aus dem Passwort abgeleiteten Schlüssel verschlüsselt. Passwort sicher aufbewahren; ohne Passwort ist die Sicherung nicht wiederherstellbar.
- Beim Import älterer JSON-Sicherungen wird ausdrücklich darauf hingewiesen, dass diese unverschlüsselt sein können.
- "Alle Daten löschen" entfernt die App-Daten und PIN aus dem lokalen Speicher dieses Browserprofils. Browser-Backups/Synchronisierung oder zuvor exportierte Dateien können separat weiterbestehen.
- Dies ist keine rechtliche Prüfung oder Garantie der Datenschutzkonformität. Hosting-/Browser-Metadaten und GitHub Pages werden separat durch deren Anbieter verarbeitet.
