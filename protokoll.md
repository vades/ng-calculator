# Protokoll

## 1 Implementierung der Berechnungslogik

- **Erstellung der Kernlogik:** `CalculationService.ts` als framework-unabhängige TypeScript-Klasse implementiert.
- **Grundrechenarten:** Funktionen für Addition, Subtraktion, Multiplikation und Division erstellt.
- **Tokenisierung:** Logik zur Zerlegung von Eingabestrings in Operanden und Operatoren mittels Regular Expressions entwickelt.
- **Shunting-Yard-Algorithmus:** Implementierung des Algorithmus zur Überführung von Infix-Notation in die Umgekehrte Polnische Notation (RPN) unter Berücksichtigung von Operatorrangfolge und Klammersetzung.
- **RPN-Evaluator:** Stack-basierte Logik zur Berechnung des finalen Ergebnisses aus der RPN-Queue umgesetzt.
- **Fehlerbehandlung:** Validierung von Ausdrücken und Absicherung gegen Division durch Null integriert.
- **Unit-Testing:** Verifizierung der mathematischen Korrektheit durch automatisierte Tests (Jasmine/Karma) für einfache und komplexe Schachtelungen.
- **Architektur-Check:** Sicherstellung der vollständigen Entkopplung von Angular-Abhängigkeiten zur Gewährleistung der Testbarkeit und Portabilität.
