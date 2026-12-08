// ACKO Clinic portal for doctors, in the family app's "night glass" style.
// Behaviour and sample patients live in clinicLogic.js.
// Layout idea: the insight comes first (what changed, what to do), then the numbers behind it,
// and secondary details (profile, consent, how the summary is made) sit behind "More" or a disclosure.
import React from 'react';
import ClinicLogic from './clinicLogic.js';
import { sx } from './sx.js';
import Icon from './icons/Icon.jsx';

const FONT = "'Euclid Circular B', system-ui, sans-serif";

// Surfaces
const glassFx = 'backdrop-filter: blur(24px) saturate(160%); -webkit-backdrop-filter: blur(24px) saturate(160%)';
const card = `border-radius: 24px; padding: 24px; background: linear-gradient(160deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03) 55%, rgba(255,255,255,0.04)); border: 0.5px solid rgba(255,255,255,0.14); box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), 0 12px 32px rgba(0,0,0,0.25); ${glassFx}`;
const cardHead = 'display: flex; justify-content: space-between; align-items: center; gap: 12px; padding-bottom: 16px; border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 20px';
const rowLine = 'border-top: 1px solid rgba(255,255,255,0.07)';

// Type scale
const h1 = `margin: 0; font-family: ${FONT}; font-size: 32px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.1`;
const h2 = `margin: 0; font-family: ${FONT}; font-size: 18px; font-weight: 500; letter-spacing: -0.01em`;
const cardTitle = 'margin: 0; font-size: 16px; font-weight: 500; color: #f4f3f8';
const body = 'font-size: 15px; line-height: 1.5; color: #c9c7d6';
const meta = 'font-size: 13px; color: #a3a2b5';
const label = 'font-size: 13px; font-weight: 500; color: #a3a2b5';

// Buttons (same as the family app)
const btnWhite = 'display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 20px; border-radius: 999px; border: 0; background: linear-gradient(180deg, #ffffff, #e8e7ef); color: #0b0b12; font-size: 15px; font-weight: 600; box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), 0 6px 18px rgba(0,0,0,0.28); cursor: pointer; white-space: nowrap';
const btnGlass = `display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; padding: 0 18px; border-radius: 999px; border: 0.5px solid rgba(255,255,255,0.20); background: rgba(255,255,255,0.10); ${glassFx}; box-shadow: inset 0 1px 0 rgba(255,255,255,0.14); color: #f4f3f8; font-size: 15px; font-weight: 500; cursor: pointer; white-space: nowrap`;
const btnRound = `width: 44px; height: 44px; flex: none; border-radius: 999px; border: 0.5px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.10); ${glassFx}; box-shadow: inset 0 1px 0 rgba(255,255,255,0.16), 0 4px 12px rgba(0,0,0,0.25); color: #f4f3f8; cursor: pointer; display: flex; align-items: center; justify-content: center`;
const linkBtn = 'display: inline-flex; align-items: center; gap: 6px; min-height: 44px; padding: 0; border: 0; background: none; color: #c4b5fd; font-size: 14px; font-weight: 500; cursor: pointer';
const chip = (fg, bg) => `display: inline-flex; align-items: center; gap: 6px; font-size: 13px; font-weight: 500; padding: 4px 10px; border-radius: 999px; color: ${fg}; background: ${bg}; white-space: nowrap`;

const segTrack = `display: flex; gap: 2px; padding: 4px; border-radius: 999px; background: rgba(255,255,255,0.06); border: 0.5px solid rgba(255,255,255,0.12); ${glassFx}`;
const seg = on => `min-height: 36px; padding: 0 16px; border-radius: 999px; border: 0; cursor: pointer; font-size: 14px; font-weight: ${on ? 600 : 500}; color: ${on ? '#f4f3f8' : '#a3a2b5'}; background: ${on ? 'rgba(255,255,255,0.14)' : 'transparent'}; box-shadow: ${on ? 'inset 0 1px 0 rgba(255,255,255,0.12)' : 'none'}; white-space: nowrap`;
const field = 'min-height: 48px; border-radius: 14px; border: 0.5px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.06); padding: 0 14px; font-size: 16px; color: #f4f3f8';
const fieldLabel = 'display: flex; flex-direction: column; gap: 8px; font-size: 14px; color: #c9c7d6';
const hidden = 'position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap';

// Charts, drawn for the dark cards
const W = 320, H = 132, PL = 30, PR = 10, PT = 10, PB = 22;
const AX = '#8b8a9b', CARD_BG = '#17171f';
// Calm chart palette: one soft lavender line, grey for a second series, muted amber only where a value crosses a limit
const LINE = '#b8b0e8', LINE2 = '#8e8ca3', WARN = '#e3c27a', WARN_DOT = '#d4b064';

function LineChart({ c, days, color = LINE }) {
  const n = c.vals.length, x = i => PL + i * (W - PL - PR) / (n - 1), y = v => PT + (c.hi - v) / (c.hi - c.lo) * (H - PT - PB);
  const pts = c.vals.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={c.aria} style={{ display: 'block' }}>
      <rect x={PL} y={y(c.band[1])} width={W - PL - PR} height={y(c.band[0]) - y(c.band[1])} rx="4" fill="rgba(255,255,255,0.05)" />
      <line x1={PL} x2={W - PR} y1={y(c.limit)} y2={y(c.limit)} stroke={WARN} strokeOpacity="0.4" strokeDasharray="4 4" strokeWidth="1" />
      <text x={PL - 6} y={y(c.limit) + 3} textAnchor="end" fontSize="9" fill={WARN}>{c.fmt(c.limit)}</text>
      <text x={PL - 6} y={y((c.band[0] + c.band[1]) / 2) + 3} textAnchor="end" fontSize="9" fill={AX}>{c.fmt((c.band[0] + c.band[1]) / 2)}</text>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {c.vals.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={i === n - 1 ? 4.5 : n > 14 ? 1.8 : 3} fill={c.warn(v) ? WARN_DOT : color} stroke={CARD_BG} strokeWidth="1.5" />)}
      <text x={x(n - 1) - 6} y={y(c.vals[n - 1]) - 9} textAnchor="end" fontSize="11" fontWeight="600" fill="#f4f3f8">{c.fmt(c.vals[n - 1])}</text>
      {days.map((d, i) => d && <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="9.5" fill={AX}>{d}</text>)}
    </svg>
  );
}

