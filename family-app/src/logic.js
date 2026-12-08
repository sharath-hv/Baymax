// Baymax app behaviour and sample data, copied unchanged from design/buddy-2/App.dc.html
// (only the class header and the import line differ). The screens are in App.jsx.
import React from 'react';
import { sendBp, parseBp } from './liveBp.js';

// Times are stored as 24-hour "HH:MM" (so entries sort correctly) but shown and typed as "6:10 pm".
export const to12 = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); if (!m) return t || ''; const h = +m[1]; return (h % 12 || 12) + ':' + m[2] + ' ' + (h < 12 ? 'am' : 'pm'); };
export const to24 = (str, fallback) => {
  const m = /^\s*(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm|a\.m\.|p\.m\.)?\s*$/i.exec(str || '');
  if (!m) return fallback;
  let h = +m[1]; const min = m[2] || '00'; const ap = (m[3] || '').toLowerCase()[0];
  if (h > 23 || +min > 59) return fallback;
  if (ap === 'p' && h < 12) h += 12; if (ap === 'a' && h === 12) h = 0;
  return String(h).padStart(2, '0') + ':' + min;
};

// Light or dark look for the family app. Kept in this browser so it stays after a refresh.
// Lower-cases a label for a sentence ("Log temperature") but keeps short forms like BP as they are.
const lc = t => /^[A-Z0-9]{2,}\b/.test(t) ? t : t.charAt(0).toLowerCase() + t.slice(1);

export function setTheme(t) {
  document.documentElement.dataset.theme = t;
  try { localStorage.setItem('baymax-theme', t); } catch (e) { /* private mode: still works for this visit */ }
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = t === 'light' ? '#f2f6fa' : '#07080d';
}

