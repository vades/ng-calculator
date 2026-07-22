# Protokoll

## Implementierung der Berechnungslogik

- **Erstellung der Kernlogik:** `CalculationService.ts` als framework-unabhängige TypeScript-Klasse implementiert.
- **Grundrechenarten:** Funktionen für Addition, Subtraktion, Multiplikation und Division erstellt.
- **Tokenisierung:** Logik zur Zerlegung von Eingabestrings in Operanden und Operatoren mittels Regular Expressions entwickelt.
- **Shunting-Yard-Algorithmus:** Implementierung des Algorithmus zur Überführung von Infix-Notation in die Umgekehrte Polnische Notation (RPN) unter Berücksichtigung von Operatorrangfolge und Klammersetzung.
- **RPN-Evaluator:** Stack-basierte Logik zur Berechnung des finalen Ergebnisses aus der RPN-Queue umgesetzt.
- **Fehlerbehandlung:** Validierung von Ausdrücken und Absicherung gegen Division durch Null integriert.
- **Unit-Testing:** Verifizierung der mathematischen Korrektheit durch automatisierte Tests (Jasmine/Karma) für einfache und komplexe Schachtelungen.
- **Architektur-Check:** Sicherstellung der vollständigen Entkopplung von Angular-Abhängigkeiten zur Gewährleistung der Testbarkeit und Portabilität.

### User Interface & Input Handling

- **Komponenten-Struktur:** Erstellung der `CalculatorTool` als eigenständige Standalone-Komponente.
- **Formular-Management:** Einsatz von `ReactiveFormsModule` zur nahtlosen Synchronisation zwischen grafischer Button-Tastatur und manuellem Text-Eingabefeld.
- **Reaktive Vorschau:** Implementierung einer Live-Vorschau mittels Angular Signals, um Berechnungsergebnisse bereits während der Eingabe anzuzeigen.
- **Performance-Optimierung:** Integration eines RxJS-Pipelines mit `debounceTime(300)` und `distinctUntilChanged`, um unnötige Berechnungszyklen bei hoher Tipp-Frequenz zu vermeiden.
- **Modernes Styling:** Umsetzung eines responsiven Designs mit **Tailwind CSS 4**, unter Verwendung von Grid-Layouts und interaktiven Zuständen (`hover`, `active`).
- **User Experience:** Visuelle Differenzierung der Bedienelemente (Operatoren, Ziffern, Clear-Funktion) durch kontextbezogene Farbgebung und Schatten-Effekte.
- **Zustands-Synchronität:** Sicherstellung, dass alle Eingabewege denselben Zustand teilen und keine Diskrepanzen zwischen Anzeige und internem Modell entstehen.

### History Management

- **Zentraler Service:** Entwicklung des `HistoryService` zur Verwaltung des Berechnungsverlaufs, entkoppelt von der UI-Logik.
- **Signal-basierter State:** Nutzung von `WritableSignals` zur reaktiven Bereitstellung der Historie innerhalb der gesamten Applikation.
- **Daten-Persistenz:** Anbindung an den `localStorage` des Browsers, um den Verlauf über Sitzungen und Seiten-Reloads hinweg dauerhaft zu speichern.
- **Kapazitäts-Limitierung:** Implementierung einer Logik zur Begrenzung auf exakt 20 Einträge mittels `unshift` (Hinzufügen am Anfang) und `slice`.
- **Historie-Komponente:** Erstellung der `CalculatorHistory` zur tabellarischen Anzeige der letzten Berechnungen inklusive Zeitstempel.
- **Interaktions-Workflow:** Integration einer "Calculate & Save"-Funktion, die valide Ergebnisse erst nach Bestätigung oder Abschluss in den permanenten Verlauf übernimmt.
- **Verwaltungs-Features:** Bereitstellung einer Funktion zum vollständigen Leeren des Verlaufs, inklusive automatischer Aktualisierung der UI und des lokalen Speichers.

## Security & Guard Logic

- **Routenschutz-Optimierung:** Überarbeitung der Route-Guards zur automatisierten Bereinigung des Nutzer-Status bei unbefugtem Zugriff.
- **State-Cleanup:** Integration der `logout()` Funktion innerhalb der Guards, um sicherzustellen, dass ungültige Sessions vollständig aus dem `localStorage` und den Signals entfernt werden.
- **Automatisierte Weiterleitung:** Implementierung eines strikten Redirect-Workflows zur Login-Seite, falls die Authentifizierung oder die Rollenprüfung (`admin`) fehlschlägt.
- **User-Feedback:** Integration von Benachrichtigungen bei Rollen-Konflikten vor der automatischen Abmeldung.
