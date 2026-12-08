// Clinic portal behaviour and sample patients. The screen is in Clinic.jsx.
// Kamala's numbers match the family app (37.7°C Mon 6:10 pm, 19 of 20 doses, call at 7:30 pm).
import React from 'react';

const D = ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon'];
const FLAGS = ['Breathlessness', 'Chest pain', 'Confusion', 'Eating and fluids', 'Falls'];

const P = [
  { id: 'fat', emergency: 'Salma (neighbour)', name: 'Fatima B.', age: 77, city: 'Hyderabad', sev: 3, flag: 'Urgent · breathless and fever', when: '12 min', lang: 'Urdu', family: 'Imran (son)', cond: 'COPD', meds: 'Inhaler, Montelukast 10 mg', consent: 'summaries, medicines, health answers, emergencies',
    consult: 'Now', consultNote: 'Flagged urgent by Baymax', lastConsult: '28 Oct, COPD review',
    headline: 'Fever for two days and breathless on the morning check-in. Ambulance offered to family.', next: 'Call now. If breathlessness persists, start admission through ACKO cover.',
    signals: [['Baymax heard', 'Said she was "out of breath" walking to the kitchen', 'Mon 7:20 am'], ['Thermometer', '38.7°C Mon morning, 38.4°C Sun evening', 'Mon 7:05 am'], ['Baymax heard', 'Coughing on 6 of 8 check-ins since Saturday', 'Sat–Mon'], ['Medicines', 'Missed the Sunday evening inhaler dose', 'Sun 8:00 pm']],
    base: { t: 36.8, s: 7, v: 7 }, t: [37.2, 37.3, 37.2, 37.4, 37.9, 38.4, 38.7], s: [7, 7, 6.5, 6, 5, 4.5, 4], v: [7, 7, 6, 6, 4, 3, 3],
    bp: [[136, 84], [138, 85], [137, 86], [139, 86], [142, 88], [146, 90], [148, 92]], bpBase: [138, 86], sug: null,
    rx: [['Inhaler', '8 am', [1, 1, 1, 1, 1, 1, 1]], ['Inhaler', '8 pm', [1, 1, 1, 1, 1, 0, 3]], ['Montelukast 10 mg', '9 pm', [1, 1, 1, 1, 1, 1, 3]]],
    red: { 'Breathlessness': ['Yes', 'Out of breath walking, Mon 7:20 am', 'urgent'], 'Eating and fluids': ['Less', 'Half her usual breakfast', 'watch'] },
    questions: ['Breathless at rest, or only when walking?', 'Colour of phlegm? Any blood?', 'Using the inhaler more often than prescribed?', 'Does the family have a pulse oximeter at home?'],
    pattern: ['Cough rose with the fever', 'Baymax heard coughing on 6 of 8 check-ins since Saturday, up from 1 of 8 the week before.'],
    since: [['Temperature', '38.7°C', 'up from 37.2°C on Tue', 'urgent'], ['Medicines taken', '95%', '18 of 19 · 1 missed', 'ok'], ['Check-ins answered', '14 of 14', 'every morning and evening', 'ok'], ['Talk with Baymax', 'Down 60%', 'fewer chats since Saturday', 'watch']] },

  { id: 'kam', emergency: 'Meena (neighbour)', name: 'Kamala R.', age: 68, city: 'Madurai', sev: 2, flag: 'Watch · fever pattern', when: '1 h', lang: 'Tamil', family: 'Karthik (son)', cond: 'Hypertension, Type 2 diabetes', meds: 'Amlodipine 5 mg, Metformin 500 mg', consent: 'summaries, medicines, health answers, emergencies',
    consult: 'Today 7:30 pm', consultNote: 'Through Baymax · Kamala said yes, Karthik booked', lastConsult: '12 Nov, routine BP review',
    headline: 'Tired two days running, mild fever since Monday evening, eating less. BP and sugar are steady.', next: 'Tele-consult tonight. Check temperature twice a day and watch fluids for 48 hours.',
    signals: [['Thermometer', '37.7°C. Her normal is 36.6°C', 'Mon 6:10 pm'], ['Baymax asked', 'Admitted feeling hot on the evening follow-up', 'Mon 6:05 pm'], ['Glucometer', '118 mg/dL after lunch, in her range', 'Mon 1:20 pm'], ['Baymax heard', 'Said "I’m fine, just tired". Replies 40% shorter than usual', 'Mon 7:40 am'], ['Cuff', 'BP 132/84, in her usual range', 'Mon 8:30 am'], ['Medicines', 'Missed the night sugar tablet. 19 of 20 doses this week', 'Sun 8:30 pm']],
    base: { t: 36.6, s: 7, v: 7 }, t: [36.6, 36.7, 36.6, 36.7, 36.8, 37.2, 37.7], s: [7.2, 6.8, 7, 6.5, 5.8, 5, 5.5], v: [7, 7, 7, 6, 6, 4, 4],
    bp: [[128, 80], [131, 82], [129, 81], [130, 83], [133, 84], [134, 85], [132, 84]], bpBase: [130, 82], sug: [112, 118, 109, 121, 116, 124, 118],
    rx: [['Amlodipine 5 mg', '8 am', [1, 1, 1, 1, 1, 1, 1]], ['Metformin 500 mg', '1 pm', [1, 1, 1, 1, 1, 2, 1]], ['Metformin 500 mg', '8:30 pm', [1, 1, 1, 1, 1, 0, 3]]],
    red: { 'Breathlessness': ['No', 'Baymax asked, Mon 6:05 pm', 'ok'], 'Confusion': ['No', 'Replies made sense all week', 'ok'], 'Eating and fluids': ['Less', 'Skipped dinner Sun, "not hungry"', 'watch'] },
    questions: ['When did she first feel hot? Any chills?', 'Cough, sore throat, or burning when passing urine?', 'How much water today? She has eaten less since Sunday.', 'Any dizziness or sweating, with the fever and Metformin?'],
    pattern: ['Short nights come before a tired voice', 'After 4 of her last 5 nights under 6 hours, Baymax heard a tired voice the next morning.'],
    since: [['BP average', '131/83', 'was 134/86 on 12 Nov', 'ok'], ['Medicines taken', '95%', '19 of 20 this week', 'ok'], ['Check-ins answered', '13 of 14', 'missed Sun evening', 'ok'], ['Steps a day', '1,940', 'usually about 2,500', 'watch']] },

  { id: 'ram', emergency: 'Selvi (neighbour)', name: 'Ramesh K.', age: 74, city: 'Coimbatore', sev: 2, flag: 'Missed BP tablet 2 days', when: '3 h', lang: 'Tamil', family: 'Divya (daughter)', cond: 'Hypertension', meds: 'Telmisartan 40 mg', consent: 'summaries, medicines, emergencies',
    consult: 'Tue 8 Dec, 10 am', consultNote: 'BP check', lastConsult: '2 Nov, BP review',
    headline: 'Missed his morning BP tablet on Sat and Sun. Says the strip ran out. BP is up.', next: 'Confirm the refill with his daughter, then check BP on Tuesday.',
    signals: [['Cuff', '148/92 on Sun, up from 134/86', 'Sun 9:10 am'], ['Baymax heard', '"The strip is over, I’ll get it Monday"', 'Sun 8:20 am'], ['Medicines', 'No reply to two nudges, Sat and Sun 8 am', 'Sat–Sun']],
    base: { t: 36.7, s: 6.8, v: 6 }, t: [36.7, 36.7, 36.7, 36.6, 36.7, 36.7, 36.7], s: [6.5, 7, 6.8, 7, 6.6, 6.4, 6.9], v: [6, 6, 6, 6, 6, 5, 6],
    bp: [[134, 86], [132, 85], [135, 86], [133, 84], [140, 88], [148, 92], [146, 90]], bpBase: [134, 86], sug: null,
    rx: [['Telmisartan 40 mg', '8 am', [1, 1, 1, 1, 0, 0, 1]]],
    red: {},
    questions: ['Has the new strip arrived?', 'Any headache, dizziness or blurred vision?', 'Who collects his medicines, and when?'],
    pattern: ['Missed tablets push his BP up', 'BP rose to 148/92 the day after two missed doses. It stays near 134/86 when he takes them daily.'],
    since: [['BP average', '137/87', 'was 134/86 on 2 Nov', 'watch'], ['Medicines taken', '71%', '5 of 7 this week', 'watch'], ['Check-ins answered', '12 of 14', '', 'ok'], ['Sleep', '6 h 50 m', 'his usual', 'ok']] },

  { id: 'jos', emergency: 'Thomas (neighbour)', name: 'Joseph M.', age: 80, city: 'Kochi', sev: 1, flag: 'Low mood 5 days', when: '5 h', lang: 'Malayalam', family: 'Anna (daughter)', cond: 'Osteoarthritis', meds: 'Calcium, Vitamin D', consent: 'summaries, medicines, health answers, emergencies',
    consult: null, consultNote: '', lastConsult: '20 Oct, knee pain',
    headline: 'Quieter for five days since his friend moved away. Fewer chats, shorter walks.', next: 'Suggest the family call. Consider a counselling referral if it lasts another week.',
    signals: [['Baymax heard', 'Talked to Baymax 2 times a day, down from 9', 'Since Wed'], ['Walks', '8 min average, down from 30', 'Since Wed'], ['Baymax heard', 'Said he "doesn’t feel like going out"', 'Sun 10:15 am']],
    base: { t: 36.7, s: 7, v: 7 }, t: [36.7, 36.7, 36.6, 36.7, 36.7, 36.7, 36.7], s: [7, 6.8, 6, 6, 5.8, 6, 5.9], v: [7, 6, 5, 4, 4, 3, 3],
    bp: [[128, 78], [127, 78], [129, 79], [128, 77], [126, 78], [128, 79], [127, 78]], bpBase: [128, 78], sug: null,
    rx: [['Calcium', '9 am', [1, 1, 1, 1, 1, 1, 1]], ['Vitamin D', '9 am', [1, 1, 1, 1, 1, 1, 1]]],
    red: { 'Eating and fluids': ['Normal', 'Eating as usual', 'ok'], 'Low mood': ['Yes, 5 days', 'Fewer chats, shorter walks', 'watch'] },
    questions: ['How has he been since his friend moved?', 'Sleeping and eating as usual?', 'Would he like a regular call with someone?'],
    pattern: ['Fewer chats came with shorter walks', 'Daily chats fell from 9 to 2 as walks fell from 30 to 8 minutes, from the day his friend moved.'],
    since: [['Walks a day', '8 min', 'was 30 min', 'watch'], ['Chats with Baymax', '2 a day', 'was 9 a day', 'watch'], ['Medicines taken', '100%', '14 of 14', 'ok'], ['Sleep', '5 h 54 m', 'was 7 h', 'watch']] },

  { id: 'lak', emergency: 'Radha (neighbour)', name: 'Lakshmi S.', age: 71, city: 'Chennai', sev: 0, flag: 'Fall alarm cancelled', when: 'Yesterday', lang: 'Tamil', family: 'Venkat (son)', cond: 'None recorded', meds: 'None', consent: 'emergencies only', limited: true,
    consult: null, consultNote: '', lastConsult: 'No consults yet',
    headline: 'Baymax fell off the table on Sun. She said "I’m fine" during the countdown.', next: 'No action. Logged as a false alarm.',
    signals: [['Motion', 'Drop with no movement after', 'Sun 4:12 pm'], ['Baymax heard', 'Cancelled at 6 seconds, voice normal', 'Sun 4:12 pm']] }
];

