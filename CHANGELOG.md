# Changelog

## 2026-12-15 (Startseite)

### Geändert
- `index.html`: Bereich „Arbeitspakete“ unter dem ICF-Kreis – alle 20
  Pakete nach Journey-Abschnitt gruppiert, je Paket Status,
  Fortschrittsbalken (erledigte Aufgaben), Accountable und Kennzeichnung
  der Startpakete; Gesamtfortschritt oben rechts; Link aus „Prozesse“

## 2026-12-15

### Hinzugefügt
- `arbeitspakete/`: 20 Arbeitspakete aus dem Kick-off-Arbeitstreffen
  PKT 3.0, geschnitten entlang der Patient Journey. Je Paket:
  Accountable und Responsible als Rolle, Ziel, Inhalte aus dem Kick-off,
  Verweise auf die betroffenen Dokumente des Gesamtprojekts, Aufgaben als
  Checkliste (Fortschritt), Abhängigkeiten, offene Fragen `[XX]` und
  Verlauf. Startpakete: AP 3.2 (OPS-Struktur in der Wochenstruktur) und
  AP 3.3 (Visitenstruktur). Status: Konzept
- `arbeitspakete/README.md`: Übersicht mit Status und Fortschritt je
  Paket sowie Zuordnung der Journey-Phasen zu den Paketen
- `arbeitspakete/ap-1-1-3-kkh-park-schablone.md`: Schablone als
  Bündelung der immer erhobenen Daten mit Verweis auf Datenhoheit,
  Screenings und Kernset

### Geändert
- `README.md`, `index.html`: Link auf die Arbeitspakete
- `prozesse/patient-journey.md`: Verweis auf die Arbeitspakete je Phase
- `prozesse/raci-matrix.md`: Verweis von der Datenhoheit auf die
  KKH-Park-Schablone
- `ABKUERZUNGEN.md`: CA, FA, SE, Leitung Therapien, Pflegeleitung
  Station, AP, KIM, LSTM, ENTE, Jour fixe; ANAP = akutneurologische bzw.
  neurologische Aufnahmeplanung
- `prozesse/patient-journey.md`, `prozesse/raci-matrix.md`: Phase 1.1
  „Erstkontakt über das Sekretariat (Einweisung)“ (Owner SE, PA;
  Durchführung SE)
- Arbeitspakete: Teambesprechung findet immer statt (OPS-Pflicht);
  LSTM und ENTE in AP 3.2 erläutert; ANAP-Begriff in AP 1.1.5 geklärt

## 2026-11-29

### Geändert
- `ABKUERZUNGEN.md`: Eintrag PROM um PROM-Erhebung und Abgrenzung zu
  untersuchten Instrumenten ergänzt

### Hinzugefügt
- `index.html`: Startseite des Projekts für GitHub Pages – ICF-Kreis
  prominent oben, darunter Einstieg, Prozesse, Rollen, Screenings,
  Medikationsmanagement, Werkzeuge und Projekt mit Links auf die
  Dokumente
- `werkzeuge/icf/index.html`: Einstiegsseite mit allen Fassungen des
  ICF-Kreises für die Veröffentlichung über GitHub Pages
- `.nojekyll`: Dateien werden von GitHub Pages unverändert ausgeliefert
- `werkzeuge/README.md`: Abschnitt „ICF-Kreis online“

## 2026-11-26

### Hinzugefügt
- `werkzeuge/icf/icf-kreis-v3-berufsgruppen.html`: dritte Fassung des
  ICF-Kreises (Fassungen 1 und 2 bleiben unverändert). Der Farbton zeigt
  die Berufsgruppe mit der Datenhoheit je ICF-Code (ÄD, NP, LO, PT, ET,
  SD), die Helligkeit wie bisher die Ausprägung aus PDQ-39 und
  WHODAS 2.0 (0–4). Owner-Band mit Kürzel um den Kreis, Hervorhebung
  einer Berufsgruppe per Klick auf die Legende, Detailfeld mit
  Datenhoheit, Therapieführung und mitlesenden Gruppen, Tabellenansicht
  mit Spalte „Datenhoheit“. Grenzlinie „erheblich“ schwarz bzw. weiß
  statt rot. Farben auf Farbsehschwäche geprüft. Status: Konzept
  Seitenleiste: Berufsgruppen oben mit Schaltfläche „Alle“ (alle
  Berufsgruppen sichtbar, hebt jede Hervorhebung auf); ICF-Codes und
  Items der Auswahl darunter
- `werkzeuge/icf/beispiel-verlauf-fiktiv.json` und `build/build.js`:
  ärztliche Kontakte des fiktiven Beispielverlaufs mit Kurzbefund
  (`aussage`) und Konsequenz für den weiteren Verlauf (`konsequenz`);
  beide Felder sind optional. Fassung 3 zeigt sie beim Überfahren mit
  der Maus und nach Antippen im Detailfeld
