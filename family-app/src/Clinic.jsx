// ACKO Clinic portal for doctors, in the family app's light style.
// Behaviour and sample patients live in clinicLogic.js.
// Layout idea: the insight comes first (what changed, what to do), then the numbers behind it,
// and secondary details (profile, consent, how the summary is made) sit behind "More" or a disclosure.
import React from 'react';
import ClinicLogic from './clinicLogic.js';
import { sx } from './sx.js';
import Icon from './icons/Icon.jsx';

const FONT = "'Euclid Circular B', system-ui, sans-serif";

// Surfaces (unslop: neutral ramp, hairline borders, card radius 12–16, no shadows)
const glassFx = 'backdrop-filter: blur(24px) saturate(120%); -webkit-backdrop-filter: blur(24px) saturate(120%)';
const card = `border-radius: 12px; padding: 24px; background: #ffffff; border: 1px solid #e8e8ea`;
const cardHead = 'display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 20px';
const tiles = 'display: grid; gap: 1px; background: rgba(37,34,37,0.08); border: 1px solid rgba(37,34,37,0.08); border-radius: 16px; overflow: hidden';
const tile = 'background: #ffffff; min-width: 0';
const rowLine = 'border-top: 1px solid rgba(37,34,37,0.06)';

// Type scale: a compact dashboard scale. Two weights (400, 500); hierarchy from size and colour.
const h1 = `margin: 0; font-family: ${FONT}; font-size: 26px; font-weight: 600; line-height: 1.25; color: #1d1d1f`;
const h2 = `margin: 0; font-family: ${FONT}; font-size: 20px; font-weight: 600; line-height: 1.3; color: #1d1d1f`;
const cardTitle = 'margin: 0; font-size: 16px; font-weight: 500; color: #1d1d1f';
const body = 'font-size: 15px; line-height: 1.5; color: #48484a';
const meta = 'font-size: 13px; line-height: 18px; color: #6b6b70';
const label = 'font-size: 14px; line-height: 20px; font-weight: 400; color: #6b6b70';
const num = 'font-variant-numeric: tabular-nums';
const LINK = '#0066cc';

// Buttons: 36px tall (a ::before pads the hit area to 44px), radius 10
const btnWhite = 'display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 20px; border-radius: 12px; border: 0; background: #1d1d1f; color: #ffffff; font-size: 16px; font-weight: 500; box-shadow: none; cursor: pointer; white-space: nowrap';
const btnGlass = 'display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 20px; border-radius: 12px; border: 1px solid rgba(37,34,37,0.12); background: #ffffff; color: #1d1d1f; font-size: 16px; font-weight: 500; cursor: pointer; white-space: nowrap';
const btnRound = 'width: 48px; height: 48px; flex: none; border-radius: 12px; border: 1px solid rgba(37,34,37,0.12); background: #ffffff; color: #1d1d1f; cursor: pointer; display: flex; align-items: center; justify-content: center';
const linkBtn = `display: inline-flex; align-items: center; gap: 4px; min-height: 32px; padding: 0; border: 0; background: none; color: ${LINK}; font-size: 14px; font-weight: 400; cursor: pointer`;
const chip = (fg, bg) => `display: inline-flex; align-items: center; gap: 6px; font-size: 13px; line-height: 18px; font-weight: 500; padding: 2px 8px; border-radius: 6px; color: ${fg}; background: ${bg}; white-space: nowrap`;
const dotTxt = fg => `display: inline-flex; align-items: center; gap: 6px; font-size: 13px; line-height: 18px; color: ${fg}; white-space: nowrap`;

const segTrack = 'display: flex; gap: 2px; padding: 2px; border-radius: 10px; background: rgba(37,34,37,0.05)';
const seg = on => `min-height: 28px; padding: 0 10px; border-radius: 8px; border: 0; cursor: pointer; font-size: 13px; font-weight: 500; color: ${on ? '#1d1d1f' : '#6b6b70'}; background: ${on ? '#ffffff' : 'transparent'}; box-shadow: ${on ? '0 0 0 1px rgba(37,34,37,0.08)' : 'none'}; white-space: nowrap`;
const field = 'min-height: 40px; border-radius: 10px; border: 1px solid rgba(37,34,37,0.14); background: #ffffff; padding: 0 12px; font-size: 15px; color: #1d1d1f';
const fieldLabel = 'display: flex; flex-direction: column; gap: 6px; font-size: 14px; color: #48484a';
// Avatar colours: one per patient, kept stable by id. Avoids red/amber so they never look like a status.
const AVATAR = [['#dbeafe', '#1e40af'], ['#ccfbf1', '#115e59'], ['#ede9fe', '#5b21b6'], ['#ecfccb', '#3f6212'], ['#fce7f3', '#9d174d'], ['#e0f2fe', '#075985']];
const AVATAR_OF = { fat: 4, kam: 2, ram: 0, jos: 1, lak: 3 };
const avatarTone = id => AVATAR[AVATAR_OF[id] ?? [...id].reduce((a, ch) => a + ch.charCodeAt(0), 0) % AVATAR.length];
const hidden = 'position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap';

// Charts, drawn for the dark cards
const W = 460, H = 180, WD = W, HD = H, PL = 34, PR = 12, PT = 16, PB = 26;
const AX = '#737378', CARD_BG = '#ffffff';
// Calm chart palette: one soft lavender line, grey for a second series, muted amber only where a value crosses a limit
const LINE = '#3b5b8c', LINE2 = '#9a9aa0', WARN = '#b45309', WARN_DOT = '#d97706';

function LineChart({ c, days, color = LINE, w: W0, h: H0 }) {
  const W = W0 || WD, H = H0 || HD;
  const n = c.vals.length, x = i => PL + i * (W - PL - PR) / (n - 1), y = v => PT + (c.hi - v) / (c.hi - c.lo) * (H - PT - PB);
  const pts = c.vals.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={c.aria} style={{ display: 'block' }}>
      <rect x={PL} y={y(c.band[1])} width={W - PL - PR} height={y(c.band[0]) - y(c.band[1])} rx="4" fill="rgba(37,34,37,0.035)" />
      <line x1={PL} x2={W - PR} y1={y(c.limit)} y2={y(c.limit)} stroke={WARN} strokeOpacity="0.4" strokeDasharray="4 4" strokeWidth="1" />
      <text x={PL - 6} y={y(c.limit) + 3} textAnchor="end" fontSize="10.5" fill={WARN}>{c.fmt(c.limit)}</text>
      <text x={PL - 6} y={y((c.band[0] + c.band[1]) / 2) + 3} textAnchor="end" fontSize="10.5" fill={AX}>{c.fmt((c.band[0] + c.band[1]) / 2)}</text>
      <polyline points={pts} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
      {c.vals.map((v, i) => <circle key={i} cx={x(i)} cy={y(v)} r={i === n - 1 ? 4.5 : n > 14 ? 1.8 : 3} fill={c.warn(v) ? WARN_DOT : color} stroke={CARD_BG} strokeWidth="1.5" />)}
      <text x={x(n - 1) - 6} y={y(c.vals[n - 1]) - 9} textAnchor="end" fontSize="12.5" fontWeight="600" fill="#1d1d1f">{c.fmt(c.vals[n - 1])}</text>
      {days.map((d, i) => d && <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="10.5" fill={AX}>{d}</text>)}
    </svg>
  );
}

