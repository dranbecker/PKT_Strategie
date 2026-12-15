# Patient Journey der Parkinson-Komplexbehandlung

> **Status:** Konzept\
> **Bezug:** OPS 8-97d.1 (14–20 Behandlungstage) als Regelfall.
> Die PKT wird **pro Behandlungstag** vergütet. Jeder Tag muss daher
> OPS-konform nachweisbar und therapeutisch genutzt sein.

Die Patient Journey beschreibt den gesamten Behandlungspfad in
**12 Phasen** – von der ersten Kontaktaufnahme (Sekretariat oder über die Parkinson-Ambulanz)
bis zur langfristigen Patientenbindung. Für jede Phase ist festgelegt:

- **Ziel** der Phase
- **Owner** (verantwortlich für das Ergebnis, „A" in der
  [RACI-Matrix](raci-matrix.md))
- **Beteiligte** Berufsgruppen
- **Input → Output**
- **Redundanzvermeidung:** Was wird hier *nicht* mehr doppelt gemacht?
- **OPS-Bezug**, soweit relevant

Abkürzungen der Berufsgruppen: siehe [README](README.md#verwendete-abkürzungen).

---

## Überblick

| # | Phase | Zeitpunkt | Owner | Durchführung (R) |
|---|---|---|---|---|
| 1 | Erstkontakt Ambulanz | vor Aufnahme | ÄD | ÄD |
| 1.1 | Erstkontakt Sekretariat (Einweisung) | vor Aufnahme | SE, PA | SE |
| 2 | Indikation & Anmeldung | vor Aufnahme | ÄD | ÄD, PA |
| 3 | Pre-Admission | 2–4 Wochen vor Aufnahme | PA | PA, PN |
| 4 | Aufnahmetag / Onboarding | Tag 1 | ÄD | PA, PF, PN |
| 5 | Screening & Informationssammlung | Tag 1–2 | PA | alle Therapiebereiche |
| 6 | ICF-Zielformulierung & GAS | bis Tag 3 | ÄD | PA (Moderation), Therapiebereiche |
| 7 | Therapieplanung | Tag 2–3 | ÄD | PA, Therapiekoordination |
| 8 | Therapiedurchführung & Monitoring | Werktage bis Entlassung (Therapie nur Mo–Fr) | ÄD | alle |
| 9 | Wöchentliche Teambesprechung | je Behandlungswoche, fester Wochentag | ÄD | PA (Moderation/Protokoll) |
| 10 | Entlassplanung | ab Tag 1, fixiert Woche 2 | ÄD | SD, PN, PA |
| 11 | Entlassung | Tag 14–20 | ÄD | PA, PN, KP |
| 12 | Nachsorge & Patientenbindung | nach Entlassung, jährlich | PN | PN, PA, SD |

Die Umsetzung je Phase ist in den [Arbeitspaketen PKT 3.0](../arbeitspakete/README.md#patient-journey-und-zuständigkeiten)
beschrieben – mit Verantwortung (A/R) und Fortschritt.

---

## Phase 1 – Erstkontakt in der Parkinson-Ambulanz

**Ziel:** Klärung, ob eine Parkinson-Komplexbehandlung die geeignete
Versorgungsform ist und welche Fragestellungen sie beantworten soll.

- **Owner:** ÄD (Ermächtigungsambulanz)
- **Beteiligte:** PA (Vorbereitung der Unterlagen), ggf. PN
  (Beratung zu Device-Therapien)
- **Input:** Überweisung, Vorbefunde, Medikationsplan, Anliegen der
  Patientin oder des Patienten
- **Output:** dokumentierte **Behandlungsfragestellung**
  (z. B. Fluktuationen, Gangstörung/Stürze, Device-Evaluation,
  nichtmotorische Symptome), erste Einschätzung der Eignung

**Redundanzvermeidung:** Die Ambulanzdokumentation ist der Startpunkt
der ANAP. Was hier erhoben wurde, wird bei der Aufnahme nicht erneut
erfragt, sondern nur aktualisiert.

## Phase 1.1 – Erstkontakt über das Sekretariat (Einweisung)

**Ziel:** Patientinnen und Patienten, die nicht über die Parkinson-Ambulanz,
sondern mit einer Einweisung kommen, werden strukturiert erfasst und in
Phase 2 übergeben.

- **Owner:** SE, PA
- **Durchführung:** SE (Sekretariat und Aufnahmemanagement)
- **Output:** Anfrage bzw. Einweisung erfasst, Weitergabe zur Indikation
  und Anmeldung

Details werden in den Arbeitspaketen
[AP 1.1 Pre-Onboarding](../arbeitspakete/ap-1-1-pre-onboarding-datenerfassung.md) und
[AP 1.1.4 Medikationsplan und Vorab-Informationen](../arbeitspakete/ap-1-1-4-bundeseinheitlicher-medikationsplan.md)
erarbeitet.

**Redundanzvermeidung:** Wie in Phase 1 werden die hier erfassten Angaben
in die ANAP übernommen und nicht erneut erfragt.

## Phase 2 – Indikation & Anmeldung

**Ziel:** Verbindliche Indikationsstellung und terminierte Aufnahme.

- **Owner:** ÄD (Fachärztin/Facharzt Neurologie)
- **Beteiligte:** PA (Terminierung, Belegungsabstimmung),
  Patientenaufnahme/Verwaltung
- **Output:** Aufnahmetermin, Behandlungsauftrag, Priorisierung,
  Anlage der **neurologischen Aufnahmeplanung (ANAP)**

**Redundanzvermeidung:** Die Indikation wird einmal ärztlich gestellt
und in der ANAP dokumentiert; alle weiteren Phasen beziehen sich darauf.

## Phase 3 – Pre-Admission (Vorbereitung vor Aufnahme)

**Ziel:** Bei Aufnahme liegen alle Unterlagen, Fragebögen und die
Medikationsübersicht bereits vor. Der erste stationäre Tag wird für
Untersuchung und Behandlung genutzt, nicht für das Sammeln von Papier.

- **Owner:** PA
- **Beteiligte:** PN (Vorab-Kontakt, Medikations- und Symptomtagebuch;
  bis zur Stellenbesetzung: PA), SD (bei Hinweis auf soziale Problemlage)
- **Aufgaben:**
  - Vervollständigung der **ANAP**: Fragestellungen, Vorerkrankungen,
    Vorbefunde, Sicherheitsaspekte
  - Anforderung fehlender Vorbefunde (Bildgebung, Labor, Arztbriefe,
    Device-Protokolle)
  - Versand der **patientenberichteten Fragebögen**: PDQ-39, WHODAS 2.0,
    FOG-Q (zur Rücksendung oder digitalen Erfassung)
  - Versand eines **Medikations- und On/Off-Tagebuchs** (3 Tage vor
    Aufnahme)
  - Abfrage von Kontaktperson/Angehörigen, Hilfsmitteln, Pflegegrad
    (Triggerfragen für SD)
- **Output:** vollständige ANAP, vorbereitete **diagnostische
  Arbeitsliste** (siehe [Screening Diagnostik](../screening/screening_diagnostik.md)),
  Fragebögen und Tagebuch

**Redundanzvermeidung:** Fragebögen werden nur einmal ausgefüllt
(Baseline). Die Stammdaten zu Kontaktpersonen, Hilfsmitteln und
Pflegegrad werden einmal erfasst und von PF, SD und ET genutzt.

## Phase 4 – Aufnahmetag / Onboarding

**Ziel:** Sichere Aufnahme, Orientierung für Patientin/Patient und
Angehörige, lückenlose Fortführung der Parkinson-Medikation.

- **Owner:** ÄD
- **Durchführung:**
  - **PA:** strukturierte Aufnahmeanamnese (Abgleich mit ANAP),
    körperliche und neurologische Untersuchung, MDS-UPDRS III
    (Delegation), Anordnungsvorbereitung Diagnostik
  - **PF/PN:** pflegerische Aufnahme, **Medikationsanamnese mit exakten
    Einnahmezeiten**, Sicherstellung der zeitkritischen Medikation,
    Stations-Onboarding (Tagesablauf, Therapieplan, Ansprechpartner)
  - **ÄD:** Visite, Freigabe der Anordnungen, Plausibilisierung der
    Behandlungsfragestellung
- **Output:** freigegebene Aufnahmedokumentation, Medikationsplan
  stationär, Onboarding-Mappe

**Redundanzvermeidung:** Die Medikationsanamnese wird **einmal** durch
PN/PF erhoben (vgl. [Medikationsreview bei Aufnahme](../medikationsmanagement/aufnahme-medikationsreview.md))
– ÄD und KP nutzen sie, statt neu zu fragen. Die ärztliche Anamnese
durch PA baut auf der ANAP auf.

## Phase 5 – Screening & Informationssammlung (Tag 1–2)

**Ziel:** Alle Berufsgruppen haben innerhalb von 48 Stunden ihr
Screening durchgeführt; Auffälligkeiten sind gezielt vertieft oder
weitergeleitet.

- **Owner:** PA (Vollständigkeit und Zusammenführung)
- **Durchführung** nach den [Screenings der Berufsgruppen](../screening/README.md):

| Berufsgruppe | Screening | Fokus |
|---|---|---|
| ÄD / PA | [Diagnostik](../screening/screening_diagnostik.md) | ANAP-Arbeitsliste, Orthostase, Kardiales, PNP |
| PN / PF | [Parkinson-Nurse](../screening/screening_pdnurse.md) | Medikation, Fluktuationen, autonome Symptome, Device |
| PT | [Physiotherapie](../screening/screening_physiotherapie.md) | Gang, Gleichgewicht, Sturz, Freezing, Transfers |
| ET | [Ergotherapie](../screening/screening_ergotherapie.md) | ADL, Feinmotorik, Hilfsmittel, Fatigue |
| NP | [Neuropsychologie](../screening/screening_neuropsychologie.md) | Kognition, Stimmung, Impulskontrolle, Psychose, Delir |
| SD | [Sozialdienst](../screening/screening_sozialmedizin.md) | Häusliche Versorgung, Pflegegrad, Anschlussversorgung |
| LO | [Logopädie](../screening/screening_logopaedie.md) | Stimme, Sprechen, Schlucken, Speichel |
| KP | [STRIP-PD](../medikationsmanagement/strip-pd.md), Phase 1 + 3 | Systematische Medikationsanalyse |
| PF / EB | [Ernährung](../screening/screening_ernaehrung.md) | Basis-Screening durch Pflege; Gewicht, Mahlzeiten und Levodopa, Obstipation |

- **Output:** vollständiges interprofessionelles Aufnahmeprofil
  (ein gemeinsames Dokument/Formular, keine parallelen Berichte)

**Redundanzvermeidung:** Jede Berufsgruppe screent **nur ihren
Kernbereich** und liest die Befunde der anderen. Überschneidungen
(z. B. Sturzrisiko, Kognition im Alltag) werden über die
[Datenhoheit](raci-matrix.md#datenhoheit-single-source-of-truth)
aufgelöst.

## Phase 6 – ICF-Zielformulierung & Goal Attainment Scaling (bis Tag 3)

**Ziel:** 3–5 gemeinsam mit der Patientin bzw. dem Patienten
vereinbarte, alltagsrelevante Behandlungsziele, messbar gemacht.

- **Owner:** ÄD (Behandlungsleitung)
- **Durchführung:** PA moderiert die Zielvereinbarung; jede beteiligte
  Therapie bringt ihren Zielvorschlag aus dem Screening ein
- **Output:** **ICF-Zielmatrix** mit GAS-Skalierung (−2 bis +2) je Ziel,
  Zuordnung der verantwortlichen Berufsgruppe je Ziel

Details: [ICF-Ziele und Messung](icf-ziele-und-messung.md)

**Redundanzvermeidung:** Es gibt **eine** gemeinsame Zielliste statt
berufsgruppenspezifischer Ziellisten in getrennten Dokumenten.

## Phase 7 – Therapieplanung (Tag 2–3)

**Ziel:** Individueller Therapieplan, der die Ziele adressiert und die
OPS-Mindestmerkmale sicher erfüllt.

- **Owner:** ÄD
- **Durchführung:** PA mit Therapiekoordination; Auswahl der
  Interventionen aus dem Therapie-Index (73 Interventionen, z. B. LSVT
  BIG/LOUD, Cueing, ADL-Training, CBT-I, EMST)
- **Pflicht-Prüfpunkte (OPS 8-97d):**
  - [ ] mindestens **3 Therapiebereiche**, davon PT **oder** ET
  - [ ] mindestens **7,5 Stunden pro Woche**
  - [ ] davon mindestens **5 Stunden Einzeltherapie**
  - [ ] **Verteilung auf die Werktage:** An Wochenenden und Feiertagen
    finden keine Therapien statt. Jede Behandlungswoche (7 Tage) enthält
    5 Werktage → **Ø 1,5 h Therapie je Werktag, davon ≥ 1 h
    Einzeltherapie**. In Wochen mit Feiertag (4 Werktage): Ø 1,9 h je
    Werktag, davon ≥ 1,25 h Einzeltherapie
  - [ ] Aufnahme- und Entlasstag mit geringerem Therapieanteil werden
    an den übrigen Werktagen derselben Behandlungswoche ausgeglichen;
    die Therapieminuten werden täglich gegen das Wochenmittel geprüft
    (PA)
  - [ ] Behandlungsleitung durch Fachärztin/Facharzt Neurologie
    dokumentiert
- **Output:** Wochentherapieplan je Patientin/Patient

## Phase 8 – Therapiedurchführung & Monitoring (Werktage bis zur Entlassung)

**Ziel:** Wirksame Therapie, laufende Anpassung, sichere Medikation.

- **Owner:** ÄD
- **Durchführung:**
  - **Therapiebereiche** (PT, ET, LO, NP, PSY, SKM): Durchführung der
    geplanten Interventionen, Dokumentation von Minuten und
    Einzel-/Gruppenformat
  - **PN/PF:** strukturiertes **On/Off- und Dyskinesie-Monitoring**
    (Uhrzeit-bezogen), Edukation, Device-Betreuung
  - **KP + ÄD:** STRIP-PD Phasen 4–5 (Shared Decision-Making,
    Implementation) – Medikationsentscheidung durch ÄD
  - **PA:** Abarbeitung der diagnostischen Arbeitsliste,
    Visitenvorbereitung, ggf. L-Dopa-Test-Organisation
- **Output:** fortlaufende Verlaufsdokumentation, [Monitoring](../medikationsmanagement/monitoring.md)

**Redundanzvermeidung:** Beobachtungen aller Berufsgruppen zu
Fluktuationen fließen in **ein** zeitbezogenes Monitoring-Protokoll
statt in getrennte Verlaufseinträge.

## Phase 9 – Wöchentliche Teambesprechung

**Ziel:** OPS-konforme, patientenbezogene Besprechung mit
Dokumentation der bisherigen Ergebnisse und weiteren Ziele je
Behandlungswoche.

- **Owner:** ÄD – Leitung durch die Oberärztin bzw. den Oberarzt
- **Durchführung:** **Die PA bereitet am Vortag die ICF-Zielmatrix
  vor** (GAS-Zwischenstand, Anpassung der Ziele, offene Punkte der
  diagnostischen Arbeitsliste) und moderiert und protokolliert die
  Besprechung. Ist die PA am Tag der Teambesprechung nicht anwesend,
  trägt eine Assistenzärztin bzw. ein Assistenzarzt die Beschlüsse
  direkt in die vorbereitete Zielmatrix ein.
- **Format:** je Patientin/Patient ca. 5–8 Minuten, feste Struktur:
  1. Ziele und GAS-Zwischenstand
  2. relevante neue Befunde (nur Abweichungen)
  3. Medikationsänderungen und Effekt
  4. Entlassperspektive
  5. Beschlüsse mit Verantwortlichen
- **Output:** Teambesprechungsprotokoll je Behandlungswoche (OPS-Nachweis)

**Redundanzvermeidung:** Kein nachträgliches Abschreiben: Das Protokoll
**ist** die aktualisierte Zielmatrix und dient später als Quelle für den
Arztbrief.

## Phase 10 – Entlassplanung (ab Tag 1, fixiert in Woche 2)

**Ziel:** Nahtloser Übergang in die häusliche oder weiterführende
Versorgung.

- **Owner:** ÄD
- **Durchführung:**
  - **SD:** Anschlussversorgung, Pflegegrad, Reha, Hilfsmittelanträge
  - **PN:** Medikationsedukation, Einnahmetraining, Device-Schulung
    Patient/Angehörige
  - **ET/PT:** Hilfsmittel, Heimübungsprogramm, Wohnraumempfehlungen
  - **PA:** Terminplanung Nachsorge, Vorbereitung Arztbrief-Entwurf
- **Output:** Entlassplan mit festem Entlassdatum (spätestens Tag 7
  festgelegt)

## Phase 11 – Entlassung (Tag 14–20)

**Ziel:** Vollständige, konsistente Entlassdokumente aus einer Quelle.

- **Owner:** ÄD
- **Durchführung:**
  - **PA:** **Arztbrief-Entwurf** aus den strukturierten Daten
    (Aufnahmeprofil, Zielmatrix mit GAS-Ergebnis, Kernset-Assessments,
    diagnostische Arbeitsliste)
  - **KP + ÄD:** finale Medikationsprüfung
    ([Entlassmanagement](../medikationsmanagement/entlassmanagement.md)),
    bundeseinheitlicher Medikationsplan mit exakten Einnahmezeiten
  - **PN:** Abschlussedukation, Übergabe an ambulante Versorgung
  - **Therapien:** kurze standardisierte Abschlussbefunde
    (Assessment Entlassung + Empfehlung)
  - **ÄD:** Prüfung, Korrektur, Freigabe
- **Output:** Arztbrief, Medikationsplan, Therapieempfehlungen,
  Heimübungsprogramm, Nachsorgetermine

**Redundanzvermeidung:** Therapieberichte werden nicht als separate
Freitexte verfasst, sondern als strukturierte Abschnitte, die direkt in
den Arztbrief-Entwurf übernommen werden.

## Phase 12 – Nachsorge & Patientenbindung

**Ziel:** Stabilisierung des Behandlungserfolgs, frühe Erkennung von
Verschlechterung, langfristige Bindung an Zentrum und Netzwerk.

- **Owner:** PN (bis zur Stellenbesetzung: PA)
- **Bausteine:**
  - **Telefon-Follow-up** nach **1, 6 und 12 Wochen** (strukturiert:
    Medikation, Fluktuationen, Stürze, Umsetzung Heimprogramm)
  - **Netzwerk-Übergabe** an das ParkinsonNetz Rhein-Neckar PLUS,
    niedergelassene Neurologie, Hausarzt, ambulante Therapien
  - **Digitale Anbindung** (z. B. Portal/App für Fragebögen,
    Symptomtagebuch, Tele-Kontakt)
  - **Jährliche Verlaufsmessung WHODAS 2.0 und PDQ-39**
    (digital oder postalisch, Auswertung durch PA)
  - Einladung zu Angeboten wie dem RheinNeckar Parkinson-Tag und
    Schulungsformaten
- **Output:** Verlaufsdaten, frühzeitige Wiedervorstellung in der
  Ambulanz bei Bedarf (zurück zu Phase 1)

---

## Zeitstrahl – Beispiel 17 Tage, Aufnahme am Mittwoch

Das Beispiel zeigt eine **Aufnahme am Mittwoch** mit **Teambesprechung
am Freitag** und einem Aufenthalt von 17 Tagen: Jede der drei
Behandlungswochen (Mi–Di) enthält 5 Werktage und einen Freitag, die
Entlassung fällt auf den dritten Freitag.

**An Wochenenden und Feiertagen finden keine Therapien statt**; es gilt
der Bereitschaftsdienst. Pflegerisches Medikations- und
Fluktuationsmonitoring läuft weiter.

| Tag | Wochentag | Schwerpunkt | Wer |
|---|---|---|---|
| −28 bis −1 | – | Pre-Admission: ANAP, Vorbefunde, Fragebögen, Tagebuch | PA (bis zur Besetzung einer PN-Stelle auch PN-Anteile) |
| 1 | Mi | Aufnahme, Medikationsanamnese, MDS-UPDRS III, Onboarding, erste Screenings | PA, PF, ÄD |
| 2 | Do | Screenings abgeschlossen, Kernset-Assessments (Baseline), STRIP-PD-Analyse | alle, KP |
| 3 | Fr | **Teambesprechung Woche 1:** Zielvereinbarung ICF + GAS, Therapieplan mit OPS-Check, Entlassdatum | OA (Leitung), PA |
| 1–3 | Mi–Fr | Therapie Ø 1,5 h/Werktag (Rest der Woche 1 an Mo–Di, Tag 6–7) | alle |
| 4–5 | Sa–So | **keine Therapie**; Monitoring durch Pflege, Bereitschaftsdienst | PF |
| 6–10 | Mo–Fr | Therapie Ø 1,5 h/Werktag, davon ≥ 1 h Einzel; Medikationsfeinjustierung | alle |
| 10 | Fr | **Teambesprechung Woche 2** | OA, PA |
| 11–12 | Sa–So | **keine Therapie**; Monitoring durch Pflege | PF |
| 13–17 | Mo–Fr | Therapie Ø 1,5 h/Werktag; Kernset-Assessments (Entlassung, Tag 15–16), GAS-Bewertung | alle |
| 16 | Do | Arztbrief-Entwurf, Medikationsplan, Abschlussedukation | PA, KP, PF |
| 17 | Fr | **Teambesprechung Woche 3** (Abschluss), Entlassung nach oberärztlicher Freigabe | OA, PA |
| +7 / +42 / +84 | – | Telefon-Follow-up | PN (übergangsweise PA) |
| +1 Jahr | – | WHODAS 2.0 + PDQ-39, ggf. Wiedervorstellung | PA, PN |

**Andere Aufnahmetage (Beispiele):**

- **Dienstag:** erste Teambesprechung an Tag 4 (Fr); die
  Zielvereinbarung liegt davor. Behandlungswoche Di–Mo.
- **Donnerstag:** erste Teambesprechung bereits an Tag 2 (Fr) – dort
  nur Vorstellung und Zielentwurf; die Zielvereinbarung wird Anfang
  Woche 2 abgeschlossen. Behandlungswoche Do–Mi.

**Therapie-Rechnung je Behandlungswoche:** 7,5 h ÷ 5 Werktage =
Ø 1,5 h je Werktag, davon ≥ 1 h Einzeltherapie. Jede Behandlungswoche
(7 Tage ab Aufnahme) enthält unabhängig vom Aufnahmetag genau 5
Werktage, in Feiertagswochen entsprechend weniger.

---

## OPS-8-97d-Nachweis in der Journey

| Mindestmerkmal | Verankert in |
|---|---|
| Fachärztliche neurologische Behandlungsleitung | Phase 4, 6, 7, 9 (ÄD als Owner) |
| Vorhaltung PT und ET | Phase 5, 8 |
| Wöchentliche Teambesprechung mit Ergebnissen und Zielen | Phase 9 |
| ≥ 3 Therapiebereiche | Phase 7 (Prüfpunkt) |
| PT oder ET unter den eingesetzten Bereichen | Phase 7 (Prüfpunkt) |
| ≥ 7,5 h Therapie pro Woche | Phase 7, 8 (Minutendokumentation) |
| davon ≥ 5 h Einzeltherapie | Phase 7, 8 |
| ≥ 7 Behandlungstage | Phase 2 (Planung), 11 |
