// Build: ICF-Kreis – Beispieldaten, interaktiver Prototyp (Fassung 2), statisches SVG für die Folie
// Fassung 1 (icf-kreis.html, gebogene Kapitelnamen) bleibt eingefroren und wird nicht mehr erzeugt.
// Aufruf: node build.js <repoRoot> <scratchDir>
const fs = require('fs');
const path = require('path');
const [repo, scratch] = process.argv.slice(2);
const mapping = JSON.parse(fs.readFileSync(path.join(repo, 'werkzeuge/icf/icf-mapping-pdq39-whodas.json'), 'utf8'));

// ---------- Modell: festes PKT-Set ----------
const titles = Object.fromEntries(mapping.icf_codes.map(c => [c.code, c.titel_de]));
const CH = [
  ['b1', 'Mentale Funktionen', 'Mental', 'b'],
  ['b2', 'Sinnesfunktionen und Schmerz', 'Sinne · Schmerz', 'b'],
  ['b3', 'Stimm- und Sprechfunktionen', 'Stimme · Sprechen', 'b'],
  ['b5', 'Funktionen des Verdauungs-, Stoffwechsel- und endokrinen Systems', 'Verdauung · Stoffwechsel', 'b'],
  ['b7', 'Neuromuskuloskeletale und bewegungsbezogene Funktionen', 'Bewegung', 'b'],
  ['d1', 'Lernen und Wissensanwendung', 'Lernen', 'd'],
  ['d2', 'Allgemeine Aufgaben und Anforderungen', 'Aufgaben', 'd'],
  ['d3', 'Kommunikation', 'Kommunikation', 'd'],
  ['d4', 'Mobilität', 'Mobilität', 'd'],
  ['d5', 'Selbstversorgung', 'Selbstversorgung', 'd'],
  ['d6', 'Häusliches Leben', 'Haushalt', 'd'],
  ['d7', 'Interpersonelle Interaktionen und Beziehungen', 'Beziehungen', 'd'],
  ['d8', 'Bedeutende Lebensbereiche', 'Arbeit · Bildung', 'd'],
  ['d9', 'Gemeinschafts-, soziales und staatsbürgerliches Leben', 'Gemeinschaft', 'd'],
  ['e3', 'Unterstützung und Beziehungen', 'Unterstützung', 'e'],
  ['e4', 'Einstellungen', 'Einstellungen', 'e'],
];
// Codes aus Verdichtung (Fragebögen) + Parkinson-Lücken ohne Item (nur Untersuchung)
const fromQ = mapping.verdichtung.map(v => v.code);
const exam = ['b510', 'b735', 'b760', 'b765', 'b770'];
const allCodes = [...new Set([...fromQ, ...exam])];
const itemMap = {}; // code -> [{inst, nr, stichwort}]
const parent = c => c.slice(0, 4);
const isCat = c => /^[bde]\d{3,}$/.test(c);
for (const dim of mapping.instrumente['PDQ-39'].dimensionen) for (const it of dim.items)
  for (const c of it.icf) if (isCat(c)) (itemMap[parent(c)] ||= []).push({ inst: 'PDQ-39', nr: String(it.nr), stichwort: it.stichwort });
for (const dom of mapping.instrumente['WHODAS 2.0'].domaenen) for (const it of dom.items)
  for (const c of it.icf) if (isCat(c)) (itemMap[parent(c)] ||= []).push({ inst: 'WHODAS 2.0', nr: it.nr, stichwort: it.stichwort });
for (const k in itemMap) itemMap[k] = itemMap[k].filter((x, i, a) => a.findIndex(y => y.inst === x.inst && y.nr === x.nr) === i);
const model = {
  sectors: CH.map(([id, titel, kurz, comp]) => ({
    id, titel, kurz, comp,
    codes: allCodes.filter(c => c.slice(0, 2) === id).sort().map(c => ({
      code: c, titel: titles[c], items: itemMap[c] || [], nurUntersuchung: exam.includes(c) && !itemMap[c],
    })),
  })).filter(s => s.codes.length),
};
const unplaced = allCodes.filter(c => !model.sectors.some(s => s.codes.some(x => x.code === c)));
if (unplaced.length) throw new Error('Nicht zugeordnet: ' + unplaced);