function BPChart({ c, days }) {
  const n = c.sys.length, x = i => PL + i * (W - PL - PR) / (n - 1), y = v => PT + (c.hi - v) / (c.hi - c.lo) * (H - PT - PB);
  const line = a => a.map((v, i) => `${x(i)},${y(v)}`).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={c.aria} style={{ display: 'block' }}>
      <line x1={PL} x2={W - PR} y1={y(140)} y2={y(140)} stroke={WARN} strokeOpacity="0.4" strokeDasharray="4 4" strokeWidth="1" />
      <text x={PL - 6} y={y(140) + 3} textAnchor="end" fontSize="10.5" fill={WARN}>140</text>
      <line x1={PL} x2={W - PR} y1={y(90)} y2={y(90)} stroke="rgba(37,34,37,0.084)" strokeDasharray="2 4" />
      <text x={PL - 6} y={y(90) + 3} textAnchor="end" fontSize="10.5" fill={AX}>90</text>
      {c.sys.map((v, i) => <line key={i} x1={x(i)} x2={x(i)} y1={y(v)} y2={y(c.dia[i])} stroke="rgba(37,34,37,0.042)" strokeWidth={n > 14 ? 3 : 6} strokeLinecap="round" />)}
      <polyline points={line(c.sys)} fill="none" stroke={LINE} strokeWidth="2" strokeLinejoin="round" />
      <polyline points={line(c.dia)} fill="none" stroke={LINE2} strokeWidth="2" strokeLinejoin="round" />
      {c.sys.map((v, i) => <circle key={'s' + i} cx={x(i)} cy={y(v)} r={n > 14 ? 1.8 : 3} fill={v >= 140 ? WARN_DOT : LINE} stroke={CARD_BG} strokeWidth="1.5" />)}
      {c.dia.map((v, i) => <circle key={'d' + i} cx={x(i)} cy={y(v)} r={n > 14 ? 1.8 : 3} fill={v >= 90 ? WARN_DOT : LINE2} stroke={CARD_BG} strokeWidth="1.5" />)}
      {days.map((d, i) => d && <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fontSize="10.5" fill={AX}>{d}</text>)}
    </svg>
  );
}

