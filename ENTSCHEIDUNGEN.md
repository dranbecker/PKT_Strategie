# Entscheidungen

Festgehaltene Konzeptentscheidungen mit Alternativen und Begründung.
Nummern ohne Eintrag betreffen einrichtungsinterne Entscheidungen.

---

## E-001 · Datenhoheit statt Mehrfach-Anamnese

- **Datum:** 2026-09-30 · **Status:** beschlossen (Konzept)
- **Entscheidung:** Jedes Datenobjekt (Medikation, Sozialanamnese,
  Mobilität, PROMs …) hat genau einen Owner; alle anderen lesen.
- **Alternativen:** (a) Status quo – jede Berufsgruppe erhebt eigene
  Anamnese; (b) zentrale Aufnahme ausschließlich durch ÄD.
- **Begründung:** (a) erzeugt die größten Redundanzen und
  widersprüchliche Angaben; (b) bündelt Arbeit an der knappsten
  Ressource. Die Verteilung nach Fachkompetenz nutzt vorhandene
  Screenings und entlastet den ärztlichen Dienst.

## E-002 · Physician Assistance verantwortet Pre-Admission und Dokumentationsfluss

- **Datum:** 2026-09-30 · **Status:** beschlossen (Konzept)
- **Entscheidung:** PA ist Owner der Pre-Admission (ANAP, Vorbefunde,
  PDQ-39/WHODAS 2.0/FOG-Q), führt Aufnahme, Diagnostik-Arbeitsliste,
  Teambesprechungsprotokoll und Arztbrief-Entwurf – unter ärztlicher
  Delegation.
- **Alternativen:** Parkinson Nurse als Owner; Tandem PA + PN;
  Verbleib bei Ambulanzärztin/-arzt.
- **Begründung:** Die Aufgaben sind überwiegend ärztlich-delegierbar und
  dokumentationsnah. Die PN übernimmt die medikations- und
  alltagsnahen Anteile, sobald besetzt.

## E-003 · Zielmessung mit GAS plus schlankem Kernset

- **Datum:** 2026-09-30 · **Status:** beschlossen (Konzept)
- **Entscheidung:** Goal Attainment Scaling je ICF-Ziel plus Kernset
  (PDQ-39, WHODAS 2.0, FOG-Q, MDS-UPDRS III, TUG, Mini-BESTest; MoCA
  und Schluckscreening bei Bedarf).
- **Alternativen:** nur standardisierte Scores; nur GAS.
- **Begründung:** GAS bildet individuell bedeutsame Alltagsziele ab,
  Scores machen Ergebnisse vergleichbar und für Qualitätsberichte
  nutzbar. Das Kernset bleibt bewusst klein, um keinen
  Dokumentationsmehraufwand zu erzeugen.

## E-004 · Strukturierte Nachsorge mit jährlicher PROM-Erhebung

- **Datum:** 2026-09-30 · **Status:** beschlossen (Konzept)
- **Entscheidung:** Telefon-Follow-up (1/6/12 Wochen) durch PN,
  Netzwerk-Übergabe, digitale Anbindung, jährliches WHODAS 2.0 und
  PDQ-39.
- **Alternativen:** feste Ambulanz-Wiedervorstellung für alle; keine
  strukturierte Nachsorge.
- **Begründung:** Nachhaltigkeit der Effekte (vgl. Studienlage) sichern,
  Patientenbindung stärken, eigene Real-World-Daten gewinnen, ohne die
  Ambulanzkapazität zu überlasten.

## E-005 · Oberärztinnen und Oberärzte als Entscheider und Projektverantwortliche

- **Datum:** 2026-09-30 · **Status:** beschlossen (Konzept)
- **Entscheidung:** Das „A" des ärztlichen Dienstes liegt bei den
  Oberärztinnen und Oberärzten. Sie sind Lotsen der Therapie, bilden die
  Assistenzärztinnen und -ärzte aus und verantworten Qualität, Planung
  und Organisation von PKT 3.0.
- **Alternativen:** Entscheidungsverantwortung bei den
  Stationsärztinnen und -ärzten; Projektverantwortung bei der PA.
- **Begründung:** Oberärztinnen und Oberärzte sind feste Größen ohne
  Rotation und tragen die fachärztliche Behandlungsleitung
  nach OPS 8-97d. Entscheidungen gehören zur Rolle mit Kontinuität und
  Facharztkompetenz; die PA bereitet vor, entscheidet aber nicht.

## E-007 · Screenings nach dem Prinzip „Screenen – Vertiefen – Weiterleiten“