// ---------- Fiktive Beispieldaten ----------
const T = [
  { id: 't1', datum: '2023-02-01', label: '02/23', anlass: 'vor PKT-Aufenthalt 1 (Pre-Admission)', gas: ['d450', 'd460', 'd920'] },
  { id: 't2', datum: '2023-03-10', label: '03/23', anlass: 'Entlassung PKT-Aufenthalt 1', gas: [] },
  { id: 't3', datum: '2024-03-15', label: '03/24', anlass: 'Jahreserhebung Nachsorge', gas: [] },
  { id: 't4', datum: '2025-03-15', label: '03/25', anlass: 'Jahreserhebung Nachsorge', gas: [] },
  { id: 't5', datum: '2026-10-01', label: '10/26', anlass: 'vor PKT-Aufenthalt 2 (Pre-Admission)', gas: ['d350', 'd460', 'd910'] },
];
const pdq = { // Item: Werte T1..T5 (0 nie … 4 immer/kann gar nicht)
  1: [2,1,2,3,3], 2: [1,1,1,2,2], 3: [1,1,1,2,2], 4: [3,2,3,3,4], 5: [2,1,2,2,3], 6: [1,0,1,2,2], 7: [2,1,2,3,3],
  8: [1,0,1,2,3], 9: [2,1,2,3,4], 10: [1,0,1,2,3], 11: [0,0,1,1,1], 12: [1,1,1,1,2], 13: [2,1,2,2,2], 14: [2,2,2,3,3],
  15: [1,1,1,2,2], 16: [1,1,1,1,2], 17: [1,1,1,2,2], 18: [0,0,1,1,2], 19: [0,0,0,1,1], 20: [1,0,1,1,1], 21: [2,1,2,2,3],
  22: [2,2,2,3,3], 23: [1,1,1,1,1], 24: [0,0,1,1,2], 25: [1,1,1,2,2], 26: [1,1,1,1,2], 27: [1,1,1,1,1], 28: [0,0,0,0,1],
  29: [0,0,0,1,1], 30: [1,1,1,2,2], 31: [1,1,1,1,2], 32: [0,0,1,1,2], 33: [0,0,0,0,1], 34: [0,0,1,2,3], 35: [0,0,1,1,2],
  36: [0,0,0,1,2], 37: [2,1,1,1,2], 38: [2,1,2,2,2], 39: [1,1,1,1,1],
};
const who = { // Schweregrad 0–4, gespeichert als WHODAS-Antwort 1–5; null = nicht zutreffend
  'D1.1': [1,1,1,1,2], 'D1.2': [0,0,1,1,2], 'D1.3': [0,0,0,1,1], 'D1.4': [1,1,1,1,2], 'D1.5': [0,0,0,1,1], 'D1.6': [0,0,1,1,2],
  'D2.1': [2,1,2,3,3], 'D2.2': [1,1,1,2,2], 'D2.3': [1,0,1,1,2], 'D2.4': [1,1,1,2,3], 'D2.5': [3,2,3,3,4],
  'D3.1': [0,0,1,1,1], 'D3.2': [1,1,1,1,2], 'D3.3': [0,0,0,1,1], 'D3.4': [0,0,0,1,1],
  'D4.1': [0,0,0,1,1], 'D4.2': [1,0,1,1,2], 'D4.3': [0,0,0,1,1], 'D4.4': [1,1,1,2,2], 'D4.5': [1,1,1,2,2],
  'D5.1': [1,1,1,2,2], 'D5.2': [1,1,1,2,2], 'D5.3': [1,1,2,2,3], 'D5.4': [2,1,2,2,3],
  'D5.5': null, 'D5.6': null, 'D5.7': null, 'D5.8': null,
  'D6.1': [1,1,2,2,3], 'D6.2': [1,1,1,2,2], 'D6.3': [0,0,0,1,1], 'D6.4': [1,1,1,2,2], 'D6.5': [1,1,1,2,2],
  'D6.6': [0,0,0,1,1], 'D6.7': [1,1,1,2,2], 'D6.8': [1,1,1,2,2],
};
// Fiktive Kurzaussagen der ärztlichen Kontakte (Befund in einem Satz + Konsequenz) – Beispiel, keine echten Daten
const KONTAKT = {
  '2023-06-20': { aussage: 'Nach PKT-Aufenthalt stabil, Gehstrecke länger; leichtes Wearing-off am Nachmittag.', konsequenz: 'Levodopa-Intervall verkürzt, Heimübungsprogramm fortführen, Kontrolle in 4 Monaten.' },
  '2023-10-17': { aussage: 'Wearing-off gebessert, keine Dyskinesien, Gang sicher.', konsequenz: 'Medikation unverändert; ambulante Physiotherapie weiter verordnet.' },
  '2024-06-11': { aussage: 'Stimme leiser (fällt Angehörigen auf), gelegentlich Freezing an Türschwellen.', konsequenz: 'Ambulante Logopädie (LSVT LOUD) empfohlen; Cueing-Strategien wiederholt.' },
  '2024-11-19': { aussage: 'Off-Phasen länger, vermehrte Tagesmüdigkeit.', konsequenz: 'Medikation angepasst, Schlaf im Tagebuch erfassen; Fahrtauglichkeit angesprochen.' },
  '2025-05-06': { aussage: 'Zwei Beinahe-Stürze, Sturzangst; Rückzug aus Gruppenaktivitäten.', konsequenz: 'Sturzprävention und Hilfsmittelberatung (Rollator für längere Strecken); bei Sturz früher wiedervorstellen.' },
  '2025-09-09': { aussage: 'Nach Sturz und stationärem Aufenthalt mit Rollator mobil; Konzentration und Gedächtnis subjektiv schlechter.', konsequenz: 'Neuropsychologische Testung beim nächsten Kontakt; Medikation auf kognitiv belastende Substanzen geprüft.' },
  '2026-01-27': { aussage: 'Fluktuationen trotz Anpassung; Device-Therapie besprochen, Patient möchte zunächst konservativ bleiben.', konsequenz: 'Informationsmaterial Device-Therapien mitgegeben; erneute PKT erwogen.' },
  '2026-05-19': { aussage: 'Sprechen deutlich leiser, Freezing häufiger; Rückzug aus Chor und Verein.', konsequenz: 'PKT-Aufenthalt empfohlen, Schwerpunkt Kommunikation, Mobilität und Teilhabe.' },
  '2026-09-01': { aussage: 'Indikation PKT bestätigt: Fluktuationen, Gangstörung mit Freezing, Hypophonie, sozialer Rückzug.', konsequenz: 'Aufnahme geplant; Pre-Admission mit PDQ-39, WHODAS 2.0, FOG-Q und Tagebuch (10/26).' },
};
// ---------- Fiktive Therapiehistorie (Fassung 4, Schritt 1) ----------
// Nur Änderungen werden gespeichert; Zeitabschnitte berechnet das Werkzeug. Pramipexol-Dosen als Base.
// Klinisch freigegeben vom Nutzer am 2026-11-26 (Abfolge); Dosisstufen-Grenzen: [XX] – Quelle ausstehend.
const THERAPIE = {
  hinweis: 'FIKTIV – Beispiel für den ICF-Kreis, keine Therapieempfehlung',
  klassen: [
    { id: 'LD', titel: 'L-Dopa', atc: 'N04BA' },
    { id: 'DA', titel: 'Dopaminagonisten', atc: 'N04BC' },
    { id: 'MAOB', titel: 'MAO-B-Hemmer', atc: 'N04BD' },
    { id: 'COMT', titel: 'COMT-Hemmer', atc: 'N04BX' },
    { id: 'AMA', titel: 'Amantadin', atc: 'N04BB' },
  ],
  wirkstoffe: [
    { id: 'ppx', wirkstoff: 'Pramipexol', kurz: 'PPX', klasse: 'DA', atc: 'N04BC05', form: 'retardiert', einheit: 'mg', dosisstufen: null },
    { id: 'pir', wirkstoff: 'Piribedil', kurz: 'PIR', klasse: 'DA', atc: 'N04BC08', form: 'retardiert', einheit: 'mg', dosisstufen: null },
    { id: 'ras', wirkstoff: 'Rasagilin', kurz: 'RAS', klasse: 'MAOB', atc: 'N04BD02', einheit: 'mg', dosisstufen: null },
    { id: 'ldb', wirkstoff: 'Levodopa/Benserazid', kurz: 'LD', klasse: 'LD', atc: 'N04BA02', einheit: 'mg Levodopa', dosisstufen: null },
    { id: 'ama', wirkstoff: 'Amantadin', kurz: 'AMA', klasse: 'AMA', atc: 'N04BB01', einheit: 'mg', dosisstufen: null },
    { id: 'opi', wirkstoff: 'Opicapon', kurz: 'OPI', klasse: 'COMT', atc: 'N04BX04', einheit: 'mg', dosisstufen: null },
  ],
  aenderungen: [
    { id: 'm01', datum: '2019-05-14', wirkstoff: 'ppx', aktion: 'start', tagesdosis: 0.26, schema: '1-0-0', indikation: 'Ersteinstellung: Bradykinese und Rigor' },
    { id: 'm02', datum: '2019-05-28', wirkstoff: 'ppx', aktion: 'steigerung', tagesdosis: 0.52, schema: '1-0-0', grund: 'Aufdosierung' },
    { id: 'm03', datum: '2019-11-12', wirkstoff: 'ppx', aktion: 'steigerung', tagesdosis: 1.05, schema: '1-0-0', grund: 'unzureichende Wirkung' },
    { id: 'm04', datum: '2020-03-10', wirkstoff: 'ras', aktion: 'start', tagesdosis: 1, schema: '1-0-0', indikation: 'Ergänzung bei Restsymptomatik' },
    { id: 'm05', datum: '2021-09-07', wirkstoff: 'ppx', aktion: 'stopp', tagesdosis: 0, grund: 'Nebenwirkung Beinödeme', nebenwirkung: 'nw1', ersetzt_durch: 'pir' },
    { id: 'm06', datum: '2021-09-07', wirkstoff: 'pir', aktion: 'start', tagesdosis: 150, schema: '1-1-1 (je 50 mg)', indikation: 'Umstellung von Pramipexol (Beinödeme)', ersetzt: 'ppx' },
    { id: 'm07', datum: '2021-09-07', wirkstoff: 'ldb', aktion: 'start', tagesdosis: 300, schema: '1-1-1 (je 100 mg)', indikation: 'zunehmende Bradykinese' },
    { id: 'm08', datum: '2022-06-14', wirkstoff: 'ama', aktion: 'start', tagesdosis: 200, schema: '1-1-0 (je 100 mg)', indikation: 'Peak-Dose-Dyskinesien' },
    { id: 'm09', datum: '2023-02-24', wirkstoff: 'ldb', aktion: 'steigerung', tagesdosis: 400, schema: '4 × 100 mg', grund: 'Wearing-off (PKT-Aufenthalt 1)' },
    { id: 'm10', datum: '2023-06-20', wirkstoff: 'ldb', aktion: 'steigerung', tagesdosis: 500, schema: '5 × 100 mg', grund: 'Wearing-off am Nachmittag, Intervall verkürzt', kontakt: '2023-06-20' },
    { id: 'm11', datum: '2024-11-19', wirkstoff: 'pir', aktion: 'reduktion', tagesdosis: 100, schema: '1-1-0 (je 50 mg)', grund: 'Tagesmüdigkeit', nebenwirkung: 'nw2', kontakt: '2024-11-19' },
    { id: 'm12', datum: '2025-09-09', wirkstoff: 'pir', aktion: 'stopp', tagesdosis: 0, grund: 'Halluzinationen, Kognition subjektiv schlechter', nebenwirkung: 'nw3', kontakt: '2025-09-09' },
    { id: 'm13', datum: '2025-09-09', wirkstoff: 'ama', aktion: 'stopp', tagesdosis: 0, grund: 'Halluzinationen', nebenwirkung: 'nw3', kontakt: '2025-09-09' },
    { id: 'm14', datum: '2025-09-09', wirkstoff: 'ldb', aktion: 'steigerung', tagesdosis: 625, schema: '5 × 125 mg', grund: 'Ausgleich nach Absetzen des Agonisten', kontakt: '2025-09-09' },
    { id: 'm15', datum: '2026-01-27', wirkstoff: 'opi', aktion: 'start', tagesdosis: 50, schema: '0-0-0-1 (zur Nacht)', indikation: 'motorische Fluktuationen', kontakt: '2026-01-27' },
  ],
  nebenwirkungen: [
    { id: 'nw1', datum: '2021-08-15', wirkstoff: 'ppx', ereignis: 'Beinödeme beidseits', schwere: 'mittel', icf: null, massnahme: 'Umstellung auf Piribedil (m05, m06)' },
    { id: 'nw2', datum: '2024-11-19', wirkstoff: 'pir', ereignis: 'Tagesmüdigkeit', schwere: 'leicht', icf: 'b134', massnahme: 'Dosisreduktion (m11), Fahrtauglichkeit angesprochen' },
    { id: 'nw3', datum: '2025-08-20', wirkstoff: ['pir', 'ama'], ereignis: 'Optische Halluzinationen', schwere: 'leicht', icf: 'b156', massnahme: 'Piribedil und Amantadin abgesetzt, L-Dopa erhöht (m12–m14)' },
  ],
  devices: [
    { id: 'dv1', datum: '2026-10-01', typ: 'abklaerung', variante: 'THS oder Pumpentherapie', aktion: 'geplant', indikation: 'Fluktuationen trotz optimierter oraler Therapie', details: 'L-Dopa-Test während PKT-Aufenthalt 2' },
  ],
};
// Prüfung: Verweise vorhanden, Daten zeitlich geordnet, kein Wirkstoff nach Stopp ohne Neustart verändert
(function pruefeTherapie(t, kontakte) {
  const ws = new Set(t.wirkstoffe.map(w => w.id)), kl = new Set(t.klassen.map(k => k.id)), nw = new Set(t.nebenwirkungen.map(n => n.id));
  const fehler = [];
  t.wirkstoffe.forEach(w => { if (!kl.has(w.klasse)) fehler.push('Klasse unbekannt: ' + w.id); });
  const laeuft = {};
  t.aenderungen.forEach((a, i) => {
    if (!ws.has(a.wirkstoff)) fehler.push('Wirkstoff unbekannt: ' + a.id);
    if (i && a.datum < t.aenderungen[i - 1].datum) fehler.push('nicht zeitlich geordnet: ' + a.id);
    if (a.nebenwirkung && !nw.has(a.nebenwirkung)) fehler.push('Nebenwirkung unbekannt: ' + a.id);
    if (a.kontakt && !kontakte.includes(a.kontakt)) fehler.push('Kontakt nicht gefunden: ' + a.id);
    if (a.aktion === 'start') { if (laeuft[a.wirkstoff]) fehler.push('Start trotz laufender Therapie: ' + a.id); laeuft[a.wirkstoff] = true; }
    else { if (!laeuft[a.wirkstoff]) fehler.push('Änderung ohne Start: ' + a.id); if (a.aktion === 'stopp') laeuft[a.wirkstoff] = false; }
  });
  t.nebenwirkungen.forEach(n => [].concat(n.wirkstoff).forEach(w => { if (!ws.has(w)) fehler.push('Wirkstoff unbekannt: ' + n.id); }));
  if (fehler.length) throw new Error('Therapiedaten fehlerhaft:\n' + fehler.join('\n'));
})(THERAPIE, Object.keys(KONTAKT));

