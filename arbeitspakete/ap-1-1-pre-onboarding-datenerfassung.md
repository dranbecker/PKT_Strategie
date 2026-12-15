# AP 1.1 · Pre-Onboarding: Datenerfassung

> **Status:** in Arbeit\
> **Fortschritt:** 1 von 7 Aufgaben erledigt\
> **Journey-Phasen:** [1 Erstkontakt Ambulanz](../prozesse/patient-journey.md#phase-1--erstkontakt-in-der-parkinson-ambulanz), [1.1 Erstkontakt Sekretariat (Einweisung)](../prozesse/patient-journey.md#phase-11--erstkontakt-über-das-sekretariat-einweisung), [2 Indikation & Anmeldung](../prozesse/patient-journey.md#phase-2--indikation--anmeldung), [3 Pre-Admission](../prozesse/patient-journey.md#phase-3--pre-admission-vorbereitung-vor-aufnahme)\
> **Quelle:** Kick-off-Arbeitstreffen PKT 3.0, Protokollabschnitt 1.1

[← Übersicht der Arbeitspakete](README.md)

## Verantwortung

| RACI | Rolle |
|---|---|
| **A** – Accountable (verantwortet das Ergebnis) | Chefarzt |
| **R** – Responsible (führt durch) | Chefarzt |

Bei zwei Genannten im Protokoll („A&R“) ist die zuerst genannte Rolle Accountable, beide sind
Responsible. Die Rollen sind im [Abkürzungsverzeichnis](../ABKUERZUNGEN.md) und in den
[Rollenprofilen](../rollen/) beschrieben.

## Ziel

Die Datenerhebung ist **vor dem stationären Aufenthalt** abgeschlossen. Fragebögen und Vorab-Dokumente liegen bei Aufnahme vollständig und für alle Berufsgruppen sichtbar in Orbis vor.

## Inhalte aus dem Kick-off

### 1.1.1 Erfassung der Fragebögen

- **Hintergrund:** Genutzt werden zwei Fragebögen, PDQ-39 und WHODAS 2.0. Zwei Use Cases für
  Power-Automate-Flows sind beantragt.
- **Fragestellung:** Es gibt analoge und digitale Fragebögen. Wie werden sie zusammengeführt,
  damit die Daten konsistent sind?
- **Ideen:**
  - Telefonischer Kontakt in der Woche vor der Aufnahme, ggf. mit vereinbartem Telefontermin.
    Füllt eine Patientin oder ein Patient die Fragebögen nicht vorab digital aus, nimmt (ggf.)
    die PA vor Tag 1 Kontakt auf und füllt sie gemeinsam aus – Zuständigkeit noch nicht final.
  - Versandzeitpunkt: Ausfüllen **höchstens 14 Tage vor Aufnahme**.
  - Wer muss den Bogen nicht (erneut) ausfüllen? Z. B. Patientinnen und Patienten der Ambulanz,
    die anschließend stationär kommen – **Ambulanzpatienten mitdenken**.

### 1.1.2 Schnittstelle „Vorab-Dokumente“ zu Orbis

- **Fragebogen:** Wie werden Fragebogen und Ergebnisse in Orbis für alle Fachgruppen dargestellt?
- **Weitere Vorab-Dokumente:** siehe [AP 1.1.4](ap-1-1-4-bundeseinheitlicher-medikationsplan.md);
  außerdem Unterstützungsbedarf in der häuslichen Versorgung (Toilette, Waschen …).

### 1.1.3 KKH-Park-Schablone / Steckbrief

Eigenes Arbeitspaket: [AP 1.1.3](ap-1-1-3-kkh-park-schablone.md).

## Bezug zum Gesamtprojekt

Bei der Erarbeitung werden die Punkte der jeweiligen Journey-Phase mitgedacht:

- [3 Pre-Admission](../prozesse/patient-journey.md#phase-3--pre-admission-vorbereitung-vor-aufnahme) – Versand der Fragebögen (PDQ-39, WHODAS 2.0, FOG-Q), Medikations- und On/Off-Tagebuch, Triggerfragen für den SD
- [1 Erstkontakt Ambulanz](../prozesse/patient-journey.md#phase-1--erstkontakt-in-der-parkinson-ambulanz), [1.1 Erstkontakt Sekretariat (Einweisung)](../prozesse/patient-journey.md#phase-11--erstkontakt-über-das-sekretariat-einweisung) und [2 Indikation & Anmeldung](../prozesse/patient-journey.md#phase-2--indikation--anmeldung) – Ambulanzdokumentation bzw. Einweisung als Startpunkt der ANAP
- [Datenhoheit (Single Source of Truth)](../prozesse/raci-matrix.md#datenhoheit-single-source-of-truth) – PROMs: Owner PA, Zeitpunkte Pre-Admission, Entlassung, jährlich
- [Kernset-Assessments](../prozesse/icf-ziele-und-messung.md#kernset-assessments) – PDQ-39, WHODAS 2.0, FOG-Q als patientenberichteter Teil des Kernsets
- [E-002 PA verantwortet Pre-Admission](../ENTSCHEIDUNGEN.md#e-002--physician-assistance-verantwortet-pre-admission-und-dokumentationsfluss) und [E-003 GAS plus schlankes Kernset](../ENTSCHEIDUNGEN.md#e-003--zielmessung-mit-gas-plus-schlankem-kernset)
- [Rollenprofil Physician Assistance](../rollen/physician-assistance.md) – Pre-Admission als Kernaufgabe
- [ICF-Mapping PDQ-39/WHODAS 2.0](../werkzeuge/icf/icf-mapping-pdq39-whodas.json) – Abbildung der Fragebogen-Items auf ICF-Codes
- [PARson – Roadmap](../werkzeuge/parson/roadmap.md) – digitale Erfassung von Fragebögen als spätere Ausbaustufe

## Aufgaben und Fortschritt

- [x] Zwei Use Cases für Power-Automate-Flows (digitale Fragebögen) beantragt
- [ ] Zusammenführung analoger und digitaler Fragebögen festlegen (Datenkonsistenz, ein Datensatz je Erhebung)
- [ ] Versandzeitpunkt verbindlich festlegen (Vorschlag: Ausfüllen höchstens 14 Tage vor Aufnahme)
- [ ] Telefonkontakt in der Woche vor Aufnahme regeln, inkl. Zuständigkeit (PA vorgeschlagen, nicht final)
- [ ] Ausnahmeregel festlegen: wer nicht erneut ausfüllen muss (z. B. kürzlich erhobene Ambulanzdaten)
- [ ] Darstellung der Fragebogenergebnisse in Orbis für alle Fachgruppen klären
- [ ] Abfrage des häuslichen Unterstützungsbedarfs in die Vorab-Dokumente aufnehmen

## Abhängigkeiten

- [AP 1.1.3 KKH-Park-Schablone](ap-1-1-3-kkh-park-schablone.md) legt fest, welche Daten vorab erhoben werden
- [AP 1.1.4 Medikationsplan](ap-1-1-4-bundeseinheitlicher-medikationsplan.md) liefert die übrigen Vorab-Dokumente
- [AP 9 Digitalisierung](ap-9-digitalisierung.md) – Power-Automate-Flows

## Offene Fragen

- Zuständigkeit für den Telefonkontakt vor Aufnahme (PA oder andere Rolle) [XX]
- Ab welchem Abstand gelten Ambulanzdaten als aktuell genug? [XX]

## Verlauf

| Datum | Eintrag |
|---|---|
| 2026-12-15 | Arbeitspaket aus dem Kick-off angelegt; bereits erledigte Punkte laut Protokoll abgehakt |
| 2026-12-15 | Journey-Phase 1.1 (Erstkontakt Sekretariat) ergänzt |
