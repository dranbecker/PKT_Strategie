# AP 1.1.3 · KKH-Park-Schablone / Steckbrief

> **Status:** in Arbeit\
> **Fortschritt:** 1 von 6 Aufgaben erledigt\
> **Journey-Phasen:** [3 Pre-Admission](../prozesse/patient-journey.md#phase-3--pre-admission-vorbereitung-vor-aufnahme), [4 Aufnahmetag / Onboarding](../prozesse/patient-journey.md#phase-4--aufnahmetag--onboarding), [5 Screening & Informationssammlung](../prozesse/patient-journey.md#phase-5--screening--informationssammlung-tag-12)\
> **Quelle:** Kick-off-Arbeitstreffen PKT 3.0, Protokollabschnitt 1.1.3

[← Übersicht der Arbeitspakete](README.md)

## Verantwortung

| RACI | Rolle |
|---|---|
| **A** – Accountable (verantwortet das Ergebnis) | Chefarzt |
| **R** – Responsible (führt durch) | Chefarzt |

Bei zwei Genannten im Protokoll („A&R“) ist die zuerst genannte Rolle Accountable, beide sind
Responsible. Die Rollen sind im [Abkürzungsverzeichnis](../ABKUERZUNGEN.md) und in den
[Rollenprofilen](../rollen/) beschrieben.

_Das Protokoll nennt für 1.1.3 keine eigenen Verantwortlichen; übernommen aus AP 1.1._

## Ziel

Eine **einheitliche Schablone** für Wiederkehrer und Neupatienten: der feste Datensatz, den wir bei jeder Person mit Parkinson immer erheben. Die Schablone erfindet keine neuen Erhebungen, sondern bündelt die Daten, die laut Datenhoheit, Screenings und Kernset ohnehin erhoben werden, in einem Steckbrief.

## Inhalte aus dem Kick-off

- Für **Wiederkehrer und Neupatienten**.
- Einheitliche Schablone, u. a.:
  - Sturz
  - kognitive Risikofaktoren
  - …
- **PDQ-39 und WHODAS 2.0 bleiben erhalten**; andere Fragebögen werden noch einmal gesichtet.

## Bestehende Grundlage im Projekt

Die Schablone ist **das Sammeln der Daten, die wir immer erheben**. Diese Daten sind im
Projekt bereits beschrieben; die Schablone fasst sie zusammen:

| Baustein der Schablone | Bereits definiert in | Owner laut Datenhoheit |
|---|---|---|
| Behandlungsfragestellung, Vorerkrankungen, Vorbefunde | [ANAP](../ABKUERZUNGEN.md), [Screening Diagnostik](../screening/screening_diagnostik.md) | PA (ÄD freigegeben) |
| Medikation mit Einnahmezeiten | [Medikamenten-Review bei Aufnahme](../medikationsmanagement/aufnahme-medikationsreview.md), [Orbis 02](../werkzeuge/orbis/02-medikationsanamnese.txt) | PN (übergangsweise PA) |
| Neurologischer Befund, MDS-UPDRS III | [Orbis 01](../werkzeuge/orbis/01-aufnahme-aerztlich-pa.txt), [Kernset](../prozesse/icf-ziele-und-messung.md#kernset-assessments) | PA (ÄD freigegeben) |
| PROMs: PDQ-39, WHODAS 2.0, FOG-Q | [Kernset](../prozesse/icf-ziele-und-messung.md#kernset-assessments), [ICF-Mapping](../werkzeuge/icf/icf-mapping-pdq39-whodas.json) | PA |
| **Sturz**, Gang, Gleichgewicht, Freezing | [Screening Physiotherapie](../screening/screening_physiotherapie.md) (TUG, Mini-BESTest) | PT |
| **Kognitive Risikofaktoren**, Stimmung, Impulskontrolle, Delir | [Screening Neuropsychologie](../screening/screening_neuropsychologie.md) (MoCA) | NP |
| ADL, Feinmotorik, Hilfsmittel | [Screening Ergotherapie](../screening/screening_ergotherapie.md) | ET |
| Sprechen, Stimme, Schlucken | [Screening Logopädie](../screening/screening_logopaedie.md) | LO |
| Fluktuationen, autonome Symptome, Device | [Screening Parkinson Nurse](../screening/screening_pdnurse.md) | PN / PF |
| Soziale Situation, Pflegegrad, Wohnen | [Screening Sozialdienst](../screening/screening_sozialmedizin.md) | SD |
| Ernährungsstatus | [Screening Ernährung](../screening/screening_ernaehrung.md) | EB / PF |
| Kontaktpersonen, Angehörige | [Datenhoheit](../prozesse/raci-matrix.md#datenhoheit-single-source-of-truth) | PF |

Vollständige Liste mit Zeitpunkten und lesenden Berufsgruppen:
[Datenhoheit (Single Source of Truth)](../prozesse/raci-matrix.md#datenhoheit-single-source-of-truth).
Die Zuordnung der Daten zu ICF-Codes zeigt der [ICF-Kreis](../werkzeuge/icf/index.html).

## Bezug zum Gesamtprojekt

Bei der Erarbeitung werden die Punkte der jeweiligen Journey-Phase mitgedacht:

- [Datenhoheit (Single Source of Truth)](../prozesse/raci-matrix.md#datenhoheit-single-source-of-truth) – zentrale Liste aller Datenobjekte mit Owner
- [Screenings der Berufsgruppen](../screening/README.md) – Prinzip „Screenen – Vertiefen – Weiterleiten“ ([E-007 Screenen – Vertiefen – Weiterleiten](../ENTSCHEIDUNGEN.md#e-007--screenings-nach-dem-prinzip-screenen--vertiefen--weiterleiten))
- [Kernset-Assessments](../prozesse/icf-ziele-und-messung.md#kernset-assessments) und [E-003 GAS plus schlankes Kernset](../ENTSCHEIDUNGEN.md#e-003--zielmessung-mit-gas-plus-schlankem-kernset) – kein Instrument doppelt erheben
- [E-001 Datenhoheit statt Mehrfach-Anamnese](../ENTSCHEIDUNGEN.md#e-001--datenhoheit-statt-mehrfach-anamnese)
- [3 Pre-Admission](../prozesse/patient-journey.md#phase-3--pre-admission-vorbereitung-vor-aufnahme), [4 Aufnahmetag / Onboarding](../prozesse/patient-journey.md#phase-4--aufnahmetag--onboarding), [5 Screening & Informationssammlung](../prozesse/patient-journey.md#phase-5--screening--informationssammlung-tag-12)
- [Orbis 01 – ärztliche Aufnahme (PA)](../werkzeuge/orbis/01-aufnahme-aerztlich-pa.txt), [Orbis 03 – Screenings der Berufsgruppen](../werkzeuge/orbis/03-screenings-berufsgruppen.txt), [Orbis 04 – Screening Parkinson Nurse](../werkzeuge/orbis/04-screening-parkinson-nurse.txt) – heutige Textbausteine, aus denen die Schablone entsteht
- [ICF-Kreis (Prototypen)](../werkzeuge/icf/index.html) und [E-013 Datenhoheit je ICF-Code](../ENTSCHEIDUNGEN.md#e-013--datenhoheit-je-icf-code-im-icf-kreis) – Darstellung im Langzeitverlauf

## Aufgaben und Fortschritt

- [x] PDQ-39 und WHODAS 2.0 als feste Bestandteile beibehalten
- [ ] Bausteine der Schablone aus der Datenhoheitstabelle übernehmen und abstimmen
- [ ] Sturz und kognitive Risikofaktoren als Pflichtfelder definieren
- [ ] Weitere Fragebögen sichten (Ergänzung oder bewusster Verzicht)
- [ ] Unterschiede Wiederkehrer / Neupatient festlegen (was wird nur aktualisiert?)
- [ ] Schablone als Orbis-Textbaustein bzw. Formular entwerfen und im Probelauf testen

## Abhängigkeiten

- Wird in [AP 2.1 Die ersten 48 h](ap-2-1-die-ersten-48h.md) und [AP 2.2 Tag 1](ap-2-2-tag-1.md) genutzt
- Speist die Zielarbeit in [AP 3.1 ICF-Core-Set](ap-3-1-icf-core-set-zielkatalog.md)

## Offene Fragen

- Welche weiteren Fragebögen werden geprüft? [XX]

## Verlauf

| Datum | Eintrag |
|---|---|
| 2026-12-15 | Arbeitspaket aus dem Kick-off angelegt; bereits erledigte Punkte laut Protokoll abgehakt |
