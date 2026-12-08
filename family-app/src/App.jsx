// Baymax family app (Baymax 2.0). Screens converted from design/buddy-2/App.dc.html.
// Behaviour and sample data live in logic.js.
import React from 'react';
import BuddyLogic from './logic.js';
import { sx } from './sx.js';
import Icon from './icons/Icon.jsx';
import Orb from './Orb.jsx';
import DoctorPhoto from './DoctorPhoto.jsx';

const FONT = "'Euclid Circular B', system-ui, sans-serif";

const MicIcon = () => <Icon name="mic" />;
const BackIcon = () => <Icon name="back" />;
const MiniFace = ({ size = 28, eye = 7 }) => (
  <span style={sx(`width: ${size}px; height: ${size}px; border-radius: ${size / 2}px; background: #050507; border: 2px solid #9a9ca3; display: flex; align-items: center; justify-content: center; gap: 3px; box-sizing: border-box`)}>
    <span style={sx(`width: ${eye}px; height: 4px; border-radius: 0 0 4px 4px; background: #ffd23f`)} />
    <span style={sx(`width: ${eye}px; height: 4px; border-radius: 0 0 4px 4px; background: #ffd23f`)} />
  </span>
);
// Emergency contact card: two soft clay homes on a small plot, a heart floating between them.
// Built in SVG: isometric faces with gentle gradients, rounded edges and blurred contact shadows. Decorative.
const NeighbourArt = () => (
  <svg aria-hidden="true" focusable="false" width="96" height="82" viewBox="0 0 131.2 112.7" style={{ flex: 'none', display: 'block', overflow: 'visible', marginTop: '-10px', marginRight: '-6px' }}>
      <defs>
        <linearGradient id="nb-gt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3f6f9" /><stop offset="1" stopColor="#e2e8ee" /></linearGradient>
        <linearGradient id="nb-gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d3dae3" /><stop offset="1" stopColor="#c3cbd6" /></linearGradient>
        <linearGradient id="nb-gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c0c9d4" /><stop offset="1" stopColor="#b1bac7" /></linearGradient>
        <linearGradient id="nb-wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffffff" /><stop offset="1" stopColor="#f1f3f6" /></linearGradient>
        <linearGradient id="nb-wr" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6eaf0" /><stop offset="1" stopColor="#d6dce5" /></linearGradient>
        <linearGradient id="nb-r1f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7bca6" /><stop offset="1" stopColor="#e69a80" /></linearGradient>
        <linearGradient id="nb-r2f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d2dbec" /><stop offset="1" stopColor="#b3bfd6" /></linearGradient>
        <linearGradient id="nb-win" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9b0" /><stop offset="1" stopColor="#ffd36e" /></linearGradient>
        <radialGradient id="nb-tree" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#dcefe2" /><stop offset="1" stopColor="#9cc4a9" /></radialGradient>
        <radialGradient id="nb-heart" cx="0.35" cy="0.3" r="0.85"><stop offset="0" stopColor="#ffc2b3" /><stop offset="1" stopColor="#f07f6a" /></radialGradient>
        <filter id="nb-soft" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="4" /></filter>
        <filter id="nb-ao" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" /></filter>
        <filter id="nb-lift" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="2.5" stdDeviation="1.8" floodColor="#3c465a" floodOpacity="0.25" /></filter>
      </defs>
      <ellipse cx="65.6" cy="73.7" rx="46" ry="12" fill="rgba(40,50,70,0.20)" filter="url(#nb-soft)" />
      <polygon points="5.0,63.7 74.3,103.7 74.3,95.7 5.0,55.7" fill="url(#nb-gl)" stroke="url(#nb-gl)" strokeWidth="6" strokeLinejoin="round" />
      <polygon points="126.2,73.7 74.3,103.7 74.3,95.7 126.2,65.7" fill="url(#nb-gr)" stroke="url(#nb-gr)" strokeWidth="6" strokeLinejoin="round" />
      <polygon points="57.0,25.7 126.2,65.7 74.3,95.7 5.0,55.7" fill="url(#nb-gt)" stroke="url(#nb-gt)" strokeWidth="6" strokeLinejoin="round" />
      <ellipse cx="50.0" cy="51.7" rx="17" ry="8" fill="rgba(60,70,90,0.20)" filter="url(#nb-ao)" />
      <ellipse cx="79.5" cy="70.7" rx="14" ry="7" fill="rgba(60,70,90,0.20)" filter="url(#nb-ao)" />
      <ellipse cx="36.2" cy="63.7" rx="2.4" ry="1.3" fill="rgba(255,255,255,0.75)"  />
      <ellipse cx="43.1" cy="67.7" rx="2.4" ry="1.3" fill="rgba(255,255,255,0.75)"  />
      <ellipse cx="50.0" cy="71.7" rx="2.4" ry="1.3" fill="rgba(255,255,255,0.75)"  />
      <ellipse cx="57.0" cy="75.7" rx="2.4" ry="1.3" fill="rgba(255,255,255,0.75)"  />
      <ellipse cx="112.4" cy="66.7" rx="5" ry="2.5" fill="rgba(60,70,90,0.18)" filter="url(#nb-ao)" />
      <rect x="111.4" y="47.7" width="2" height="19.0" rx="1" fill="#b99a86" />
      <circle cx="112.4" cy="47.7" r="6.5" fill="url(#nb-tree)" />
      <polygon points="50.0,13.4 76.7,28.8 63.4,24.4 36.7,9.0" fill="#d98d74" stroke="#d98d74" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="25.8,49.7 50.0,63.7 50.0,41.7 25.8,27.7" fill="url(#nb-wl)" stroke="url(#nb-wl)" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="74.3,49.7 50.0,63.7 50.0,41.7 62.2,23.7 74.3,27.7" fill="url(#nb-wr)" stroke="url(#nb-wr)" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="35.0,55.0 40.8,58.4 40.8,46.3 35.0,42.9" fill="#e7c9b6" stroke="#e7c9b6" strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="66.3,46.0 58.0,50.7 58.0,43.7 66.3,38.9" fill="url(#nb-win)" stroke="url(#nb-win)" strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="23.4,28.8 50.0,44.2 50.0,47.0 23.4,31.6" fill="#c97b62" stroke="#c97b62" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="63.4,24.4 50.0,44.2 50.0,47.0 63.4,27.2" fill="#c97b62" stroke="#c97b62" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="23.4,28.8 50.0,44.2 63.4,24.4 36.7,9.0" fill="url(#nb-r1f)" stroke="url(#nb-r1f)" strokeWidth="2.6" strokeLinejoin="round" />
      <polygon points="81.2,39.4 104.4,52.8 92.8,49.4 69.6,36.0" fill="#a7b3cb" stroke="#a7b3cb" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="60.4,69.7 81.2,81.7 81.2,63.7 60.4,51.7" fill="url(#nb-wl)" stroke="url(#nb-wl)" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="102.0,69.7 81.2,81.7 81.2,63.7 91.6,48.7 102.0,51.7" fill="url(#nb-wr)" stroke="url(#nb-wr)" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="68.3,74.3 73.3,77.1 73.3,67.2 68.3,64.4" fill="#d3dae6" stroke="#d3dae6" strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="95.1,66.8 88.1,70.9 88.1,65.1 95.1,61.1" fill="url(#nb-win)" stroke="url(#nb-win)" strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="58.0,52.8 81.2,66.2 81.2,69.0 58.0,55.5" fill="#95a2bd" stroke="#95a2bd" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="92.8,49.4 81.2,66.2 81.2,69.0 92.8,52.2" fill="#95a2bd" stroke="#95a2bd" strokeWidth="2.2" strokeLinejoin="round" />
      <polygon points="58.0,52.8 81.2,66.2 92.8,49.4 69.6,36.0" fill="url(#nb-r2f)" stroke="url(#nb-r2f)" strokeWidth="2.6" strokeLinejoin="round" />
      <path filter="url(#nb-lift)" transform="translate(65.6 10.7) scale(1.7) translate(-44 -9.8)" d="M44 13.6C42.6 12.3 40 10.5 40 8.4C40 7 41.1 6 42.4 6C43.1 6 43.6 6.3 44 6.8C44.4 6.3 44.9 6 45.6 6C46.9 6 48 7 48 8.4C48 10.5 45.4 12.3 44 13.6Z" fill="url(#nb-heart)" stroke="url(#nb-heart)" strokeWidth="0.8" strokeLinejoin="round" />
  </svg>
);
// Moves timeline markers apart when their times are close, so none hide behind another.
// Order is kept; the exact time shows when a marker is tapped.
function spreadOut(ribbon, minGap = 9.5) {
  let prev = -Infinity;
  return ribbon.map(r => {
    const at = Math.max(parseFloat(r.left), prev + minGap);
    prev = at;
    return { ...r, left: at.toFixed(1) + '%' };
  });
}
// Shows a stored 24-hour time ("18:10") the way the rest of the app writes it ("6:10 pm").
const time12 = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(t || ''); if (!m) return t; const h = +m[1]; return (h % 12 || 12) + ':' + m[2] + '\u00a0' + (h < 12 ? 'am' : 'pm'); };
// Chip glyphs from the design: symbols become NOIR icons, short text labels stay as text.
const GLYPH_ICON = { 'Rx': 'medicine', '!': 'alert', '✎': 'edit', '↗': 'steps' };
const GLANCE_ICON = { Temperature: 'thermo', Sleep: 'moon', BP: 'heart', Sugar: 'drop', Medicines: 'medicine', Movement: 'steps', Mood: 'mood' };
const ENTRY_ICON = { BP: 'heart', mg: 'drop', '°C': 'thermo', We: 'scale', Ox: 'wind', kg: 'scale', 'O₂': 'wind', Rx: 'medicine', Hi: 'message', '↗': 'steps', '!': 'alert', '✎': 'edit' };
const Glyph = ({ g, size = 16 }) => GLYPH_ICON[g] ? <Icon name={GLYPH_ICON[g]} size={size} /> : g;