- `werkzeuge/icf/beispiel-verlauf-fiktiv.json` und `build/build.js`:
  Abschnitt `therapie` mit fiktiver Medikationshistorie 2019–2026
  (L-Dopa, Agonisten, MAO-B-, COMT-Hemmer, Amantadin), gespeichert als
  Änderungen mit Dosis, Schema, Indikation/Grund und Verweis auf den
  ärztlichen Kontakt; Nebenwirkungen mit betroffenem ICF-Code;
  Device-Abklärung. Das Build prüft Verweise und Reihenfolge.
  Grundlage für Fassung 4 des ICF-Kreises
- `werkzeuge/icf/icf-kreis-v4-therapie.html`: vierte Fassung des
  ICF-Kreises (Fassung 3 bleibt unverändert). Oberes Segment auf etwa
  57° verbreitert: links Spuren für L-Dopa, Agonisten, MAO-B-, COMT-Hemmer
  und Amantadin (Linienbreite = Dosisstufe relativ zum eigenen Verlauf,
  Querstriche für Ersteinstieg und Änderungen), rechts stationär,
  Device und Kontakte. Nebenwirkungen als Warndreieck auf der Spur und
  in der ICF-Zelle. Mouse-over mit Dosis, Schema, Ersteinstieg,
  Indikation, letzter Änderung und Nebenwirkungen; Antippen zeigt die
  Historie des Wirkstoffs; Antippen einer Ringbeschriftung zeigt die
  Medikation zu diesem Zeitpunkt. Kontakt-Tooltips nennen die dort
  beschlossenen Änderungen. Vorgeschichte vor der ersten Erhebung
  gestaucht im Innenkreis. Schalter „Therapieverlauf“, Tabellen zu
  Medikation und Nebenwirkungen. Status: Konzept
- `werkzeuge/icf/icf-kreis-v5-ansichten.html`: fünfte Fassung (Fassung 4
  bleibt unverändert). Oberes Segment immer gleich groß und umschaltbar
  (Schaltfläche, Umschalter über dem Kreis oder Taste M): Medikation
  mit L-Dopa, Agonisten, MAO-B links sowie COMT, Amantadin und Device
  rechts, mit mehr Abstand zwischen den Spuren; Versorgung mit
  stationären Aufenthalten links und ärztlichen bzw. PN-Kontakten auf
  getrennten Spuren rechts. Nebenwirkungsmarker in den ICF-Zellen und
  die Medikation je Zeitpunkt bleiben in beiden Ansichten verfügbar;
  die Legende zeigt nur die aktive Ansicht. Status: Konzept
- `werkzeuge/icf/icf-kreis-v6-medikation.html`: sechste Fassung
  (Fassung 5 bleibt unverändert). Medikation als breite Speichen je
  Wirkstoffklasse (links L-Dopa, Agonisten, MAO-B; rechts COMT,
  Amantadin, Device), Beginn am ersten ICF-Ring, Dosisstufe als
  Graustufe, Wirkstoffkürzel im Band, „seit MM/JJ“ bei früherem Beginn.
  Neue maßstäbliche Zeitleiste unter dem Kreis ab Therapiebeginn mit
  stationären Aufenthalten, Nebenwirkungen und Erhebungen; Maus über die
  Leiste zeigt die Medikation an diesem Tag, Klick übernimmt sie ins
  Detailfeld; Erhebungsdaten in Kreis und Zeitleiste sind verknüpft.
  Darstellung nach Belden et al. 2019. Status: Konzept
- `ENTSCHEIDUNGEN.md`: E-014 Therapieverlauf im ICF-Kreis, ergänzt um
  das umschaltbare Segment (Fassung 5) und die Speichen mit Zeitleiste
  (Fassung 6)
- `ENTSCHEIDUNGEN.md`: E-013 Datenhoheit je ICF-Code im ICF-Kreis
- `werkzeuge/README.md`: ICF-Kreis nach Berufsgruppen ergänzt

## 2026-11-17

### Hinzugefügt
- `werkzeuge/icf/icf-kreis-v2.html`: zweite Fassung des ICF-Kreises
  (Fassung 1 bleibt unverändert). Kapitelnamen stehen waagerecht
  außerhalb des Bandes (Code fett, Kurztitel darunter), damit auch
  schmale Kapitel lesbar sind, z. B. b5 „Verdauung · Stoffwechsel“.
  Farbskala und Grenzlinie wie Fassung 1. Status: Konzept

### Geändert
- `werkzeuge/icf/build/`: Build-Skript, CSS und Vorlage auf die neue
  Kapitelbeschriftung umgestellt (auch Folien-Grafik
  `icf-kreis-slide.svg`); Kurztitel b3 „Stimme · Sprechen“, b5
  „Verdauung · Stoffwechsel“. Das Build erzeugt jetzt
  `icf-kreis-v2.html`, Fassung 1 bleibt eingefroren

## 2026-11-01

### Hinzugefügt
- `werkzeuge/icf/icf-mapping-pdq39-whodas.json`: Linking der Items von
  PDQ-39 (39) und WHODAS 2.0 (36) auf ICF-Kategorien mit deutschen
  Titeln (BfArM 2005), Überlappung auf 3-stelliger Ebene (13 gemeinsam,
  21 nur PDQ-39, 18 nur WHODAS 2.0) und Lückenanalyse mit Zuordnung zum
  Kernset. WHODAS nach WHO-Zuordnung (Üstün 2010); PDQ-39-Komponenten
  nach Nilsson 2010, Kategorien eigene Zuordnung, unabhängig geprüft.
  Status: Konzept; Titelabgleich mit REHADAT-ICF steht aus