const beispiel = {
  hinweis: 'FIKTIVER BEISPIELVERLAUF – keine echten Patientendaten',
  format: 'pdq39: Item 1–39 → 0–4 (0 nie … 4 immer/kann gar nicht); whodas: Item D1.1–D6.8 → 1–5 (1 keine … 5 extrem/nicht möglich), null = nicht zutreffend; gas: ICF-Codes der GAS-Ziele des Aufenthalts; ereignisse: typ stationaer|arzt|pn, optional aussage (Kurzbefund) und konsequenz (Folgen für den weiteren Verlauf); therapie: wirkstoffe + aenderungen (aktion start|steigerung|reduktion|stopp, tagesdosis, schema, indikation/grund, kontakt = Datum des ärztlichen Kontakts) + nebenwirkungen (icf = betroffener Code) + devices',
  patient: { bezeichnung: 'Beispielpatient (fiktiv)', erstdiagnose: '2019' },
  ereignisse: [
    { typ: 'stationaer', von: '2023-02-22', bis: '2023-03-10', label: 'PKT-Aufenthalt 1' },
    { typ: 'stationaer', von: '2025-07-14', bis: '2025-07-25', label: 'stationär nach Sturz' },
    ...[['2023-03-24', 'pn', 'Telefon-Follow-up PN'], ['2023-06-20', 'arzt', 'Parkinson-Ambulanz'], ['2023-10-17', 'arzt', 'Parkinson-Ambulanz'],
        ['2024-01-23', 'pn', 'Telefon-Follow-up PN'], ['2024-06-11', 'arzt', 'Parkinson-Ambulanz'], ['2024-11-19', 'arzt', 'Parkinson-Ambulanz'],
        ['2025-05-06', 'arzt', 'Parkinson-Ambulanz'], ['2025-08-12', 'pn', 'Telefon-Follow-up PN'], ['2025-09-09', 'arzt', 'Parkinson-Ambulanz'],
        ['2026-01-27', 'arzt', 'Parkinson-Ambulanz'], ['2026-05-19', 'arzt', 'Parkinson-Ambulanz'], ['2026-09-01', 'arzt', 'Parkinson-Ambulanz: Anmeldung PKT']]
      .map(([datum, typ, label]) => ({ typ, datum, label, ...(KONTAKT[datum] || {}) })),
  ],
  therapie: THERAPIE,
  zeitpunkte: T.map((t, i) => ({
    ...t,
    pdq39: Object.fromEntries(Object.entries(pdq).map(([k, v]) => [k, v[i]])),
    whodas: Object.fromEntries(Object.entries(who).map(([k, v]) => [k, v === null ? null : v[i] + 1])),
  })),
};

