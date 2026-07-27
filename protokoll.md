# Projekt-Protokoll: Gesicherte Single-Page-Application (Taschenrechner)

## Einrichtung und Installation

- **Entwicklungsumgebung:** Das Projekt wurde mit Angular (v19/v22-kompatibel) und modernsten Standards (Signals, Standalone Components) entwickelt.
- **Voraussetzungen:** Installiertes Node.js (aktuelle LTS-Version) und Angular CLI.
- **Installation:**
  1. Archiv entpacken.
  2. Im Projektverzeichnis `npm install` ausführen, um alle Abhängigkeiten (außer `node_modules`) zu reproduzieren.
  3. Start der Anwendung mittels `ng serve`.
  4. Die Anwendung ist unter `http://localhost:4200` erreichbar.
- **Build & Packaging:** Für die Abgabe wurde der Befehl `ng build` genutzt; das versendete Zip-Archiv enthält den Quellcode ohne den `node_modules`-Ordner.

### Lokales Deployment & Build-Test (Produktionsmodus)

Um die Anwendung in einer produktionsnahen Umgebung zu testen, kann ein lokaler Webserver verwendet werden, ohne diesen global installieren zu müssen.

1. **Anwendung bauen:**
   Führen Sie im Stammverzeichnis den Build-Befehl aus:
   ```bash
   ng build
   ```
2. **Lokalen Server starten:**
   Nutzen Sie `npx`, um einen leichtgewichtigen Node.js-Server direkt auszuführen. Ersetzen Sie `<project-name>` durch den tatsächlichen Ordnernamen im `dist`-Verzeichnis (meist `ng-calculator`):

   ```bash
   npx http-server ./dist/ng-calculator/browser -p 8080
   ```

   _(Hinweis: Bei aktuellen Angular-Versionen liegen die Dateien im Unterordner `/browser` innerhalb des Projektordners.)_

3. **Anwendung aufrufen:**
   Öffnen Sie den Browser unter: `http://localhost:8080`

### Authentifizierung & Test-User

- **Zugriffsschutz:** Die Anwendung ist durch einen `Route-Guard` geschützt. Der Zugriff auf den Rechner (`/calculator`) ist erst nach erfolgreichem Login möglich.
- **Benutzerkonfiguration:** Die Test-User sind in der Datei `src/environments/environment.development.ts` hinterlegt.
- **User-Differenzierung:**
  - **Admin-User (`admin / 123`):** Besitzt die Rolle `admin`. Dieser Nutzer hat vollen Zugriff auf die Taschenrechner-Route und die Berechnungsfunktionen.
  - **Standard-User (`user / 123`):** Besitzt die Rolle `user`. Dieser Nutzer kann sich zwar einloggen, wird jedoch beim Versuch, den Rechner zu öffnen, durch den `isAuthorizedGuard` abgewiesen (Logout-Redirect), da die erforderliche Berechtigung fehlt.
- **Security-Workflow:** Bei unbefugtem Zugriff oder fehlender Authentifizierung erfolgt eine automatische Abmeldung und Bereinigung des `localStorage`.

## Implementierung der Berechnungslogik

- **Erstellung der Kernlogik:** `CalculationService.ts` als framework-unabhängige TypeScript-Klasse implementiert.
- **Grundrechenarten:** Funktionen für Addition, Subtraktion, Multiplikation und Division erstellt.
- **Tokenisierung:** Logik zur Zerlegung von Eingabestrings in Operanden und Operatoren mittels Regular Expressions entwickelt.
- **Shunting-Yard-Algorithmus:** Implementierung des Algorithmus zur Überführung von Infix-Notation in die Umgekehrte Polnische Notation (RPN) unter Berücksichtigung von Operatorrangfolge und Klammersetzung.
- **RPN-Evaluator:** Stack-basierte Logik zur Berechnung des finalen Ergebnisses aus der RPN-Queue umgesetzt.
- **Fehlerbehandlung:** Validierung von Ausdrücken und Absicherung gegen Division durch Null integriert.
- **Unit-Testing:** Verifizierung der mathematischen Korrektheit durch automatisierte Tests (Jasmine/Karma) für einfache und komplexe Schachtelungen.
- **Architektur-Check:** Sicherstellung der vollständigen Entkopplung von Angular-Abhängigkeiten zur Gewährleistung der Testbarkeit und Portabilität.