// Past lab reports, newest first. Each result: [test, value, unit, normal range, 'ok' | 'high' | 'low'].
// Lakshmi shares emergencies only, so none of hers are shown.
const LABS = {
  kam: [
    { id: 'k1', name: 'HbA1c and blood sugar', date: '28 Nov 2026', lab: 'ACKO Labs · home collection', by: 'Dr. Priya Raman',
      res: [['HbA1c', '6.9', '%', 'below 7.0', 'ok'], ['Fasting glucose', '112', 'mg/dL', '70–99', 'high'], ['Post-meal glucose', '138', 'mg/dL', 'below 140', 'ok']],
      note: 'HbA1c down from 7.2% in August. Fasting sugar slightly high.' },
    { id: 'k2', name: 'Complete blood count', date: '28 Nov 2026', lab: 'ACKO Labs · home collection', by: 'Dr. Priya Raman',
      res: [['Haemoglobin', '11.8', 'g/dL', '12.0–15.5', 'low'], ['White blood cells', '7,400', '/µL', '4,000–11,000', 'ok'], ['Platelets', '2.4', 'lakh/µL', '1.5–4.5', 'ok']],
      note: 'Mild low haemoglobin. Other counts normal.' },
    { id: 'k3', name: 'Lipid profile', date: '14 Aug 2026', lab: 'ACKO Labs · home collection', by: 'Dr. Priya Raman',
      res: [['Total cholesterol', '212', 'mg/dL', 'below 200', 'high'], ['LDL', '132', 'mg/dL', 'below 100', 'high'], ['HDL', '48', 'mg/dL', 'above 45', 'ok'], ['Triglycerides', '148', 'mg/dL', 'below 150', 'ok']],
      note: 'LDL and total cholesterol above range.' },
    { id: 'k4', name: 'HbA1c and blood sugar', date: '14 Aug 2026', lab: 'ACKO Labs · home collection', by: 'Dr. Priya Raman',
      res: [['HbA1c', '7.2', '%', 'below 7.0', 'high'], ['Fasting glucose', '124', 'mg/dL', '70–99', 'high'], ['Post-meal glucose', '152', 'mg/dL', 'below 140', 'high']],
      note: '' },
    { id: 'k5', name: 'Kidney function', date: '14 Aug 2026', lab: 'ACKO Labs · home collection', by: 'Dr. Priya Raman',
      res: [['Creatinine', '0.9', 'mg/dL', '0.6–1.1', 'ok'], ['Urea', '28', 'mg/dL', '15–40', 'ok'], ['eGFR', '72', 'mL/min', 'above 60', 'ok'], ['Potassium', '4.3', 'mmol/L', '3.5–5.1', 'ok']],
      note: '' },
    { id: 'k6', name: 'Thyroid profile', date: '10 May 2026', lab: 'Madurai Diagnostics · uploaded by Karthik', by: 'Dr. S. Murugan',
      res: [['TSH', '2.8', 'mIU/L', '0.4–4.0', 'ok'], ['Free T4', '1.1', 'ng/dL', '0.8–1.8', 'ok']],
      note: '' },
    { id: 'k7', name: 'Urine routine', date: '10 May 2026', lab: 'Madurai Diagnostics · uploaded by Karthik', by: 'Dr. S. Murugan',
      res: [['Protein', 'Nil', '', 'Nil', 'ok'], ['Glucose', 'Nil', '', 'Nil', 'ok'], ['Pus cells', '2–3', '/hpf', '0–5', 'ok']],
      note: '' }
  ],
  fat: [
    { id: 'f1', name: 'Blood count and CRP', date: '6 Dec 2026', lab: 'ACKO Labs · home collection', by: 'Dr. Priya Raman',
      res: [['White blood cells', '13,200', '/µL', '4,000–11,000', 'high'], ['Haemoglobin', '12.4', 'g/dL', '12.0–15.5', 'ok'], ['CRP', '48', 'mg/L', 'below 5', 'high']],
      note: 'Raised white cells and CRP, consistent with infection.' },
    { id: 'f2', name: 'Spirometry', date: '28 Oct 2026', lab: 'Care Hospital, Hyderabad', by: 'Dr. A. Khan',
      res: [['FEV1', '58', '% predicted', 'above 80', 'low'], ['FEV1/FVC', '0.62', '', 'above 0.70', 'low']],
      note: 'Moderate obstruction, similar to last year.' },
    { id: 'f3', name: 'Kidney function', date: '28 Oct 2026', lab: 'Care Hospital, Hyderabad', by: 'Dr. A. Khan',
      res: [['Creatinine', '0.8', 'mg/dL', '0.6–1.1', 'ok'], ['Potassium', '4.1', 'mmol/L', '3.5–5.1', 'ok']],
      note: '' }
  ],
  ram: [
    { id: 'r1', name: 'Kidney function', date: '2 Nov 2026', lab: 'ACKO Labs · home collection', by: 'Dr. Priya Raman',
      res: [['Creatinine', '1.2', 'mg/dL', '0.7–1.3', 'ok'], ['Potassium', '4.8', 'mmol/L', '3.5–5.1', 'ok'], ['Sodium', '139', 'mmol/L', '135–145', 'ok']],
      note: '' },
    { id: 'r2', name: 'Lipid profile', date: '2 Nov 2026', lab: 'ACKO Labs · home collection', by: 'Dr. Priya Raman',
      res: [['Total cholesterol', '188', 'mg/dL', 'below 200', 'ok'], ['LDL', '112', 'mg/dL', 'below 100', 'high'], ['HDL', '42', 'mg/dL', 'above 40', 'ok']],
      note: '' }
  ],
  jos: [
    { id: 'j1', name: 'Vitamin D and calcium', date: '20 Oct 2026', lab: 'Lakeshore Labs, Kochi', by: 'Dr. Priya Raman',
      res: [['Vitamin D', '18', 'ng/mL', '30–100', 'low'], ['Calcium', '9.1', 'mg/dL', '8.5–10.5', 'ok']],
      note: 'Vitamin D low.' },
    { id: 'j2', name: 'Complete blood count', date: '20 Oct 2026', lab: 'Lakeshore Labs, Kochi', by: 'Dr. Priya Raman',
      res: [['Haemoglobin', '13.6', 'g/dL', '13.0–17.0', 'ok'], ['White blood cells', '6,800', '/µL', '4,000–11,000', 'ok']],
      note: '' }
  ]
};

