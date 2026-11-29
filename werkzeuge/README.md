# Werkzeuge

Werkzeuge setzen das Versorgungskonzept in der Dokumentation um. Sie
folgen einem gemeinsamen Grundsatz: **Jede Information wird einmal
erhoben und von allen genutzt** (siehe
[Datenhoheit](../prozesse/raci-matrix.md#datenhoheit-single-source-of-truth)).

| Stufe | Werkzeug | Status | Inhalt |
|---|---|---|---|
| Heute | [Orbis-Textbausteine](orbis/README.md) | Entwurf, Probelauf ausstehend | Aufnahme, Medikationsanamnese, Screenings, ICF-Zielmatrix, Teambesprechung, Arztbrief im KIS |
| Danach | KIS-Formular | geplant (E-008) | Strukturierte Felder statt Freitext, sobald sich die Inhalte bewährt haben |
| Vision | [PARson](parson/README.md) | Idee | Parkinson-spezifische FHIR-Sicht über alle Versorgungsstationen hinweg – mit Patientinnen, Patienten und Angehörigen als Beteiligten |

Die Stufen bauen aufeinander auf: Die Felder der Textbausteine werden
im KIS-Formular zu strukturierten Daten und lassen sich in PARson als
FHIR-Ressourcen abbilden.

## ICF-Kreis online

Die Prototypen des ICF-Kreises sind über GitHub Pages im Browser
abrufbar (fiktive Beispieldaten):
<https://dranbecker.github.io/PKT_Strategie/werkzeuge/icf/> –
Übersicht aller Fassungen mit Einstieg in die aktuelle Fassung 6.

## Referenzdaten

| Datei | Status | Inhalt |
|---|---|---|
| [icf/icf-mapping-pdq39-whodas.json](icf/icf-mapping-pdq39-whodas.json) | Konzept | Zuordnung der Items von PDQ-39 und WHODAS 2.0 zu ICF-Kategorien, Überlappung und Lücken – Grundlage für die ICF-Zielmatrix und spätere FHIR-Codierung |
| [icf/icf-kreis.html](icf/icf-kreis.html) | Konzept (Prototyp) | ICF-Kreis: Langzeitverlauf der Funktionsfähigkeit auf einen Blick, berechnet aus PDQ-39 und WHODAS 2.0; Beispiel mit fiktiven Daten |
| [icf/icf-kreis-v3-berufsgruppen.html](icf/icf-kreis-v3-berufsgruppen.html) | Konzept (Prototyp) | ICF-Kreis nach Berufsgruppen: Farbton = Berufsgruppe mit Datenhoheit je ICF-Code (E-013), Helligkeit = Ausprägung; Bereiche einer Berufsgruppe per Klick hervorheben |
| [icf/icf-kreis-v4-therapie.html](icf/icf-kreis-v4-therapie.html) | Konzept (Prototyp) | ICF-Kreis mit Therapieverlauf: zusätzlich Medikationsspuren je Wirkstoffklasse, Nebenwirkungen (auch in der ICF-Zelle), Device-Therapie und Medikation je Zeitpunkt (E-014) |
| [icf/icf-kreis-v5-ansichten.html](icf/icf-kreis-v5-ansichten.html) | Konzept (Prototyp) | ICF-Kreis mit festem oberem Segment, umschaltbar zwischen Medikation (Wirkstoffklassen, Device) und Versorgung (stationär, ärztliche und PN-Kontakte auf eigenen Spuren) |
| [icf/icf-kreis-v6-medikation.html](icf/icf-kreis-v6-medikation.html) | Konzept (Prototyp) | ICF-Kreis mit Medikation als breite Speichen ab dem ersten ICF-Ring (Dosis als Graustufe) und maßstäblicher Medikations-Zeitleiste unter dem Kreis (nach Belden et al. 2019) |