### Benutzeroberfläche und Eingabeverarbeitung

- **Komponenten-Struktur:** Erstellung der `CalculatorTool` als eigenständige Standalone-Komponente.
- **Formular-Management:** Einsatz von `ReactiveFormsModule` zur nahtlosen Synchronisation zwischen grafischer Button-Tastatur und manuellem Text-Eingabefeld.
- **Reaktive Vorschau:** Implementierung einer Live-Vorschau mittels Angular Signals, um Berechnungsergebnisse bereits während der Eingabe anzuzeigen.
- **Performance-Optimierung:** Integration eines RxJS-Pipelines mit `debounceTime(300)` und `distinctUntilChanged`, um unnötige Berechnungszyklen bei hoher Tipp-Frequenz zu vermeiden.
- **Modernes Styling:** Umsetzung eines responsiven Designs mit **Tailwind CSS 4**, unter Verwendung von Grid-Layouts und interaktiven Zuständen (`hover`, `active`).
- **User Experience:** Visuelle Differenzierung der Bedienelemente (Operatoren, Ziffern, Clear-Funktion) durch kontextbezogene Farbgebung und Schatten-Effekte.
- **Zustands-Synchronität:** Sicherstellung, dass alle Eingabewege denselben Zustand teilen und keine Diskrepanzen zwischen Anzeige und internem Modell entstehen.

### Verlaufsverwaltung

- **Zentraler Service:** Entwicklung des `HistoryService` zur Verwaltung des Berechnungsverlaufs, entkoppelt von der UI-Logik.
- **Signal-basierter State:** Nutzung von `WritableSignals` zur reaktiven Bereitstellung der Historie innerhalb der gesamten Applikation.
- **Daten-Persistenz:** Anbindung an den `localStorage` des Browsers, um den Verlauf über Sitzungen und Seiten-Reloads hinweg dauerhaft zu speichern.
- **Kapazitäts-Limitierung:** Implementierung einer Logik zur Begrenzung auf exakt 20 Einträge mittels `unshift` (Hinzufügen am Anfang) und `slice`.
- **Historie-Komponente:** Erstellung der `CalculatorHistory` zur tabellarischen Anzeige der letzten Berechnungen inklusive Zeitstempel.
- **Interaktions-Workflow:** Integration einer "Calculate & Save"-Funktion, die valide Ergebnisse erst nach Bestätigung oder Abschluss in den permanenten Verlauf übernimmt.
- **Verwaltungs-Features:** Bereitstellung einer Funktion zum vollständigen Leeren des Verlaufs, inklusive automatischer Aktualisierung der UI und des lokalen Speichers.

## Sicherheit und Überwachungslogik

- **Routenschutz-Optimierung:** Überarbeitung der Route-Guards zur automatisierten Bereinigung des Nutzer-Status bei unbefugtem Zugriff.
- **State-Cleanup:** Integration der `logout()` Funktion innerhalb der Guards, um sicherzustellen, dass ungültige Sessions vollständig aus dem `localStorage` und den Signals entfernt werden.
- **Automatisierte Weiterleitung:** Implementierung eines strikten Redirect-Workflows zur Login-Seite, falls die Authentifizierung oder die Rollenprüfung (`admin`) fehlschlägt.
- **User-Feedback:** Integration von Benachrichtigungen bei Rollen-Konflikten vor der automatischen Abmeldung.

## Abschluss-Status:

Alle Anforderungen der Aufgabenstellung wurden erfüllt. Die Trennung von Fachlogik und Darstellung ist durch Unit-Tests bewiesen. Die Anwendung ist durch ein Rollenmodell (Admin/User) gesichert und persistent gegenüber Seiten-Reloads.
