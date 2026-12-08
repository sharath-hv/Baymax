// Live BP link for the clinic "Demo" tab.
// When Amma tells Baymax her BP, the app sends it here; the clinic portal listens and adds it to the graph straight away.
// Two routes, so it works in more setups:
//  1. The dev server relay (/api/live/bp, see vite.config.js): works across devices on the same Wi-Fi.
//  2. A BroadcastChannel: works between tabs of the same browser even without the relay.
// Readings are numbers only (systolic/diastolic and a time). No audio or transcript is ever sent.

const URL = '/api/live/bp';
const CH = 'baymax-live-bp';
const chan = () => { try { return new BroadcastChannel(CH); } catch (e) { return null; } };

export async function sendBp(sys, dia, src = 'Baymax') {
  const r = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), sys: +sys, dia: +dia, at: Date.now(), src };
  const c = chan(); if (c) { c.postMessage({ type: 'add', r }); c.close(); }
  try { await fetch(URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(r) }); } catch (e) { /* no relay: the tab channel still delivers */ }
  return r;
}

export async function clearBp() {
  const c = chan(); if (c) { c.postMessage({ type: 'clear' }); c.close(); }
  try { await fetch(URL, { method: 'DELETE' }); } catch (e) {}
}

// onChange(list, online). Returns a function that stops listening.
export function watchBp(onChange) {
  let list = [], online = false, es = null, c = chan(), stopped = false;
  const emit = () => { if (!stopped) onChange(list.slice().sort((a, b) => a.at - b.at), online); };
  const merge = add => { const seen = new Set(list.map(x => x.id)); list = list.concat(add.filter(x => !seen.has(x.id))); };
  if (c) c.onmessage = e => { const m = e.data || {}; if (m.type === 'add' && m.r) merge([m.r]); if (m.type === 'clear') list = []; emit(); };
  try {
    es = new EventSource(URL + '/stream');
    es.onopen = () => { online = true; emit(); };
    es.onmessage = e => { try { list = JSON.parse(e.data); online = true; emit(); } catch (x) {} };
    es.onerror = () => { online = false; emit(); };
  } catch (e) {}
  emit();
  return () => { stopped = true; if (es) es.close(); if (c) c.close(); };
}

// Pulls a BP out of what someone said or typed: "128/82", "128 over 82", "128 by 82", "BP 128 82".
export function parseBp(text) {
  const m = String(text || '').toLowerCase().match(/(\d{2,3})\s*(?:\/|over|by|upon|and|-|\s)\s*(\d{2,3})/);
  if (!m) return null;
  const sys = +m[1], dia = +m[2];
  if (sys < 70 || sys > 250 || dia < 40 || dia > 150 || dia >= sys) return null;
  return { sys, dia };
}