// ---------- Berechnung + Zeichnung (wird 1:1 in den Prototyp übernommen) ----------
const shared = String.raw`
function icfWerte(model, daten) {
  // Wert je Code und Zeitpunkt = Mittelwert der verknüpften Items auf 0–4
  // (PDQ-39 0–4 direkt, WHODAS 2.0 1–5 minus 1). Stufe = gerundeter Mittelwert.
  const out = {};
  for (const s of model.sectors) for (const c of s.codes) {
    out[c.code] = daten.zeitpunkte.map(t => {
      const vals = [];
      for (const it of c.items) {
        const v = it.inst === 'PDQ-39' ? t.pdq39?.[it.nr] : (t.whodas?.[it.nr] == null ? null : t.whodas[it.nr] - 1);
        if (v != null && !Number.isNaN(+v)) vals.push({ ...it, wert: +v });
      }
      const m = vals.length ? vals.reduce((a, b) => a + b.wert, 0) / vals.length : null;
      const max = vals.length ? Math.max(...vals.map(x => x.wert)) : null;
      return { mittel: m, stufe: m == null ? null : Math.round(m), max, items: vals };
    });
  }
  return out;
}
function icfKreisSVG(model, daten, o = {}) {
  const R0 = o.r0 ?? 92, R = o.r ?? 330, n = daten.zeitpunkte.length;
  const gapCh = 0.7, gapComp = 1.8, gapTop = 6.5;
  const werte = o.werte || icfWerte(model, daten);
  // Winkel-Slots
  let slots = gapTop / 2, prevComp = null; const pos = [];
  model.sectors.forEach((s, si) => {
    if (si) slots += s.comp !== prevComp ? gapComp : gapCh;
    const start = slots;
    s.codes.forEach(c => { pos.push({ s, c, a: slots }); slots += 1; });
    s._a0 = start; s._a1 = slots; prevComp = s.comp;
  });
  slots += gapTop / 2;
  const k = 2 * Math.PI / slots, ang = x => x * k - Math.PI / 2;
  const P = (r, a) => [(r * Math.cos(a)).toFixed(1), (r * Math.sin(a)).toFixed(1)];
  const arc = (r1, r2, a1, a2) => {
    const [x1, y1] = P(r2, a1), [x2, y2] = P(r2, a2), [x3, y3] = P(r1, a2), [x4, y4] = P(r1, a1);
    const L = a2 - a1 > Math.PI ? 1 : 0;
    return 'M' + x1 + ' ' + y1 + 'A' + r2 + ' ' + r2 + ' 0 ' + L + ' 1 ' + x2 + ' ' + y2 + 'L' + x3 + ' ' + y3 + 'A' + r1 + ' ' + r1 + ' 0 ' + L + ' 0 ' + x4 + ' ' + y4 + 'Z';
  };
  const rw = (R - R0) / n, esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
  const deg = a => a * 180 / Math.PI;
  let g = '', gd = '';
  // Zellen
  for (const p of pos) {
    const a1 = ang(p.a) + 0.004, a2 = ang(p.a + 1) - 0.004;
    daten.zeitpunkte.forEach((t, i) => {
      const w = werte[p.c.code][i];
      const cls = p.c.nurUntersuchung ? 'ik-x' : (w.stufe == null ? 'ik-na' : 'ik-q' + w.stufe);
      g += '<path class="ik-cell ' + cls + '" d="' + arc(R0 + i * rw + 1, R0 + (i + 1) * rw - 1, a1, a2) + '" data-code="' + p.c.code + '" data-t="' + i + '"/>';
    });
    // GAS-Rauten
    daten.zeitpunkte.forEach((t, i) => {
      if ((t.gas || []).includes(p.c.code)) {
        const rr = R0 + (i + 0.5) * rw, [x, y] = P(rr, ang(p.a + 0.5)); const d = Math.max(5.5, Math.min(9, rw * 0.22, rr * k * 0.3));
        gd += '<path class="ik-gas" d="M' + x + ' ' + (y - d) + 'l' + d + ' ' + d + 'l-' + d + ' ' + d + 'l-' + d + ' -' + d + 'Z"/>';
      }
    });
    // Code-Beschriftung radial
    const am = ang(p.a + 0.5), flip = Math.cos(am) < 0;
    const [tx, ty] = P(R + 8, am);
    g += '<text class="ik-code" x="' + tx + '" y="' + ty + '" transform="rotate(' + (deg(am) + (flip ? 180 : 0)).toFixed(1) + ' ' + tx + ' ' + ty + ')" text-anchor="' + (flip ? 'end' : 'start') + '" dominant-baseline="central">' + p.c.code + '</text>';
  }
  // Kapitel-Bänder und Beschriftung (waagerecht außerhalb des Bandes – passt auch bei schmalen Kapiteln)
  for (const s of model.sectors) {
    const a1 = ang(s._a0) + 0.003, a2 = ang(s._a1) - 0.003, rB = R + 50;
    const tt = '<title>' + s.id + ' ' + esc(s.titel) + '</title>';
    g += '<path class="ik-band ik-' + s.comp + '" d="' + arc(rB, rB + 9, a1, a2) + '">' + tt + '</path>';
    const am = (a1 + a2) / 2, ca = Math.cos(am), sa = Math.sin(am);
    const [ix, iy] = P(rB + 22, am).map(Number);
    let y1, anc;
    if (ca > 0.3) { anc = 'start'; y1 = iy - 8; }
    else if (ca < -0.3) { anc = 'end'; y1 = iy - 8; }
    else { anc = 'middle'; y1 = sa < 0 ? iy - 22 : iy + 4; }
    g += '<text text-anchor="' + anc + '" dominant-baseline="central"><tspan class="ik-lbl1" x="' + ix.toFixed(1) + '" y="' + y1.toFixed(1) + '">' + s.id + '</tspan>' +
      '<tspan class="ik-lbl2" x="' + ix.toFixed(1) + '" y="' + (y1 + 17).toFixed(1) + '">' + esc(s.kurz) + '</tspan>' + tt + '</text>';
  }
  // Grenze mäßig | erheblich: Umriss aller Felder, in denen mindestens ein verknüpftes Item >= o.grenze (Standard 3) ist.
  // Orientierungswert, nicht validiert (PDQ-39 misst Häufigkeit, WHODAS 2.0 Schweregrad).
  const G = o.grenze ?? 3;
  const hi = (pi, i) => { const p = pos[pi]; if (!p || p.c.nurUntersuchung) return false; const w = werte[p.c.code][i]; return o.grenzeFn ? !!o.grenzeFn(w, p.c.code, i) : (w.max != null && w.max >= G); };
  const aL = (r, a1, a2) => { const [x1, y1] = P(r, a1), [x2, y2] = P(r, a2); return 'M' + x1 + ' ' + y1 + 'A' + r + ' ' + r + ' 0 0 1 ' + x2 + ' ' + y2; };
  const rL = (a, r1, r2) => { const [x1, y1] = P(r1, a), [x2, y2] = P(r2, a); return 'M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2; };
  let lim = '';
  pos.forEach((p, pi) => {
    const a1 = ang(p.a), a2 = ang(p.a + 1);
    for (let i = 0; i < n; i++) {
      if (!hi(pi, i)) continue;
      const ri = R0 + i * rw, ro = R0 + (i + 1) * rw;
      if (i === 0 || !hi(pi, i - 1)) lim += aL(ri, a1, a2);
      if (i === n - 1 || !hi(pi, i + 1)) lim += aL(ro, a1, a2);
      if (!pos[pi - 1] || pos[pi - 1].s !== p.s || !hi(pi - 1, i)) lim += rL(a1, ri, ro);
      if (!pos[pi + 1] || pos[pi + 1].s !== p.s || !hi(pi + 1, i)) lim += rL(a2, ri, ro);
    }
  });
  if (lim && o.grenzlinie !== false) g += '<path class="ik-lim-halo" d="' + lim + '"/><path class="ik-lim" d="' + lim + '"/>';
  g += gd;
  // Ereignisse in der oberen Lücke: links stationäre Aufenthalte, rechts Kontakte.
  // Zeit -> Radius stückweise linear zwischen den Ringmitten (Ringe = Erhebungen, nicht maßstäblich).
  const tOf = d => { const [y, m, dd] = String(d).split('-').map(Number); return y * 12 + (m - 1) + ((dd || 15) - 1) / 31; };
  const tc = daten.zeitpunkte.map(t => tOf(t.datum)), rc = i => R0 + (i + 0.5) * rw;
  const rOf = d => {
    const x = tOf(d); let r;
    if (n === 1) r = rc(0);
    else if (x <= tc[0]) r = rc(0) - (tc[0] - x) / (tc[1] - tc[0]) * rw;
    else if (x >= tc[n - 1]) r = rc(n - 1) + (x - tc[n - 1]) / (tc[n - 1] - tc[n - 2]) * rw;
    else { let i = 0; while (x > tc[i + 1]) i++; r = rc(i) + (x - tc[i]) / (tc[i + 1] - tc[i]) * rw; }
    return Math.max(R0 + 3, Math.min(R - 3, r));
  };
  const fmt = d => { const [y, m, dd] = String(d).split('-'); return (dd ? dd + '.' : '') + m + '.' + y; };
  const laneS = -Math.PI / 2 - 2.35 * k, laneK = -Math.PI / 2 + 2.35 * k;
  for (const e of daten.ereignisse || []) {
    if (e.typ === 'stationaer') {
      let r1 = rOf(e.von), r2 = rOf(e.bis); if (r2 - r1 < 6) { const m = (r1 + r2) / 2; r1 = m - 3; r2 = m + 3; }
      const [x1, y1] = P(r1, laneS), [x2, y2] = P(r2, laneS);
      g += '<circle class="ik-stayring" r="' + ((r1 + r2) / 2).toFixed(1) + '"/>';
      g += '<path class="ik-stay" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '"><title>' + esc(e.label || 'stationär') + ': ' + fmt(e.von) + '–' + fmt(e.bis) + '</title></path>';
    } else {
      const [x, y] = P(rOf(e.datum), laneK);
      g += '<circle class="ik-kon ' + (e.typ === 'pn' ? 'pn' : '') + '" cx="' + x + '" cy="' + y + '" r="3.6"><title>' + esc(e.label || 'Kontakt') + ': ' + fmt(e.datum) + '</title></circle>';
    }
  }
  // Ring-Beschriftung (Zeitpunkte) in der oberen Lücke
  daten.zeitpunkte.forEach((t, i) => {
    const r = R0 + (i + 0.5) * rw;
    g += '<text class="ik-ring" x="0" y="' + (-r).toFixed(1) + '" text-anchor="middle" dominant-baseline="central">' + esc(t.label) + '</text>';
  });
  // Zentrum
  g += '<circle class="ik-center" r="' + (R0 - 6) + '"/>';
  g += '<text class="ik-c1" y="-8" text-anchor="middle">' + esc(o.zentrum1 ?? 'Patient') + '</text>';
  g += '<text class="ik-c2" y="16" text-anchor="middle">' + esc(o.zentrum2 ?? (daten.zeitpunkte[0].label + ' → ' + daten.zeitpunkte[n - 1].label)) + '</text>';
  const VX = R + 220, VY = R + 115;
  return '<svg class="ik" viewBox="' + (-VX) + ' ' + (-VY) + ' ' + 2 * VX + ' ' + 2 * VY + '" role="img" aria-label="' + esc(o.aria || 'ICF-Kreis') + '">' + g + '</svg>';
}
`;
eval(shared + ';globalThis.icfKreisSVG=icfKreisSVG;globalThis.icfWerte=icfWerte;');