// Status colours: [text, soft fill]. Calm by design: "ok" is plain grey, and only
// "watch" (muted amber) and "urgent" (muted red) carry colour, so the eye lands on what matters.
const TONE = { ok: ['#48484a', 'rgba(37,34,37,0.042)'], watch: ['#b45309', 'rgba(217,119,6,0.09)'], urgent: ['#b91c1c', 'rgba(220,38,38,0.09)'] };
const hm = h => `${Math.floor(h)} h${Math.round((h % 1) * 60) ? ' ' + Math.round((h % 1) * 60) + ' m' : ''}`;
// Days for the log filter: Tue 1 Dec … Mon 7 Dec
const DATES = D.map((d, i) => `${d} ${i + 1} Dec`);
// Which days (0 = Tue … 6 = Mon) a log line like "Mon 6:10 pm", "Sat–Mon" or "Since Wed" covers
const daysOf = w => {
  const m = w.match(/Mon|Tue|Wed|Thu|Fri|Sat|Sun/g); if (!m) return null;
  const a = D.indexOf(m[0]), b = /^Since/.test(w) ? 6 : m.length > 1 ? D.indexOf(m[1]) : a;
  return [a, b];
};
// Steady, repeatable "older" readings so the 14- and 30-day views have history before this week
const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
const older = (arr, n, f) => n <= arr.length ? arr.slice(-n) : Array.from({ length: n - arr.length }, (_, i) => f(i)).concat(arr);
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const sign = (x, dp = 1) => (x > 0 ? '+' : x < 0 ? '−' : '±') + Math.abs(x).toFixed(dp);