// One bottom sheet for the whole app (both themes): icon badge and close (×) on top,
// title and subtext on the left, the form in the middle, at most two full-width buttons at the bottom.
// The × replaces Cancel. Escape or a tap on the dimmed page also closes, and focus goes back where it was.
const SHEET_BTN = 'width: 100%; min-height: 52px; padding: 0 20px; border-radius: 14px; font-size: 17px; font-weight: 500; letter-spacing: 0; cursor: pointer';
function BottomSheet({ title, sub, icon, onClose, onSubmit, primary, primaryDisabled, secondary, onSecondary, secondaryTone, children }) {
  // Remember the opener while rendering: the field's autofocus moves focus before effects run.
  const back = React.useRef(document.activeElement);
  React.useEffect(() => {
    return () => { const el = back.current; if (el && el.isConnected && el.focus) el.focus(); };
  }, []);
  const onKey = e => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
  return (
    <div style={sx('position: absolute; inset: 0; z-index: 5; background: var(--scrim2); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); box-shadow: 0 0 0 100vmax var(--scrim2); clip-path: inset(0 -100vmax); display: flex; align-items: flex-end')}>
      <button type="button" onClick={onClose} aria-label="Close" tabIndex={-1} style={sx('position: absolute; inset: 0; border: 0; background: transparent; cursor: default')} />
      <form onSubmit={onSubmit} onKeyDown={onKey} role="dialog" aria-modal="true" aria-labelledby="sheet-h" aria-describedby={sub ? 'sheet-sub' : undefined} className="sheet-card"
        style={sx('position: relative; width: 100%; box-sizing: border-box; margin: 0 8px 8px; padding: 24px; border-radius: 32px; background: var(--sheet-solid); border: 1px solid var(--sheet-bd); box-shadow: var(--sheet-shadow); display: flex; flex-direction: column')}>
        <div style={sx('display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; margin-bottom: 20px')}>
          <span aria-hidden="true" style={sx('width: 56px; height: 56px; border-radius: 28px; background: var(--sheet-fill); color: var(--text); display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 600')}>{icon}</span>
          <button type="button" onClick={onClose} aria-label="Close" className="sheet-x" style={sx('position: relative; width: 32px; height: 32px; border-radius: 16px; border: 0; padding: 0; background: var(--sheet-fill); color: var(--meta); display: flex; align-items: center; justify-content: center; cursor: pointer')}><Icon name="close" size={16} /></button>
        </div>
        <h2 id="sheet-h" style={sx(`font-family: ${FONT}; font-size: 22px; font-weight: 600; letter-spacing: -0.01em; line-height: 1.25`)}>{title}</h2>
        {sub && <p id="sheet-sub" style={sx('margin-top: 8px; font-size: 15px; line-height: 1.45; color: var(--meta)')}>{sub}</p>}
        <div style={sx('display: flex; flex-direction: column; gap: 16px; margin-top: 24px')}>{children}</div>
        <div style={sx('display: flex; flex-direction: column; gap: 10px; margin-top: 28px')}>
          <button type="submit" aria-disabled={primaryDisabled ? 'true' : undefined} style={sx(`${SHEET_BTN}; border: 0; background: var(--cta-bg); color: var(--cta-fg); box-shadow: var(--cta-shadow); opacity: ${primaryDisabled ? 0.5 : 1}`)}>{primary}</button>
          {secondary && <button type="button" onClick={onSecondary} style={sx(`${SHEET_BTN}; border: 0; background: var(--sheet-fill); color: ${secondaryTone || 'var(--text)'}`)}>{secondary}</button>}
        </div>
      </form>
    </div>
  );
}
const SHEET_FIELD = 'min-height: 52px; box-sizing: border-box; border-radius: 14px; border: 1px solid var(--w-022); background: transparent; padding: 0 16px; font-size: 16px; color: var(--text)';
const SHEET_LABEL = 'display: flex; flex-direction: column; gap: 8px; font-size: 14px; font-weight: 500; color: var(--body)';
// iOS-style frosted glass: soft sheen, hairline edge, top highlight
const glassFx = 'backdrop-filter: blur(24px) saturate(120%); -webkit-backdrop-filter: blur(24px) saturate(120%); box-shadow: var(--glass-shadow)';
const glass = `background: var(--glass-bg); border: 0.5px solid var(--glass-bd); ${glassFx}`;
const card = `border-radius: 24px; padding: 24px; ${glass}`;
const h2 = `font-family: ${FONT}; font-size: 18px; font-weight: 500`;
// Type and spacing roles shared by every screen.
const page = 'display: flex; flex-direction: column; gap: 40px';          // between sections
const section = 'display: flex; flex-direction: column; gap: 16px';       // section title to content, card to card
const cardTitle = `font-family: ${FONT}; font-size: 18px; font-weight: 600; line-height: 1.3`;
const cardHead = 'display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding-bottom: 20px; border-bottom: 1px solid var(--w-008); margin-bottom: 24px';  // header row + separator inside a card
const cardLabel = `font-family: ${FONT}; font-size: 18px; font-weight: 600; line-height: 1.3`;  // names a card's contents
const eyebrow = 'font-size: 14px; font-weight: 500';
const body = 'font-size: 16px; line-height: 1.5; color: var(--body)';
const meta = 'font-size: 14px; color: var(--meta)';
const chip = 'flex: none; white-space: nowrap; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid var(--chip2-bd); background: var(--chip2-bg); font-size: 14px; cursor: pointer';
const roundBtn = 'width: 44px; height: 44px; border-radius: 999px; border: 0.5px solid var(--btn2-bd); background: var(--btn2-bg); backdrop-filter: blur(20px) saturate(120%); -webkit-backdrop-filter: blur(20px) saturate(120%); box-shadow: var(--btn2-shadow); cursor: pointer; display: flex; align-items: center; justify-content: center';

export default class App extends BuddyLogic {
  // Fever card: today's temperature against Amma's normal band, so the 37.7°C reads at a glance.
  FeverChart(v) {
    const her = v.isAmma ? 'Your' : 'Her';
    const pts = [[8, 36.6], [100, 36.5], [196, 36.8], [292, 37.7]];
    const y = t => (72 - (t - 36) / 2 * 72).toFixed(1);
    const line = pts.map(([x, t]) => x + ',' + y(t)).join(' ');
    const lab = `font-size: 12px; color: var(--meta)`;
    return (
      <figure role="img" aria-label={`Temperature: 36.6°C Saturday, 36.5°C Sunday, 36.8°C this morning, 37.7°C at 6:10 pm. ${her} normal is 36.2 to 37.0°C.`} style={sx('margin: 20px 0 0; padding: 16px; border-radius: 16px; background: var(--w-005); border: 1px solid var(--w-008)')}>
        <div aria-hidden="true" style={sx('display: flex; justify-content: space-between; align-items: baseline; gap: 12px')}>
          <span style={sx('font-size: 14px; font-weight: 500; color: var(--text-2)')}>Temperature</span>
          <span style={sx(lab)}>{her} normal 36.2–37.0°C</span>
        </div>
        <div aria-hidden="true" style={sx('position: relative; height: 72px; margin-top: 12px')}>
          <svg viewBox="0 0 300 72" preserveAspectRatio="none" width="100%" height="72" style={{ display: 'block', overflow: 'visible' }}>
            <rect x="0" y={y(37.0)} width="300" height={(y(36.2) - y(37.0)).toFixed(1)} rx="4" style={{ fill: 'var(--band)' }} />
            <polyline points={line} fill="none" stroke="var(--chart-amber)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          {pts.slice(0, 3).map(([x, t]) => <span key={x} style={sx(`position: absolute; left: ${(x / 3).toFixed(2)}%; top: ${(y(t) / 72 * 100).toFixed(2)}%; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 3px; background: var(--chart-amber)`)} />)}
          <span style={sx(`position: absolute; left: ${(292 / 3).toFixed(2)}%; top: ${(y(37.7) / 72 * 100).toFixed(2)}%; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 6px; background: var(--chart-amber); box-shadow: 0 0 0 3px var(--dot-ring)`)} />
        </div>
        <div aria-hidden="true" style={sx(`display: flex; justify-content: space-between; margin-top: 8px; ${lab}`)}>
          <span>Sat</span><span>Sun</span><span>This morning</span><span style={sx('color: var(--warn-2); font-weight: 500')}>6:10 pm · 37.7°C</span>
        </div>
      </figure>
    );
  }
  Toast(v) {
    if (!v.toastOn) return null;
    return <p role="status" style={sx('font-size: 14px; color: var(--ok-3); padding: 12px 16px; border-radius: 14px; background: var(--good-bg); border: 1px solid var(--good-bd)')}>{v.toast}</p>;
  }