- **Datum:** 2026-09-30 · **Status:** beschlossen (Konzept)
- **Entscheidung:** Jede Berufsgruppe screent nur ihren Kernbereich
  innerhalb von 48 Stunden; Hinweise außerhalb des eigenen Bereichs
  werden weitergeleitet. Logopädie und Ernährung erhalten eigene
  Screenings. Psychotherapie, Sport-, Kunst- und Musiktherapie sowie
  Klinische Pharmazie erhalten **kein eigenes Screening**; ihre
  Indikation ergibt sich aus Neuropsychologie, Physiotherapie,
  Zielvereinbarung bzw. STRIP-PD.
- **Alternativen:** eigenes Screening für jede Berufsgruppe; ein
  gemeinsamer Aufnahmebogen für alle.
- **Begründung:** Eigene Screenings für alle Berufsgruppen würden die
  Mehrfacherhebung wieder einführen; ein einziger Bogen würde die
  fachliche Tiefe verlieren. Die Weiterleitungsregeln
  ([screening/README.md](screening/README.md)) machen Überschneidungen
  eindeutig.

## E-008 · Dokumentationswerkzeuge zunächst als Orbis-Textbausteine

- **Datum:** 2026-09-30 · **Status:** beschlossen (Konzept)
- **Entscheidung:** Aufnahmeprofil, Screenings, ICF-Zielmatrix,
  Teambesprechung und Arztbrief starten als Orbis-Textbausteine
  ([werkzeuge/orbis](werkzeuge/orbis/README.md)); ein KIS-Formular folgt,
  wenn sich die Inhalte bewährt haben.
- **Alternativen:** direkt ein KIS-Formular; Word- oder PDF-Vorlagen.
- **Begründung:** Textbausteine sind ohne IT-Projekt kurzfristig
  einsetzbar und bleiben im KIS. Word- oder PDF-Vorlagen würden eine
  zusätzliche Übertragung erzeugen. Das KIS-Formular ist der zweite
  Schritt, sobald die Struktur erprobt ist.

## E-009 · Öffentliches Konzept, einrichtungsinterne Inhalte getrennt

- **Datum:** 2026-09-30 · **Status:** beschlossen
- **Entscheidung:** Dieses Repository enthält das übertragbare
  Versorgungskonzept. Einrichtungsspezifische Angaben – Stellen,
  Kennzahlen, Planungstermine und Präsentationen – werden nicht
  veröffentlicht. Rollen werden neutral beschrieben (z. B. „bis zur
  Besetzung einer PN-Stelle übergangsweise PA“).
- **Alternativen:** vollständige Veröffentlichung; privates Repository.
- **Begründung:** Das Konzept soll für den fachlichen Austausch offen
  zugänglich bleiben, ohne interne Personal- und Planungsdaten
  preiszugeben.

## E-012 · PARson als FHIR-Vision

- **Datum:** 2026-10-04 · **Status:** Vision (nicht beschlossen zur Umsetzung)
- **Entscheidung:** Als langfristiges Zielbild wird **PARson**
  beschrieben – eine Parkinson-spezifische FHIR-Sicht auf Diagnostik,
  Therapie, Medikation, Termine und Krankenhausaufenthalte
  ([werkzeuge/parson](werkzeuge/parson/README.md)). PARson ist eine
  **Sicht über die vorhandenen Quellen** (KIS über ISiK, ePA, Partner
  im Netzwerk), kein eigenes Datensilo. Patientinnen, Patienten und
  Angehörige lesen ihre Daten und tragen selbst bei (Symptomtagebuch,
  Fragebögen, Termine); ärztliche und therapeutische Einträge bleiben
  für sie schreibgeschützt.
- **Alternativen:** eigener zentraler PARson-Server, in den alle
  Beteiligten direkt eintragen; keine eigene Vision, nur Nutzung der ePA.
- **Begründung:** Ein zentraler Server würde Daten doppelt halten und
  widerspräche der Datenhoheit (E-001); er erhöht zudem den
  Datenschutzaufwand. Die ePA allein bildet Parkinson-Besonderheiten
  wie exakte Einnahmezeiten, ON/OFF-Tagebuch, Device-Parameter und
  ICF-Ziele mit GAS nicht ab. Die Orbis-Textbausteine (E-008) haben
  Vorrang; ihre Felder sind die fachliche Vorlage für spätere Profile.

## E-013 · Datenhoheit je ICF-Code im ICF-Kreis