export default class ClinicLogic extends React.Component {
  constructor(props) {
    super(props);
    this.state = { sel: 'kam', tab: 'ins', range: 7, logDay: 'all', logType: 'all', plans: {}, editing: null, eName: '', eTime: '', delAsk: null, planMsg: '', more: false, ev: false, about: false, qAll: false, flagsAll: false, calling: false, lab: null, dismissed: {}, sent: false, rxName: 'Paracetamol', rxDose: '500 mg', rxTimes: '8 am, 8 pm', watch: 'Temperature, fluids, breathlessness, confusion', follow: 'Wed 9 Dec, 11 am' };
  }
  // Close the "More" menu on a click outside it or on Escape
  componentDidMount() {
    this.onDoc = e => { if (this.state.more && this.moreRef && !this.moreRef.contains(e.target)) this.setState({ more: false }); };
    this.onKey = e => {
      if (this.state.lab && e.key === 'Escape') { this.setState({ lab: null }); return; }
      if (this.state.lab && e.key === 'Tab' && this.labBox) {
        const f = this.labBox.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
        const a = f[0], b = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); b.focus(); }
        else if (!e.shiftKey && document.activeElement === b) { e.preventDefault(); a.focus(); }
        return;
      }
      if (e.key === 'Escape' && this.state.more) { this.setState({ more: false }); this.moreBtn && this.moreBtn.focus(); } };
    document.addEventListener('mousedown', this.onDoc);
    document.addEventListener('keydown', this.onKey);
  }
  // The report opens as a modal: move focus into it, keep the page still behind it, and put focus back on close
  componentDidUpdate(_, prev) {
    if (!prev.lab && this.state.lab) { document.body.style.overflow = 'hidden'; this.labClose && this.labClose.focus(); }
    if (prev.lab && !this.state.lab) { document.body.style.overflow = ''; this.labOpener && this.labOpener.focus(); }
  }
  componentWillUnmount() { document.body.style.overflow = ''; document.removeEventListener('mousedown', this.onDoc); document.removeEventListener('keydown', this.onKey); }
  renderVals() {
    const s = this.state;
    const SEV = [['#8a8a8f', '#6b6b70', 'rgba(37,34,37,0.042)'], ['#8a8a8f', '#6b6b70', 'rgba(37,34,37,0.042)'], ['#d97706', '#b45309', 'rgba(217,119,6,0.09)'], ['#dc2626', '#b91c1c', 'rgba(220,38,38,0.09)']];
    const sevOf = p => s.dismissed[p.id] ? 0 : p.sev;
    const last = a => a[a.length - 1];
    const adh = p => { if (!p.rx) return null; let tk = 0, n = 0, late = 0, miss = 0; p.rx.forEach(r => r[2].forEach(x => { if (x === 3) return; n++; if (x) tk++; if (x === 2) late++; if (x === 0) miss++; })); return { tk, n, late, miss, pct: Math.round(tk / n * 100) }; };

    // Kamala (the demo patient) stays on top; the rest follow by urgency
    const queue = P.slice().sort((a, b) => sevOf(b) - sevOf(a) || (b.id === 'kam') - (a.id === 'kam')).map(p => {
      const v = SEV[sevOf(p)];
      return { id: p.id, name: p.name, age: p.age, city: p.city, when: p.when, flag: s.dismissed[p.id] ? 'Reviewed · no action' : p.flag, sevC: v[0], sevT: v[1], consult: p.consult, spark: p.limited ? null : p.t, current: s.sel === p.id, short: (s.dismissed[p.id] ? 'Reviewed · no action' : p.flag).replace(/^(Urgent|Watch) · /, ''), level: ['Info', 'Info', 'Watch', 'Urgent'][sevOf(p)], bg: s.sel === p.id ? 'rgba(37,34,37,0.055)' : 'transparent', bd: 'transparent', pick: () => this.setState({ sel: p.id, lab: null, logDay: 'all', logType: 'all', editing: null, delAsk: null, planMsg: '', calling: false, sent: false, more: false, ev: false, about: false, qAll: false, flagsAll: false }) };
    });

    // practice overview for today
    const urgent = P.filter(p => sevOf(p) === 3), watch = P.filter(p => sevOf(p) === 2);
    const today = P.filter(p => p.consult && (p.consult === 'Now' || p.consult.startsWith('Today')));
    const withRx = P.filter(p => p.rx), A = withRx.map(adh), tot = A.reduce((a, x) => a + x.tk, 0), all = A.reduce((a, x) => a + x.n, 0);
    const lowAdh = withRx.filter((p, i) => A[i].pct < 90).map(p => p.name.split(' ')[0]);
    const kpis = [
      { k: 'Need a call', n: String(urgent.length), sub: urgent.map(p => p.name).join(', ') || 'No one', tone: urgent.length ? 'urgent' : 'ok' },
      { k: 'To watch', n: String(watch.length), sub: watch.map(p => p.name).join(', ') || 'No one', tone: watch.length ? 'watch' : 'ok' },
      { k: 'Consults today', n: String(today.length), sub: today.map(p => `${p.name.split(' ')[0]} ${p.consult === 'Now' ? 'now' : p.consult.replace('Today ', '')}`).join(' · '), tone: 'plain' },
      { k: 'Doses taken', n: Math.round(tot / all * 100) + '%', sub: lowAdh.length ? 'Below 90%: ' + lowAdh.join(', ') : 'Everyone above 90%', tone: lowAdh.length ? 'watch' : 'ok' }
    ].map(x => Object.assign(x, { fg: x.tone === 'urgent' ? TONE.urgent[0] : '#1d1d1f' }));

    const p = P.find(x => x.id === s.sel) || P[1], v = SEV[sevOf(p)];
    const pt = Object.assign({}, p, { first: p.name.split(' ')[0], sevT: v[1], chipBg: v[2], flagNow: s.dismissed[p.id] ? 'Reviewed' : p.flag,
      signals: p.signals.map(g => ({ src: g[0], text: g[1], w: g[2] })), plan: p.plan || (p.rx ? p.rx.map(r => `${r[0]}, ${r[1]}`) : ['No active plan']) });

    // readings against the patient's own normal
    let metrics = [], red = [], grid = null, ad = null, charts = null, days = D, shortN = 0;
    if (!p.limited) {
      const lt = last(p.t), ls = last(p.s), lv = last(p.v), bp = last(p.bp), a = adh(p); ad = a;
      const tTone = lt > 37.5 ? (lt >= 38.3 ? 'urgent' : 'watch') : 'ok';
      metrics = [
        { k: 'Temperature', now: lt.toFixed(1) + '°C', st: lt >= 38.3 ? 'Fever' : lt > 37.5 ? 'Above normal' : 'Normal', d: `${sign(lt - p.base.t)}°C vs usual ${p.base.t}°C`, tone: tTone },
        { k: 'Blood pressure', now: `${bp[0]}/${bp[1]}`, st: bp[0] >= 140 || bp[1] >= 90 ? 'High' : 'In range', d: `usual ${p.bpBase[0]}/${p.bpBase[1]}`, tone: bp[0] >= 140 || bp[1] >= 90 ? 'watch' : 'ok' },
        p.sug ? { k: 'Sugar, after lunch', now: last(p.sug) + ' mg/dL', st: last(p.sug) > 180 ? 'High' : last(p.sug) < 70 ? 'Low' : 'In range', d: `week ${Math.min(...p.sug)}–${Math.max(...p.sug)} mg/dL`, tone: last(p.sug) > 180 || last(p.sug) < 70 ? 'watch' : 'ok' }
               : { k: 'Sugar', now: '—', st: 'Not tracked', d: 'No glucometer readings', tone: 'none' },
        { k: 'Sleep last night', now: hm(ls), st: ls < 6 ? 'Short' : 'Normal', d: `${sign(ls - p.base.s)} h vs usual ${hm(p.base.s)}`, tone: ls < 6 ? 'watch' : 'ok' },
        { k: 'Voice energy', now: lv + ' / 10', st: lv < 5 ? 'Low' : 'Normal', d: `${sign(lv - p.base.v, 0)} vs usual ${p.base.v}`, tone: lv < 5 ? 'watch' : 'ok' },
        { k: 'Medicines', now: a.pct + '%', st: a.pct < 90 ? 'Missed doses' : 'On track', d: `${a.tk} of ${a.n} doses${a.miss ? ' · ' + a.miss + ' missed' : ''}${a.late ? ' · ' + a.late + ' late' : ''}`, tone: a.pct < 90 ? 'watch' : 'ok' }
      ].map(m => Object.assign(m, { fg: m.tone === 'none' ? '#6b6b70' : TONE[m.tone][0], bg: m.tone === 'none' ? 'rgba(37,34,37,0.042)' : TONE[m.tone][1] }));
      red = FLAGS.concat(Object.keys(p.red).filter(k => !FLAGS.includes(k))).map(k => {
        const r = p.red[k] || (k === 'Falls' ? ['None', 'No fall alerts this week', 'ok'] : ['Not reported', '', 'ok']);
        return { k, v: r[0], note: r[1], fg: TONE[r[2]][0], bg: TONE[r[2]][1], tone: r[2] };
      });
      const CELL = { 1: ['✓', 'transparent', '#6b6b70', 'taken'], 2: ['L', 'rgba(217,119,6,0.108)', '#b45309', 'late'], 0: ['✕', 'rgba(220,38,38,0.105)', '#b91c1c', 'missed'], 3: ['·', 'transparent', '#8a8a8f', 'due'] };
      grid = p.rx.map(r => ({ name: r[0], time: r[1], cells: r[2].map((x, i) => ({ d: D[i], t: CELL[x][0], bg: CELL[x][1], fg: CELL[x][2], w: CELL[x][3] })) }));
      const n = s.range, k = p.age;
      const T = older(p.t, n, i => +(p.base.t + (rnd(i, k) - 0.5) * 0.3).toFixed(1));
      const S = older(p.s, n, i => +(p.base.s + (rnd(i, k + 1) - 0.5) * 1.4).toFixed(1));
      const V = older(p.v, n, i => Math.round(p.base.v + (rnd(i, k + 2) - 0.5) * 2));
      const B = older(p.bp, n, i => [Math.round(p.bpBase[0] + (rnd(i, k + 3) - 0.5) * 8), Math.round(p.bpBase[1] + (rnd(i, k + 4) - 0.5) * 6)]);
      const full = Array.from({ length: n }, (_, i) => { const d = new Date(2026, 11, 7 - (n - 1 - i)); return n === 7 ? D[i] : `${d.getDate()} ${MON[d.getMonth()]}`; });
      const step = n <= 7 ? 1 : n <= 14 ? 2 : 5;
      days = full.map((d, i) => (n - 1 - i) % step === 0 ? d : '');
      const over = `last ${n} days`;
      charts = {
        temp: { vals: T, lo: 35.8, hi: 39.2, band: [p.base.t - 0.4, p.base.t + 0.4], limit: 37.5, fmt: x => x.toFixed(1) + '°', warn: x => x > 37.5,
          aria: `Temperature, ${over}: ${T.map((x, i) => full[i] + ' ' + x + '°C').join(', ')}. Usual is about ${p.base.t}°C.` },
        bp: { sys: B.map(x => x[0]), dia: B.map(x => x[1]), lo: 60, hi: 170, limit: 140,
          aria: `Blood pressure, ${over}: ${B.map((x, i) => full[i] + ' ' + x[0] + '/' + x[1]).join(', ')}.` },
        sleep: { vals: S, base: p.base.s, warn: x => x < 6, aria: `Sleep, ${over}: ${S.map((x, i) => full[i] + ' ' + hm(x)).join(', ')}. Usual is ${hm(p.base.s)}.` },
        voice: { vals: V, lo: 0, hi: 10, band: [p.base.v - 1, p.base.v + 1], limit: 5, below: true, fmt: x => String(x), warn: x => x < 5,
          aria: `Voice energy out of 10, ${over}: ${V.map((x, i) => full[i] + ' ' + x).join(', ')}.` }
      };
      shortN = S.filter(x => x < 6).length;
    }
    // one-line takeaway for each chart header
    const takeaways = charts ? (() => {
      const lt = last(p.t), ls = last(p.s), lv = last(p.v), bp = last(p.bp);
      return {
        temp: [`${lt.toFixed(1)}°C · ${sign(lt - p.base.t)}° vs usual`, lt > 37.5 ? 'watch' : 'ok'],
        bp: [`${bp[0]}/${bp[1]} · usual ${p.bpBase[0]}/${p.bpBase[1]}`, bp[0] >= 140 || bp[1] >= 90 ? 'watch' : 'ok'],
        sleep: [`${shortN} short night${shortN === 1 ? '' : 's'}${s.range === 7 ? ' this week' : ` in ${s.range} days`}`, shortN >= 2 ? 'watch' : 'ok'],
        voice: [`${lv} / 10 · usual ${p.base.v}`, lv < 5 ? 'watch' : 'ok']
      };
    })() : null;
    const take = takeaways && Object.fromEntries(Object.entries(takeaways).map(([k, [t, tone]]) => [k, { t, fg: TONE[tone][0] }]));
    const since = (p.since || []).map(r => ({ k: r[0], v: r[1], note: r[2], fg: TONE[r[3]][0], tone: r[3] }));

    // Log types are categories, not status, so they all share one quiet chip; only an alert is tinted
    const G = 'rgba(37,34,37,0.042)', N = '#48484a';
    // Each log type gets its own soft colour (tint + dark text of the same hue, 4.5:1). Red stays reserved for alerts.
    const TC = { 'Reading': ['#dbeafe', '#1e40af'], 'Follow-up': ['#ede9fe', '#5b21b6'], 'Check-in': ['#ccfbf1', '#115e59'], 'Medicine': ['#fce7f3', '#9d174d'], 'Activity': ['#ecfccb', '#3f6212'], 'Alert': [TONE.urgent[1], TONE.urgent[0]] };
    const tc = t => TC[t] || [G, N];
    const LT = { 'Baymax heard': ['Check-in', ...tc('Check-in')], 'Baymax asked': ['Follow-up', ...tc('Follow-up')], 'Thermometer': ['Reading', ...tc('Reading')], 'Cuff': ['Reading', ...tc('Reading')], 'Glucometer': ['Reading', ...tc('Reading')], 'Medicines': ['Medicine', ...tc('Medicine')], 'Motion': ['Alert', ...tc('Alert')], 'Walks': ['Activity', ...tc('Activity')] };
    const log = p.signals.map(g => { const t = LT[g[0]] || ['Note', G, '#48484a']; return { w: g[2], t: t[0], bg: t[1], fg: t[2], x: g[1], s: g[0] === 'Baymax heard' || g[0] === 'Baymax asked' ? 'Baymax, summarised' : g[0] }; });
    const types = [...new Set(log.map(r => r.t))];
    pt.logAll = log;
    pt.log = log.filter((r, i) => {
      if (s.logType !== 'all' && r.t !== s.logType) return false;
      if (s.logDay === 'all') return true;
      const span = daysOf(p.signals[i][2]); return !span || (+s.logDay >= span[0] && +s.logDay <= span[1]);
    });
    pt.evidence = log;

    const plan = s.plans[p.id] || (p.rx ? p.rx.map((r, i) => ({ id: p.id + i, name: r[0], time: r[1] })) : []);
    const setPlan = (list, msg) => this.setState({ plans: Object.assign({}, s.plans, { [p.id]: list }), editing: null, delAsk: null, planMsg: msg });
    const fam = p.family.split(' ')[0];
    const planRows = plan.map(r => ({
      id: r.id, name: r.name, time: r.time,
      editing: s.editing === r.id, asking: s.delAsk === r.id,
      edit: () => this.setState({ editing: r.id, eName: r.name, eTime: r.time, delAsk: null, planMsg: '' }),
      ask: () => this.setState({ delAsk: r.id, editing: null, planMsg: '' }),
      keep: () => this.setState({ delAsk: null }),
      remove: () => setPlan(plan.filter(x => x.id !== r.id), `Removed ${r.name}. Baymax stops the reminder, and ${fam}'s app shows the change.`),
      save: e => { e.preventDefault(); if (!s.eName.trim()) return; setPlan(plan.map(x => x.id === r.id ? Object.assign({}, x, { name: s.eName.trim(), time: s.eTime.trim() }) : x), `Saved. Baymax now reminds ${p.name.split(' ')[0]} about ${s.eName.trim()} at ${s.eTime.trim()}.`); },
      cancel: () => this.setState({ editing: null })
    }));
    const TB = [['ins', 'Overview'], ['log', 'Log'], ['plan', 'Care plan'], ['labs', 'Lab reports']];
    // Lab reports: how many results sit outside range, and last time's value for the same test
    const labList = LABS[p.id] || [];
    const labs = labList.map((r, i) => {
      const out = r.res.filter(x => x[4] !== 'ok').length;
      const prev = labList.slice(i + 1).find(o => o.name === r.name);
      return Object.assign({}, r, {
        out, status: out ? `${out} outside range` : 'All in range', tone: out ? TONE.watch : TONE.ok,
        prevDate: prev ? prev.date : null,
        rows: r.res.map(x => { const pr = prev && prev.res.find(y => y[0] === x[0]); return { test: x[0], val: x[1], unit: x[2], range: x[3], flag: x[4], flagText: x[4] === 'high' ? 'High' : x[4] === 'low' ? 'Low' : '', last: pr ? `${pr[1]} ${pr[2]}`.trim() : '' }; }),
        open: e => { this.labOpener = e.currentTarget; this.setState({ lab: r.id }); }
      });
    });
    const tabs = TB.map(([k, l]) => ({ label: l, on: s.tab === k, pick: () => this.setState({ tab: k }) }));
    const set = k => e => this.setState({ [k]: e.target.value, sent: false });
    return {
      D, queue, kpis, pt, metrics, red, grid, ad, charts, since, tabs, take,
      redFlagged: red.filter(r => r.tone !== 'ok'), redClear: red.filter(r => r.tone === 'ok'),
      more: s.more, toggleMore: () => this.setState({ more: !s.more }),
      ev: s.ev, toggleEv: () => this.setState({ ev: !s.ev }),
      about: s.about, toggleAbout: () => this.setState({ about: !s.about }),
      qAll: s.qAll, toggleQ: () => this.setState({ qAll: !s.qAll }),
      flagsAll: s.flagsAll, toggleFlags: () => this.setState({ flagsAll: !s.flagsAll }),
      setMoreRef: el => { this.moreRef = el; }, setMoreBtn: el => { this.moreBtn = el; },
      isIns: s.tab === 'ins', isLog: s.tab === 'log', isPlan: s.tab === 'plan', isLabs: s.tab === 'labs',
      labs, labNone: p.limited ? `${p.name.split(' ')[0]} shares emergencies only, so lab reports aren't shared with the clinic.` : 'No lab reports yet.',
      labOpen: labs.find(r => r.id === s.lab) || null, closeLab: () => this.setState({ lab: null }),
      setLabBox: el => { this.labBox = el; }, setLabClose: el => { this.labClose = el; },
      // calling: false, 'phone' (the patient's own phone) or 'buddy' (announced through Baymax)
      calling: s.calling, onPhone: s.calling === 'phone', onBuddy: s.calling === 'buddy',
      phoneLabel: s.calling === 'phone' ? 'End call' : 'Call',
      buddyLabel: s.calling === 'buddy' ? 'End Baymax call' : 'Call through Baymax',
      callPhone: () => this.setState({ calling: s.calling === 'phone' ? false : 'phone', more: false }),
      callBuddy: () => this.setState({ calling: s.calling === 'buddy' ? false : 'buddy', more: false }),
      onFamily: s.calling === 'family', famName: p.family.split(' ')[0], famWho: p.family,
      callFamily: () => this.setState({ calling: s.calling === 'family' ? false : 'family', more: false }),
      onEmergency: s.calling === 'emergency', emName: (p.emergency || '').split(' ')[0], emWho: p.emergency,
      callEmergency: () => this.setState({ calling: s.calling === 'emergency' ? false : 'emergency', more: false }),
      goPlan: () => this.setState({ tab: 'plan', more: false }),
      dismissLabel: s.dismissed[p.id] ? 'Restore flag' : 'Dismiss flag',
      dismiss: () => this.setState({ more: false, dismissed: Object.assign({}, s.dismissed, { [p.id]: !s.dismissed[p.id] }) }),
      rxName: s.rxName, rxDose: s.rxDose, rxTimes: s.rxTimes, watch: s.watch, follow: s.follow, sent: s.sent,
      setRx: set('rxName'), setDose: set('rxDose'), setTimes: set('rxTimes'), setWatch: set('watch'), setFollow: set('follow'),
      send: () => this.setState({ sent: true, planMsg: '', plans: Object.assign({}, s.plans, { [p.id]: plan.concat([{ id: p.id + Date.now(), name: `${s.rxName} ${s.rxDose}`.trim(), time: s.rxTimes }]) }) }),
      planRows, planMsg: s.planMsg, eName: s.eName, eTime: s.eTime,
      setEName: e => this.setState({ eName: e.target.value }), setETime: e => this.setState({ eTime: e.target.value }),
      days, range: s.range,
      ranges: [7, 14, 30].map(n => ({ n, label: `${n} days`, on: s.range === n, pick: () => this.setState({ range: n }) })),
      logDay: s.logDay, logType: s.logType,
      dayTabs: [{ v: 'all', dow: 'All', num: '', aria: 'All 7 days', n: log.length }].concat(D.map((d, i) => {
        const n = p.signals.filter(g => { const sp = daysOf(g[2]); return sp && i >= sp[0] && i <= sp[1]; }).length;
        return { v: String(i), dow: d, num: String(i + 1), aria: `${DATES[i]}, ${n ? n + (n === 1 ? ' entry' : ' entries') : 'nothing logged'}`, n };
      }).reverse()).map(t => Object.assign(t, { on: s.logDay === t.v, pick: () => this.setState({ logDay: t.v }) })),
      typeChips: ['all'].concat(types).map(t => ({ t, label: t === 'all' ? 'All' : t, dot: t === 'all' ? null : tc(t)[1], on: s.logType === t, pick: () => this.setState({ logType: t }) })),
      setLogDay: e => this.setState({ logDay: e.target.value }), setLogType: e => this.setState({ logType: e.target.value }),
      clearLog: () => this.setState({ logDay: 'all', logType: 'all' })
    };
  }
}