  Eyes(v, glow) {
    const eye = sx(`display: block; width: ${v.eW}; height: ${v.eH}; border-radius: ${v.eR}; background: #ffd23f; ${glow ? 'box-shadow: 0 0 10px rgba(255,210,63,0.8);' : ''} transform: translateY(${v.eY}); animation: blink 5s infinite`);
    return <><span style={eye} /><span style={eye} /></>;
  }

  Home(v) {
    return (
      <main style={sx(`${page}; gap: 16px`)}>
        <section aria-label="Baymax" style={sx('display: flex; flex-direction: column; align-items: center; gap: 32px')}>
          <div style={sx('width: 100%; min-height: max(320px, calc(60dvh - 170px)); display: flex; flex-direction: column; align-items: center; justify-content: flex-end; gap: 24px')}>
            <Orb state={this.state.voice} calm={v.booked} onClick={v.hearNow} label="Hear Baymax read its update aloud" />
            <div style={sx('width: 100%; text-align: center')}>
              <p aria-live="polite" style={sx(`${meta}; display: flex; align-items: center; justify-content: center; gap: 8px`)}><span aria-hidden="true" style={sx(`width: 8px; height: 8px; border-radius: 4px; background: ${v.voiceDot}`)} />{v.voiceLabel}</p>
              <p style={sx(`font-family: ${FONT}; font-size: 22px; font-weight: 500; line-height: 1.35; margin-top: 8px`)}>{v.nowLine}</p>
            </div>
          </div>
          <div style={sx('width: 100%; box-sizing: border-box; display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 8px; border-radius: 999px; background: var(--field-bg); border: 1px solid var(--field-bd)')}>
            <button onClick={v.openTalk} style={sx('flex: 1; min-height: 48px; border: 0; background: none; text-align: left; padding: 0 10px; color: var(--body); cursor: text; font-size: 16px')}>{v.copy.askBar}</button>
            <button onClick={v.micHome} aria-label="Talk to Baymax" className="mic-btn" style={sx('width: 48px; height: 48px; border-radius: 24px; border: 0; background: var(--mic-bg); box-shadow: var(--mic-shadow); color: var(--mic-fg); cursor: pointer; display: flex; align-items: center; justify-content: center')}><MicIcon /></button>
          </div>
        </section>

        <div className="home-sheet" style={sx('margin: 16px -20px -184px; padding: 32px 20px 184px; border-radius: 0; background: var(--home-sheet); border-top: 1px solid var(--sheet-bd); box-shadow: var(--sheet-shadow); display: flex; flex-direction: column; gap: 16px')}>
            <section aria-label="What I suggest" style={sx('display: flex; flex-direction: column; gap: 16px')}>
            <div role="region" aria-label={`Baymax suggests: ${v.actTitle}`} style={sx(`width: 100%; box-sizing: border-box; border-radius: 24px; padding: 24px; background: ${v.actBg}; border: 0.5px solid ${v.actBd}; ${glassFx}`)}>
              <p style={sx(`${eyebrow}; color: ${v.actC}`)}>{v.actTag}</p>
              <h3 style={sx(`${cardTitle}; margin-top: 8px`)}>{v.actTitle}</h3>
              <p style={sx(`${body}; margin-top: 8px`)}>{v.actBody}</p>
              {this.FeverChart(v)}
              {v.notBooked && <button onClick={v.book} style={sx('width: 100%; margin-top: 20px; min-height: 50px; padding: 0 22px; border-radius: 999px; border: 0; background: var(--warn-cta-bg); color: var(--warn-cta-fg); font-size: 17px; font-weight: 500; letter-spacing: 0; box-shadow: var(--warn-cta-shadow); cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px')}>{v.actCta}</button>}
            </div>
            <div role="region" aria-labelledby="h-nb" style={sx(card)}>
              {!v.nbSent && <>
                <div style={sx('display: flex; align-items: flex-start; gap: 16px')}>
                  <div style={sx('flex: 1; min-width: 0')}>
                    <p style={sx(`${eyebrow}; color: var(--meta)`)}>Emergency contact</p>
                    <h3 id="h-nb" style={sx(`${cardTitle}; margin-top: 8px`)}>{v.copy.nbTitle}</h3>
                  </div>
                  <NeighbourArt />
                </div>
                <p style={sx(`${body}; margin-top: 8px`)}>{v.copy.nbBody}</p>
              </>}
              {!v.nbSent && <button onClick={v.nbOpen} aria-haspopup="dialog" style={sx('width: 100%; margin-top: 20px; min-height: 50px; padding: 0 22px; border-radius: 999px; border: 1px solid var(--nb-bd); background: var(--nb-bg); color: var(--nb-fg); font-size: 17px; font-weight: 500; letter-spacing: 0; box-shadow: var(--nb-shadow); cursor: pointer')}>Add neighbour</button>}
              {v.nbSent && <>
                <p style={sx(`${eyebrow}; color: ${v.isAmma ? 'var(--ok)' : 'var(--meta)'}`)}>{v.copy.nbDoneTag}</p>
                <h3 id="h-nb" style={sx('font-size: 16px; font-weight: 500; line-height: 1.4; margin-top: 8px')}>{v.nbDoneTitle}</h3>
                <p style={sx(`${meta}; line-height: 1.5; margin-top: 4px`)}>{v.nbDoneBody}</p>
              </>}
            </div>
            {this.Toast(v)}
            </section>

        <div style={sx('display: flex; flex-direction: column; gap: 16px')}>
        <section aria-labelledby="h-glance" style={sx(card)}>
          <div style={sx(`${cardHead}; align-items: center; padding-bottom: 8px; margin-top: -10px; margin-bottom: 8px`)}>
            <h2 id="h-glance" style={sx(cardLabel)}>Today at a glance</h2>
            <button onClick={v.goInsights} style={sx('border: 0; background: none; color: var(--link); font-size: 14px; font-weight: 500; cursor: pointer; min-height: 44px; padding: 0 4px; margin-right: -4px')}>See trends</button>
          </div>
          <ul style={sx('list-style: none; margin: 0 0 -8px; padding: 0')}>
            {v.glance.map((t, i) => (
              <li key={t.label} style={sx(`min-height: 60px; display: flex; align-items: center; gap: 12px; padding: 8px 0; border-top: ${i ? '1px solid var(--w-008)' : '0'}`)}>
                <span aria-hidden="true" style={sx('flex: none; width: 36px; height: 36px; border-radius: 12px; background: var(--w-006); border: 1px solid var(--w-008); color: var(--text-2); display: flex; align-items: center; justify-content: center')}><Icon name={GLANCE_ICON[t.label]} size={18} /></span>
                <span style={sx('flex: 1; color: var(--sub)')}>{t.label}</span>
                <span style={sx('text-align: right')}>
                  <span style={sx(`display: block; font-family: ${FONT}; font-size: 18px; font-weight: 600`)}>{t.value}</span>
                  <span style={sx(`display: block; font-size: 12px; font-weight: 500; color: ${t.c}`)}>{t.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="h-day-home" style={sx(card)}>
            <div style={sx(cardHead)}><h2 id="h-day-home" style={sx(cardLabel)}>{v.copy.dayCard}</h2></div>
            <div style={sx('position: relative; height: 56px')}>
              <div aria-hidden="true" style={sx('position: absolute; left: 0; right: 0; top: 23px; height: 10px; border-radius: 5px; background: linear-gradient(90deg, var(--w-016), var(--w-010) 8%, var(--w-010) 85%, var(--w-004) 85%)')} />
              <div aria-hidden="true" style={sx('position: absolute; left: 85.6%; top: 12px; width: 2px; height: 32px; background: var(--text); border-radius: 1px')} />
              {spreadOut(v.ribbon).map(r => (
                <button key={r.label} onClick={r.pick} aria-label={r.label} aria-pressed={r.pressed} style={sx(`position: absolute; left: ${r.left}; top: 6px; width: 44px; height: 44px; margin-left: -22px; border: 0; background: none; padding: 0; cursor: pointer; display: flex; align-items: center; justify-content: center`)}>
                  <span style={sx(`width: 28px; height: 28px; border-radius: 14px; border: 2px solid var(--marker-bd); background: ${r.c}; color: #0b0b12; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center; box-shadow: ${r.ring}`)}><Glyph g={r.g} /></span>
                </button>
              ))}
            </div>
            <div aria-hidden="true" style={sx('position: relative; height: 18px; font-size: 12px; color: var(--meta)')}>
              {[['6 am', 0, '0'], ['noon', 37.5, '-50%'], ['6 pm', 75, '-50%'], ['now', 85.6, '-50%']].map(([t, at, shift]) => (
                <span key={t} style={sx(`position: absolute; left: ${at}%; transform: translateX(${shift}); white-space: nowrap`)}>{t}</span>
              ))}
            </div>
            <p aria-live="polite" style={sx('margin-top: 16px; padding: 12px 16px; border-radius: 16px; background: var(--w-006); display: flex; gap: 12px; font-size: 14px')}><span style={sx('color: var(--meta); white-space: nowrap')}>{v.selTime}</span><span style={sx('flex: 1; font-weight: 500')}>{v.selText}</span></p>
        </section>

        <section aria-labelledby="h-doc" style={sx(card)}>
            <div style={sx(cardHead)}><h2 id="h-doc" style={sx(cardLabel)}>{v.copy.docCard}</h2></div>
            <div style={sx('display: flex; gap: 20px; align-items: center')}>
              <DoctorPhoto available />
              <div style={sx('flex: 1; min-width: 0')}>
                <h3 style={sx(cardTitle)}>Dr. Priya Raman<span className="sr">, available now</span></h3>
                <p style={sx('font-size: 14px; font-weight: 500; color: var(--cyan); margin-top: 4px')}>General physician</p>
                <p style={sx(`${meta}; margin-top: 8px`)}>ACKO Clinic, Koramangala</p>
                <p style={sx(meta)}>Speaks Tamil, English</p>
              </div>
            </div>
            <dl style={sx('margin: 20px 0 0; padding-top: 16px; border-top: 1px solid var(--w-008); display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-size: 14px')}>
              <dt style={sx('color: var(--meta)')}>{v.docKey}</dt>
              <dd style={sx(`margin: 0; text-align: right; font-weight: 500; color: ${v.docC}`)}>{v.docStatus}</dd>
            </dl>
            {v.notBooked && <button onClick={v.book} style={sx('width: 100%; margin-top: 20px; min-height: 50px; padding: 0 22px; border-radius: 999px; border: 0; background: var(--cta-bg); color: var(--cta-fg); font-size: 17px; font-weight: 500; letter-spacing: 0; box-shadow: var(--cta-shadow); cursor: pointer')}>Book consultation</button>}
        </section>
        </div>
        </div>
      </main>
    );
  }

  Journal(v) {
    return (
      <main style={sx('display: flex; flex-direction: column; gap: 32px')}>
          <div role="group" aria-label="Choose a day" style={sx('display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 6px')}>
            {v.dayTabs.map(d => (
              <button key={d.num} onClick={d.pick} aria-pressed={d.pressed} aria-label={d.aria} style={sx(`min-width: 44px; min-height: 64px; padding: 0; border-radius: 14px; border: 1px solid ${d.bd}; background: ${d.bg}; color: ${d.fg}; cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2px`)}>
                <span style={sx('font-size: 12px; color: var(--faint)')}>{d.dow}</span>
                <span style={sx(`font-family: ${FONT}; font-size: 18px; font-weight: 500`)}>{d.num}</span>
                <span aria-hidden="true" style={sx(`width: 5px; height: 5px; border-radius: 4px; background: ${d.dot}`)} />
              </button>
            ))}
          </div>
        <section aria-labelledby="h-day" style={sx('display: flex; flex-direction: column; gap: 24px')}>
          <div className="scr" role="group" aria-label="Filter entries" style={sx('display: flex; gap: 8px; overflow-x: auto; margin: 0 -20px; padding: 0 20px')}>
            {v.filters.map(f => (
              <button key={f.label} onClick={f.pick} aria-pressed={f.pressed} style={sx(`flex: none; white-space: nowrap; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid ${f.bd}; background: ${f.bg}; color: ${f.fg}; font-size: 14px; font-weight: 500; cursor: pointer`)}>{f.label}</button>
            ))}
          </div>
          <div style={sx(card)}>
          <div style={sx(`${cardHead}; display: block; margin-bottom: 8px`)}>
            <h2 id="h-day" style={sx(cardLabel)}>{v.dayName}</h2>
            <p style={sx('margin-top: 6px; font-size: 14px; font-weight: 400; line-height: 1.5; color: var(--meta)')}><span className="sr">Baymax says: </span>{v.daySummary}</p>
          </div>
          <ul style={sx('list-style: none; margin: 0 0 -8px; padding: 0')}>
            {v.entries.map((e, i) => (
              <li key={e.id}>
                {e.canEdit ? (
                  <button onClick={e.open} aria-label={e.aria} style={sx(`width: 100%; min-height: 77px; text-align: left; border: 0; border-top: ${i ? '1px solid var(--w-007)' : '0'}; background: none; cursor: pointer; display: flex; gap: 16px; align-items: center; padding: 8px 0`)}>
                  <span aria-hidden="true" style={sx('flex: none; width: 40px; height: 40px; border-radius: 12px; background: var(--w-006); border: 1px solid var(--w-008); color: var(--text-2); display: flex; align-items: center; justify-content: center')}>{ENTRY_ICON[e.g] ? <Icon name={ENTRY_ICON[e.g]} size={18} /> : <Glyph g={e.g} size={18} />}</span>
                  <span style={sx('flex: 1; min-width: 0')}><span style={sx('display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 500; line-height: 1.3')}>{e.title}<Icon name="edit" size={14} color="var(--faint)" style={{ flex: 'none' }} /></span><span style={sx(`display: block; ${meta}; font-weight: 400; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`)}>{time12(e.t)} · {e.src}</span></span>
                  <span style={sx('text-align: right; white-space: nowrap')}><span style={sx(`display: block; font-family: ${FONT}; font-size: 16px; font-weight: 600; line-height: 1.3; color: ${e.vc}`)}>{e.val}</span>{e.stLabel && <span style={sx(`display: block; font-size: 12px; font-weight: 500; margin-top: 4px; color: ${e.vc}`)}>{e.stLabel}</span>}</span>
                  </button>
                ) : (
                  <div aria-label={e.aria} role="group" style={sx(`width: 100%; min-height: 77px; box-sizing: border-box; border-top: ${i ? '1px solid var(--w-007)' : '0'}; display: flex; gap: 16px; align-items: center; padding: 8px 0`)}>
                  <span aria-hidden="true" style={sx('flex: none; width: 40px; height: 40px; border-radius: 12px; background: var(--w-006); border: 1px solid var(--w-008); color: var(--text-2); display: flex; align-items: center; justify-content: center')}>{ENTRY_ICON[e.g] ? <Icon name={ENTRY_ICON[e.g]} size={18} /> : <Glyph g={e.g} size={18} />}</span>
                  <span style={sx('flex: 1; min-width: 0')}><span style={sx('display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 500; line-height: 1.3')}>{e.title}</span><span style={sx(`display: block; ${meta}; font-weight: 400; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`)}>{time12(e.t)} · {e.src}</span></span>
                  <span style={sx('text-align: right; white-space: nowrap')}><span style={sx(`display: block; font-family: ${FONT}; font-size: 16px; font-weight: 600; line-height: 1.3; color: ${e.vc}`)}>{e.val}</span>{e.stLabel && <span style={sx(`display: block; font-size: 12px; font-weight: 500; margin-top: 4px; color: ${e.vc}`)}>{e.stLabel}</span>}</span>
                  </div>
                )}
              </li>
            ))}
            {v.noEntries && <li style={sx('padding: 20px 0; text-align: center; color: var(--meta)')}>Nothing of this kind on this day.</li>}
          </ul>
          </div>
        </section>
      </main>
    );
  }

  Insights(v) {
    return (
      <main style={sx(`${page}; gap: 16px`)}>
        <div style={sx('display: flex; flex-direction: column; gap: 24px')}>
        <div role="group" aria-label="Time range" style={sx('align-self: flex-start; display: flex; gap: 2px; padding: 4px; border-radius: 999px; background: var(--w-006)')}>
          {v.ranges.map(r => <button key={r.label} onClick={r.pick} aria-pressed={r.pressed} aria-label={r.aria} style={sx(`min-height: 36px; min-width: 56px; padding: 0 14px; border: 0; border-radius: 999px; cursor: pointer; font-size: 14px; font-weight: 500; background: ${r.bg}; color: ${r.fg}`)}>{r.label}</button>)}
        </div>

        <section aria-labelledby="h-story" style={sx('border-radius: 24px; padding: 28px 24px 24px; background: var(--story-bg); border: 1px solid var(--story-bd); box-shadow: var(--glass-shadow); backdrop-filter: blur(24px) saturate(120%); -webkit-backdrop-filter: blur(24px) saturate(120%)')}>
          <h2 id="h-story" style={sx(`${eyebrow}; color: var(--meta)`)}>Baymax's {v.rangeWord} story</h2>
          <p style={sx(`font-family: ${FONT}; font-size: 20px; font-weight: 500; line-height: 1.45; margin-top: 12px`)}>{v.story}</p>
          <button onClick={v.askStory} style={sx('width: 100%; margin-top: 32px; min-height: 50px; padding: 0 22px; border-radius: 999px; border: 0; background: var(--cta-bg); color: var(--cta-fg); font-size: 17px; font-weight: 500; letter-spacing: 0; box-shadow: var(--cta-shadow); cursor: pointer')}>Ask Baymax why</button>
        </section>
        </div>

        <section aria-labelledby="h-meds" style={sx(card)}>
          <div style={sx(cardHead)}><h2 id="h-meds" style={sx(cardLabel)}>Medicines this week</h2><p style={sx('font-size: 14px; color: var(--ok-2)')}>19 of 20 taken</p></div>
          <div role="img" aria-label="All morning doses taken. Sunday afternoon taken late. Sunday night missed. Monday night still due." style={sx('display: grid; grid-template-columns: 84px repeat(7, minmax(0, 1fr)); column-gap: 6px; row-gap: 8px; align-items: center')}>
            {v.medGrid.map((c, i) => <span key={i} aria-hidden="true" style={sx(`height: ${c.hd ? 20 : 32}px; border-radius: 10px; box-sizing: border-box; border: ${c.bd || 0}; background: ${c.bg}; color: ${c.fg}; font-size: ${c.lab || c.hd ? 13 : 14}px; font-weight: ${c.lab || c.hd ? 400 : 600}; display: flex; align-items: center; justify-content: ${c.j}`)}>{c.t}</span>)}
          </div>
          <p aria-hidden="true" style={sx('display: flex; gap: 20px; flex-wrap: wrap; font-size: 12px; color: var(--meta); margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--w-008)')}><span>✓ Taken</span><span>L Late</span><span>✕ Missed</span><span>· Due</span></p>
        </section>

        <section aria-labelledby="h-sleep" style={sx(card)}>
          <div style={sx(cardHead)}><h2 id="h-sleep" style={sx(cardLabel)}>Sleep</h2><p style={sx(meta)}>Average {v.sleepAvg}</p></div>
          <div role="img" aria-label={v.sleepAria} style={sx(`display: flex; align-items: flex-end; gap: ${v.barGap}; height: 100px`)}>
            {v.sleepBars.map((b, i) => <div key={i} aria-hidden="true" style={sx(`flex: 1; min-width: 0; border-radius: 999px; height: ${b.h}; background: ${b.c}`)} />)}
          </div>
          <p aria-hidden="true" style={sx('display: flex; justify-content: space-between; font-size: 12px; color: var(--meta); margin-top: 8px')}><span>{v.rStart}</span><span>Amber: under 6 hours</span><span>Today</span></p>
        </section>

        <section aria-labelledby="h-pat" style={sx(card)}>
          <div style={sx(cardHead)}><h2 id="h-pat" style={sx(cardLabel)}>A pattern I noticed</h2></div>
          <h3 style={sx('font-size: 16px; font-weight: 500; line-height: 1.4')}>Short nights lead to a tired voice</h3>
          <p style={sx(`${meta}; line-height: 1.5; margin-top: 4px`)}>{v.copy.patBody}</p>
          <div aria-hidden="true" style={sx('display: flex; gap: 8px; margin-top: 24px')}>
            {v.pairs.map(p => (
              <div key={p.d} style={sx('flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px')}>
                <span style={sx('height: 8px; border-radius: 4px; background: var(--chart-amber)')} />
                <span style={sx(`height: 8px; border-radius: 4px; background: ${p.c}`)} />
                <span style={sx('font-size: 12px; color: var(--faint); text-align: center; margin-top: 6px; white-space: nowrap')}>{p.d}</span>
              </div>
            ))}
          </div>
          <p aria-hidden="true" style={sx('display: flex; gap: 16px; flex-wrap: wrap; font-size: 12px; color: var(--meta); margin-top: 16px')}><span style={sx('display: flex; align-items: center; gap: 6px')}><span style={sx('width: 12px; height: 6px; border-radius: 4px; background: var(--chart-amber)')} />Short night</span><span style={sx('display: flex; align-items: center; gap: 6px')}><span style={sx('width: 12px; height: 6px; border-radius: 4px; background: var(--text-2)')} />Tired voice</span><span style={sx('display: flex; align-items: center; gap: 6px')}><span style={sx('width: 12px; height: 6px; border-radius: 4px; background: var(--w-014)')} />Sounded fine</span></p>
        </section>

        <section aria-labelledby="h-temp" style={sx(card)}>
          <div style={sx(cardHead)}><h2 id="h-temp" style={sx(cardLabel)}>Temperature</h2><p style={sx('font-size: 14px; color: var(--warn)')}>{v.tempNote}</p></div>
          <svg width="100%" height="130" viewBox="0 0 310 130" preserveAspectRatio="none" role="img" aria-label={v.tempAria} style={sx('display: block; margin-bottom: 8px')}>
            <rect x="0" y="62" width="310" height="34" rx="6" style={{ fill: 'var(--band)' }} />
            <polyline points={v.tempPts} fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <p aria-hidden="true" style={sx('display: flex; justify-content: space-between; font-size: 12px; color: var(--meta)')}><span>{v.rStart}</span><span>{v.copy.tempLegend}</span><span>Today</span></p>
        </section>

        <section aria-labelledby="h-rep" style={sx(`border-radius: 24px; padding: 20px 24px; background: var(--rep-bg); border: 0.5px solid var(--rep-bd); ${glassFx}; display: flex; gap: 16px; align-items: center`)}>
          <span aria-hidden="true" style={sx('flex: none; width: 32px; height: 32px; border-radius: 16px; background: rgba(52,211,153,0.16); color: var(--ok-2); font-size: 16px; font-weight: 600; display: flex; align-items: center; justify-content: center')}>✓</span>
          <div style={sx('flex: 1; min-width: 0')}>
            <h2 id="h-rep" style={sx('font-size: 16px; font-weight: 500; line-height: 1.4')}>Dr. Priya has these trends</h2>
            <p style={sx(`${meta}; line-height: 1.5; margin-top: 4px`)}>{v.copy.repBody}</p>
          </div>
        </section>
        {this.Toast(v)}
      </main>
    );
  }

  // Talk header: Baymax's face and name stay pinned at the top, and its current state
  // (listening, thinking, speaking) shows here as a small line instead of taking over the chat.
  TalkHeader(v) {
    const state = { 'Listening…': 'listen', 'Thinking…': 'think', 'Speaking': 'speak' }[v.talkTitle];
    const status = state ? v.talkTitle : 'Tamil or English';
    return (
      <header style={sx('flex: none; position: relative; display: flex; align-items: center; justify-content: center; min-height: 44px; padding: 12px 16px 8px')}>
        <button onClick={v.closeTalk} aria-label="Close and go back" style={sx(`${roundBtn}; position: absolute; left: 16px; top: 12px`)}><BackIcon /></button>
        <div style={sx('display: flex; align-items: center; gap: 10px; height: 44px; padding: 0 16px 0 6px; border-radius: 999px; border: 0.5px solid var(--btn2-bd); background: var(--btn2-bg); backdrop-filter: blur(20px) saturate(120%); -webkit-backdrop-filter: blur(20px) saturate(120%); box-shadow: var(--btn2-shadow)')}>
          <span aria-hidden="true" style={sx('position: relative; flex: none; width: 32px; height: 32px')}>
            {state === 'listen' && <span style={sx('position: absolute; inset: -3px; border-radius: 50%; border: 1.5px solid #67e8f9; animation: ring 1.6s ease-out infinite')} />}
            <span style={sx('position: absolute; left: 0; top: 0; width: 100px; height: 100px; transform: scale(0.32); transform-origin: 0 0; border-radius: 50px; background: radial-gradient(circle at 50% 35%, #1b1c24, #050507); border: 7px solid #9a9ca3; display: flex; align-items: center; justify-content: center; gap: 12px; box-sizing: border-box')}>
              {this.Eyes(v, false)}
            </span>
          </span>
          <span style={sx('display: flex; flex-direction: column; line-height: 1.2')}>
            <h1 style={sx(`font-family: ${FONT}; font-size: 15px; font-weight: 500`)}>Baymax</h1>
            <span aria-live="polite" style={sx('display: flex; align-items: center; gap: 5px; font-size: 12px; color: var(--meta)')}>
              {state === 'think' && <span aria-hidden="true" style={sx('display: flex; gap: 3px')}>{[0, 1, 2].map(i => <span key={i} style={sx(`width: 3px; height: 3px; border-radius: 2px; background: currentColor; animation: dot 1s ease-in-out ${i * 0.15}s infinite`)} />)}</span>}
              {(state === 'listen' || state === 'speak') && <span aria-hidden="true" style={sx('display: flex; gap: 2px; align-items: center; height: 10px')}>{[0, 1, 2, 3].map(i => <span key={i} style={sx(`display: block; width: 2px; height: 10px; border-radius: 1px; background: ${state === 'listen' ? '#0ea5c6' : 'currentColor'}; animation: wave 0.9s ease-in-out ${i * 0.12}s infinite`)} />)}</span>}
              {status}
            </span>
          </span>
        </div>
      </header>
    );
  }

  Talk(v) {
    return (
      <div role="dialog" aria-modal="true" aria-label="Talk to Baymax" className="aurora" style={sx('position: absolute; inset: 0; background: var(--talk-glow), var(--ground); box-shadow: 0 0 0 100vmax var(--ground); clip-path: inset(0 -100vmax); display: flex; flex-direction: column')}>
        {this.TalkHeader(v)}
        <div className="scr" ref={this.chatRef} style={sx('flex: 1; overflow-y: auto; padding: 16px 20px 20px; display: flex; flex-direction: column; gap: 12px; -webkit-mask-image: linear-gradient(to bottom, transparent 0, #000 20px); mask-image: linear-gradient(to bottom, transparent 0, #000 20px)')}>
          <div aria-hidden="true" style={sx('flex: 1')} />
          <p style={sx('font-size: 12px; line-height: 1.5; color: var(--meta)')}>Today, 7:42{'\u00a0'}pm</p>
          <div role="log" aria-live="polite" aria-label="Conversation" style={sx('display: flex; flex-direction: column')}>
            {v.msgs.map((m, i) => (
              <div key={m.id} style={sx(`display: flex; justify-content: ${m.side}; margin-top: ${i === 0 ? 0 : m.me ? 24 : 12}px`)}>
                <div style={sx(`${m.me ? 'max-width: 82%' : 'width: 100%'}; padding: ${m.me ? '10px 16px' : '0'}; border-radius: ${m.rad}; color: ${m.fg}; background: ${m.bg}; line-height: 1.55`)}>
                  <p><span className="sr">{m.who}: </span>{m.text}</p>
                  {m.isBars && (
                    <div role="img" aria-label="Sleep, last 7 nights: about 7 hours most nights, 5 hours Sunday, 5 and a half Monday." style={sx('display: flex; align-items: flex-end; gap: 8px; height: 64px; margin-top: 12px')}>
                      {m.bars.map(b => (
                        <div key={b.d} aria-hidden="true" style={sx('flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px')}>
                          <div style={sx(`width: 100%; border-radius: 6px; height: ${b.h}; background: ${b.c}`)} />
                          <div style={sx('font-size: 12px; color: var(--sub)')}>{b.d}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {m.isLine && <>
                    <svg width="100%" height="64" viewBox="0 0 230 70" preserveAspectRatio="none" role="img" aria-label={`Temperature over 7 days, steady near 36.7 degrees Celsius, rising to 37.7 today, above ${v.isAmma ? 'your' : 'her'} normal band.`} style={sx('display: block; margin-top: 12px; overflow: visible')}>
                      <rect x="0" y="34" width="230" height="22" rx="5" style={{ fill: 'var(--band)' }} />
                      <polyline points={m.pts} fill="none" stroke="var(--chart-amber)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
                    </svg>
                    <p style={sx('margin-top: 8px; font-size: 12px; color: var(--meta)')}>{v.copy.normalLegend}</p>
                  </>}
                  {m.isRows && (
                    <ul style={sx('list-style: none; margin: 12px 0 0; padding: 0; display: flex; flex-direction: column; gap: 6px')}>
                      {m.rows.map(r => (
                        <li key={r.k} style={sx('display: flex; gap: 10px; align-items: center; min-height: 40px; box-sizing: border-box; font-size: 14px; padding: 0 12px; border-radius: 12px; background: var(--w-006)')}>
                          <span aria-hidden="true" style={sx(`width: 8px; height: 8px; border-radius: 4px; background: ${r.c}`)} />
                          <span style={sx('flex: 1; color: var(--text-3)')}>{r.k}</span>
                          <span style={sx('font-weight: 600')}>{r.v}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {m.isLogged && (
                    <div style={sx('display: flex; align-items: center; gap: 12px; margin-top: 12px; padding: 10px 12px; border-radius: 14px; background: var(--info-bg); border: 1px solid var(--info-bd)')}>
                      <span aria-hidden="true" style={sx('flex: none; width: 30px; height: 30px; border-radius: 15px; background: #67e8f9; color: #0b0b12; font-size: 12px; font-weight: 600; display: flex; align-items: center; justify-content: center')}>{m.g}</span>
                      <div style={sx('flex: 1')}><p style={sx('font-weight: 600')}>{m.val}</p><p style={sx('font-size: 12px; color: var(--sub)')}>{v.copy.logged}</p></div>
                      <button onClick={v.goJournal} style={sx('min-height: 44px; padding: 0 18px; border-radius: 999px; border: 1px solid currentColor; background: var(--btn2-bg); backdrop-filter: blur(20px) saturate(120%); -webkit-backdrop-filter: blur(20px) saturate(120%); box-shadow: var(--btn2-inset); color: var(--text); font-size: 15px; font-weight: 500; letter-spacing: 0; cursor: pointer')}>View</button>
                    </div>
                  )}
                  {!m.me && <button type="button" className="read-aloud" onClick={m.read} aria-pressed={m.speaking} aria-label={m.speaking ? 'Stop reading this reply' : 'Read this reply aloud'} style={sx(`position: relative; display: inline-flex; align-items: center; gap: 6px; min-height: 32px; margin: 8px 0 0 -8px; padding: 0 8px; border: 0; border-radius: 999px; background: none; color: ${m.speaking ? 'var(--text)' : 'var(--meta)'}; font-size: 13px; cursor: pointer`)}>
                    {m.speaking
                      ? <span aria-hidden="true" style={sx('display: flex; gap: 2px; align-items: center; height: 14px')}>{[0, 1, 2, 3].map(i => <span key={i} style={sx(`display: block; width: 2px; height: 14px; border-radius: 1px; background: currentColor; animation: wave 0.9s ease-in-out ${i * 0.12}s infinite`)} />)}</span>
                      : <Icon name="volume" size={16} />}
                    {m.speaking ? 'Stop' : 'Read aloud'}
                  </button>}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={sx('padding: 4px 16px 22px; display: flex; flex-direction: column; gap: 8px')}>
          <div className="scr" style={sx('display: flex; gap: 8px; overflow-x: auto; margin: 0 -16px; padding: 4px 16px')}>
            {v.sugs.map(s => <button key={s.label} onClick={s.pick} style={sx(chip)}>{s.label}</button>)}
          </div>
          <form onSubmit={v.submit} className="chat-field" style={sx('display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 16px; border-radius: 999px; background: var(--field-bg); border: 1px solid var(--field-bd)')}>
            <label style={sx('flex: 1; display: flex')}>
              <span className="sr">Message Baymax</span>
              <input value={v.input} onChange={v.setInput} placeholder="Ask or log something" style={sx('flex: 1; min-width: 0; min-height: 44px; border: 0; background: transparent; font-size: 16px; color: var(--text)')} />
            </label>
            <button type="button" onClick={v.mic} aria-label="Speak to Baymax" className="mic-btn" style={sx('flex: none; width: 48px; height: 48px; border-radius: 24px; border: 0; background: var(--mic-bg); box-shadow: var(--mic-shadow); color: var(--mic-fg); cursor: pointer; display: flex; align-items: center; justify-content: center')}><MicIcon /></button>
          </form>
        </div>
      </div>
    );
  }

  Device(v) {
    const tile = `border-radius: 20px; padding: 16px; ${glass}`;
    const tLabel = 'display: block; font-size: 14px; color: var(--sub)';
    const big = `display: block; font-family: ${FONT}; font-size: 22px; font-weight: 600; margin-top: 4px`;
    const tHint = 'display: block; font-size: 14px; margin-top: 2px';
    return (
      <div role="dialog" aria-modal="true" aria-label="Baymax device" className="aurora" style={sx('position: absolute; inset: 0; background: var(--device-glow), var(--ground); box-shadow: 0 0 0 100vmax var(--ground); clip-path: inset(0 -100vmax); display: flex; flex-direction: column')}>
        <div className="scr" style={sx('flex: 1; overflow-y: auto; padding: 16px 20px 40px')}>
          <div style={sx('display: flex; align-items: center; gap: 12px; margin-left: -4px')}>
            <button onClick={v.closeDevice} aria-label="Close and go back" style={sx(roundBtn)}><BackIcon /></button>
            <span style={sx('margin-left: auto; display: flex; align-items: center; gap: 8px; height: 32px; padding: 0 12px; border-radius: 999px; background: var(--good-bg); border: 1px solid var(--good-bd); color: var(--ok); font-size: 14px; font-weight: 500')}>
              <span aria-hidden="true" className="live-dot" />Online
            </span>
          </div>
          <div style={sx('padding: 16px 0 24px')}>
            <h1 style={sx(`font-family: ${FONT}; font-size: 28px; font-weight: 500; letter-spacing: -0.01em; line-height: 1.1`)}>{v.copy.device}</h1>
            <p style={sx('font-size: 14px; font-weight: 400; color: var(--sub); margin-top: 6px')}>Bedroom · on the dock</p>
          </div>
          <main style={sx(`${page}; gap: 16px`)}>
            <div style={sx('display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px')}>
              <div style={sx('border-radius: 20px; padding: 16px; background: var(--good-bg); border: 1px solid var(--good-bd); backdrop-filter: blur(24px) saturate(120%); -webkit-backdrop-filter: blur(24px) saturate(120%)')}><span style={sx(tLabel)}>Battery</span><span style={sx(big)}>82%</span><span style={sx(`${tHint}; color: var(--ok)`)}>Charging</span></div>
              <button onClick={v.toggleMic} aria-pressed={v.micPressed} aria-label={`Microphone. ${v.micLabel}. ${v.micHint}`} style={sx(`position: relative; text-align: left; border-radius: 20px; padding: 16px; background: ${v.micBg}; border: 1px solid ${v.micBd}; cursor: pointer; backdrop-filter: blur(24px) saturate(120%); -webkit-backdrop-filter: blur(24px) saturate(120%)`)}>
                <span aria-hidden="true" style={sx(`position: absolute; top: 14px; right: 14px; width: 38px; height: 23px; border-radius: 12px; padding: 2px; box-sizing: border-box; background: ${v.micTrack}; transition: background .25s; display: flex`)}><span style={sx(`width: 19px; height: 19px; border-radius: 10px; background: ${v.micKnob}; display: block; transform: translateX(${v.micSide === 'flex-end' ? 15 : 0}px); box-shadow: 0 3px 8px var(--k-018), 0 1px 1px var(--k-012); transition: transform .25s cubic-bezier(.3,.7,.4,1)`)} /></span>
                <span style={sx(tLabel)}>Microphone</span>
                <span style={sx(big)}>{v.micLabel}</span>
                <span style={sx(`${tHint}; color: ${v.micC}`)}>{v.micHint}</span>
              </button>
              <div style={sx(tile)}>
                <span style={sx(tLabel)}>Voice volume</span>
                <div style={sx('display: flex; align-items: center; gap: 8px; margin-top: 8px')}>
                  <button onClick={v.volDown} aria-label="Lower volume" style={sx('width: 44px; height: 44px; border-radius: 999px; border: 0.5px solid var(--btn2-bd); background: var(--btn2-bg); backdrop-filter: blur(20px) saturate(120%); -webkit-backdrop-filter: blur(20px) saturate(120%); box-shadow: var(--btn2-shadow); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 18px')}>−</button>
                  <span aria-live="polite" style={sx(`flex: 1; text-align: center; font-family: ${FONT}; font-size: 20px; font-weight: 600`)}>{v.vol}</span>
                  <button onClick={v.volUp} aria-label="Raise volume" style={sx('width: 44px; height: 44px; border-radius: 999px; border: 0.5px solid var(--btn2-bd); background: var(--btn2-bg); backdrop-filter: blur(20px) saturate(120%); -webkit-backdrop-filter: blur(20px) saturate(120%); box-shadow: var(--btn2-shadow); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 18px')}>+</button>
                </div>
              </div>
              <div style={sx(tile)}><span style={sx(tLabel)}>Connection</span><span style={sx(big)}>Strong</span><span style={sx(`${tHint}; color: var(--meta)`)}>Data SIM</span></div>
            </div>
            <section aria-labelledby="h-rt" style={sx(card)}>
              <div style={sx(`${cardHead}; ${v.isAmma ? 'display: block; ' : ''}margin-bottom: 8px`)}><h2 id="h-rt" style={sx(cardLabel)}>{v.copy.routineTitle}</h2>{v.isAmma && <p style={sx(`${meta}; margin-top: 6px; line-height: 1.5`)}>{v.copy.routineNote}</p>}</div>
              <div style={sx('margin-bottom: -8px')}>
                {v.routine.map((r, i) => (
                  <div key={r.what} style={sx(`display: flex; align-items: center; gap: 12px; padding: 8px 0; border-top: ${i ? '1px solid var(--w-008)' : '0'}`)}>
                    <span style={sx('width: 64px; flex: none; font-size: 14px; color: var(--meta)')}>{r.t}</span>
                    <span style={sx('flex: 1; font-weight: 500')}>{r.what}</span>
                    {v.isAmma ? <span style={sx(`flex: none; min-width: 44px; text-align: right; font-size: 14px; font-weight: 500; color: ${r.state === 'On' ? 'var(--text-3)' : 'var(--faint)'}`)}>{r.state}</span> : (
                    <button onClick={r.toggle} role="switch" aria-checked={r.pressed} aria-label={`${r.what} at ${r.t}`} style={sx('width: 56px; height: 44px; border: 0; background: none; padding: 0; cursor: pointer; display: flex; align-items: center; justify-content: flex-end')}>
                        <span style={sx(`width: 40px; height: 24px; border-radius: 12px; padding: 2px; box-sizing: border-box; background: ${r.track}; transition: background .25s; display: flex`)}><span style={sx(`width: 20px; height: 20px; border-radius: 10px; background: ${r.knob}; display: block; transform: translateX(${r.side === 'flex-end' ? 16 : 0}px); box-shadow: 0 3px 8px var(--k-018), 0 1px 1px var(--k-012); transition: transform .25s cubic-bezier(.3,.7,.4,1)`)} /></span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
            <section aria-labelledby="h-meds-cfg" style={sx(card)}>
              <div style={sx(`${cardHead}; display: block; margin-bottom: 0`)}><h2 id="h-meds-cfg" style={sx(cardLabel)}>{v.copy.medsTitle}</h2><p style={sx(`${meta}; margin-top: 6px`)}>Set by Dr. Priya Raman, ACKO Clinic · 12 Nov</p></div>
              <div>
                <ul style={sx('list-style: none; margin: 0; padding: 0')}>
                  {v.medList.map((m, i) => (
                    <li key={m.name} style={sx(`display: flex; gap: 12px; align-items: flex-start; padding: 16px 0; border-top: ${i ? '1px solid var(--w-008)' : '0'}`)}>
                      <span style={sx('flex: 1; min-width: 0')}>
                        <span style={sx('display: block; font-size: 16px; font-weight: 500; line-height: 1.4')}>{m.name}</span>
                        <span style={sx(`display: block; ${meta}; font-weight: 400; margin-top: 4px`)}>{m.what}</span>
                      </span>
                      <span style={sx('text-align: right; font-size: 14px; color: var(--text-3); line-height: 1.6; white-space: nowrap')}>{m.times.map(t => <span key={t} style={sx('display: block')}>{t}</span>)}</span>
                    </li>
                  ))}
                </ul>
                <p style={sx(`${meta}; padding-top: 16px; border-top: 1px solid var(--w-008)`)}>{v.copy.doseNote}</p>
              </div>
            </section>
            <section aria-labelledby="h-share" style={sx(card)}>
              <div style={sx(cardHead)}><h2 id="h-share" style={sx(cardLabel)}>{v.copy.shareTitle}</h2></div>
              <div>
                <ul style={sx('list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; font-size: 16px')}>
                  <li style={sx('display: flex; gap: 12px')}><span aria-hidden="true" style={sx('color: var(--ok)')}>✓</span><span><span className="sr">Shared: </span>Daily summary and medicines</span></li>
                  <li style={sx('display: flex; gap: 12px')}><span aria-hidden="true" style={sx('color: var(--ok)')}>✓</span><span><span className="sr">Shared: </span>Health answers and emergencies</span></li>
                  <li style={sx('display: flex; gap: 12px; color: var(--sub)')}><span aria-hidden="true" style={sx('color: var(--bad)')}>✕</span><span>{v.copy.recordings}</span></li>
                </ul>
                <p style={sx(`${meta}; margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--w-008)`)}>{v.copy.shareNote}</p>
              </div>
            </section>
            <section aria-labelledby="h-look" style={sx(card)}>
              <div style={sx(`${cardHead}; display: block; margin-bottom: 20px`)}><h2 id="h-look" style={sx(cardLabel)}>Appearance</h2><p style={sx(`${meta}; margin-top: 6px`)}>How this app looks on this phone</p></div>
              <div role="radiogroup" aria-labelledby="h-look" style={sx('display: grid; grid-template-columns: 1fr 1fr; gap: 12px')}>
                {v.themes.map(t => (
                  <button key={t.k} role="radio" aria-checked={t.on} onClick={t.pick} style={sx(`text-align: left; padding: 12px; border-radius: 16px; cursor: pointer; background: transparent; border: ${t.on ? '2px solid var(--link)' : '1px solid var(--w-018)'}; display: flex; flex-direction: column; gap: 12px; color: inherit`)}>
                    <span aria-hidden="true" style={sx(`display: block; height: 72px; border-radius: 12px; padding: 10px; box-sizing: border-box; background: ${t.k === 'light' ? '#f2f6fa' : '#07080d'}; border: 1px solid ${t.k === 'light' ? 'rgba(37,34,37,0.10)' : 'rgba(255,255,255,0.12)'}`)}>
                      <span style={sx(`display: block; height: 8px; width: 55%; border-radius: 4px; background: ${t.k === 'light' ? '#1d1d1f' : '#f4f3f8'}`)} />
                      <span style={sx(`display: block; margin-top: 8px; height: 26px; border-radius: 8px; background: ${t.k === 'light' ? '#ffffff' : 'rgba(255,255,255,0.10)'}; border: 1px solid ${t.k === 'light' ? 'rgba(37,34,37,0.08)' : 'rgba(255,255,255,0.12)'}`)} />
                    </span>
                    <span style={sx('display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 16px; font-weight: 500')}>{t.label}
                      <span aria-hidden="true" style={sx(`width: 20px; height: 20px; border-radius: 10px; box-sizing: border-box; border: ${t.on ? '6px solid var(--link)' : '1.5px solid var(--faint)'}`)} />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    );
  }

  LogMenu(v) {
    const label = `font-family: ${FONT}; font-size: 14px; font-weight: 500; letter-spacing: 0; color: var(--text)`;
    const item = 'display: flex; align-items: center; gap: 16px; min-height: 52px; border: 0; background: none; cursor: pointer; padding: 0; animation: pop .28s ease-out both';
    return (
      <div role="dialog" aria-modal="true" aria-label={v.copy.logAria} style={sx('position: absolute; inset: 0; background: var(--dial-scrim); backdrop-filter: blur(24px) saturate(110%); -webkit-backdrop-filter: blur(24px) saturate(110%); box-shadow: 0 0 0 100vmax var(--dial-scrim); clip-path: inset(0 -100vmax)')}>
        <button onClick={v.closeLog} aria-label="Close log menu" tabIndex={-1} style={sx('position: absolute; inset: 0; border: 0; background: transparent; cursor: default')} />
        <div style={sx('position: absolute; right: 22px; bottom: 104px; display: flex; flex-direction: column; align-items: flex-end; gap: 12px')}>
          <button onClick={v.logByVoice} style={sx(item + '; animation-delay: .32s')}>
            <span style={sx(label)}>Tell Baymax</span>
            <span aria-hidden="true" className="mic-btn" style={sx('width: 52px; height: 52px; border-radius: 26px; background: var(--mic-bg); color: var(--mic-fg); display: flex; align-items: center; justify-content: center')}><MicIcon /></span>
          </button>
          {v.logTypes.map(t => (
            <button key={t.label} onClick={t.pick} style={sx(`${item}; animation-delay: ${t.delay}`)}>
              <span style={sx(label)}>{t.label}</span>
              <span aria-hidden="true" style={sx(`width: 52px; height: 52px; border-radius: 26px; background: var(--fab-item); border: 1px solid var(--w-018); color: var(--text-2); display: flex; align-items: center; justify-content: center; box-sizing: border-box`)}>{ENTRY_ICON[t.g] ? <Icon name={ENTRY_ICON[t.g]} size={20} /> : <Glyph g={t.g} size={20} />}</span>
            </button>
          ))}
        </div>
        <button onClick={v.closeLog} aria-label="Close log menu" style={sx('position: absolute; right: 16px; bottom: 24px; width: 64px; height: 64px; border-radius: 32px; border: 0.5px solid var(--float-bd); background: var(--float-bg); backdrop-filter: blur(20px) saturate(120%); -webkit-backdrop-filter: blur(20px) saturate(120%); box-shadow: var(--float-shadow); color: var(--text); cursor: pointer; display: flex; align-items: center; justify-content: center')}>
          <Icon name="close" />
        </button>
      </div>
    );
  }

  Sheet(v) {
    return (
      <BottomSheet title={v.sheetTitle} sub={v.sheetHint} onClose={v.closeSheet} onSubmit={v.save}
        icon={v.sheetG ? (ENTRY_ICON[v.sheetG] ? <Icon name={ENTRY_ICON[v.sheetG]} size={24} /> : <Glyph g={v.sheetG} size={24} />) : <Icon name="edit" size={24} />}
        primary={v.canDelete ? 'Save changes' : 'Save'}
        secondary={v.canDelete ? 'Delete entry' : null} onSecondary={v.del} secondaryTone="var(--bad)">
        <label style={sx(SHEET_LABEL)}>{v.fieldLabel}
          <span style={sx('display: flex; align-items: center; gap: 12px')}>
            <input autoFocus value={v.dVal} onChange={v.setVal} placeholder={v.fieldPh} style={sx('flex: 1; min-width: 0; ' + SHEET_FIELD)} />
            {v.fieldUnit && <span style={sx('flex: none; font-size: 16px; color: var(--text-3)')}>{v.fieldUnit}</span>}
          </span>
        </label>
        <label style={sx(SHEET_LABEL)}>Time<input value={v.dTime} onChange={v.setTime} placeholder="e.g. 7:42 pm" inputMode="text" autoComplete="off" style={sx(SHEET_FIELD)} /></label>
      </BottomSheet>
    );
  }

  NbSheet(v) {
    return (
      <BottomSheet title={v.copy.nbSheetTitle} sub={v.copy.nbFormNote} onClose={v.nbCancel} onSubmit={v.nbSave}
        icon={<Icon name="phone" size={24} />} primary="Save neighbour" primaryDisabled={!v.nbReady}>
        <label style={sx(SHEET_LABEL)}>Name<input autoFocus value={v.nbName} onChange={v.setNbName} autoComplete="off" placeholder="e.g. Lakshmi aunty" style={sx(SHEET_FIELD)} /></label>
        <label style={sx(SHEET_LABEL)}>Phone number<input value={v.nbPhone} onChange={v.setNbPhone} type="tel" inputMode="tel" autoComplete="off" placeholder="10-digit mobile" style={sx(SHEET_FIELD)} /></label>
      </BottomSheet>
    );
  }

  render() {
    const v = this.renderVals();
    return (
      <div className="phone" style={sx(`position: relative; font-family: ${FONT}; font-size: 16px; line-height: 1.45; color: var(--text); background: transparent`)}>

        <div className="scr" ref={this.scrollRef} style={sx(`position: absolute; inset: 0; overflow-y: auto; padding: 0 20px 184px; background: ${v.isHome ? 'var(--home-top)' : 'transparent'}`)}>
          <header style={sx('padding: 20px 0 24px; display: flex; align-items: center; gap: 12px')}>
            <div style={sx('flex: 1; min-width: 0')}>
              <p style={sx('font-size: 14px; color: var(--sub); margin-bottom: 6px')}>{v.pageSub}</p>
              <h1 style={sx(`font-family: ${FONT}; font-size: 28px; font-weight: 500; letter-spacing: -0.01em; line-height: 1.1`)}>{v.pageTitle}</h1>
            </div>
            <button onClick={v.openDevice} aria-label="Baymax settings" style={sx(roundBtn + '; flex: none')}>
              <Icon name="settings" size={22} />
            </button>
          </header>
          {v.isHome && this.Home(v)}
          {v.isJournal && this.Journal(v)}
          {v.isInsights && this.Insights(v)}
        </div>


        {v.showFab && (
          <button onClick={v.openLog} aria-label={v.copy.logAria} aria-expanded="false" style={sx('position: absolute; right: 16px; bottom: 24px; width: 64px; height: 64px; border-radius: 32px; background: var(--float-bg); backdrop-filter: blur(40px) saturate(120%); -webkit-backdrop-filter: blur(40px) saturate(120%); border: 0.5px solid var(--float-bd); box-shadow: var(--float-shadow); color: var(--text); cursor: pointer; display: flex; align-items: center; justify-content: center')}>
            <Icon name="plus" size={28} />
          </button>
        )}

        <nav aria-label="Main" style={sx('position: absolute; left: 16px; right: 92px; bottom: 24px; display: flex; gap: 2px; padding: 4px; border-radius: 32px; background: var(--float-bg); backdrop-filter: blur(40px) saturate(120%); -webkit-backdrop-filter: blur(40px) saturate(120%); border: 0.5px solid var(--float-bd); box-shadow: var(--float-shadow)')}>
          {v.tabs.map(t => (
            <button key={t.label} onClick={t.pick} aria-current={t.cur === 'page' ? 'page' : undefined} style={sx(`flex: 1; min-height: 56px; border: 0; border-radius: 28px; cursor: pointer; background: ${t.cur === 'page' ? 'var(--tab-on-bg)' : 'transparent'}; box-shadow: ${t.cur === 'page' ? 'var(--tab-on-shadow)' : 'none'}; color: ${t.cur === 'page' ? 'var(--tab-on-fg)' : 'var(--tab-off-fg)'}; font-size: 16px; font-weight: ${t.cur === 'page' ? 600 : 500}; display: flex; align-items: center; justify-content: center; transition: background 0.2s`)}>
              {t.label}
            </button>
          ))}
        </nav>

        {v.talkOpen && this.Talk(v)}
        {v.deviceOpen && this.Device(v)}
        {v.logOpen && this.LogMenu(v)}
        {v.sheetOpen && this.Sheet(v)}
        {v.nbForm && this.NbSheet(v)}
      </div>
    );
  }
}