function SleepChart({ c, days }) {
  const n = c.vals.length, bw = (W - PL - PR) / n, y = v => PT + (9 - v) / 9 * (H - PT - PB);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={c.aria} style={{ display: 'block' }}>
      {c.vals.map((v, i) => <rect key={i} x={PL + i * bw + bw * 0.22} y={y(v)} width={bw * 0.56} height={y(0) - y(v)} rx={Math.min(6, bw * 0.2)} fill={c.warn(v) ? WARN_DOT : LINE} fillOpacity={c.warn(v) ? 0.7 : 0.45} />)}
      <line x1={PL} x2={W - PR} y1={y(c.base)} y2={y(c.base)} stroke="#6b6b70" strokeOpacity="0.5" strokeDasharray="4 4" strokeWidth="1" />
      <text x={W - PR} y={y(c.base) - 5} textAnchor="end" fontSize="10.5" fill="#6b6b70">usual {c.base}h</text>
      <text x={PL - 6} y={y(6) + 3} textAnchor="end" fontSize="10.5" fill={WARN}>6h</text>
      {days.map((d, i) => d && <text key={i} x={PL + i * bw + bw / 2} y={H - 6} textAnchor="middle" fontSize="10.5" fill={AX}>{d}</text>)}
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
      <section aria-labelledby="h-sum" style={sx(`${card}; background: #ffffff`)}>
        <div style={sx('display: flex; justify-content: space-between; align-items: center; gap: 12px')}>
          <h3 id="h-sum" style={sx(`${label}; margin: 0`)}>Baymax's summary · last 7 days</h3>
          <button onClick={v.toggleAbout} aria-expanded={v.about} aria-label="How this summary is made" style={sx(btnRound + '; width: 28px; height: 28px; border: 0; color: #6b6b70')}><Icon name="info" size={16} /></button>
        </div>
        {v.about && <p style={sx(`${meta}; margin: 8px 0 0; line-height: 1.5`)}>Drafted from Baymax's log by rules and AI. Confirm with the patient before acting. No recordings are stored or shared.</p>}
        <p style={sx(`margin: 8px 0 0; font-family: ${FONT}; font-size: 20px; font-weight: 500; line-height: 1.4; color: #1d1d1f; max-width: 64ch`)}>{pt.headline}</p>

        <div style={sx('display: grid; margin-top: 16px')}>
          <div style={sx('display: flex; gap: 12px; align-items: flex-start; padding: 12px 0; border-top: 1px solid rgba(37,34,37,0.06)')}>
            <span aria-hidden="true" style={sx('flex: none; width: 28px; height: 28px; border-radius: 8px; background: rgba(217,119,6,0.144); color: #b45309; display: flex; align-items: center; justify-content: center')}><Icon name="alert" size={18} /></span>
            <div><p style={sx(`${label}; margin: 0; color: #b45309`)}>Next step</p><p style={sx('margin: 4px 0 0; font-size: 15px; line-height: 1.5; color: #1d1d1f')}>{pt.next}</p></div>
          </div>
          {pt.pattern && (
            <div style={sx('display: flex; gap: 12px; align-items: flex-start; padding: 12px 0; border-top: 1px solid rgba(37,34,37,0.06)')}>
              <span aria-hidden="true" style={sx('flex: none; width: 28px; height: 28px; border-radius: 8px; background: rgba(37,34,37,0.072); color: #1d1d1f; display: flex; align-items: center; justify-content: center')}><Icon name="insights" size={18} /></span>
              <div><p style={sx(`${label}; margin: 0; color: #1d1d1f`)}>Pattern I noticed</p><p style={sx('margin: 4px 0 0; font-size: 15px; font-weight: 500; color: #1d1d1f')}>{pt.pattern[0]}</p><p style={sx(`${meta}; margin: 4px 0 0; font-size: 15px; line-height: 1.5`)}>{pt.pattern[1]}</p></div>
            </div>
          )}
        </div>

        <button onClick={v.toggleEv} aria-expanded={v.ev} aria-controls="evidence" style={sx(linkBtn + '; margin-top: 0')}>
          {v.ev ? 'Hide evidence' : `Show evidence · ${pt.evidence.length}`}
          <Icon name="chevronDown" size={14} style={{ transform: v.ev ? 'rotate(180deg)' : 'none', transition: 'transform .2s' }} />
        </button>
        {v.ev && (
          <ol id="evidence" style={sx('list-style: none; padding: 0; margin: 4px 0 0')}>
            {pt.evidence.map((e, i) => (
              <li key={i} style={sx(`display: grid; grid-template-columns: 112px 84px 1fr; gap: 12px; align-items: baseline; padding: 12px 0; ${i ? rowLine : ''}`)}>
                <span style={sx(meta)}>{e.w}</span>
                <span style={sx(chip(e.fg, e.bg) + '; justify-content: center; font-size: 13px; padding: 2px 8px')}>{e.t}</span>
                <span style={sx('font-size: 15px; line-height: 1.5; color: #3a3a3c')}>{e.x}</span>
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
      <div>
        {this.Card({ id: 'h-red', style: 'height: 100%; box-sizing: border-box', title: 'Red flags', right: <span style={sx(meta)}>Asked every check-in</span>, children: <>
          {flags.length === 0 && <p style={sx(`${body}; margin: 0`)}>Nothing raised this week.</p>}
          <ul style={sx('list-style: none; padding: 0; margin: 0')}>
            {flags.map((r, i) => (
              <li key={r.k} style={sx(`display: flex; justify-content: space-between; gap: 12px; align-items: center; padding: 10px 0; ${i ? rowLine : ''}`)}>
                <span style={sx('min-width: 0')}><span style={sx('display: block; font-size: 15px; color: #1d1d1f')}>{r.k}</span>{r.note && r.tone !== 'ok' && <span style={sx(`display: block; ${meta}; margin-top: 2px`)}>{r.note}</span>}</span>
                <span style={sx(chip(r.fg, r.bg))}>{r.v}</span>
              </li>
            ))}
          </ul>
          {v.redClear.length > 0 && <button onClick={v.toggleFlags} aria-expanded={v.flagsAll} style={sx(linkBtn + '; margin-top: 4px')}>{v.flagsAll ? 'Show only raised' : `${v.redClear.length} others clear`}<Icon name="chevronDown" size={14} style={{ transform: v.flagsAll ? 'rotate(180deg)' : 'none' }} /></button>}
          <div style={sx(cardHead + '; margin-top: 24px')}><h3 id="h-ask" style={sx(cardTitle)}>Ask in the consult</h3></div>
          <ol style={sx('margin: 0; padding-left: 20px; display: flex; flex-direction: column; gap: 10px; font-size: 15px; line-height: 1.5; color: #3a3a3c')}>
            {qs.map(q => <li key={q}>{q}</li>)}
          </ol>
          {pt.questions.length > 2 && <button onClick={v.toggleQ} aria-expanded={v.qAll} style={sx(linkBtn + '; margin-top: 4px')}>{v.qAll ? 'Show fewer' : `${pt.questions.length - 2} more`}<Icon name="chevronDown" size={14} style={{ transform: v.qAll ? 'rotate(180deg)' : 'none' }} /></button>}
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
          <p style={sx(`margin: 12px 0 0; font-family: ${FONT}; font-size: 20px; font-weight: 500; line-height: 1.4; color: #1d1d1f`)}>{pt.headline}</p>
          <ul style={sx('list-style: none; padding: 0; margin: 20px 0 0')}>
            {pt.evidence.map((e, i) => <li key={i} style={sx(`display: flex; gap: 16px; padding: 12px 0; font-size: 15px; color: #3a3a3c; ${i ? rowLine : ''}`)}><span style={sx(meta + '; width: 96px; flex: none')}>{e.w}</span><span>{e.x}</span></li>)}
          </ul>
          <p style={sx('margin: 16px 0 0; padding: 16px; border-radius: 16px; background: rgba(37,34,37,0.042); font-size: 15px; color: #1d1d1f')}><span style={sx(`${label}; display: block; margin-bottom: 4px`)}>Next step</span>{pt.next}</p>
        </section>
        <section style={sx(card + '; display: flex; gap: 16px; align-items: center')}>
          <span aria-hidden="true" style={sx('flex: none; width: 40px; height: 40px; border-radius: 20px; background: rgba(37,34,37,0.056); color: #48484a; display: flex; align-items: center; justify-content: center')}><Icon name="info" size={20} /></span>
          <div><h3 style={sx(cardTitle)}>{pt.first} shares emergencies only</h3><p style={sx(`${meta}; font-size: 15px; margin: 4px 0 0; line-height: 1.5`)}>Trends, readings and medicines stay private. Only {pt.first} can change this, by telling Baymax.</p></div>
        </section>
      </div>
    );
    const secHead = (id, title, right) => (
      <div style={sx('display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap; min-height: 36px')}>
        <h2 id={id} style={sx(h2)}>{title}</h2>{right}
      </div>
    );
    return (
      <div style={sx('display: flex; flex-direction: column; gap: 56px')}>
        {/* 1. Today's readings, each against her own usual */}
        <section aria-labelledby="h-normal" style={sx('display: flex; flex-direction: column; gap: 20px')}>
          {secHead('h-normal', "Today's readings", <span style={sx(meta + '; font-size: 14px')}>Compared with {pt.first}'s usual</span>)}
          <div className="cl-metrics" style={sx('display: grid; gap: 16px')}>
            {v.metrics.map(m => (
              <div key={m.k} style={sx(card + '; display: flex; flex-direction: column; gap: 12px')}>
                <div style={sx('display: flex; justify-content: space-between; align-items: center; gap: 8px')}>
                  <span style={sx(label)}>{m.k}</span>
                  <span style={sx(chip(m.fg, m.bg))}>{m.st}</span>
                </div>
                <span style={sx(`font-family: ${FONT}; font-size: 28px; font-weight: 600; line-height: 1.15; ${num}; color: #1d1d1f; white-space: nowrap`)}>{m.now}</span>
                {m.d && <span style={sx(meta + '; ' + num)}>{m.d}</span>}
              </div>
            ))}
          </div>
        </section>

        {/* 2. What Baymax noticed, and what to cover in the consult */}
        <section aria-labelledby="h-notice" style={sx('display: flex; flex-direction: column; gap: 20px')}>
          {secHead('h-notice', 'What Baymax noticed')}
          <div className="cl-two" style={sx('display: grid; gap: 16px')}>
            {this.Summary(v)}
            {this.Consult(v)}
          </div>
        </section>

        {/* 3. Trends */}
        <section aria-labelledby="h-trends" style={sx('display: flex; flex-direction: column; gap: 20px')}>
          <div style={sx('display: flex; justify-content: space-between; align-items: center; gap: 12px; flex-wrap: wrap')}>
            <h2 id="h-trends" style={sx(h2)}>Trends</h2>
            <div role="group" aria-label="Date range" style={sx(segTrack)}>
              {v.ranges.map(r => <button key={r.n} onClick={r.pick} aria-pressed={r.on} style={sx(seg(r.on))}>{r.label}</button>)}
            </div>
          </div>
          <div className="cl-charts" style={sx('display: grid; gap: 16px')}>
            {this.Card({ id: 'h-c-temp', title: 'Temperature', right: <span style={sx(`font-size: 13px; font-weight: 500; ${num}; color: ${v.take.temp.fg}`)}>{v.take.temp.t}</span>, children: <>
              <LineChart c={v.charts.temp} days={v.days} />
              <p aria-hidden="true" style={sx(meta + '; margin: 16px 0 0; text-align: center')}>Shaded: usual range · Dashed: 37.5°C</p>
            </> })}
            {this.Card({ id: 'h-c-bp', title: 'Blood pressure', right: <span style={sx(`font-size: 13px; font-weight: 500; ${num}; color: ${v.take.bp.fg}`)}>{v.take.bp.t}</span>, children: <>
              <BPChart c={v.charts.bp} days={v.days} />
              <p aria-hidden="true" style={sx(meta + '; margin: 16px 0 0; text-align: center')}><span style={sx(`color: ${LINE}`)}>— Systolic</span> · <span style={sx(`color: ${LINE2}`)}>— Diastolic</span> · Dashed: 140</p>
            </> })}
            {this.Card({ id: 'h-c-sleep', title: 'Sleep', right: <span style={sx(`font-size: 13px; font-weight: 500; ${num}; color: ${v.take.sleep.fg}`)}>{v.take.sleep.t}</span>, children: <>
              <SleepChart c={v.charts.sleep} days={v.days} />
              <p aria-hidden="true" style={sx(meta + '; margin: 16px 0 0; text-align: center')}>Amber: under 6 h · Dashed: usual</p>
            </> })}
            {this.Card({ id: 'h-c-voice', title: 'Voice energy', right: <span style={sx(`font-size: 13px; font-weight: 500; ${num}; color: ${v.take.voice.fg}`)}>{v.take.voice.t}</span>, children: <>
              <LineChart c={v.charts.voice} days={v.days} />
              <p aria-hidden="true" style={sx(meta + '; margin: 16px 0 0; text-align: center')}>Baymax's read, 0–10 · Dashed: 5</p>
            </> })}
          </div>
        </section>

        {/* 4. Medicines and progress */}
        <section aria-labelledby="h-prog" style={sx('display: flex; flex-direction: column; gap: 20px')}>
          {secHead('h-prog', 'Medicines and progress')}
          <div className="cl-two" style={sx('display: grid; gap: 16px')}>
            {this.Card({ id: 'h-adh', title: 'Medicines this week', right: <span style={sx(`font-size: 15px; font-weight: 500; color: ${v.ad.pct < 90 ? WARN : '#48484a'}`)}>{v.ad.tk} of {v.ad.n} taken</span>, children: <>
              <div style={sx('overflow-x: auto; margin: -6px')}><table style={sx('width: 100%; border-collapse: separate; border-spacing: 6px; font-size: 15px')}>
                <caption style={sx(hidden)}>Doses for {pt.name} this week</caption>
                <thead><tr><th scope="col" style={sx('text-align: left; font-weight: 400; color: #6b6b70; font-size: 14px')}><span style={sx(hidden)}>Medicine</span></th>{D.map(d => <th key={d} scope="col" style={sx('font-weight: 400; color: #6b6b70; font-size: 14px')}>{d.slice(0, 1)}<span style={sx(hidden)}>{d.slice(1)}</span></th>)}</tr></thead>
                <tbody>
                  {v.grid.map(r => (
                    <tr key={r.name + r.time}>
                      <th scope="row" style={sx('text-align: left; font-weight: 400; color: #1d1d1f; padding-right: 8px; min-width: 96px')}>{r.name}<span style={sx('display: block; font-size: 14px; color: #6b6b70')}>{r.time}</span></th>
                      {r.cells.map(c => <td key={c.d} style={sx(`height: 36px; min-width: 26px; text-align: center; border-radius: 10px; background: ${c.bg}; color: ${c.fg}; font-weight: 600; ${c.w === 'due' ? 'border: 1px dashed rgba(37,34,37,0.175)' : ''}`)}><span aria-hidden="true">{c.t}</span><span style={sx(hidden)}>{c.w}</span></td>)}
                    </tr>
                  ))}
                </tbody>
              </table></div>
              <p aria-hidden="true" style={sx(meta + '; margin: 16px 0 0; padding-top: 16px; border-top: 1px solid rgba(37,34,37,0.056); display: flex; gap: 16px; flex-wrap: wrap; font-size: 13px')}><span>✓ Taken</span><span>L Late</span><span>✕ Missed</span><span>· Due</span></p>
            </> })}
            {this.Card({ id: 'h-since', title: 'Since last consult', right: <span style={sx(meta)}>{pt.lastConsult.split(',')[0]}</span>, children: (
              <dl style={sx('margin: 0')}>
                {v.since.map((r, i) => (
                  <div key={r.k} style={sx(`display: flex; justify-content: space-between; gap: 12px; align-items: baseline; padding: 12px 0; ${i ? rowLine : ''}`)}>
                    <dt style={sx('font-size: 15px; color: #48484a')}>{r.k}</dt>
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
    const th = 'padding: 12px; font-weight: 400; font-size: 14px; color: #6b6b70';
    return (
      <div style={sx('display: flex; flex-direction: column; gap: 24px')}>
      <div role="group" aria-label="Choose a day" className="cl-days" style={sx('display: grid; grid-template-columns: repeat(8, minmax(0, 1fr)); gap: 6px; max-width: 640px')}>
        {v.dayTabs.map(d => (
          <button key={d.v} onClick={d.pick} aria-pressed={d.on} aria-label={d.aria} style={sx(`min-width: 44px; min-height: 52px; padding: 0; border-radius: 10px; border: 1px solid ${d.on ? 'rgba(37,34,37,0.248)' : 'rgba(37,34,37,0.084)'}; background: ${d.on ? 'rgba(37,34,37,0.09)' : 'rgba(37,34,37,0.028)'}; color: #1d1d1f; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px`)}>
            {d.num ? <>
              <span style={sx('font-size: 13px; color: #737378')}>{d.dow}</span>
              <span style={sx(`font-family: ${FONT}; font-size: 16px; font-weight: 500`)}>{d.num}</span>
              <span aria-hidden="true" style={sx(`width: 6px; height: 6px; border-radius: 3px; background: ${d.n ? '#737378' : 'transparent'}`)} />
            </> : <span style={sx(`font-family: ${FONT}; font-size: 15px; font-weight: 500`)}>{d.dow}</span>}
          </button>
        ))}
      </div>
      <div style={sx('display: flex; gap: 8px; align-items: center; flex-wrap: wrap')}>
        <div role="group" aria-label="Filter by type" style={sx('display: flex; gap: 8px; flex-wrap: wrap')}>
          {v.typeChips.map(c => (
            <button key={c.t} onClick={c.pick} aria-pressed={c.on} style={sx(`flex: none; white-space: nowrap; min-height: 32px; padding: 0 12px; border-radius: 8px; border: 1px solid ${c.on ? 'rgba(37,34,37,0.248)' : 'rgba(37,34,37,0.084)'}; background: ${c.on ? 'rgba(37,34,37,0.09)' : 'rgba(37,34,37,0.028)'}; color: ${c.on ? '#1d1d1f' : '#6b6b70'}; font-size: 14px; font-weight: 500; cursor: pointer; display: inline-flex; align-items: center; gap: 8px`)}>{c.dot && <span aria-hidden="true" style={sx(`width: 8px; height: 8px; border-radius: 4px; background: ${c.dot}`)} />}{c.label}</button>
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
                <td style={sx('padding: 14px 12px 14px 24px; white-space: nowrap; color: #6b6b70; font-size: 15px')}>{r.w}</td>
                <td style={sx('padding: 14px 12px')}><span style={sx(chip(r.fg, r.bg) + '; font-size: 13px; padding: 3px 9px')}>{r.t}</span></td>
                <td style={sx('padding: 14px 12px; color: #1d1d1f; line-height: 1.45')}>{r.x}</td>
                <td style={sx('padding: 14px 24px 14px 12px; color: #6b6b70; white-space: nowrap; font-size: 15px')}>{r.s}</td>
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
      <div className="cl-two" style={sx('display: grid; gap: 20px')}>
        <form onSubmit={e => { e.preventDefault(); v.send(); }} aria-labelledby="h-plan" style={sx(card + '; display: flex; flex-direction: column; gap: 16px')}>
          <div style={sx(cardHead + '; margin-bottom: 4px')}><h3 id="h-plan" style={sx(cardTitle)}>New care plan for {pt.first}</h3></div>
          <div className="cl-rx" style={sx('display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px')}>
            <label style={sx(fieldLabel)}>Medicine<input value={v.rxName} onChange={v.setRx} style={sx(field)} /></label>
            <label style={sx(fieldLabel)}>Dose<input value={v.rxDose} onChange={v.setDose} style={sx(field)} /></label>
            <label style={sx(fieldLabel)}>Times<input value={v.rxTimes} onChange={v.setTimes} style={sx(field)} /></label>
          </div>
          <label style={sx(fieldLabel)}>Baymax asks about, twice a day
            <textarea value={v.watch} onChange={v.setWatch} rows={3} style={sx('border-radius: 10px; border: 1px solid rgba(37,34,37,0.14); background: rgba(37,34,37,0.042); padding: 12px 14px; font-size: 15px; color: #1d1d1f; resize: vertical; line-height: 1.5')} />
          </label>
          <label style={sx(fieldLabel + '; max-width: 260px')}>Follow-up call<input value={v.follow} onChange={v.setFollow} style={sx(field)} /></label>
          <div style={sx('display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-top: 8px')}>
            <button type="submit" className="cl-cta" style={sx(btnWhite)}>Send to Baymax and family</button>
            <span style={sx(meta)}>Baymax adds the reminders. The family app shows the plan.</span>
          </div>
          <div role="status" style={sx('display: contents')}>
            {v.sent && <p style={sx('margin: 0; padding: 14px 16px; border-radius: 16px; background: rgba(37,34,37,0.042); border: 0.5px solid rgba(37,34,37,0.084); color: #3a3a3c; font-size: 15px; line-height: 1.5')}>Sent. Baymax will remind {pt.first} about {v.rxName} at {v.rxTimes} and ask about your watch-list each morning and evening.</p>}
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
                      <span style={sx('display: block; font-size: 15px; color: #1d1d1f')}>{r.name}</span>
                      <span style={sx(`display: block; ${meta}; margin-top: 2px`)}>{r.time}</span>
                    </span>
                    <button onClick={r.edit} aria-label={`Edit ${r.name}, ${r.time}`} style={sx(btnRound + '; box-shadow: none; background: transparent; border-color: transparent')}><Icon name="edit" size={18} /></button>
                    <button onClick={r.ask} aria-label={`Delete ${r.name}, ${r.time}`} style={sx(btnRound + '; box-shadow: none; background: transparent; border-color: transparent; color: #b91c1c')}><Icon name="trash" size={18} /></button>
                  </div>
                )}
                {r.asking && (
                  <div role="alertdialog" aria-label={`Remove ${r.name}?`} style={sx('margin-top: 12px; padding: 16px; border-radius: 16px; background: rgba(220,38,38,0.06); border: 0.5px solid rgba(220,38,38,0.18)')}>
                    <p style={sx('margin: 0; font-size: 15px; color: #1d1d1f')}>Remove {r.name} at {r.time}?</p>
                    <p style={sx(`${meta}; margin: 4px 0 12px; font-size: 15px`)}>Baymax stops this reminder straight away.</p>
                    <div style={sx('display: flex; gap: 8px')}>
                      <button autoFocus onClick={r.keep} style={sx(btnGlass)}>Keep</button>
                      <button onClick={r.remove} style={sx(btnGlass + '; color: #b91c1c; border-color: rgba(220,38,38,0.262)')}><Icon name="trash" size={16} />Remove</button>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <div role="status" style={sx('display: contents')}>
            {v.planMsg && <p style={sx('margin: 12px 0 0; padding: 12px 14px; border-radius: 14px; background: rgba(37,34,37,0.042); border: 0.5px solid rgba(37,34,37,0.084); color: #3a3a3c; font-size: 15px; line-height: 1.5')}>{v.planMsg}</p>}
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
                <button onClick={r.open} aria-haspopup="dialog" className="cl-lab" style={sx('width: 100%; min-height: 72px; display: flex; align-items: center; gap: 16px; padding: 14px 24px; border: 0; background: none; cursor: pointer; text-align: left; color: #1d1d1f')}>
                  <span aria-hidden="true" style={sx('width: 40px; height: 40px; flex: none; border-radius: 12px; background: rgba(37,34,37,0.056); border: 0.5px solid rgba(37,34,37,0.084); display: flex; align-items: center; justify-content: center; color: #48484a')}><Icon name="report" size={20} /></span>
                  <span style={sx('flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px')}>
                    <span style={sx('font-size: 15px; font-weight: 500')}>{r.name}</span>
                    <span style={sx(meta)}>{r.date} · {r.lab}</span>
                    <span className="cl-lab-m" style={sx(chip(r.tone[0], r.tone[1]) + '; display: none; align-self: flex-start; margin-top: 4px')}>{r.status}</span>
                  </span>
                  <span className="cl-lab-d" style={sx(chip(r.tone[0], r.tone[1]) + '; flex: none')}>{r.status}</span>
                  <Icon name="chevronRight" size={18} color="#737378" />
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
    const th = 'padding: 10px 12px; font-weight: 400; font-size: 14px; color: #6b6b70; text-align: left';
    return (
      <div onMouseDown={e => { if (e.target === e.currentTarget) v.closeLab(); }} style={sx('position: fixed; inset: 0; z-index: 50; background: rgba(37,34,37,0.32); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); display: flex; align-items: center; justify-content: center; padding: 16px')}>
        <div ref={v.setLabBox} role="dialog" aria-modal="true" aria-labelledby="lab-title" aria-describedby="lab-meta" style={sx(`width: min(680px, 100%); max-height: calc(100vh - 32px); display: flex; flex-direction: column; border-radius: 28px; background: #ffffff; border: 1px solid rgba(37,34,37,0.08); box-shadow: 0 24px 64px rgba(37,34,37,0.1); ${glassFx}; color: #1d1d1f; font-family: ${FONT}`)}>
          <div style={sx('display: flex; gap: 16px; align-items: flex-start; padding: 24px 24px 20px; border-bottom: 1px solid rgba(37,34,37,0.056)')}>
            <div style={sx('flex: 1; min-width: 0')}>
              <h2 id="lab-title" style={sx(h2 + '; font-size: 20px')}>{r.name}</h2>
              <p id="lab-meta" style={sx(meta + '; margin: 6px 0 0; font-size: 15px; line-height: 1.5')}>{r.date} · {r.lab}<br />Ordered by {r.by}</p>
            </div>
            <button ref={v.setLabClose} onClick={v.closeLab} aria-label="Close report" style={sx(btnRound)}><Icon name="close" size={20} /></button>
          </div>
          <div style={sx('overflow-y: auto; padding: 20px 24px 24px; display: flex; flex-direction: column; gap: 20px')}>
            <div style={sx('display: flex; gap: 8px; flex-wrap: wrap; align-items: center')}>
              <span style={sx(chip(r.tone[0], r.tone[1]))}>{r.status}</span>
              {r.prevDate && <span style={sx(meta)}>Compared with {r.prevDate}</span>}
            </div>
            <div style={sx('overflow-x: auto; border-radius: 16px; border: 0.5px solid rgba(37,34,37,0.07); background: rgba(37,34,37,0.021)')}>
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
                      <th scope="row" style={sx('padding: 14px 12px 14px 16px; text-align: left; font-weight: 500; color: #1d1d1f')}>{x.test}
                        <span className="cl-lr-m" style={sx(meta + '; display: none; font-weight: 400; margin-top: 4px')}>Normal: {x.range}{r.prevDate ? ` · Last: ${x.last || '—'}` : ''}</span></th>
                      <td style={sx('padding: 14px 12px; white-space: nowrap')}>
                        <span style={sx(`font-weight: 600; color: ${x.flag === 'ok' ? '#1d1d1f' : '#b45309'}`)}>{x.val}</span>
                        {x.unit && <span style={sx(meta + '; margin-left: 4px')}>{x.unit}</span>}
                        {x.flagText && <span style={sx(chip('#b45309', 'rgba(217,119,6,0.09)') + '; font-size: 13px; padding: 2px 8px; margin-left: 8px')}>{x.flagText}</span>}
                      </td>
                      <td className="cl-lr-c" style={sx('padding: 14px 12px; color: #6b6b70; font-size: 15px; white-space: nowrap')}>{x.range}</td>
                      {r.prevDate && <td className="cl-lr-c" style={sx('padding: 14px 16px 14px 12px; color: #6b6b70; font-size: 15px; white-space: nowrap')}>{x.last || '—'}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {r.note && <div style={sx('padding: 14px 16px; border-radius: 16px; background: rgba(37,34,37,0.035); border: 0.5px solid rgba(37,34,37,0.07)')}>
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
    const facts = [['Conditions', pt.cond], ['Medicines', pt.meds], ['Language', pt.lang], ['Last consult', pt.lastConsult]];
    const people = [
      { who: pt.family, role: 'Family', on: v.onFamily, call: v.callFamily, name: v.famName },
      ...(pt.emergency ? [{ who: pt.emergency, role: 'Emergency contact', on: v.onEmergency, call: v.callEmergency, name: v.emName }] : [])
    ];
    const sub = 'margin: 0 0 12px; font-size: 13px; font-weight: 500; color: #6b6b70';
    return (
      <div ref={v.setMoreRef} style={sx('position: relative')}>
        <button ref={v.setMoreBtn} onClick={v.toggleMore} aria-expanded={v.more} aria-controls="pt-more" aria-label={`More about ${pt.first}`} style={sx(btnRound)}><Icon name="more" size={18} /></button>
        {v.more && (
          <div id="pt-more" role="region" aria-label={`About ${pt.first}`} style={sx('position: absolute; right: 0; top: 56px; z-index: 20; width: min(400px, 88vw); box-sizing: border-box; border-radius: 14px; padding: 20px; background: #ffffff; border: 1px solid #e8e8ea; box-shadow: 0 16px 48px rgba(37,34,37,0.12); display: flex; flex-direction: column; gap: 20px')}>
            {/* Health details: a compact two-column grid */}
            <dl style={sx('margin: 0; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px 20px')}>
              {facts.map(([k, val]) => (
                <div key={k} style={sx('min-width: 0')}>
                  <dt style={sx(meta)}>{k}</dt>
                  <dd style={sx('margin: 2px 0 0; font-size: 14px; line-height: 1.4; color: #1d1d1f')}>{val}</dd>
                </div>
              ))}
            </dl>

            {/* People to call */}
            <div style={sx('padding-top: 16px; border-top: 1px solid #eeeef0')}>
              <h3 style={sx(sub)}>Contacts</h3>
              <ul style={sx('list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px')}>
                {people.map(c => (
                  <li key={c.role} style={sx('display: flex; align-items: center; gap: 12px')}>
                    <span style={sx('flex: 1; min-width: 0; display: flex; flex-direction: column')}><span style={sx('font-size: 14px; color: #1d1d1f')}>{c.who}</span><span style={sx(meta)}>{c.role}</span></span>
                    <button onClick={c.call} aria-pressed={c.on} aria-label={c.on ? `End call with ${c.name}` : `Call ${c.name}`} style={sx(`flex: none; display: inline-flex; align-items: center; gap: 6px; min-height: 32px; padding: 0 12px; border-radius: 8px; border: 1px solid #e8e8ea; background: ${c.on ? '#1d1d1f' : '#ffffff'}; color: ${c.on ? '#ffffff' : '#1d1d1f'}; font-size: 13px; font-weight: 500; cursor: pointer`)}><Icon name="phone" size={14} />{c.on ? 'End' : 'Call'}</button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Consent, then the one action */}
            <div style={sx('padding-top: 16px; border-top: 1px solid #eeeef0; display: flex; flex-direction: column; gap: 12px')}>
              <p style={sx(meta + '; margin: 0; line-height: 1.5')}><span style={sx('color: #48484a; font-weight: 500')}>Shares with you: </span>{pt.consent[0].toUpperCase() + pt.consent.slice(1)}. Never recordings.</p>
              <button onClick={v.dismiss} style={sx('align-self: flex-start; display: inline-flex; align-items: center; min-height: 32px; padding: 0 12px; border-radius: 8px; border: 1px solid #e8e8ea; background: #ffffff; color: #1d1d1f; font-size: 13px; font-weight: 500; cursor: pointer')}>{v.dismissLabel}</button>
            </div>
          </div>
        )}
      </div>
    );
  }

  render() {
    const v = this.renderVals(), { pt } = v;
    const initials = n => n.split(' ').map(w => w[0]).join('').replace('.', '');
    const groups = [['Urgent', 'needs a call', 'need a call'], ['Watch', 'to watch', 'to watch'], ['Info', 'routine', 'routine']];
    return (
      <div className="cl-root" style={sx(`min-height: 100vh; font-family: ${FONT}; font-size: 15px; color: #1d1d1f`)}>
        <div className="cl-shell" style={sx('display: grid')}>

          {/* Sidebar: brand, patients grouped by urgency, today's totals, who is signed in */}
          <aside className="cl-side" style={sx('display: flex; flex-direction: column; min-width: 0; box-sizing: border-box; padding: 24px 16px 16px')}>
            <div style={sx('display: flex; align-items: center; gap: 10px; padding: 0 12px; font-size: 14px; color: #6b6b70')}>
              <img src="/images/acko-clinic-logo-dark.png" alt="ACKO Clinic" width="159" height="28" style={sx('display: block; height: 24px; width: auto')} />
              <span aria-hidden="true" style={sx('width: 1px; height: 16px; background: rgba(37,34,37,0.14)')} />
              <span>Baymax</span>
            </div>

            <section aria-labelledby="h-today" className="cl-kpis" style={sx('margin-top: 28px; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1px; background: #e8e8ea; border: 1px solid #e8e8ea; border-radius: 12px; overflow: hidden')}>
              <h2 id="h-today" style={sx(hidden)}>Today across your patients</h2>
              {v.kpis.map(k => (
                <div key={k.k} style={sx('background: #ffffff; padding: 16px 14px; min-width: 0')}>
                  <span style={sx(`display: block; font-size: 24px; font-weight: 600; line-height: 1.1; ${num}; color: ${k.fg}`)}>{k.n}</span>
                  <span style={sx(`display: block; ${meta}; margin-top: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`)}>{k.k}</span>
                </div>
              ))}
            </section>

            <nav aria-labelledby="h-queue" style={sx('margin-top: 32px')}>
              <h2 id="h-queue" style={sx('margin: 0; padding: 0 12px; font-size: 16px; font-weight: 600; color: #1d1d1f')}>Patients</h2>
              {groups.map(([lv, one, many], gi) => {
                const list = v.queue.filter(p => p.level === lv);
                if (!list.length) return null;
                return (
                  <div key={lv} style={sx(`margin-top: ${gi ? 24 : 16}px`)}>
                    <h3 style={sx('margin: 0 12px 6px; font-size: 13px; font-weight: 500; color: #6b6b70; ' + num)}>{list.length} {list.length === 1 ? one : many}</h3>
                    <ul style={sx('list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 2px')}>
                      {list.map(p => (
                        <li key={p.id}>
                          <button onClick={p.pick} aria-current={p.current ? 'true' : undefined} style={sx(`width: 100%; text-align: left; display: flex; gap: 12px; align-items: center; padding: 10px 12px; border-radius: 10px; border: 0; cursor: pointer; background: ${p.current ? '#ffffff' : 'transparent'}; box-shadow: ${p.current ? '0 0 0 1px #e8e8ea' : 'none'}`)}>
                            <span aria-hidden="true" style={sx(`flex: none; width: 32px; height: 32px; border-radius: 16px; background: ${avatarTone(p.id)[0]}; color: ${avatarTone(p.id)[1]}; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center`)}>{initials(p.name)}</span>
                            <span style={sx('flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px')}>
                              <span style={sx('font-size: 15px; font-weight: 500; color: #1d1d1f')}>{p.name}</span>
                              <span style={sx('font-size: 13px; line-height: 18px; color: #6b6b70; white-space: nowrap; overflow: hidden; text-overflow: ellipsis')}><span style={sx(hidden)}>{p.level}: </span>{p.short}</span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </nav>

          </aside>

          {/* Work area: a white panel */}
          <div className="cl-panel" style={sx('min-width: 0; margin: 8px 8px 8px 0; background: #ffffff; border: 1px solid #e8e8ea; border-radius: 16px; min-height: calc(100vh - 16px); box-sizing: border-box')}>
            <div className="cl-topbar" style={sx('display: flex; align-items: center; gap: 16px; padding: 14px 40px; border-bottom: 1px solid #e8e8ea')}>
              <p className="cl-crumb" style={sx('margin: 0; display: flex; align-items: center; gap: 8px; font-size: 14px; color: #6b6b70')}><span>Patients</span><Icon name="chevronRight" size={14} /><span style={sx('color: #1d1d1f')}>{pt.name}</span></p>
              <label style={sx('display: block; position: relative; margin-left: auto; width: min(300px, 100%)')}>
                <span style={sx(hidden)}>Search patients</span>
                <span aria-hidden="true" style={sx('position: absolute; z-index: 1; left: 12px; top: 50%; transform: translateY(-50%); color: #6b6b70; pointer-events: none')}><Icon name="search" size={16} /></span>
                <input placeholder="Search patients" style={sx('width: 100%; box-sizing: border-box; min-height: 36px; border-radius: 10px; border: 1px solid #e8e8ea; padding: 0 12px 0 36px; background: #ffffff; color: #1d1d1f; font-size: 14px')} />
              </label>
              <span aria-hidden="true" style={sx('flex: none; width: 1px; height: 24px; background: #e8e8ea')} />
              <div style={sx('flex: none; display: flex; align-items: center; gap: 10px')}>
                <span aria-hidden="true" style={sx('width: 32px; height: 32px; border-radius: 16px; background: #1d1d1f; color: #ffffff; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 600')}>P</span>
                <span className="cl-who" style={sx('display: flex; flex-direction: column; line-height: 1.25')}><span style={sx('font-size: 14px; font-weight: 500')}>Dr. Priya Raman</span><span style={sx(meta + '; line-height: 16px')}>General physician</span></span>
              </div>
            </div>

            <main className="cl-main" style={sx('min-width: 0; max-width: 1240px; box-sizing: border-box; padding: 40px 40px 72px; display: flex; flex-direction: column; gap: 40px')}>
              {/* Patient: who, status, how to reach them */}
              <section aria-labelledby="pt-name" style={sx('display: flex; flex-direction: column; gap: 20px')}>
                <div style={sx('display: flex; flex-wrap: wrap; gap: 20px 24px; align-items: center; justify-content: space-between')}>
                  <div style={sx('display: flex; gap: 16px; align-items: center; min-width: 0')}>
                    <span aria-hidden="true" style={sx(`flex: none; width: 56px; height: 56px; border-radius: 28px; background: ${avatarTone(pt.id)[0]}; color: ${avatarTone(pt.id)[1]}; font-size: 18px; font-weight: 600; display: flex; align-items: center; justify-content: center`)}>{initials(pt.name)}</span>
                    <div style={sx('min-width: 0')}>
                      <div style={sx('display: flex; gap: 12px; align-items: center; flex-wrap: wrap')}>
                        <h1 id="pt-name" style={sx(h1)}>{pt.name}</h1>
                        <span style={sx(chip(pt.sevT, pt.chipBg))}>{pt.flagNow}</span>
                      </div>
                      <p style={sx('margin: 6px 0 0; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 16px; font-size: 15px; color: #6b6b70')}>
                        <span>{pt.age} years · {pt.city} · Speaks {pt.lang}</span>
                        {pt.consult && <span style={sx(`display: inline-flex; align-items: center; gap: 6px; color: ${pt.consult === 'Now' ? '#b91c1c' : '#3a3a3c'}`)}><Icon name="calendar" size={16} />Consult {pt.consult === 'Now' ? 'now' : pt.consult.replace(/^Today /, 'today, ')}</span>}
                      </p>
                    </div>
                  </div>
                  <div style={sx('display: flex; flex-wrap: wrap; gap: 8px; align-items: center')}>
                    <button onClick={v.callBuddy} aria-pressed={v.onBuddy} style={sx(btnGlass)}><Icon name="mobile" size={18} />{v.buddyLabel}</button>
                    <button onClick={v.callPhone} aria-pressed={v.onPhone} aria-label={v.onPhone ? undefined : `Call ${pt.first}`} className="cl-cta" style={sx(btnWhite)}><Icon name="phone" size={18} />{v.phoneLabel}</button>
                    {this.More(v)}
                  </div>
                </div>
                <div role="status" style={sx('display: contents')}>
                  {v.calling && <p style={sx('margin: 0; padding: 12px 16px; border-radius: 10px; background: #ffffff; border: 1px solid #e8e8ea; color: #3a3a3c; font-size: 14px; line-height: 1.5')}>{v.onFamily ? `Calling ${v.famWho}.` : v.onEmergency ? `Calling ${v.emWho}, ${pt.first}'s emergency contact.` : v.onPhone ? `Calling ${pt.first}'s phone. If there's no answer, you can try through Baymax.` : `Baymax is announcing your call to ${pt.first}. A tap on Baymax's head answers it. If it drops, you'll be offered the phone.`}</p>}
                </div>
              </section>

              {/* Views */}
              <div style={sx('display: flex; flex-direction: column; gap: 40px')}>
                <div role="tablist" aria-label="Patient views" className="cl-tabs" style={sx('max-width: 100%; box-sizing: border-box; overflow-x: auto; overflow-y: hidden; scrollbar-width: none; display: flex; gap: 32px; box-shadow: inset 0 -1px 0 #e8e8ea')}>
                  {v.tabs.map(t => (
                    <button key={t.label} role="tab" aria-selected={t.on} onClick={t.pick} style={sx(`min-height: 44px; padding: 0; border: 0; box-shadow: ${t.on ? 'inset 0 -2px 0 #1d1d1f' : 'none'}; border-radius: 0; background: none; cursor: pointer; flex: none; white-space: nowrap; font-size: 15px; font-weight: 500; color: ${t.on ? '#1d1d1f' : '#6b6b70'}`)}>{t.label}</button>
                  ))}
                </div>
                {v.isIns && this.Insights(v)}
                {v.isLog && this.Log(v)}
                {v.isPlan && this.Plan(v)}
                {v.isLabs && this.Labs(v)}
              </div>
            </main>
          </div>
        </div>
        {this.LabModal(v)}
      </div>
    );
  }
}