function BPChart({ c, days }) {
  const n = c.sys.length, x = i => PL + i * (W - PL - PR) / (n - 1), y = v => PT + (c.hi - v) / (c.hi - c.lo) * (H - PT - PB);
  const line = a => a.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={c.aria} style={{ display: 'block' }}>
      <line x1={PL} x2={W - PR} y1={y(140)} y2={y(140)} stroke={WARN} strokeOpacity="0.4" strokeDasharray="4 4" strokeWidth="1" />
      <text x={PL - 6} y={y(140) + 3} textAnchor="end" fontSize="9" fill={WARN}>140</text>
      <line x1={PL} x2={W - PR} y1={y(90)} y2={y(90)} stroke="rgba(255,255,255,0.12)" strokeDasharray="2 4" />
      <text x={PL - 6} y={y(90) + 3} textAnchor="end" fontSize="9" fill={AX}>90</text>
      {c.sys.map((v, i) => <line key={i} x1={x(i)} x2={x(i)} y1={y(v)} y2={y(c.dia[i])} stroke="rgba(255,255,255,0.06)" strokeWidth={n > 14 ? 3 : 6} strokeLinecap="round" />)}
      <polyline points={line(c.sys)} fill="none" stroke={LINE} strokeWidth="2" strokeLinejoin="round" />
      <polyline points={line(c.dia)} fill="none" stroke={LINE2} strokeWidth="2" strokeLinejoin="round" />
      {c.sys.map((v, i) => <circle key={'s' + i} cx={x(i)} cy={y(v)} r={n > 14 ? 1.8 : 3} fill={v >= 140 ? WARN_DOT : LINE} stroke={CARD_BG} strokeWidth="1.5" />)}
      {c.dia.map((v, i) => <circle key={'d' + i} cx={x(i)} cy={y(v)} r={n > 14 ? 1.8 : 3} fill={v >= 90 ? WARN_DOT : LINE2} stroke={CARD_BG} strokeWidth="1.5" />)}
      {days.map((d, i) => d && <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="9.5" fill={AX}>{d}</text>)}
    </svg>
  );
}

function SleepChart({ c, days }) {
  const n = c.vals.length, bw = (W - PL - PR) / n, y = v => PT + (9 - v) / 9 * (H - PT - PB);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={c.aria} style={{ display: 'block' }}>
      {c.vals.map((v, i) => <rect key={i} x={PL + i * bw + bw * 0.22} y={y(v)} width={bw * 0.56} height={y(0) - y(v)} rx={Math.min(6, bw * 0.2)} fill={c.warn(v) ? WARN_DOT : LINE} fillOpacity={c.warn(v) ? 0.7 : 0.45} />)}
      <line x1={PL} x2={W - PR} y1={y(c.base)} y2={y(c.base)} stroke="#a3a2b5" strokeOpacity="0.5" strokeDasharray="4 4" strokeWidth="1" />
      <text x={W - PR} y={y(c.base) - 5} textAnchor="end" fontSize="9" fill="#a3a2b5">usual {c.base}h</text>
      <text x={PL - 6} y={y(6) + 3} textAnchor="end" fontSize="9" fill={WARN}>6h</text>
      {days.map((d, i) => d && <text key={i} x={PL + i * bw + bw / 2} y={H - 6} textAnchor="middle" fontSize="9.5" fill={AX}>{d}</text>)}
    </svg>
  );
}


export default class Clinic extends ClinicLogic {
  // Card with the header-and-separator pattern used in the family app
  Card({ id, title, right, children, style = '' }) {
    return (
      <section aria-labelledby={id} style={sx(`${card}; ${style}`)}>
        <div style={sx(cardHead)}><h3 id={id} style={sx(cardTitle)}>{title}</h3>{right}</div>
        {children}
      </section>
    );
  }