- **Datum:** 2026-11-26 · **Status:** Konzept (Abstimmung im Team steht aus)
- **Entscheidung:** Jeder ICF-Code des ICF-Kreises erhält genau eine
  verantwortliche Berufsgruppe. Maßgeblich ist die **Datenhoheit** der
  [RACI-Matrix](prozesse/raci-matrix.md#datenhoheit-single-source-of-truth)
  (wer den Bereich im Screening erhebt und aktuell hält), nicht die
  Therapieführung. Zuordnung: ÄD – b134, b156, b270, b280, b550 und
  Motorik nach MDS-UPDRS III (b735, b760, b765); NP – b140, b144, b152,
  d155, d160, d175, d310; LO – b310, b320, b510, d330, d350; PT – b770,
  b780, d410, d415, d430, d450, d460; ET – d170, d2, d440, d5, d6;
  SD – d7, d8, d9, e3, e4. Weicht die Therapieführung ab (b152 → PSY,
  b134 → ÄD/PSY), steht sie im Detailfeld.
- **Alternativen:** Therapieführung als Bezug; gemeinsame Farbe ÄD/PN;
  Motorik (b735–b765) bei PT; d7 und e4 bei PSY.
- **Begründung:** Die Datenhoheit folgt dem Prinzip „Screenen –
  Vertiefen – Weiterleiten“ und vermeidet Doppelerhebungen (E-001).
  d7, d9 und e4 sind in der Datenhoheit nicht ausdrücklich geregelt;
  sie liegen beim SD wie die soziale Situation und e3.

## E-014 · Therapieverlauf im ICF-Kreis

- **Datum:** 2026-11-26 · **Status:** Konzept (Prototyp Fassung 4)
- **Entscheidung:** Die Parkinson-Medikation wird im oberen Segment des
  ICF-Kreises als je eine Spur pro Wirkstoffklasse gezeigt (L-Dopa,
  Dopaminagonisten, MAO-B-Hemmer, COMT-Hemmer, Amantadin), daneben eine
  Spur für Device-Therapien (THS, Pumpen). Gespeichert werden nur
  **Änderungen** (Start, Steigerung, Reduktion, Stopp) mit Tagesdosis,
  Schema, Indikation bzw. Grund und Verweis auf den ärztlichen Kontakt;
  Nebenwirkungen tragen den betroffenen ICF-Code und erscheinen auch in
  der ICF-Zelle. Die Linienbreite zeigt die Dosis in drei Stufen
  **relativ zur höchsten Dosis desselben Wirkstoffs im eigenen
  Verlauf**; die genaue Dosis steht im Mouse-over.
- **Alternativen:** Dosisstufen aus Fachinformationen; einheitliche
  Stufen über die Levodopa-Äquivalenzdosis (LED); getrennte Zeitleiste
  außerhalb des Kreises.
- **Begründung:** Die relative Darstellung braucht keine ungeprüften
  medizinischen Schwellenwerte und zeigt trotzdem jede Steigerung und
  Reduktion. Absolute Dosis und Vergleich zwischen Personen sind damit
  nicht möglich; eine LED-Summe bleibt für die Arbeit mit echten
  Verläufen vorgemerkt. Das Speichern von Änderungen entspricht der
  Medikationsdokumentation (STRIP-PD, Datenhoheit: Medikationsanamnese
  PN, Analyse KP, Entscheidung ÄD) und lässt sich später auf FHIR
  abbilden (E-012).
- **Ergänzung (Fassung 5):** Das obere Segment hat eine feste Größe und
  wird umgeschaltet: Ansicht **Medikation** (fünf Wirkstoffklassen und
  Device-Therapie) oder Ansicht **Versorgung** (stationäre Aufenthalte,
  ärztliche und PN-Kontakte auf getrennten Spuren). Device-Therapien
  gehören zur Medikationsansicht. So bleibt jede Ansicht lesbar, statt
  alles in einen Bereich zu drängen.
- **Ergänzung (Fassung 6):** In der Medikationsansicht bekommt jede
  Wirkstoffklasse eine breite Speiche, die am ersten ICF-Ring beginnt;
  die Dosisstufe wird als Graustufe in einem Band fester Breite gezeigt
  statt als Linienbreite. Darunter steht eine maßstäbliche Zeitleiste
  ab Therapiebeginn (eine Zeile je Klasse). Vorbild ist die
  Medikationszeitleiste von Belden et al. (JAMIA 2019;26(2):95–105), die
  in fünf Aufgaben genauer gelesen wurde als eine Tabelle. Die
  Vorgeschichte vor der ersten Erhebung wird im Kreis nicht mehr
  gestaucht, sondern im Band als „seit MM/JJ“ vermerkt und in der
  Zeitleiste vollständig gezeigt.