// ---------- Ausgaben ----------
fs.writeFileSync(path.join(repo, 'werkzeuge/icf/beispiel-verlauf-fiktiv.json'), JSON.stringify(beispiel, null, 2));
// Wiederverwendung (z. B. Kohorten-Auswertung): Modell und Zeichenfunktion als eigene Dateien
fs.writeFileSync(path.join(scratch, 'icfkreis-modell.json'), JSON.stringify(model, null, 1));
fs.writeFileSync(path.join(scratch, 'icfkreis-render.js'), '// erzeugt von build.js – nicht von Hand ändern\n' + shared + '\nif (typeof module !== "undefined") module.exports = { icfWerte, icfKreisSVG };\n');
const aria = 'ICF-Kreis eines fiktiven Beispielpatienten: 16 ICF-Kapitel als Segmente, je Kapitel die ICF-Codes als Speichen, fünf Erhebungen von 02/23 (innen) bis 10/26 (außen). Zunehmende Einschränkung über die Jahre vor allem in Mobilität (d450, d460), Gemeinschaftsleben (d910, d920), Stimme und Kommunikation (b310, d330, d350) und Emotionen (b152). Rauten markieren GAS-Ziele der beiden PKT-Aufenthalte.';
const slideSVG = icfKreisSVG(model, beispiel, { idp: 's', zentrum1: 'Beispiel', zentrum2: 'fiktiv · 2023–2026', aria });
fs.writeFileSync(path.join(scratch, 'icf-kreis-slide.svg'), slideSVG);

const css = fs.readFileSync(path.join(scratch, 'icfkreis.css'), 'utf8');
const tpl = fs.readFileSync(path.join(scratch, 'prototyp.tpl.html'), 'utf8');
const html = tpl
  .replace('/*CSS*/', css)
  .replace('/*SHARED*/', shared)
  .replace('/*MODEL*/', JSON.stringify(model))
  .replace('/*DATEN*/', JSON.stringify(beispiel));
fs.writeFileSync(path.join(repo, 'werkzeuge/icf/icf-kreis-v2.html'), html);

const w = icfWerte(model, beispiel);
console.log('Speichen:', model.sectors.reduce((a, s) => a + s.codes.length, 0), 'Sektoren:', model.sectors.length);
for (const c of ['d450', 'd460', 'd910', 'd920', 'b310', 'd350', 'b152', 'd850', 'b765']) console.log(c, w[c].map(x => x.mittel == null ? '–' : x.mittel.toFixed(1)).join(' '));