  Summary(v) {
    const { pt } = v;
    return (
      <section aria-labelledby="h-sum" style={sx(`${card}; padding: 28px; background: radial-gradient(420px 220px at 0% 0%, rgba(124,92,255,0.10), rgba(124,92,255,0) 70%), linear-gradient(160deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))`)}>
        <div style={sx('display: flex; justify-content: space-between; align-items: center; gap: 12px')}>
          <h3 id="h-sum" style={sx(`${label}; margin: 0`)}>Baymax's summary · last 7 days</h3>
          <button onClick={v.toggleAbout} aria-expanded={v.about} aria-label="How this summary is made" style={sx(btnRound + '; width: 36px; height: 36px; box-shadow: none')}><Icon name="info" size={18} /></button>
        </div>
        {v.about && <p style={sx(`${meta}; margin: 8px 0 0; line-height: 1.5`)}>Drafted from Baymax's log by rules and AI. Confirm with the patient before acting. No recordings are stored or shared.</p>}
        <p style={sx(`margin: 12px 0 0; font-family: ${FONT}; font-size: 24px; font-weight: 500; line-height: 1.35; letter-spacing: -0.01em; color: #f4f3f8; max-width: 60ch`)}>{pt.headline}</p>

        <div style={sx('display: grid; gap: 12px; margin-top: 24px')}>
          <div style={sx('display: flex; gap: 14px; align-items: flex-start; padding: 16px; border-radius: 16px; background: rgba(227,194,122,0.08); border: 0.5px solid rgba(227,194,122,0.22)')}>
            <span aria-hidden="true" style={sx('flex: none; width: 32px; height: 32px; border-radius: 16px; background: rgba(227,194,122,0.16); color: #e3c27a; display: flex; align-items: center; justify-content: center')}><Icon name="alert" size={18} /></span>
            <div><p style={sx(`${label}; margin: 0; color: #e3c27a`)}>Next step</p><p style={sx('margin: 4px 0 0; font-size: 15px; line-height: 1.5; color: #f4f3f8')}>{pt.next}</p></div>
          </div>
          {pt.pattern && (
            <div style={sx('display: flex; gap: 14px; align-items: flex-start; padding: 16px; border-radius: 16px; background: rgba(167,139,250,0.08); border: 0.5px solid rgba(167,139,250,0.22)')}>
              <span aria-hidden="true" style={sx('flex: none; width: 32px; height: 32px; border-radius: 16px; background: rgba(167,139,250,0.16); color: #c4b5fd; display: flex; align-items: center; justify-content: center')}><Icon name="insights" size={18} /></span>
              <div><p style={sx(`${label}; margin: 0; color: #c4b5fd`)}>Pattern I noticed</p><p style={sx('margin: 4px 0 0; font-size: 15px; font-weight: 500; color: #f4f3f8')}>{pt.pattern[0]}</p><p style={sx(`${meta}; margin: 4px 0 0; font-size: 14px; line-height: 1.5`)}>{pt.pattern[1]}</p></div>
            </div>
          )}
        </div>

        <button onClick={v.toggleEv} aria-expanded={v.ev} aria-controls="evidence" style={sx(linkBtn + '; margin-top: 12px')}>
          {v.ev ? 'Hide evidence' : `Show evidence · ${pt.evidence.length}`}
          <Icon name="chevronDown" size={16} style={{ transform: v.ev ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
        </button>
        {v.ev && (
          <ol id="evidence" style={sx('list-style: none; padding: 0; margin: 4px 0 0')}>
            {pt.evidence.map((e, i) => (
              <li key={i} style={sx(`display: grid; grid-template-columns: 112px 84px 1fr; gap: 12px; align-items: baseline; padding: 12px 0; ${i ? rowLine : ''}`)}>
                <span style={sx(meta)}>{e.w}</span>
                <span style={sx(chip(e.fg, e.bg) + '; justify-content: center; font-size: 12px; padding: 2px 8px')}>{e.t}</span>
                <span style={sx('font-size: 14px; line-height: 1.5; color: #e4e3ee')}>{e.x}</span>
              </li>
            ))}
          </ol>
        )}
      </section>
    );
  }

  Consult(v) {
    const { pt } = v;
    const qs = v.qAll ? pt.questions : pt.questions.slice(0, 2);
    const flags = v.flagsAll ? v.red : v.redFlagged;
    return (
      <div style={sx('display: flex; flex-direction: column; gap: 16px')}>
        {this.Card({ id: 'h-red', title: 'Red flags', right: <span style={sx(meta)}>Asked every check-in</span>, children: <>
          {flags.length === 0 && <p style={sx(`${body}; margin: 0`)}>Nothing raised this week.</p>}
          <ul style={sx('list-style: none; padding: 0; margin: 0')}>
            {flags.map((r, i) => (
              <li key={r.k} style={sx(`display: flex; justify-content: space-between; gap: 12px; align-items: center; padding: 10px 0; ${i ? rowLine : ''}`)}>
                <span style={sx('min-width: 0')}><span style={sx('display: block; font-size: 15px; color: #f4f3f8')}>{r.k}</span>{r.note && r.tone !== 'ok' && <span style={sx(`display: block; ${meta}; margin-top: 2px`)}>{r.note}</span>}</span>
                <span style={sx(chip(r.fg, r.bg))}>{r.v}</span>
              </li>
            ))}
          </ul>
          {v.redClear.length > 0 && <button onClick={v.toggleFlags} aria-expanded={v.flagsAll} style={sx(linkBtn + '; margin-top: 4px')}>{v.flagsAll ? 'Show only raised' : `${v.redClear.length} others clear`}<Icon name="chevronDown" size={16} style={{ transform: v.flagsAll ? 'rotate(180deg)' : 'none' }} /></button>}
        </> })}
        {this.Card({ id: 'h-ask', title: 'Ask in the consult', children: <>
          <ol style={sx('margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px; font-size: 15px; line-height: 1.5; color: #e4e3ee')}>
            {qs.map(q => <li key={q}>{q}</li>)}
          </ol>
          {pt.questions.length > 2 && <button onClick={v.toggleQ} aria-expanded={v.qAll} style={sx(linkBtn + '; margin-top: 4px')}>{v.qAll ? 'Show fewer' : `${pt.questions.length - 2} more`}<Icon name="chevronDown" size={16} style={{ transform: v.qAll ? 'rotate(180deg)' : 'none' }} /></button>}
        </> })}
      </div>
    );
  }

  Insights(v) {
    const { pt, D } = v;
    if (pt.limited) return (
      <div style={sx('display: flex; flex-direction: column; gap: 16px; max-width: 760px')}>
        <section aria-labelledby="h-alert" style={sx(card + '; padding: 28px')}>
          <h3 id="h-alert" style={sx(`${label}; margin: 0`)}>Latest alert</h3>
          <p style={sx(`margin: 12px 0 0; font-family: ${FONT}; font-size: 24px; font-weight: 500; line-height: 1.35; color: #f4f3f8`)}>{pt.headline}</p>
          <ul style={sx('list-style: none; padding: 0; margin: 20px 0 0')}>
            {pt.evidence.map((e, i) => <li key={i} style={sx(`display: flex; gap: 16px; padding: 12px 0; font-size: 15px; color: #e4e3ee; ${i ? rowLine : ''}`)}><span style={sx(meta + '; width: 96px; flex: none')}>{e.w}</span><span>{e.x}</span></li>)}
          </ul>
          <p style={sx('margin: 16px 0 0; padding: 16px; border-radius: 16px; background: rgba(255,255,255,0.06); font-size: 15px; color: #f4f3f8')}><span style={sx(`${label}; display: block; margin-bottom: 4px`)}>Next step</span>{pt.next}</p>
        </section>
        <section style={sx(card + '; display: flex; gap: 16px; align-items: center')}>
          <span aria-hidden="true" style={sx('flex: none; width: 40px; height: 40px; border-radius: 20px; background: rgba(255,255,255,0.08); color: #c9c7d6; display: flex; align-items: center; justify-content: center')}><Icon name="info" size={20} /></span>
          <div><h3 style={sx(cardTitle)}>{pt.first} shares emergencies only</h3><p style={sx(`${meta}; font-size: 14px; margin: 4px 0 0; line-height: 1.5`)}>Trends, readings and medicines stay private. Only {pt.first} can change this, by telling Baymax.</p></div>
        </section>
      </div>
    );
    return (
      <div style={sx('display: flex; flex-direction: column; gap: 40px')}>
        {/* 1. What needs attention */}
        <div className="cl-two" style={sx('display: grid; gap: 16px')}>
          {this.Summary(v)}
          {this.Consult(v)}
        </div>

        {/* 2. Today against her usual */}
        <section aria-labelledby="h-normal" style={sx('display: flex; flex-direction: column; gap: 16px')}>
          <h2 id="h-normal" style={sx(h2)}>Today, against {pt.first}'s usual</h2>
          <div className="cl-metrics" style={sx('display: grid; gap: 12px')}>
            {v.metrics.map(m => (
              <div key={m.k} style={sx(card + '; border-radius: 20px; padding: 16px 18px; display: flex; flex-direction: column; gap: 8px')}>
                <span style={sx(label)}>{m.k}</span>
                <span style={sx(`font-family: ${FONT}; font-size: 24px; font-weight: 500; line-height: 1.1; color: #f4f3f8; white-space: nowrap`)}>{m.now}</span>
                <span style={sx('align-self: flex-start; ' + chip(m.fg, m.bg) + '; font-size: 12px; padding: 3px 9px')}>{m.st}</span>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Trends */}
        <section aria-labelledby="h-trends" style={sx('display: flex; flex-direction: column; gap: 16px')}>
          <div style={sx('display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap')}>
            <h2 id="h-trends" style={sx(h2)}>Trends</h2>
            <div role="group" aria-label="Date range" style={sx(segTrack)}>
              {v.ranges.map(r => <button key={r.n} onClick={r.pick} aria-pressed={r.on} style={sx(seg(r.on))}>{r.label}</button>)}
            </div>
          </div>
          <div className="cl-charts" style={sx('display: grid; gap: 16px')}>
            {this.Card({ id: 'h-c-temp', title: 'Temperature', right: <span style={sx(`font-size: 14px; font-weight: 500; color: ${v.take.temp.fg}`)}>{v.take.temp.t}</span>, children: <>
              <LineChart c={v.charts.temp} days={v.days} />
              <p aria-hidden="true" style={sx(meta + '; margin: 12px 0 0; font-size: 12px')}>Shaded: usual range · Dashed: 37.5°C</p>
            </> })}
            {this.Card({ id: 'h-c-bp', title: 'Blood pressure', right: <span style={sx(`font-size: 14px; font-weight: 500; color: ${v.take.bp.fg}`)}>{v.take.bp.t}</span>, children: <>
              <BPChart c={v.charts.bp} days={v.days} />
              <p aria-hidden="true" style={sx(meta + '; margin: 12px 0 0; font-size: 12px')}><span style={sx(`color: ${LINE}`)}>— Systolic</span> · <span style={sx(`color: ${LINE2}`)}>— Diastolic</span> · Dashed: 140</p>
            </> })}
            {this.Card({ id: 'h-c-sleep', title: 'Sleep', right: <span style={sx(`font-size: 14px; font-weight: 500; color: ${v.take.sleep.fg}`)}>{v.take.sleep.t}</span>, children: <>
              <SleepChart c={v.charts.sleep} days={v.days} />
              <p aria-hidden="true" style={sx(meta + '; margin: 12px 0 0; font-size: 12px')}>Amber: under 6 h · Dashed: usual</p>
            </> })}
            {this.Card({ id: 'h-c-voice', title: 'Voice energy', right: <span style={sx(`font-size: 14px; font-weight: 500; color: ${v.take.voice.fg}`)}>{v.take.voice.t}</span>, children: <>
              <LineChart c={v.charts.voice} days={v.days} />
              <p aria-hidden="true" style={sx(meta + '; margin: 12px 0 0; font-size: 12px')}>Baymax's read, 0–10 · Dashed: 5</p>
            </> })}
          </div>
        </section>

        {/* 4. Medicines and progress */}
        <section aria-labelledby="h-prog" style={sx('display: flex; flex-direction: column; gap: 16px')}>
          <h2 id="h-prog" style={sx(h2)}>Medicines and progress</h2>
          <div className="cl-two" style={sx('display: grid; gap: 16px')}>
            {this.Card({ id: 'h-adh', title: 'Medicines this week', right: <span style={sx(`font-size: 14px; font-weight: 500; color: ${v.ad.pct < 90 ? WARN : '#c9c7d6'}`)}>{v.ad.tk} of {v.ad.n} taken</span>, children: <>
              <div style={sx('overflow-x: auto; margin: -6px')}><table style={sx('width: 100%; border-collapse: separate; border-spacing: 6px; font-size: 14px')}>
                <caption style={sx(hidden)}>Doses for {pt.name} this week</caption>
                <thead><tr><th scope="col" style={sx('text-align: left; font-weight: 400; color: #a3a2b5; font-size: 13px')}><span style={sx(hidden)}>Medicine</span></th>{D.map(d => <th key={d} scope="col" style={sx('font-weight: 400; color: #a3a2b5; font-size: 13px')}>{d.slice(0, 1)}<span style={sx(hidden)}>{d.slice(1)}</span></th>)}</tr></thead>
                <tbody>
                  {v.grid.map(r => (
                    <tr key={r.name + r.time}>
                      <th scope="row" style={sx('text-align: left; font-weight: 400; color: #f4f3f8; padding-right: 8px; min-width: 96px')}>{r.name}<span style={sx('display: block; font-size: 13px; color: #a3a2b5')}>{r.time}</span></th>
                      {r.cells.map(c => <td key={c.d} style={sx(`height: 36px; min-width: 26px; text-align: center; border-radius: 10px; background: ${c.bg}; color: ${c.fg}; font-weight: 600; ${c.w === 'due' ? 'border: 1px dashed rgba(255,255,255,0.25)' : ''}`)}><span aria-hidden="true">{c.t}</span><span style={sx(hidden)}>{c.w}</span></td>)}
                    </tr>
                  ))}
                </tbody>
              </table></div>
              <p aria-hidden="true" style={sx(meta + '; margin: 16px 0 0; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.08); display: flex; gap: 16px; flex-wrap: wrap; font-size: 12px')}><span>✓ Taken</span><span>L Late</span><span>✕ Missed</span><span>· Due</span></p>
            </> })}
            {this.Card({ id: 'h-since', title: 'Since last consult', right: <span style={sx(meta)}>{pt.lastConsult.split(',')[0]}</span>, children: (
              <dl style={sx('margin: 0')}>
                {v.since.map((r, i) => (
                  <div key={r.k} style={sx(`display: flex; justify-content: space-between; gap: 12px; align-items: baseline; padding: 12px 0; ${i ? rowLine : ''}`)}>
                    <dt style={sx('font-size: 15px; color: #c9c7d6')}>{r.k}</dt>
                    <dd style={sx('margin: 0; text-align: right')}><span style={sx(`font-size: 15px; font-weight: 500; color: ${r.fg}`)}>{r.v}</span>{r.note && <span style={sx(`display: block; ${meta}; margin-top: 2px`)}>{r.note}</span>}</dd>
                  </div>
                ))}
              </dl>
            ) })}
          </div>
        </section>
      </div>
    );
  }

  Log(v) {
    const th = 'padding: 12px; font-weight: 400; font-size: 13px; color: #a3a2b5';
    return (
      <div style={sx('display: flex; flex-direction: column; gap: 24px')}>
      <div role="group" aria-label="Choose a day" className="cl-days" style={sx('display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 6px; max-width: 640px')}>
        {v.dayTabs.map(d => (
          <button key={d.v} onClick={d.pick} aria-pressed={d.on} aria-label={d.aria} style={sx(`min-width: 44px; min-height: 64px; padding: 0; border-radius: 14px; border: 1px solid ${d.on ? 'rgba(167,139,250,0.55)' : 'rgba(255,255,255,0.12)'}; background: ${d.on ? 'rgba(167,139,250,0.20)' : 'rgba(255,255,255,0.04)'}; color: #f4f3f8; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px`)}>
            {d.num ? <>
              <span style={sx('font-size: 12px; color: #8f8ea3')}>{d.dow}</span>
              <span style={sx(`font-family: ${FONT}; font-size: 18px; font-weight: 500`)}>{d.num}</span>
              <span aria-hidden="true" style={sx(`width: 5px; height: 5px; border-radius: 3px; background: ${d.n ? '#8b8a9b' : 'transparent'}`)} />
            </> : <span style={sx(`font-family: ${FONT}; font-size: 16px; font-weight: 500`)}>{d.dow}</span>}
          </button>
        ))}
      </div>
      <div style={sx('display: flex; gap: 8px; align-items: center; flex-wrap: wrap')}>
        <div role="group" aria-label="Filter by type" style={sx('display: flex; gap: 8px; flex-wrap: wrap')}>
          {v.typeChips.map(c => (
            <button key={c.t} onClick={c.pick} aria-pressed={c.on} style={sx(`flex: none; white-space: nowrap; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid ${c.on ? 'rgba(167,139,250,0.55)' : 'rgba(255,255,255,0.12)'}; background: ${c.on ? 'rgba(167,139,250,0.20)' : 'rgba(255,255,255,0.04)'}; color: ${c.on ? '#f4f3f8' : '#a3a2b5'}; font-size: 14px; font-weight: 500; cursor: pointer`)}>{c.label}</button>
          ))}
        </div>
        <span aria-live="polite" style={sx(meta + '; margin-left: auto')}>{v.pt.log.length} of {v.pt.logAll.length} entries</span>
      </div>
      <div style={sx(card + '; padding: 8px 0; overflow-x: auto')}>
        <table style={sx('width: 100%; min-width: 640px; border-collapse: collapse; font-size: 15px')}>
          <caption style={sx(hidden)}>Health log for {v.pt.name}</caption>
          <thead>
            <tr style={sx('text-align: left')}>
              <th scope="col" style={sx(th + '; padding-left: 24px')}>When</th>
              <th scope="col" style={sx(th)}>Type</th>
              <th scope="col" style={sx(th)}>What happened</th>
              <th scope="col" style={sx(th + '; padding-right: 24px')}>Source</th>
            </tr>
          </thead>
          <tbody>
            {v.pt.log.map((r, i) => (
              <tr key={i} style={sx(rowLine)}>
                <td style={sx('padding: 14px 12px 14px 24px; white-space: nowrap; color: #a3a2b5; font-size: 14px')}>{r.w}</td>
                <td style={sx('padding: 14px 12px')}><span style={sx(chip(r.fg, r.bg) + '; font-size: 12px; padding: 3px 9px')}>{r.t}</span></td>
                <td style={sx('padding: 14px 12px; color: #f4f3f8; line-height: 1.45')}>{r.x}</td>
                <td style={sx('padding: 14px 24px 14px 12px; color: #a3a2b5; white-space: nowrap; font-size: 14px')}>{r.s}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {v.pt.log.length === 0 && <p style={sx(`${body}; margin: 0; padding: 24px; text-align: center`)}>Nothing logged for this day and type.</p>}
      </div>
      </div>
    );
  }

  Plan(v) {
    const { pt } = v;
    return (
      <div className="cl-two" style={sx('display: grid; gap: 16px')}>
        <form onSubmit={e => { e.preventDefault(); v.send(); }} aria-labelledby="h-plan" style={sx(card + '; display: flex; flex-direction: column; gap: 16px')}>
          <div style={sx(cardHead + '; margin-bottom: 4px')}><h3 id="h-plan" style={sx(cardTitle)}>New care plan for {pt.first}</h3></div>
          <div className="cl-rx" style={sx('display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px')}>
            <label style={sx(fieldLabel)}>Medicine<input value={v.rxName} onChange={v.setRx} style={sx(field)} /></label>
            <label style={sx(fieldLabel)}>Dose<input value={v.rxDose} onChange={v.setDose} style={sx(field)} /></label>
            <label style={sx(fieldLabel)}>Times<input value={v.rxTimes} onChange={v.setTimes} style={sx(field)} /></label>
          </div>
          <label style={sx(fieldLabel)}>Baymax asks about, twice a day
            <textarea value={v.watch} onChange={v.setWatch} rows={3} style={sx('border-radius: 14px; border: 0.5px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.06); padding: 12px 14px; font-size: 16px; color: #f4f3f8; resize: vertical; line-height: 1.5')} />
          </label>
          <label style={sx(fieldLabel + '; max-width: 260px')}>Follow-up call<input value={v.follow} onChange={v.setFollow} style={sx(field)} /></label>
          <div style={sx('display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-top: 8px')}>
            <button type="submit" className="cl-cta" style={sx(btnWhite)}>Send to Baymax and family</button>
            <span style={sx(meta)}>Baymax adds the reminders. The family app shows the plan.</span>
          </div>
          <div role="status" style={sx('display: contents')}>
            {v.sent && <p style={sx('margin: 0; padding: 14px 16px; border-radius: 16px; background: rgba(255,255,255,0.06); border: 0.5px solid rgba(255,255,255,0.12); color: #e4e3ee; font-size: 14px; line-height: 1.5')}>Sent. Baymax will remind {pt.first} about {v.rxName} at {v.rxTimes} and ask about your watch-list each morning and evening.</p>}
          </div>
        </form>
        {this.Card({ id: 'h-current', title: 'Medicines in the plan', right: <span style={sx(meta)}>{v.planRows.length}</span>, children: <>
          {v.planRows.length === 0 && <p style={sx(`${body}; margin: 0`)}>No medicines in the plan.</p>}
          <ul style={sx('list-style: none; padding: 0; margin: 0')}>
            {v.planRows.map((r, i) => (
              <li key={r.id} style={sx(`padding: 12px 0; ${i ? rowLine : ''}`)}>
                {r.editing ? (
                  <form onSubmit={r.save} aria-label={`Edit ${r.name}`} style={sx('display: flex; flex-direction: column; gap: 12px')}>
                    <label style={sx(fieldLabel)}>Medicine and dose<input autoFocus value={v.eName} onChange={v.setEName} style={sx(field)} /></label>
                    <label style={sx(fieldLabel)}>Times<input value={v.eTime} onChange={v.setETime} style={sx(field)} /></label>
                    <div style={sx('display: flex; gap: 8px')}>
                      <button type="button" onClick={r.cancel} style={sx(btnGlass)}>Cancel</button>
                      <button type="submit" className="cl-cta" style={sx(btnWhite + '; flex: 1')}>Save</button>
                    </div>
                  </form>
                ) : (
                  <div style={sx('display: flex; align-items: center; gap: 8px')}>
                    <span style={sx('flex: 1; min-width: 0')}>
                      <span style={sx('display: block; font-size: 15px; color: #f4f3f8')}>{r.name}</span>
                      <span style={sx(`display: block; ${meta}; margin-top: 2px`)}>{r.time}</span>
                    </span>
                    <button onClick={r.edit} aria-label={`Edit ${r.name}, ${r.time}`} style={sx(btnRound + '; box-shadow: none; background: transparent; border-color: transparent')}><Icon name="edit" size={18} /></button>
                    <button onClick={r.ask} aria-label={`Delete ${r.name}, ${r.time}`} style={sx(btnRound + '; box-shadow: none; background: transparent; border-color: transparent; color: #eba3a3')}><Icon name="trash" size={18} /></button>
                  </div>
                )}
                {r.asking && (
                  <div role="alertdialog" aria-label={`Remove ${r.name}?`} style={sx('margin-top: 12px; padding: 16px; border-radius: 16px; background: rgba(235,163,163,0.08); border: 0.5px solid rgba(235,163,163,0.24)')}>
                    <p style={sx('margin: 0; font-size: 15px; color: #f4f3f8')}>Remove {r.name} at {r.time}?</p>
                    <p style={sx(`${meta}; margin: 4px 0 12px; font-size: 14px`)}>Baymax stops this reminder straight away.</p>
                    <div style={sx('display: flex; gap: 8px')}>
                      <button autoFocus onClick={r.keep} style={sx(btnGlass)}>Keep</button>
                      <button onClick={r.remove} style={sx(btnGlass + '; color: #eba3a3; border-color: rgba(235,163,163,0.35)')}><Icon name="trash" size={16} />Remove</button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div role="status" style={sx('display: contents')}>
            {v.planMsg && <p style={sx('margin: 12px 0 0; padding: 12px 14px; border-radius: 14px; background: rgba(255,255,255,0.06); border: 0.5px solid rgba(255,255,255,0.12); color: #e4e3ee; font-size: 14px; line-height: 1.5')}>{v.planMsg}</p>}
          </div>
        </> })}
      </div>
    );
  }

  // Secondary details live here instead of on the page
  Labs(v) {
    const n = v.labs.length;
    return (
      <section aria-labelledby="h-labs" style={sx(card + '; padding: 20px 0 8px')}>
        <div style={sx(cardHead + '; padding: 0 24px 16px; margin-bottom: 0')}>
          <h2 id="h-labs" style={sx(cardTitle)}>Past lab reports</h2>
          {n > 0 && <span style={sx(meta)}>{n} {n === 1 ? 'report' : 'reports'} · newest first</span>}
        </div>
        {n === 0 ? <p style={sx(`${body}; margin: 0; padding: 24px; text-align: center`)}>{v.labNone}</p> : (
          <ul style={sx('list-style: none; margin: 0; padding: 0')}>
            {v.labs.map((r, i) => (
              <li key={r.id} style={sx(i ? rowLine : '')}>
                <button onClick={r.open} aria-haspopup="dialog" className="cl-lab" style={sx('width: 100%; min-height: 72px; display: flex; align-items: center; gap: 16px; padding: 14px 24px; border: 0; background: none; cursor: pointer; text-align: left; color: #f4f3f8')}>
                  <span aria-hidden="true" style={sx('width: 40px; height: 40px; flex: none; border-radius: 12px; background: rgba(255,255,255,0.08); border: 0.5px solid rgba(255,255,255,0.12); display: flex; align-items: center; justify-content: center; color: #c9c7d6')}><Icon name="report" size={20} /></span>
                  <span style={sx('flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px')}>
                    <span style={sx('font-size: 15px; font-weight: 500')}>{r.name}</span>
                    <span style={sx(meta)}>{r.date} · {r.lab}</span>
                    <span className="cl-lab-m" style={sx(chip(r.tone[0], r.tone[1]) + '; display: none; align-self: flex-start; margin-top: 4px')}>{r.status}</span>
                  </span>
                  <span className="cl-lab-d" style={sx(chip(r.tone[0], r.tone[1]) + '; flex: none')}>{r.status}</span>
                  <Icon name="chevronRight" size={18} color="#8b8a9b" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    );
  }

  LabModal(v) {
    const r = v.labOpen; if (!r) return null;
    const th = 'padding: 10px 12px; font-weight: 400; font-size: 13px; color: #a3a2b5; text-align: left';
    return (
      <div onMouseDown={e => { if (e.target === e.currentTarget) v.closeLab(); }} style={sx('position: fixed; inset: 0; z-index: 50; background: rgba(4,5,10,0.62); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; padding: 16px')}>
        <div ref={v.setLabBox} role="dialog" aria-modal="true" aria-labelledby="lab-title" aria-describedby="lab-meta" style={sx(`width: min(680px, 100%); max-height: calc(100vh - 32px); display: flex; flex-direction: column; border-radius: 28px; background: rgba(23,23,31,0.94); border: 0.5px solid rgba(255,255,255,0.16); box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 64px rgba(0,0,0,0.5); ${glassFx}; color: #f4f3f8; font-family: ${FONT}`)}>
          <div style={sx('display: flex; gap: 16px; align-items: flex-start; padding: 24px 24px 20px; border-bottom: 1px solid rgba(255,255,255,0.08)')}>
            <div style={sx('flex: 1; min-width: 0')}>
              <h2 id="lab-title" style={sx(h2 + '; font-size: 22px')}>{r.name}</h2>
              <p id="lab-meta" style={sx(meta + '; margin: 6px 0 0; font-size: 14px; line-height: 1.5')}>{r.date} · {r.lab}<br />Ordered by {r.by}</p>
            </div>
            <button ref={v.setLabClose} onClick={v.closeLab} aria-label="Close report" style={sx(btnRound)}><Icon name="close" size={20} /></button>
          </div>
          <div style={sx('overflow-y: auto; padding: 20px 24px 24px; display: flex; flex-direction: column; gap: 20px')}>
            <div style={sx('display: flex; gap: 8px; flex-wrap: wrap; align-items: center')}>
              <span style={sx(chip(r.tone[0], r.tone[1]))}>{r.status}</span>
              {r.prevDate && <span style={sx(meta)}>Compared with {r.prevDate}</span>}
            </div>
            <div style={sx('overflow-x: auto; border-radius: 16px; border: 0.5px solid rgba(255,255,255,0.10); background: rgba(255,255,255,0.03)')}>
              <table className="cl-lr" style={sx('width: 100%; min-width: 460px; border-collapse: collapse; font-size: 15px')}>
                <caption style={sx(hidden)}>Results for {r.name}, {r.date}</caption>
                <thead>
                  <tr>
                    <th scope="col" style={sx(th + '; padding-left: 16px')}>Test</th>
                    <th scope="col" style={sx(th)}>Result</th>
                    <th scope="col" className="cl-lr-c" style={sx(th)}>Normal range</th>
                    {r.prevDate && <th scope="col" className="cl-lr-c" style={sx(th + '; padding-right: 16px')}>Last time</th>}
                  </tr>
                </thead>
                <tbody>
                  {r.rows.map(x => (
                    <tr key={x.test} style={sx(rowLine)}>
                      <th scope="row" style={sx('padding: 14px 12px 14px 16px; text-align: left; font-weight: 500; color: #f4f3f8')}>{x.test}
                        <span className="cl-lr-m" style={sx(meta + '; display: none; font-weight: 400; margin-top: 4px')}>Normal: {x.range}{r.prevDate ? ` · Last: ${x.last || '—'}` : ''}</span></th>
                      <td style={sx('padding: 14px 12px; white-space: nowrap')}>
                        <span style={sx(`font-weight: 600; color: ${x.flag === 'ok' ? '#f4f3f8' : '#e3c27a'}`)}>{x.val}</span>
                        {x.unit && <span style={sx(meta + '; margin-left: 4px')}>{x.unit}</span>}
                        {x.flagText && <span style={sx(chip('#e3c27a', 'rgba(227,194,122,0.10)') + '; font-size: 12px; padding: 2px 8px; margin-left: 8px')}>{x.flagText}</span>}
                      </td>
                      <td className="cl-lr-c" style={sx('padding: 14px 12px; color: #a3a2b5; font-size: 14px; white-space: nowrap')}>{x.range}</td>
                      {r.prevDate && <td className="cl-lr-c" style={sx('padding: 14px 16px 14px 12px; color: #a3a2b5; font-size: 14px; white-space: nowrap')}>{x.last || '—'}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {r.note && <div style={sx('padding: 14px 16px; border-radius: 16px; background: rgba(255,255,255,0.05); border: 0.5px solid rgba(255,255,255,0.10)')}>
              <span style={sx(label)}>Lab's note</span>
              <p style={sx(body + '; margin: 4px 0 0')}>{r.note}</p>
            </div>}
            <p style={sx(meta + '; margin: 0')}>Values as reported by the lab.</p>
          </div>
        </div>
      </div>
    );
  }

  More(v) {
    const { pt } = v;
    const rows = [['Conditions', pt.cond], ['Medicines', pt.meds], ['Family', pt.family], ...(pt.emergency ? [['Emergency contact', pt.emergency]] : []), ['Language', pt.lang], ['Shares with you', pt.consent[0].toUpperCase() + pt.consent.slice(1) + '. Never recordings.'], ['Last consult', pt.lastConsult]];
    return (
      <div ref={v.setMoreRef} style={sx('position: relative')}>
        <button ref={v.setMoreBtn} onClick={v.toggleMore} aria-expanded={v.more} aria-controls="pt-more" aria-label={`More about ${pt.first}`} style={sx(btnRound)}><Icon name="more" size={20} /></button>
        {v.more && (
          <div id="pt-more" role="region" aria-label={`About ${pt.first}`} style={sx(`position: absolute; right: 0; top: 52px; z-index: 20; width: min(360px, 86vw); box-sizing: border-box; border-radius: 20px; padding: 8px 20px 12px; background: rgba(24,25,36,0.96); border: 0.5px solid rgba(255,255,255,0.16); box-shadow: inset 0 1px 0 rgba(255,255,255,0.08), 0 24px 60px rgba(0,0,0,0.6); ${glassFx}`)}>
            <dl style={sx('margin: 0')}>
              {rows.map(([k, val], i) => (
                <div key={k} style={sx(`padding: 12px 0; ${i ? rowLine : ''}`)}>
                  <dt style={sx(meta)}>{k}</dt>
                  <dd style={sx('margin: 4px 0 0; font-size: 15px; line-height: 1.45; color: #f4f3f8; display: flex; align-items: center; justify-content: space-between; gap: 12px')}>
                    <span>{val}</span>
                    {k === 'Family' && <button onClick={v.callFamily} aria-pressed={v.onFamily} aria-label={v.onFamily ? `End call with ${v.famName}` : `Call ${v.famName}`} style={sx(btnGlass + '; min-height: 40px; padding: 0 14px; font-size: 14px; flex: none')}><Icon name="phone" size={16} />{v.onFamily ? 'End call' : 'Call'}</button>}
                    {k === 'Emergency contact' && <button onClick={v.callEmergency} aria-pressed={v.onEmergency} aria-label={v.onEmergency ? `End call with ${v.emName}` : `Call ${v.emName}`} style={sx(btnGlass + '; min-height: 40px; padding: 0 14px; font-size: 14px; flex: none')}><Icon name="phone" size={16} />{v.onEmergency ? 'End call' : 'Call'}</button>}
                  </dd>
                </div>
              ))}
            </dl>
            <button onClick={v.dismiss} style={sx(btnGlass + '; width: 100%; margin-top: 8px')}>{v.dismissLabel}</button>
          </div>
        )}
      </div>
    );
  }

  render() {
    const v = this.renderVals(), { pt } = v;
    return (
      <div className="cl-root" style={sx(`min-height: 100vh; font-family: ${FONT}; font-size: 15px; color: #f4f3f8`)}>
        <header className="cl-top" style={sx('display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; padding: 16px 32px; max-width: 1440px; box-sizing: border-box; margin: 0 auto')}>
          <div style={sx(`display: flex; align-items: center; gap: 12px; font-family: ${FONT}; font-size: 16px; color: #a3a2b5`)}>
            <img src="/images/acko-clinic-logo.png" alt="ACKO Clinic" width="159" height="28" style={sx('display: block; height: 28px; width: auto')} />
            <span aria-hidden="true" style={sx('width: 1px; height: 20px; background: rgba(255,255,255,0.18)')} />
            <span>Baymax</span>
          </div>
          <div className="cl-search" style={sx('flex: 0 1 360px; margin-left: auto')}>
            <label style={sx('display: block; position: relative')}>
              <span style={sx(hidden)}>Search patients</span>
              <span aria-hidden="true" style={sx('position: absolute; z-index: 1; left: 16px; top: 50%; transform: translateY(-50%); color: #a3a2b5; pointer-events: none')}><Icon name="search" size={18} /></span>
              <input placeholder="Search patients" style={sx(`width: 100%; box-sizing: border-box; min-height: 44px; border-radius: 999px; border: 0.5px solid rgba(255,255,255,0.16); padding: 0 16px 0 44px; background: rgba(255,255,255,0.08); color: #f4f3f8; font-size: 15px; ${glassFx}`)} />
            </label>
          </div>
          <div style={sx('display: flex; align-items: center; gap: 10px; font-size: 14px; color: #c9c7d6')}>
            <span aria-hidden="true" style={sx('width: 36px; height: 36px; border-radius: 18px; background: rgba(255,255,255,0.12); color: #f4f3f8; display: flex; align-items: center; justify-content: center; font-weight: 600')}>P</span>
            <span className="cl-who">Dr. Priya Raman</span>
          </div>
        </header>

        <div className="cl-shell" style={sx('display: grid; gap: 32px; padding: 8px 32px 48px; max-width: 1440px; box-sizing: border-box; margin: 0 auto')}>
          {/* Left: today and the queue */}
          <aside style={sx('display: flex; flex-direction: column; gap: 16px; min-width: 0')}>
            <section aria-labelledby="h-today" className="cl-kpis" style={sx('display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px')}>
              <h2 id="h-today" style={sx(hidden)}>Today across your patients</h2>
              {v.kpis.map(k => (
                <div key={k.k} style={sx(card + '; border-radius: 20px; padding: 14px 16px')}>
                  <span style={sx(`display: block; font-family: ${FONT}; font-size: 26px; font-weight: 500; line-height: 1.1; color: ${k.fg}`)}>{k.n}</span>
                  <span style={sx(`display: block; ${meta}; margin-top: 4px`)}>{k.k}</span>
                </div>
              ))}
            </section>

            <nav aria-labelledby="h-queue" style={sx(card + '; padding: 20px 12px 12px')}>
              <div style={sx('display: flex; justify-content: space-between; align-items: baseline; padding: 0 12px 12px')}>
                <h2 id="h-queue" style={sx(cardTitle)}>Queue</h2>
                <span style={sx(meta)}>{v.queue.length} patients</span>
              </div>
              <ul style={sx('list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 4px')}>
                {v.queue.map(p => (
                  <li key={p.id}>
                    <button onClick={p.pick} aria-current={p.current ? 'true' : undefined} style={sx(`width: 100%; text-align: left; display: flex; gap: 12px; align-items: center; padding: 12px; border-radius: 16px; cursor: pointer; background: ${p.bg}; border: 0.5px solid ${p.bd}`)}>
                      <span style={sx('flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px')}>
                        <span style={sx('display: flex; justify-content: space-between; gap: 8px; align-items: baseline')}><span style={sx('font-size: 15px; font-weight: 500; color: #f4f3f8')}>{p.name}</span><span style={sx(meta + '; font-size: 12px; white-space: nowrap')}>{p.when}</span></span>
                        <span style={sx(`font-size: 13px; color: ${p.sevT}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`)}><span style={sx(hidden)}>{p.level}: </span>{p.short}</span>
                        {p.consult && <span style={sx('display: inline-flex; align-items: center; gap: 6px; font-size: 12px; color: #a3a2b5; margin-top: 2px')}><Icon name="calendar" size={13} />{p.consult === 'Now' ? 'Consult now' : p.consult}</span>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Right: the selected patient */}
          <main style={sx('min-width: 0; display: flex; flex-direction: column; gap: 24px')}>
            <div style={sx('display: flex; flex-wrap: wrap; gap: 16px 24px; align-items: flex-end; justify-content: space-between')}>
              <div style={sx('min-width: 0')}>
                <div style={sx('display: flex; gap: 12px; align-items: center; flex-wrap: wrap')}>
                  <h1 style={sx(h1)}>{pt.name}</h1>
                  <span style={sx(chip(pt.sevT, pt.chipBg))}>{pt.flagNow}</span>
                </div>
                <p style={sx('margin: 8px 0 0; display: flex; flex-wrap: wrap; gap: 8px 16px; align-items: center; font-size: 15px; color: #a3a2b5')}>
                  <span>{pt.age} · {pt.city} · {pt.lang}</span>
                  {pt.consult && <span style={sx('display: inline-flex; align-items: center; gap: 6px; color: #c9c7d6')}><Icon name="calendar" size={16} />Consult {pt.consult === 'Now' ? 'now' : pt.consult.replace(/^Today /, 'today, ')}</span>}
                </p>
              </div>
              <div style={sx('display: flex; flex-wrap: wrap; gap: 8px; align-items: center')}>
                <button onClick={v.callPhone} aria-pressed={v.onPhone} className="cl-cta" style={sx(btnWhite)}><Icon name="phone" size={18} />{v.phoneLabel}</button>
                <button onClick={v.callBuddy} aria-pressed={v.onBuddy} style={sx(btnGlass)}><Icon name="mobile" size={18} />{v.buddyLabel}</button>
                {this.More(v)}
              </div>
            </div>

            <div role="status" style={sx('display: contents')}>
              {v.calling && <p style={sx('margin: 0; padding: 14px 16px; border-radius: 16px; background: rgba(255,255,255,0.06); border: 0.5px solid rgba(255,255,255,0.12); color: #e4e3ee; font-size: 14px; line-height: 1.5')}>{v.onFamily ? `Calling ${v.famWho}.` : v.onEmergency ? `Calling ${v.emWho}, ${pt.first}'s emergency contact.` : v.onPhone ? `Calling ${pt.first}'s phone. If there's no answer, you can try through Baymax.` : `Baymax is announcing your call to ${pt.first}. A tap on Baymax's head answers it. If it drops, you'll be offered the phone.`}</p>}
            </div>

            <div role="tablist" aria-label="Patient views" className="cl-tabs" style={sx(`align-self: flex-start; max-width: 100%; box-sizing: border-box; overflow-x: auto; display: flex; gap: 2px; padding: 4px; border-radius: 999px; background: rgba(255,255,255,0.06); border: 0.5px solid rgba(255,255,255,0.12); ${glassFx}`)}>
              {v.tabs.map(t => (
                <button key={t.label} role="tab" aria-selected={t.on} onClick={t.pick} style={sx(`min-height: 40px; padding: 0 20px; border-radius: 999px; border: 0; cursor: pointer; flex: none; white-space: nowrap; font-size: 15px; font-weight: ${t.on ? 600 : 500}; color: ${t.on ? '#f4f3f8' : '#a3a2b5'}; background: ${t.on ? 'rgba(255,255,255,0.14)' : 'transparent'}; box-shadow: ${t.on ? 'inset 0 1px 0 rgba(255,255,255,0.12)' : 'none'}`)}>{t.label}</button>
              ))}
            </div>

            {v.isIns && this.Insights(v)}
            {v.isLog && this.Log(v)}
            {v.isPlan && this.Plan(v)}
            {v.isLabs && this.Labs(v)}
          </main>
        </div>
        {this.LabModal(v)}
      </div>
    );
  }
}