- `werkzeuge/README.md`: ICF-Mapping und ICF-Kreis ergänzt
- `werkzeuge/icf/icf-kreis.html`: interaktiver Prototyp **ICF-Kreis** –
  Langzeitverlauf je Patientin/Patient: Segmente = ICF-Kapitel, Speichen
  = 57 ICF-Codes (festes PKT-Set), Ringe = Erhebungen (innen alt, außen
  neu), Farbe = Ausprägung 0–4 aus PDQ-39 und WHODAS 2.0, Rauten = GAS-
  Ziele; Detailansicht mit Items, Tabellenansicht, lokales Laden eigener
  JSON-Daten; rote Grenzlinie um alle Felder, in denen mindestens ein
  Item erheblich ist (≥ 3; Orientierungswert, nicht validiert);
  stationäre Aufenthalte und Kontakte (Ambulanz, PN) in der oberen
  Lücke, zeitlich zwischen den Erhebungen interpoliert. Status: Konzept
- `werkzeuge/icf/beispiel-verlauf-fiktiv.json`: fiktiver Beispielverlauf
  (5 Erhebungen 2023–2026) als Datenformat-Vorlage
- `werkzeuge/icf/build/`: Build-Skript für Prototyp und Folien-Grafik
  (`node build/build.js <Repo-Pfad> build`)
  – erzeugt zusätzlich `icfkreis-modell.json` und `icfkreis-render.js`
  zur Wiederverwendung; Zeichenfunktion nimmt vorberechnete Werte und
  eine eigene Grenzregel an (z. B. für Gruppenauswertungen)

## 2026-10-29

### Geändert
- `prozesse/icf-ziele-und-messung.md`: GAS-Abschlussbewertung „vor der
  Entlassung“ statt „Tag 12–13“ (passend zur Verweildauer und zur
  Patient Journey)

## 2026-10-04

### Hinzugefügt
- `werkzeuge/parson/`: Vision **PARson** (Parkinson + JSON) – Parkinson-
  spezifische FHIR-Sicht über alle Versorgungsstationen: Zielbild und
  Beteiligte, Ressourcenmodell mit Codesystemen (SNOMED CT, LOINC,
  ICD-10-GM, OPS, ATC, ICF), Datenschutz-Leitlinien, Roadmap in fünf
  Stufen und ein synthetisches FHIR-Beispiel-Bundle
- `werkzeuge/README.md`: Übersicht der Werkzeuge (Orbis heute, PARson als Vision)
- `ENTSCHEIDUNGEN.md`: E-012 (PARson als FHIR-Vision)
- `ABKUERZUNGEN.md`: Abschnitt „Digitale Gesundheitsdaten und Interoperabilität“

### Geändert
- `README.md`: Inhaltsverzeichnis um Werkzeuge und PARson ergänzt

## 2026-10-01

### Hinzugefügt
- `ENTSCHEIDUNGEN.md`: E-007 (Screening-Prinzip), E-008 (Orbis-Textbausteine),
  E-009 (Trennung öffentliches Konzept / einrichtungsinterne Inhalte)

## 2026-09-30

### Hinzugefügt
- `prozesse/`: Patient Journey in 12 Phasen mit Zeitstrahl auf Werktagsbasis
  (keine Therapien an Wochenenden/Feiertagen; 7,5 h je Behandlungswoche
  ≙ Ø 1,5 h je Werktag, davon ≥ 1 h Einzeltherapie), OPS-8-97d-Nachweis,
  RACI-Matrix mit Datenhoheits-Tabelle, ICF-Ziele mit Goal Attainment
  Scaling und Kernset-Assessments
- `rollen/`: Rollenprofile Oberärztinnen/Oberärzte (Entscheider und Lotsen
  der Therapie), Physician Assistance, Parkinson Nurse inkl.
  Übergangsregelung
- `werkzeuge/orbis/`: Orbis-Textbausteine für ärztliche Aufnahme,
  Medikationsanamnese, Screenings, ICF-Zielmatrix mit GAS, Teambesprechung
  mit OPS-Nachweis und Arztbrief-Vorlage
- `ENTSCHEIDUNGEN.md`: Konzeptentscheidungen mit Alternativen und Begründung
- `ABKUERZUNGEN.md`: Abkürzungs- und Begriffsverzeichnis
- `screening/`: Übersicht mit Prinzip, Weiterleitungen und Berufsgruppen
  ohne eigenes Screening; neue Screenings Logopädie und Ernährung;
  alle Screenings um Zeitpunkt, Datenhoheit, Kernset, Orbis-Baustein und
  Schnittstellen ergänzt und untereinander verlinkt
- Orbis-Baustein 03-EB (Ernährung)

### Geändert
- `README.md`: Inhaltsverzeichnis ergänzt
- `screening_diagnsotik.md` umbenannt in `screening_diagnostik.md` (Tippfehler)