export default class BuddyLogic extends React.Component {
  constructor(props) {
    super(props);
    const E = (id, d, t, kind, title, val, src, st) => ({ id, d, t, kind, title, val, src, st: st || 'ok' });
    const st0 = props.startTab || 'home';
    this.state = {
      tab: ['home', 'journal', 'insights'].includes(st0) ? st0 : 'home', talk: st0 === 'talk', device: st0 === 'device',
      voice: 'idle', greet: false, booked: false, sel: 'hot', day: 'mon', filter: 'all', range: 7, toast: '',
      nb: 'ask', nbName: '', nbPhone: '', nbA: 'ask', input: '', qi: 0, logOpen: false, sheet: null, dVal: '', dTime: '', mic: true, vol: 70, theme: document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
      routine: { chk: true, bp: true, sug: true, night: true, bed: true },
      msgs: [{ id: 1, me: false, text: props.role === 'amma' ? 'Hi Amma. You’re resting now. Ask me anything, or tell me something to log.' : 'Hi Karthik. Amma’s resting now. Ask me anything about her day, or tell me something to log.' }],
      entries: [
        E(1, 'mon', '07:40', 'chk', 'Morning check-in', 'Tired', 'Baymax heard', 'watch'),
        E(2, 'mon', '08:02', 'med', 'BP tablet', 'Taken', 'Baymax'),
        E(3, 'mon', '08:30', 'vital', 'BP', '132/84', 'Cuff'),
        E(4, 'mon', '09:15', 'walk', 'Walk', '25 min', 'Baymax'),
        E(5, 'mon', '13:00', 'med', 'Sugar tablet', 'Taken', 'Baymax'),
        E(6, 'mon', '13:20', 'vital', 'Sugar', '118 mg/dL', 'Glucometer'),
        E(7, 'mon', '18:10', 'sym', 'Felt hot', '37.7°C', 'Thermometer', 'watch'),
        E(8, 'sun', '07:55', 'chk', 'Morning check-in', '5 h sleep', 'Baymax heard', 'watch'),
        E(9, 'sun', '08:04', 'med', 'BP tablet', 'Taken', 'Baymax'),
        E(10, 'sun', '13:20', 'med', 'Sugar tablet', '20 min late', 'Baymax', 'watch'),
        E(11, 'sun', '20:30', 'med', 'Night tablet', 'Missed', 'Baymax', 'miss'),
        E(12, 'sun', '21:10', 'chk', 'Bhajans', 'Happy', 'Baymax heard'),
        E(13, 'sat', '07:30', 'chk', 'Morning check-in', 'Good', 'Baymax heard'),
        E(14, 'sat', '08:00', 'med', 'BP tablet', 'Taken', 'Baymax'),
        E(15, 'sat', '10:05', 'walk', 'Temple walk', '40 min', 'Baymax'),
        E(16, 'sat', '18:30', 'chk', 'Video call with you', '22 min', 'Baymax'),
        E(17, 'fri', '07:35', 'chk', 'Morning check-in', 'Good', 'Baymax heard'),
        E(18, 'fri', '08:30', 'vital', 'BP', '129/82', 'Cuff'),
        E(19, 'fri', '09:20', 'walk', 'Walk', '30 min', 'Baymax'),
        E(20, 'thu', '07:40', 'chk', 'Morning check-in', 'Good', 'Baymax heard'),
        E(21, 'thu', '13:05', 'med', 'Sugar tablet', 'Taken', 'Baymax'),
        E(22, 'wed', '07:50', 'chk', 'Morning check-in', 'Knee ache', 'Baymax heard', 'watch'),
        E(23, 'wed', '08:30', 'vital', 'BP', '131/85', 'Cuff'),
        E(24, 'tue', '07:45', 'chk', 'Morning check-in', 'Good', 'Baymax heard'),
        E(25, 'tue', '09:10', 'walk', 'Walk', '28 min', 'Baymax')
      ]
    };
    this.scrollRef = el => { this.scrollEl = el; };
    this.chatRef = el => { this.chatEl = el; };
    this.timers = [];
  }
  componentDidUpdate(prev, ps) {
    if (this.chatEl && ps && ps.msgs.length !== this.state.msgs.length) this.chatEl.scrollTop = this.chatEl.scrollHeight;
    if (this.scrollEl && ps && ps.tab !== this.state.tab) this.scrollEl.scrollTop = 0;
  }
  componentWillUnmount() { try { this.rec && this.rec.abort(); } catch (e) {} this.timers.forEach(clearTimeout); clearTimeout(this.greetT); try { window.speechSynthesis.cancel(); } catch (e) {} }
  later(fn, ms) { this.timers.push(setTimeout(fn, ms)); }
  prime() { try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; window.speechSynthesis.speak(u); } catch (e) {} }
  flash(t) { this.setState({ toast: t }); this.later(() => this.setState({ toast: '' }), 4000); }
  say(text, id) {
    this.setState({ voice: 'speaking', speakingId: id || null });
    let done = false; const end = () => { if (!done) { done = true; this.setState(st => st.speakingId === (id || null) ? { voice: 'idle', speakingId: null } : null); } };
    try { const s = window.speechSynthesis; s.cancel(); const u = new SpeechSynthesisUtterance(text); const v = s.getVoices().find(x => /en-IN/i.test(x.lang)) || s.getVoices().find(x => /^en/i.test(x.lang)); if (v) u.voice = v; u.rate = 0.98; u.onend = end; u.onerror = end; s.speak(u); } catch (e) {}
    this.later(end, Math.min(9000, Math.max(2200, text.length * 62)));
  }
  pts(arr, lo, hi, W, H, pad) {
    const p = pad || 4, n = arr.length;
    return arr.map((v, i) => { const x = n === 1 ? W / 2 : p + i * (W - 2 * p) / (n - 1); const y = H - p - (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * (H - 2 * p); return x.toFixed(1) + ',' + y.toFixed(1); }).join(' ');
  }
  addEntry(x) { const id = Date.now() + Math.random(); this.setState(st => ({ entries: st.entries.concat([Object.assign({ id, d: 'mon', t: '19:42', st: 'ok', edited: true }, x)]) })); }
  reply(q) {
    const s = q.toLowerCase(), D = ['Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun', 'Mon'], SL = [7.2, 6.8, 7, 6.5, 6.2, 5, 5.5];
    const A = this.props.role === 'amma', y = (amma, fam) => A ? amma : fam;
    const bp = s.match(/(\d{2,3})\s*(?:\/|over)\s*(\d{2,3})/);
    // Clinic demo: Baymax asks for her BP; her answer is logged and sent live to Dr. Priya's BP graph (numbers only)
    if (this.state.askBp) {
      const r = parseBp(s);
      if (!r && /\d/.test(s)) return { text: 'I didn’t catch both numbers. Could you say them again, like “128 over 82”?' };
      this.setState({ askBp: false });
    }
    // (no numbers and no digits: she asked something else, so Baymax stops waiting and answers that instead)
    const r = this.state.askBp && parseBp(s);
    if (r) {
      sendBp(r.sys, r.dia, A ? 'Kamala, by voice' : 'Karthik');
      const v = r.sys + '/' + r.dia, high = r.sys >= 140 || r.dia >= 90;
      this.addEntry({ kind: 'vital', title: 'BP', val: v, src: A ? 'You, by voice' : 'You', st: high ? 'watch' : 'ok' });
      return { text: high
        ? y('Thank you, Amma. ' + v + ' is a little higher than your usual. Sit and rest for five minutes, then we’ll check again. I’ve shared it with Dr. Priya.', v + ' is a little higher than her usual. I’ve shared it with Dr. Priya.')
        : y('Thank you, Amma. ' + v + ' is inside your usual range. I’ve shared it with Dr. Priya.', v + ' is inside her usual range. I’ve shared it with Dr. Priya.'),
        isLogged: true, val: 'BP ' + v + ' mmHg', g: 'BP' };
    }
    if (/(check|take|measure|what).*\b(bp|pressure)\b|\b(bp|pressure)\b.*(check|now)/.test(s) && !bp && !/log|add|note/.test(s)) {
      this.setState({ askBp: true });
      return { text: y('Let’s check it together, Amma. Put the cuff on and press start. When it beeps, what is your BP? Tell me the two numbers, like “128 over 82”.', 'Let’s check it. When the cuff beeps, what does it say? Tell me the two numbers, like “128 over 82”.') };
    }
    if (/log|add|note/.test(s) && (bp || /bp|pressure/.test(s))) { const v = bp ? bp[1] + '/' + bp[2] : '128/82'; this.addEntry({ kind: 'vital', title: 'BP', val: v, src: 'You, by voice' }); sendBp(+v.split('/')[0], +v.split('/')[1], A ? 'Kamala, by voice' : 'Karthik'); return { text: 'Done. I’ve logged BP ' + v + ' for 7:42\u00a0pm. ' + y('That’s inside your usual range.', 'That’s inside her usual range.'), isLogged: true, val: 'BP ' + v + ' mmHg', g: 'BP' }; }
    const num = s.match(/(\d{2,3})/);
    if (/log|add/.test(s) && /sugar/.test(s)) { const v = num ? num[1] : '120'; this.addEntry({ kind: 'vital', title: 'Sugar', val: v, src: 'You, by voice' }); return { text: y('Logged your sugar at ', 'Logged her sugar at ') + v + ' mg/dL. That’s in range.', isLogged: true, val: 'Sugar ' + v + ' mg/dL', g: 'mg' }; }
    if (/sleep|slept/.test(s)) return { text: y('You slept 5 h 30 m last night, your second short night in a row. Most of the week was close to 7 hours.', 'She slept 5 h 30 m last night, her second short night in a row. Most of the week was close to 7 hours.'), isBars: true, bars: SL.map((h, i) => ({ d: D[i], h: Math.round(h / 8 * 50) + 'px', c: h < 6 ? '#fbbf24' : 'var(--w-022)' })) };
    if (/tablet|medicine|meds|dose|pill/.test(s)) return { text: y('19 of 20 doses this week. You missed Sunday’s night tablet. I reminded you twice. Shall I remind you a little louder tonight?', '19 of 20 doses this week. She missed Sunday’s night tablet. I reminded her twice, but she didn’t answer.'), isRows: true, rows: [{ k: 'BP tablet, 8\u00a0am', v: '7 of 7', c: '#4ade80' }, { k: 'Sugar tablet, 1\u00a0pm', v: '7 of 7', c: '#4ade80' }, { k: 'Night tablet, 8:30\u00a0pm', v: '5 of 6', c: '#f87171' }] };
    if (/\bbp\b|blood pressure|pressure/.test(s)) return { text: y('132/84 this morning at 8:30, from your cuff. That’s inside your usual range, and close to your other readings this week.', '132/84 this morning at 8:30, from her cuff. That’s inside her usual range, and close to her other readings this week.'), isRows: true, rows: [{ k: 'Today, 8:30 am', v: '132/84', c: '#4ade80' }, { k: 'Fri, 8:30 am', v: '129/82', c: '#4ade80' }, { k: 'Wed, 8:30 am', v: '131/85', c: '#4ade80' }] };
    if (/consult|appointment|next call|next visit|when.*(doctor|priya)/.test(s)) return this.state.booked
      ? { text: y('Tonight at 7:30 pm. Dr. Priya will call you through me. I’ll remind you at 7:25.', 'Tonight at 7:30 pm. Dr. Priya will call Amma through me. I’ll remind her at 7:25 and share her last 7 days first.'), isRows: true, rows: [{ k: 'Dr. Priya Raman', v: 'Today, 7:30 pm', c: '#4ade80' }, { k: 'Last consult', v: '12 Nov', c: 'var(--w-025)' }] }
      : { text: y('Nothing is booked yet. Your last consult was on 12 Nov, a routine BP review. Dr. Priya is free tonight at 7:30 pm if you’d like me to book it.', 'Nothing is booked yet. Her last consult was on 12 Nov, a routine BP review. Dr. Priya is free tonight at 7:30 pm. Say “book a doctor’s call” and I’ll set it up.'), isRows: true, rows: [{ k: 'Last consult', v: '12 Nov', c: 'var(--w-025)' }, { k: 'Next free slot', v: 'Today, 7:30 pm', c: '#fbbf24' }] };
    if (/fever|temp|hot|worse/.test(s)) return { text: y('37.7°C at 6:10\u00a0pm. Your normal is about 36.6°C. It’s mild, but you’ve sounded tired too, so I’d like Dr. Priya to hear about it.', '37.7°C at 6:10\u00a0pm. Her normal is about 36.6°C. It’s mild, but with the tired voice I’d like a doctor to hear about it.'), isLine: true, pts: this.pts([36.6, 36.7, 36.6, 36.7, 36.8, 37.2, 37.7], 36.0, 37.9, 230, 70, 6) };
    if (/doctor|book|priya/.test(s)) { this.setState({ booked: true }); return { text: y('Done. Dr. Priya will call you through me at 7:30\u00a0pm. I’ll remind you at 7:25. I’ve told Karthik too.', 'Booked. Dr. Priya will call Amma through me at 7:30\u00a0pm. I’ll remind Amma at 7:25.') }; }
    if (/call/.test(s)) return { text: y('Calling Karthik now. I’ll tell him it’s you.', 'Calling Amma on me now. I’ll tell her it’s you.') };
    if (/why|story|week|watching/.test(s)) return { text: y('Two short nights, then a tired voice and a mild fever. Each on its own is small. Together, they’re why I’m keeping a closer eye on you.', 'Two short nights, then a tired voice and a mild fever. Each on its own is small. Together, they’re why I’m watching her closely.') };
    if (/how|today|doing|amma/.test(s)) return { text: y('Steady, but tired. You walked 25 minutes, took your tablets and felt warm this evening.', 'Steady, but tired. She walked 25 minutes, took her tablets and felt warm this evening.'), isRows: true, rows: [{ k: 'Sleep', v: '5 h 30 m', c: '#fbbf24' }, { k: 'Medicines', v: '3 of 3 today', c: '#4ade80' }, { k: 'Temperature', v: '37.7°C', c: '#fbbf24' }] };
    return { text: y('I can tell you about your sleep, tablets, temperature or mood. I can also log a reading, or call Karthik.', 'I can tell you about her sleep, tablets, temperature or mood. I can also log a reading for you.') };
  }
  sugList() { return this.props.role === 'amma' ? ['How am I doing today?', 'How did I sleep?', 'Did I take my tablets?', 'Is my fever getting worse?', 'Check my BP', 'Log my BP 128/82', 'Call Karthik'] : ['How’s Amma today?', 'How did she sleep?', 'Did she take her tablets?', 'Is the fever getting worse?', 'Log BP 128/82', 'Book a doctor’s call']; }
  // Mic. While Baymax is waiting for her BP, it really listens (browser speech recognition, Indian English) so the
  // demo works live. Only the recognised words are used; no audio is kept or sent. Otherwise the mic is simulated as before.
  hear() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!this.state.askBp) return this.ask(undefined, true);
    if (!SR) return this.ask('128 over 82', true);
    try { this.rec && this.rec.abort(); } catch (e) {}
    const r = new SR(); this.rec = r; r.lang = 'en-IN'; r.interimResults = false; r.maxAlternatives = 3;
    let got = false;
    r.onresult = e => { got = true; const alts = Array.from(e.results[0]).map(a => a.transcript); const t = alts.find(a => parseBp(a)) || alts[0] || ''; this.setState({ voice: 'idle' }, () => this.ask(t)); };
    r.onerror = r.onend = () => { if (!got) { got = true; this.setState({ voice: 'idle' }); } };
    this.setState({ talk: true, device: false, logOpen: false, voice: 'listening', speakingId: null, input: '' });
    try { r.start(); } catch (e) { this.setState({ voice: 'idle' }); }
  }
  // Replies arrive as text first. Voice input (mic) still shows a short listening step;
  // Baymax only reads a reply aloud when someone taps "Read aloud" under it.
  ask(q, byVoice) {
    this.prime();
    const S = this.sugList(), text = (q || this.state.input || S[this.state.qi % S.length]).trim();
    if (!text || this.state.voice === 'listening' || this.state.voice === 'thinking') return;
    this.timers.forEach(clearTimeout); this.timers = [];
    try { window.speechSynthesis.cancel(); } catch (e) {}
    const listen = byVoice ? 1300 : 0;
    const addMine = st => ({ voice: 'thinking', speakingId: null, msgs: st.msgs.concat([{ id: Date.now(), me: true, text }]) });
    if (byVoice) this.setState(st => ({ talk: true, device: false, logOpen: false, voice: 'listening', speakingId: null, input: '', qi: st.qi + 1 }));
    else this.setState(st => Object.assign({ talk: true, device: false, logOpen: false, input: '', qi: st.qi + 1 }, addMine(st)));
    if (byVoice) this.later(() => this.setState(addMine), listen);
    this.later(() => { const r = this.reply(text); this.setState(st => ({ voice: 'idle', msgs: st.msgs.concat([Object.assign({ id: Date.now() + 1, me: false }, r)]) })); }, listen + 900);
  }
  types() {
    return {
      bp: { label: 'BP', g: 'BP', c: 'var(--lg-cyan)', unit: 'mmHg', ph: '130/80', kind: 'vital', title: 'BP' },
      sugar: { label: 'Sugar', g: 'mg', c: 'var(--lg-cyan)', unit: 'mg/dL', ph: '110', kind: 'vital', title: 'Sugar' },
      temp: { label: 'Temperature', g: '°C', c: 'var(--lg-amber)', unit: '°C', ph: '37.0', kind: 'vital', title: 'Temperature' },
      weight: { label: 'Weight', g: 'kg', c: 'var(--lg-cyan)', unit: 'kg', ph: '62', kind: 'vital', title: 'Weight' },
      spo2: { label: 'Oxygen', g: 'O₂', c: 'var(--lg-cyan)', unit: '%', ph: '97', kind: 'vital', title: 'Oxygen' },
      med: { label: 'Medicine', g: 'Rx', c: 'var(--lg-green)', unit: '', ph: 'Which tablet?', kind: 'med', title: 'Medicine' },
      sym: { label: 'Symptom', g: '!', c: 'var(--lg-amber)', unit: '', ph: 'e.g. Knee pain', kind: 'sym', title: 'Symptom' },
      note: { label: 'Note', g: '✎', c: 'var(--lg-note)', unit: '', ph: 'What happened?', kind: 'note', title: 'Note' }
    };
  }
  renderVals() {
    const A = this.props.role === 'amma', y = (amma, fam) => A ? amma : fam;
    const s = this.state, TY = this.types();
    const TB = [['home', 'Home'], ['journal', 'Journal'], ['insights', 'Insights']];
    const tabs = TB.map(([k, label]) => ({ label, isHome: k === 'home', isJournal: k === 'journal', isInsights: k === 'insights', cur: s.tab === k ? 'page' : 'false', bg: s.tab === k ? 'var(--ink)' : 'transparent', fg: s.tab === k ? 'var(--on-ink)' : 'var(--body)', fw: s.tab === k ? 600 : 500, pick: () => this.setState({ tab: k, logOpen: false }) }));
    const EY = { idle: ['22px', '11px', '0 0 11px 11px', '2px'], listening: ['18px', '24px', '50%', '0px'], thinking: ['18px', '18px', '50%', '-5px'], speaking: ['22px', '11px', '11px 11px 0 0', '-2px'] }[s.voice];
    const KC = { med: 'var(--ok-2)', vital: 'var(--cyan)', chk: 'var(--k-chk)', walk: 'var(--k-walk)', sym: 'var(--warn-3)', note: 'var(--body)' };
    const tint = c => `color-mix(in srgb, ${c} 14%, transparent)`;
    const glyph = e => e.kind === 'vital' ? (e.title === 'BP' ? 'BP' : e.title === 'Sugar' ? 'mg' : e.title === 'Temperature' ? '°C' : e.title.slice(0, 2)) : { med: 'Rx', chk: 'Hi', walk: '↗', sym: '!', note: '✎' }[e.kind];
    const RB = [['chk', 7.67, 'Hi', 'var(--tl-ev)', '7:40\u00a0am', y('Check-in: you said you’re fine, sounded tired', 'Check-in: said she’s fine, sounded tired')], ['med', 8.03, 'Rx', 'var(--tl-ev)', '8:02\u00a0am', 'BP tablet taken'], ['walk', 9.25, '↗', 'var(--tl-ev)', '9:15\u00a0am', 'Walk, 25 minutes'], ['lunch', 13, 'Rx', 'var(--tl-ev)', '1:00\u00a0pm', 'Sugar tablet taken, ate less'], ['hot', 18.17, '!', '#fbbf24', '6:10\u00a0pm', 'Felt hot, 37.7°C']];
    const ribbon = RB.map(([id, h, g, c, t, txt]) => ({ g, c, label: t + ', ' + txt, pressed: s.sel === id ? 'true' : 'false', left: ((h - 6) / 16 * 100).toFixed(1) + '%', ring: s.sel === id ? '0 0 0 3px var(--text)' : 'none', pick: () => this.setState({ sel: id }) }));
    const selR = RB.find(r => r[0] === s.sel) || RB[4];
    const C = 351.86, Q = C / 4, G = 10;
    const segs = [['Sleep', '5 h 30 m', 0.55, '#fbbf24'], ['Medicines', '3 of 3', 1, '#4ade80'], ['Movement', '1,940 steps', 0.7, '#67e8f9'], ['Mood', 'Tired', 0.6, 'var(--faint)']].map(([k, v, f, c], i) => ({ k, v, c, track: (Q - G).toFixed(2) + ' ' + C, da: ((Q - G) * f).toFixed(2) + ' ' + C, off: (-(i * Q)).toFixed(2) }));
    const soFar = [['Sleep', '5 h 30 m', 'Usually about 7 h', 'var(--warn-2)', '↓'], ['Medicines', '3 of 3', 'All on time', 'var(--ok-2)', '✓'], ['Movement', '1,940 steps', 'Usually about 2,500', 'var(--meta)', ''], ['Mood', 'Tired', y('From your voice this morning', 'From her voice this morning'), 'var(--meta)', '']].map(([label, value, note, c, icon]) => ({ label, value, note, c, icon, aria: label + ' today ' + value + '. ' + note + '.' }));
    const today = [['Temperature', '37.7°C', '↑', y('Above your normal', 'Above her normal'), 'var(--warn-2)'], ['BP', '132/84', '✓', y('In your range', 'In her range'), 'var(--ok-2)'], ['Sugar', '118 mg/dL', '✓', y('In your range', 'In her range'), 'var(--ok-2)']].map(([label, value, icon, note, c]) => ({ label, value, icon, note, c, aria: label + ' today ' + value + ', ' + note + '. Opens trends.' }));
    const msgs = s.msgs.map(m => Object.assign({}, m, { who: m.me ? 'You' : 'Baymax', side: m.me ? 'flex-end' : 'flex-start', fg: m.me ? 'var(--user-bubble-fg)' : 'inherit', bg: m.me ? 'var(--user-bubble-bg)' : 'transparent', bd: 'transparent', rad: m.me ? '20px 20px 6px 20px' : '0', isBars: !!m.isBars, isLine: !!m.isLine, isRows: !!m.isRows, isLogged: !!m.isLogged, speaking: s.speakingId === m.id, read: () => { if (s.speakingId === m.id) { try { window.speechSynthesis.cancel(); } catch (e) {} this.setState({ voice: 'idle', speakingId: null }); } else { this.prime(); this.say(m.text, m.id); } } }));
    const sugs = this.sugList().map(l => ({ label: l, pick: () => this.ask(l) }));
    const waveBars = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => ({ c: i % 2 ? 'var(--faint)' : '#67e8f9', d: (i * 0.09).toFixed(2) + 's' }));
    const DAYS = [['tue', 'Tue', '1', 'Tuesday 1 December'], ['wed', 'Wed', '2', 'Wednesday 2 December'], ['thu', 'Thu', '3', 'Thursday 3 December'], ['fri', 'Fri', '4', 'Friday 4 December'], ['sat', 'Sat', '5', 'Saturday 5 December'], ['sun', 'Sun', '6', 'Sunday 6 December'], ['mon', 'Mon', '7', 'Today, Monday 7 December']];
    const flagDay = d => s.entries.some(e => e.d === d && e.st !== 'ok');
    const dayTabs = DAYS.slice().reverse().map(([k, dow, num, full]) => ({ dow, num, aria: full + (flagDay(k) ? ', has something to watch' : ''), pressed: s.day === k ? 'true' : 'false', pick: () => this.setState({ day: k }), bg: s.day === k ? 'var(--sel-bg)' : 'var(--chip-bg)', fg: 'var(--text)', bd: s.day === k ? 'var(--sel-bd)' : 'var(--chip-bd)', dot: flagDay(k) ? 'var(--warn-3)' : 'transparent' }));
    const F = [['all', 'All'], ['vital', 'Readings'], ['med', 'Medicines'], ['chk', 'Check-ins'], ['sym', 'Symptoms'], ['walk', 'Walks']];
    const filters = F.map(([k, l]) => ({ label: l, pressed: s.filter === k ? 'true' : 'false', pick: () => this.setState({ filter: k }), bg: s.filter === k ? 'var(--sel-bg)' : 'var(--chip-bg)', fg: s.filter === k ? 'var(--text)' : 'var(--meta)', bd: s.filter === k ? 'var(--sel-bd)' : 'var(--chip-bd)' }));
    const ST = { ok: '', watch: 'Watch', miss: 'Missed' };
    const entries = s.entries.filter(e => e.d === s.day && (s.filter === 'all' || e.kind === s.filter)).sort((a, b) => a.t < b.t ? 1 : -1).map(e => { const src = e.edited ? (e.src || 'You') : e.src; const canEdit = !A || /^(You|Edited by you)/.test(src); const lab = e.st === 'miss' && e.val === 'Missed' ? '' : ST[e.st]; return { id: e.id, title: e.title, val: e.val, t: e.t, src, g: glyph(e), stLabel: lab, c: e.st === 'miss' ? 'var(--bad-2)' : KC[e.kind] || 'var(--body)', tint: tint(e.st === 'miss' ? 'var(--bad-2)' : KC[e.kind] || 'var(--body)'), vc: e.st === 'miss' ? 'var(--bad-2)' : e.st === 'watch' ? 'var(--warn-2)' : 'var(--text-3)', aria: e.title + ', ' + e.val + (lab ? ', ' + lab : '') + ', at ' + to12(e.t) + ', from ' + src + (canEdit ? '. Edit.' : '.'), canEdit, open: () => this.setState({ sheet: { mode: 'edit', id: e.id }, dVal: e.val, dTime: to12(e.t) }) }; });
    const SUM = A ? { mon: 'A quieter day. You took your tablets and walked, but felt warm by evening. I’m keeping an eye on the fever.', sun: 'You slept about 5 hours and missed your night tablet. The bhajans at night lifted your mood.', sat: 'A good day. Temple walk in the morning and a long video call with Karthik.', fri: 'Steady. BP in range and a 30-minute walk.', thu: 'Steady, nothing unusual.', wed: 'Your knee ached in the morning. It eased by lunch.', tue: 'Good sleep and a morning walk.' } : { mon: 'A quieter day. She took her tablets and walked, but felt warm by evening. I’m watching the fever.', sun: 'She slept about 5 hours and missed her night tablet. Bhajans at night lifted her mood.', sat: 'A good day. Temple walk in the morning and a long video call with you.', fri: 'Steady. BP in range and a 30-minute walk.', thu: 'Steady, nothing unusual.', wed: 'Mentioned a knee ache in the morning. It eased by lunch.', tue: 'Good sleep and a morning walk.' };
    const R = s.range;
    const T30 = [36.6, 36.6, 36.7, 36.5, 36.6, 36.7, 36.6, 36.6, 36.7, 36.8, 36.6, 36.6, 36.7, 36.6, 36.5, 36.7, 36.7, 36.6, 36.6, 36.7, 36.6, 36.7, 36.6, 36.6, 36.7, 36.6, 36.7, 36.8, 37.2, 37.7];
    const S30 = [7.1, 6.9, 7.3, 7, 6.8, 7.2, 7.4, 6.9, 7, 6.6, 7.1, 7.3, 6.9, 7, 7.2, 6.8, 7.1, 6.7, 7, 7.4, 6.9, 7.1, 6.8, 7.2, 7, 6.8, 6.5, 6.2, 5, 5.5];
    const tA = T30.slice(30 - R), sA = S30.slice(30 - R);
    const avg = sA.reduce((a, b) => a + b, 0) / R, ah = Math.floor(avg), am = Math.round((avg - ah) * 60);
    const ranges = [[7, 'This week', 'This week, last 7 days'], [30, 'This month', 'This month, last 30 days']].map(([n, l, a]) => ({ label: l, aria: a, pressed: s.range === n ? 'true' : 'false', pick: () => this.setState({ range: n }), bg: s.range === n ? 'var(--ink)' : 'transparent', fg: s.range === n ? 'var(--on-ink)' : 'var(--text-3)' }));
    const MG = [['Morning', [1, 1, 1, 1, 1, 1, 1]], ['Afternoon', [1, 1, 1, 1, 1, 2, 1]], ['Night', [1, 1, 1, 1, 1, 0, 3]]];
    const medGrid = [{ t: '', bg: 'transparent', fg: 'var(--faint)', j: 'flex-start', hd: true }].concat(['T', 'W', 'T', 'F', 'S', 'S', 'M'].map(t => ({ t, bg: 'transparent', fg: 'var(--faint)', j: 'center', hd: true })));
    MG.forEach(([lab, row]) => { medGrid.push({ t: lab, bg: 'transparent', fg: 'var(--body)', j: 'flex-start', lab: true }); row.forEach(v => medGrid.push(v === 1 ? { t: '✓', bg: 'rgba(74,222,128,0.16)', fg: 'var(--ok-2)', j: 'center' } : v === 2 ? { t: 'L', bg: 'rgba(251,191,36,0.20)', fg: 'var(--warn-2)', j: 'center' } : v === 0 ? { t: '✕', bg: 'rgba(248,113,113,0.20)', fg: 'var(--bad-2)', j: 'center' } : { t: '·', bg: 'transparent', fg: 'var(--body)', j: 'center', bd: '1px dashed var(--w-025)' })); });
    const pairs = [['12 Nov', 1], ['20 Nov', 1], ['27 Nov', 0], ['6 Dec', 1], ['7 Dec', 1]].map(([d, t]) => ({ d, c: t ? 'var(--text-2)' : 'var(--w-014)' }));
    const RT = [['chk', '6:30\u00a0am', 'Morning check-in'], ['bp', '8:00\u00a0am', 'BP tablet'], ['sug', '1:00\u00a0pm', 'Sugar tablet'], ['night', '8:30\u00a0pm', 'Night tablet'], ['bed', '9:30\u00a0pm', 'Bedtime wind-down']];
    const routine = RT.map(([k, t, what]) => { const on = !!s.routine[k]; return { t, what, pressed: on ? 'true' : 'false', track: on ? '#30d158' : 'var(--switch-off)', knob: '#ffffff', side: on ? 'flex-end' : 'flex-start', toggle: () => this.setState({ routine: Object.assign({}, s.routine, { [k]: !on }) }), state: on ? 'On' : 'Off' }; });
    const sh = s.sheet, ty = sh && sh.type ? TY[sh.type] : null, ed = sh && sh.mode === 'edit' ? s.entries.find(e => e.id === sh.id) : null;
    const TK = Object.keys(TY), logTypes = TK.map((k, i) => Object.assign({}, TY[k], { caps: TY[k].label.toUpperCase(), delay: ((TK.length - 1 - i) * 0.04).toFixed(2) + 's', pick: () => this.setState({ logOpen: false, sheet: { mode: 'add', type: k }, dVal: '', dTime: '7:42 pm' }) }));
    const greetLine = y('Hi Amma, what are you looking for?', 'Hi Karthik, what are you looking for?');
    const nowLine = A ? (s.booked ? 'Rest well, Amma. Dr. Priya will call you through me at 7:30\u00a0pm.' : 'You’re resting now, Amma. You felt a little warm this evening, 37.7°C.') : (s.booked ? 'Amma’s resting. Dr. Priya will call her through me at 7:30\u00a0pm.' : 'Amma’s resting now. She felt a little warm this evening, 37.7°C.');
    const titles = { home: ['Mon 7 Dec · 7:42\u00a0pm', y('Evening, Amma', 'Evening, Karthik')], journal: [y('Your days', 'Amma’s days'), 'Journal'], insights: ['Trends and patterns', 'Insights'] }[s.tab];
    const copy = A ? {
      nbTitle: 'Add a neighbour who can reach you fast', nbBody: 'Karthik is far away in Bengaluru. If you ever need help, a neighbour can be with you in minutes.', nbFormNote: 'I’ll call them only in an emergency. I’ll let Karthik know too.', nbSheetTitle: 'Add a neighbour', nbDoneTag: 'Emergency contact added',
      askBar: 'Ask Baymax anything…', dayCard: 'Your day', docCard: 'Your doctor', logAria: 'Log something', logged: 'Added to your journal · 7:42 pm',
      tempLegend: 'Shaded: your normal 36.2–37.0°C', normalLegend: 'Shaded band: your normal range',
      patBody: '4 of your last 5 short nights were followed by a tired voice next morning.',
      repBody: 'I send them to her every week, so she’s ready for your consult.',
      device: 'Your Baymax', routineTitle: 'What I do for you each day', routineNote: 'Set with Karthik and Dr. Priya. Tell me if you’d like a change.',
      medsTitle: 'Your medicines', doseNote: 'I never change a dose myself. Your doctor says yes first.', shareTitle: 'What you let me share', recordings: 'Never your recordings', shareNote: 'You chose this in Tamil on 2 Dec. Only you can change it. Just tell me.'
    } : {
      nbTitle: 'Add a neighbour who can reach Amma fast', nbBody: 'You’re 400 km away. If she needs help, a neighbour can get to her in minutes.', nbFormNote: 'I’ll ask Amma first. I add them only if she says yes.', nbSheetTitle: 'Add a neighbour for Amma', nbDoneTag: 'Waiting for Amma',
      askBar: 'Ask Baymax about Amma…', dayCard: 'Amma\'s day', docCard: 'Amma\'s doctor', logAria: 'Log something for Amma', logged: 'Added to Amma\'s journal · 7:42 pm',
      tempLegend: 'Shaded: her normal 36.2–37.0°C', normalLegend: 'Shaded band: her normal range',
      patBody: '4 of her last 5 short nights were followed by a tired voice next morning.',
      repBody: 'I send them to her every week, so she’s ready for Amma’s consult.',
      device: 'Amma\'s Baymax', routineTitle: 'What I do for Amma each day', routineNote: '',
      medsTitle: 'Amma\'s medicines', doseNote: 'I never change a dose myself. Her doctor says yes first.', shareTitle: 'What Amma lets me share', recordings: 'Never her recordings', shareNote: 'She chose this in Tamil on 2 Dec. Only she can change it.'
    };
    return {
      isAmma: A, copy,
      isHome: s.tab === 'home', isJournal: s.tab === 'journal', isInsights: s.tab === 'insights', tabs,
      pageSub: titles[0], pageTitle: titles[1], deviceAria: 'Baymax device: online, battery 82%. Open device settings',
      openDevice: () => this.setState({ device: true, logOpen: false }), closeDevice: () => this.setState({ device: false }), deviceOpen: s.device,
      openTalk: () => this.setState({ talk: true }), closeTalk: () => { try { window.speechSynthesis.cancel(); this.rec && this.rec.abort(); } catch (e) {} this.setState({ askBp: false }); this.timers.forEach(clearTimeout); this.setState({ talk: false, voice: 'idle', speakingId: null }); }, talkOpen: s.talk,
      goInsights: () => this.setState({ tab: 'insights' }), goJournal: () => this.setState({ talk: false, tab: 'journal', day: 'mon', filter: 'all' }),
      aura: s.booked ? 'radial-gradient(closest-side, rgba(103,232,249,0.30), rgba(103,232,249,0))' : 'radial-gradient(closest-side, rgba(251,191,36,0.32), rgba(251,191,36,0))',
      eW: EY[0], eH: EY[1], eR: EY[2], eY: EY[3],
      voiceDot: s.voice === 'speaking' ? '#67e8f9' : '#ffd23f', voiceLabel: s.voice === 'speaking' ? 'Baymax is speaking' : s.greet ? 'Baymax · ask me below' : 'Baymax’s update · just now',
      // Tap Baymax: it greets whoever is using the app and asks what they need, as text only (no voice). The question shows in place of the update, then the update returns.
      nowLine: s.greet ? greetLine : nowLine, botLabel: 'Say hi to Baymax',
      greet: () => { clearTimeout(this.greetT); this.setState({ greet: true }); this.greetT = setTimeout(() => this.setState({ greet: false }), 9000); }, micHome: () => this.hear(),
      booked: s.booked, notBooked: !s.booked,
      actTag: s.booked ? 'Booked' : 'Something to watch',
      actTitle: A ? (s.booked ? 'Dr. Priya calls you at 7:30\u00a0pm' : 'You have a mild fever, 37.7°C') : (s.booked ? 'Dr. Priya calls Amma at 7:30\u00a0pm' : 'Amma has a mild fever, 37.7°C'),
      actBody: A ? (s.booked ? 'I’ll remind you at 7:25. Just tap my head to answer. I’ve told Karthik.' : 'You’ve also sounded tired for two days. Shall I book a call with Dr. Priya at 7:30\u00a0pm tonight?') : (s.booked ? 'I’ll remind Amma at 7:25 and share her last 7 days first.' : 'She’s also sounded tired for two days. Shall I book a call with Dr. Priya at 7:30\u00a0pm tonight?'),
      actCta: 'Book appointment', actC: s.booked ? 'var(--ok)' : 'var(--warn)', actBg: s.booked ? 'var(--act-ok-bg)' : 'var(--act-watch-bg)', actBd: s.booked ? 'var(--act-ok-bd)' : 'var(--act-watch-bd)',
      book: () => { this.prime(); this.setState({ booked: true }); this.say(A ? 'Done. Dr. Priya calls you at 7:30. I’ll remind you at 7:25.' : 'Booked. Dr. Priya calls at 7:30. I’ll remind Amma at 7:25.'); },
      callAmma: () => this.flash('Calling Amma on Baymax…'), voiceNote: () => this.flash('Recording a voice note for Amma…'),
      shareReport: () => this.flash('Sent Amma’s 7-day report to Dr. Priya.'), callClinic: () => this.flash('Calling ACKO Clinic, Koramangala…'),
      toastOn: !!s.toast, toast: s.toast,
      docKey: s.booked ? 'Next call' : 'Last consult', docStatus: s.booked ? 'Today, 7:30\u00a0pm, through Baymax' : '12 Nov, routine BP review', docBg: s.booked ? 'rgba(74,222,128,0.12)' : 'var(--w-006)', docC: s.booked ? 'var(--ok-2)' : 'var(--text-3)',
      segs, soFar, ribbon, glance: [today[0], soFar[0], today[1], today[2], soFar[1], soFar[2], soFar[3]], selTime: selR[4], selText: selR[5], today,
      isListening: s.voice === 'listening', showWave: s.voice === 'listening' || s.voice === 'speaking',
      faceGlow: s.voice === 'listening' ? 'rgba(103,232,249,0.55)' : s.voice === 'speaking' ? 'rgba(255,210,63,0.32)' : 'rgba(255,210,63,0.18)',
      talkTitle: { idle: y('Ask me anything', 'Ask me about Amma'), listening: 'Listening…', thinking: 'Thinking…', speaking: 'Speaking' }[s.voice],
      waveBars, msgs, sugs, input: s.input,
      setInput: e => this.setState({ input: e.target.value }), submit: e => { e.preventDefault(); this.ask(); }, mic: () => this.hear(),
      dayTabs, filters, entries, noEntries: entries.length === 0, daySummary: SUM[s.day], dayName: (DAYS.find(d => d[0] === s.day) || DAYS[6])[3],
      showFab: !s.talk && !s.device,
      ranges, rangeWord: R === 7 ? 'weekly' : 'monthly', rangeDays: R === 7 ? '7 days' : '30 days', rStart: R === 7 ? 'Tue' : '8 Nov',
      story: R === 7 ? y('You took 19 of 20 doses and walked most mornings. Two short nights and a mild fever are new, so I’m keeping an eye on those.', 'Amma took 19 of 20 doses and walked most mornings. Two short nights and a mild fever are new, so that’s what I’m watching.') : 'A steady month. Sleep near 7 hours and BP in range, until this week’s dip in sleep and the fever.',
      askStory: () => this.ask(y('Why are you watching me this week?', 'Why are you watching her this week?')),
      tempPts: this.pts(tA, 35.9, 38.0, 310, 130, 8), tempNote: R === 7 ? 'Up 1.1°C since Sunday' : 'Steady until this week',
      tempAria: R === 7 ? 'Temperature over 7 days: steady near 36.7 degrees Celsius, then 37.2 Sunday and 37.7 today, above ' + y('your', 'her') + ' normal band of 36.2 to 37.0.' : 'Temperature over 30 days: within ' + y('your', 'her') + ' normal band until Sunday, then 37.7 degrees Celsius today.',
      sleepBars: sA.map(h => ({ h: Math.round(h / 8 * 92) + 'px', c: h < 6 ? '#fbbf24' : 'var(--w-022)' })), sleepAvg: ah + ' h ' + am + ' m', barGap: R === 7 ? '10px' : '3px',
      sleepAria: R === 7 ? 'Sleep over 7 nights: about 6 to 7 hours until Saturday, then 5 hours Sunday and 5 and a half Monday.' : 'Sleep over 30 nights: about 7 hours most nights, dropping to 5 hours Sunday and 5 and a half Monday.',
      medGrid, pairs,
      nbAsk: s.nb === 'ask', nbForm: s.nb === 'form', nbSent: s.nb === 'sent', nbName: s.nbName, nbPhone: s.nbPhone,
      nbFirst: (s.nbName.trim().split(' ')[0] || 'them'),
      nbOpen: () => this.setState({ nb: 'form' }), nbCancel: () => this.setState({ nb: 'ask' }),
      setNbName: e => this.setState({ nbName: e.target.value }), setNbPhone: e => this.setState({ nbPhone: e.target.value }),
      nbSave: e => { if (e && e.preventDefault) e.preventDefault(); if (!s.nbName.trim() || s.nbPhone.replace(/\D/g, '').length < 10) return; this.setState({ nb: 'sent' }); this.flash(A ? 'Saved. I’ve told Karthik.' : 'Saved. I’ll ask Amma tomorrow morning.'); },
      nbDoneTitle: A ? `${s.nbName.trim()} is now your emergency contact.` : `I’ll ask Amma at tomorrow’s morning chat if ${s.nbName.trim()} can be her emergency contact.`,
      nbDoneBody: A ? 'I’ve told Karthik. You can change this any time. Just tell me.' : `If she says yes, I’ll add ${s.nbName.trim().split(' ')[0] || 'them'}. I’ll let you know either way.`,
      nbAAsk: s.nbA === 'ask', nbAYes: s.nbA === 'yes', nbANo: s.nbA === 'no',
      nbAccept: () => { this.setState({ nbA: 'yes' }); this.flash('Lakshmi aunty added. I’ve told Karthik.'); },
      nbDecline: () => { this.setState({ nbA: 'no' }); this.flash('Okay. I’ve told Karthik.'); },
      nbAUndo: () => this.setState({ nbA: 'ask' }),
      nbReady: !!s.nbName.trim() && s.nbPhone.replace(/\D/g, '').length >= 10,
      medList: [{ name: 'Amlodipine 5 mg', what: 'For BP · small white tablet', times: ['8:00\u00a0am'] }, { name: 'Metformin 500 mg', what: 'For sugar · oval tablet, after food', times: ['1:00\u00a0pm', '8:30\u00a0pm'] }],
      micLabel: s.mic ? 'Listening' : 'Private', micHint: s.mic ? 'Hears "help"' : y('You turned it off', 'Amma turned it off'), micC: s.mic ? 'var(--cyan-2)' : 'var(--warn)', micBg: s.mic ? 'var(--mic-on-bg)' : 'var(--mic-off-bg)', micBd: s.mic ? 'var(--mic-on-bd)' : 'var(--mic-off-bd)', micPressed: s.mic ? 'true' : 'false', micTrack: s.mic ? '#30d158' : 'var(--switch-off)', micKnob: '#ffffff', micSide: s.mic ? 'flex-end' : 'flex-start',
      // Appearance: saved on this phone, applied to the whole page
      themes: [['dark', 'Dark'], ['light', 'Light']].map(([k, l]) => ({ k, label: l, on: s.theme === k, pick: () => { setTheme(k); this.setState({ theme: k }); } })),
      toggleMic: () => this.setState({ mic: !s.mic }), vol: s.vol + '%', volDown: () => this.setState({ vol: Math.max(0, s.vol - 10) }), volUp: () => this.setState({ vol: Math.min(100, s.vol + 10) }), routine,
      logOpen: s.logOpen, openLog: () => this.setState({ logOpen: true }), closeLog: () => this.setState({ logOpen: false }),
      logByVoice: () => this.ask(y('Log my BP 128/82', 'Log BP 128/82'), true), logTypes,
      sheetOpen: !!sh, sheetTitle: !sh ? '' : sh.mode === 'edit' ? 'Edit ' + (ed ? lc(ed.title) : 'entry') : 'Log ' + lc(ty.label),
      fieldLabel: ty && ty.kind === 'vital' ? 'Reading' : 'Value', fieldPh: ty ? ty.ph : '', fieldUnit: ty ? ty.unit : '',
      sheetHint: sh && sh.mode === 'edit' ? 'I keep my original note too. Yours shows as edited.' : y('This goes into your journal. Dr. Priya and Karthik see it too.', 'This goes into Amma’s journal and to Dr. Priya.'),
      sheetG: ty ? ty.g : ed ? glyph(ed) : null,
      canDelete: !!(sh && sh.mode === 'edit'), dVal: s.dVal, dTime: s.dTime,
      setVal: e => this.setState({ dVal: e.target.value }), setTime: e => this.setState({ dTime: e.target.value }),
      closeSheet: () => this.setState({ sheet: null }),
      del: () => this.setState(st => ({ entries: st.entries.filter(e => !(sh && e.id === sh.id)), sheet: null })),
      save: e => {
        if (e && e.preventDefault) e.preventDefault();
        if (!sh) return;
        if (sh.mode === 'edit') { this.setState(st => ({ entries: st.entries.map(x => x.id === sh.id ? Object.assign({}, x, { val: st.dVal, t: to24(st.dTime, x.t), src: 'Edited by you', edited: true }) : x), sheet: null })); return; }
        const v = (s.dVal || '').trim();
        this.addEntry({ kind: ty.kind, title: ty.kind === 'vital' ? ty.title : (v || ty.title), val: ty.kind === 'vital' ? (v ? v + (ty.unit === '°C' || ty.unit === '%' ? ty.unit : ty.unit === 'kg' ? ' kg' : '') : '—') : ty.kind === 'med' ? 'Taken' : ty.kind === 'sym' ? 'Watch' : 'Noted', t: to24(s.dTime, '19:42'), src: 'You', st: ty.kind === 'sym' ? 'watch' : 'ok' });
        if (ty.title === 'BP') { const r = parseBp(v); if (r) sendBp(r.sys, r.dia, A ? 'Kamala' : 'Karthik'); }
        this.setState({ sheet: null, tab: 'journal', day: 'mon', filter: 'all' });
      }
    };
  }
}
