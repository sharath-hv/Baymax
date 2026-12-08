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
const Glyph = ({ g, size = 16 }) => GLYPH_ICON[g] ? <Icon name={GLYPH_ICON[g]} size={size} /> : g;
// iOS-style frosted glass: soft sheen, hairline edge, top highlight
const glassFx = 'backdrop-filter: blur(24px) saturate(160%); -webkit-backdrop-filter: blur(24px) saturate(160%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.10), 0 12px 32px rgba(0,0,0,0.28)';
const glass = `background: linear-gradient(160deg, rgba(255,255,255,0.10), rgba(255,255,255,0.035) 55%, rgba(255,255,255,0.05)); border: 0.5px solid rgba(255,255,255,0.16); ${glassFx}`;
const card = `border-radius: 24px; padding: 24px; ${glass}`;
const h2 = `font-family: ${FONT}; font-size: 18px; font-weight: 500`;
// Type and spacing roles shared by every screen.
const page = 'display: flex; flex-direction: column; gap: 40px';          // between sections
const section = 'display: flex; flex-direction: column; gap: 16px';       // section title to content, card to card
const cardTitle = `font-family: ${FONT}; font-size: 18px; font-weight: 600; line-height: 1.3`;
const cardHead = 'display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding-bottom: 20px; border-bottom: 1px solid rgba(255,255,255,0.08); margin-bottom: 24px';  // header row + separator inside a card
const cardLabel = `font-family: ${FONT}; font-size: 18px; font-weight: 500; line-height: 1.3`;  // names a card's contents
const eyebrow = 'font-size: 14px; font-weight: 500';
const body = 'font-size: 16px; line-height: 1.5; color: #c9c7d6';
const meta = 'font-size: 14px; color: #a3a2b5';
const chip = 'flex: none; white-space: nowrap; min-height: 44px; padding: 0 16px; border-radius: 999px; border: 1px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.05); font-size: 14px; cursor: pointer';
const roundBtn = 'width: 44px; height: 44px; border-radius: 999px; border: 0.5px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.10); backdrop-filter: blur(20px) saturate(160%); -webkit-backdrop-filter: blur(20px) saturate(160%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.16), 0 4px 12px rgba(0,0,0,0.25); cursor: pointer; display: flex; align-items: center; justify-content: center';

export default class App extends BuddyLogic {
  Toast(v) {
    if (!v.toastOn) return null;
    return <p role="status" style={sx('font-size: 14px; color: #a7f3d0; padding: 12px 16px; border-radius: 14px; background: rgba(74,222,128,0.12); border: 1px solid rgba(74,222,128,0.3)')}>{v.toast}</p>;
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
          <div style={sx('width: 100%; box-sizing: border-box; display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 8px; border-radius: 999px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16)')}>
            <button onClick={v.openTalk} style={sx('flex: 1; min-height: 48px; border: 0; background: none; text-align: left; padding: 0 10px; color: #c9c7d6; cursor: text; font-size: 16px')}>{v.copy.askBar}</button>
            <button onClick={v.micHome} aria-label="Talk to Baymax" style={sx('width: 48px; height: 48px; border-radius: 24px; border: 0; background: linear-gradient(135deg,#8b6dff,#2f9fe0); box-shadow: inset 0 1px 0 rgba(255,255,255,0.35), 0 4px 14px rgba(124,92,255,0.35); color: #ffffff; cursor: pointer; display: flex; align-items: center; justify-content: center')}><MicIcon /></button>
          </div>
        </section>

        <div className="home-sheet" style={sx('margin: 16px -20px -184px; padding: 32px 20px 184px; border-radius: 0; background: radial-gradient(260px 220px at 88% 18%, rgba(124,92,255,0.20), rgba(124,92,255,0) 70%), radial-gradient(280px 260px at 6% 55%, rgba(56,189,248,0.10), rgba(56,189,248,0) 70%), radial-gradient(300px 260px at 90% 85%, rgba(167,139,250,0.12), rgba(167,139,250,0) 70%), linear-gradient(180deg, #141522 0%, #0d0e16 240px); border-top: 1px solid rgba(255,255,255,0.12); box-shadow: 0 -24px 48px rgba(0,0,0,0.45); display: flex; flex-direction: column; gap: 16px')}>
            <section aria-label="What I suggest" style={sx('display: flex; flex-direction: column; gap: 16px')}>
            <div role="region" aria-label={`Baymax suggests: ${v.actTitle}`} style={sx(`width: 100%; box-sizing: border-box; border-radius: 24px; padding: 24px; background: ${v.actBg}; border: 0.5px solid ${v.actBd}; ${glassFx}`)}>
              <p style={sx(`${eyebrow}; color: ${v.actC}`)}>{v.actTag}</p>
              <h3 style={sx(`${cardTitle}; margin-top: 8px`)}>{v.actTitle}</h3>
              <p style={sx(`${body}; margin-top: 8px`)}>{v.actBody}</p>
              {v.notBooked && <button onClick={v.book} style={sx('width: 100%; margin-top: 20px; min-height: 50px; padding: 0 22px; border-radius: 999px; border: 0; background: linear-gradient(180deg, #fcd34d, #f5b31c); color: #1a1205; font-size: 17px; font-weight: 600; letter-spacing: -0.01em; box-shadow: inset 0 1px 0 rgba(255,255,255,0.55), 0 6px 18px rgba(245,179,28,0.22); cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px')}>{v.actCta}</button>}
            </div>
            <div role="region" aria-labelledby="h-nb" style={sx(card)}>
              {!v.nbSent && <>
                <p style={sx(`${eyebrow}; color: #c4b5fd`)}>Emergency contact</p>
                <h3 id="h-nb" style={sx(`${cardTitle}; margin-top: 8px`)}>{v.copy.nbTitle}</h3>
                <p style={sx(`${body}; margin-top: 8px`)}>{v.copy.nbBody}</p>
              </>}
              {v.nbAsk && <button onClick={v.nbOpen} style={sx('width: 100%; margin-top: 20px; min-height: 50px; padding: 0 22px; border-radius: 999px; border: 0; background: linear-gradient(180deg, #ffffff, #e8e7ef); color: #0b0b12; font-size: 17px; font-weight: 600; letter-spacing: -0.01em; box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), 0 6px 18px rgba(0,0,0,0.28); cursor: pointer')}>Add neighbour</button>}
              {v.nbForm && <form onSubmit={v.nbSave} style={sx('display: flex; flex-direction: column; gap: 12px; margin-top: 20px')}>
                <label style={sx('display: flex; flex-direction: column; gap: 8px; font-size: 14px; color: #c9c7d6')}>Name<input autoFocus value={v.nbName} onChange={v.setNbName} autoComplete="off" placeholder="e.g. Lakshmi aunty" style={sx('min-height: 48px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.06); padding: 0 16px; font-size: 16px; color: #f4f3f8')} /></label>
                <label style={sx('display: flex; flex-direction: column; gap: 8px; font-size: 14px; color: #c9c7d6')}>Phone number<input value={v.nbPhone} onChange={v.setNbPhone} type="tel" inputMode="tel" autoComplete="off" placeholder="10-digit mobile" style={sx('min-height: 48px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.06); padding: 0 16px; font-size: 16px; color: #f4f3f8')} /></label>
                <p style={sx(`${meta}; line-height: 1.5`)}>{v.copy.nbFormNote}</p>
                <div style={sx('display: flex; gap: 8px; margin-top: 4px')}>
                  <button type="button" onClick={v.nbCancel} style={sx('min-height: 50px; padding: 0 22px; border-radius: 999px; border: 0.5px solid rgba(255,255,255,0.20); background: rgba(255,255,255,0.10); backdrop-filter: blur(20px) saturate(160%); -webkit-backdrop-filter: blur(20px) saturate(160%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.14); color: #f4f3f8; font-size: 17px; font-weight: 500; letter-spacing: -0.01em; cursor: pointer')}>Cancel</button>
                  <button type="submit" aria-disabled={!v.nbReady} style={sx(`flex: 1; min-height: 50px; padding: 0 22px; border-radius: 999px; border: 0; background: linear-gradient(180deg, #ffffff, #e8e7ef); color: #0b0b12; font-size: 17px; font-weight: 600; letter-spacing: -0.01em; box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), 0 6px 18px rgba(0,0,0,0.28); cursor: pointer; opacity: ${v.nbReady ? 1 : 0.5}`)}>Save</button>
                </div>
              </form>}
              {v.nbSent && <>
                <p style={sx(`${eyebrow}; color: ${v.isAmma ? '#86efac' : '#c4b5fd'}`)}>{v.copy.nbDoneTag}</p>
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
            <button onClick={v.goInsights} style={sx('border: 0; background: none; color: #c4b5fd; font-size: 14px; font-weight: 500; cursor: pointer; min-height: 44px; padding: 0 4px; margin-right: -4px')}>See trends</button>
          </div>
          <ul style={sx('list-style: none; margin: 0 0 -8px; padding: 0')}>
            {v.glance.map((t, i) => (
              <li key={t.label} style={sx(`min-height: 60px; display: flex; align-items: center; gap: 12px; padding: 8px 0; border-top: ${i ? '1px solid rgba(255,255,255,0.08)' : '0'}`)}>
                <span style={sx('flex: 1; color: #b8b7c8')}>{t.label}</span>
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
              <div aria-hidden="true" style={sx('position: absolute; left: 0; right: 0; top: 23px; height: 10px; border-radius: 5px; background: linear-gradient(90deg, rgba(167,139,250,0.4), rgba(255,255,255,0.10) 8%, rgba(255,255,255,0.10) 85%, rgba(255,255,255,0.04) 85%)')} />
              <div aria-hidden="true" style={sx('position: absolute; left: 85.6%; top: 12px; width: 2px; height: 32px; background: #f4f3f8; border-radius: 1px')} />
              {spreadOut(v.ribbon).map(r => (
                <button key={r.label} onClick={r.pick} aria-label={r.label} aria-pressed={r.pressed} style={sx(`position: absolute; left: ${r.left}; top: 6px; width: 44px; height: 44px; margin-left: -22px; border: 0; background: none; padding: 0; cursor: pointer; display: flex; align-items: center; justify-content: center`)}>
                  <span style={sx(`width: 28px; height: 28px; border-radius: 14px; border: 2px solid #07080d; background: ${r.c}; color: #0b0b12; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center; box-shadow: ${r.ring}`)}><Glyph g={r.g} /></span>
                </button>
              ))}
            </div>
            <div aria-hidden="true" style={sx('position: relative; height: 18px; font-size: 12px; color: #a3a2b5')}>
              {[['6 am', 0, '0'], ['noon', 37.5, '-50%'], ['6 pm', 75, '-50%'], ['now', 85.6, '-50%']].map(([t, at, shift]) => (
                <span key={t} style={sx(`position: absolute; left: ${at}%; transform: translateX(${shift}); white-space: nowrap`)}>{t}</span>
              ))}
            </div>
            <p aria-live="polite" style={sx('margin-top: 16px; padding: 12px 16px; border-radius: 16px; background: rgba(255,255,255,0.06); display: flex; gap: 12px; font-size: 14px')}><span style={sx('color: #a3a2b5; white-space: nowrap')}>{v.selTime}</span><span style={sx('flex: 1; font-weight: 500')}>{v.selText}</span></p>
        </section>

        <section aria-labelledby="h-doc" style={sx(card)}>
            <div style={sx(cardHead)}><h2 id="h-doc" style={sx(cardLabel)}>{v.copy.docCard}</h2></div>
            <div style={sx('display: flex; gap: 20px; align-items: center')}>
              <DoctorPhoto available />
              <div style={sx('flex: 1; min-width: 0')}>
                <h3 style={sx(cardTitle)}>Dr. Priya Raman<span className="sr">, available now</span></h3>
                <p style={sx('font-size: 14px; font-weight: 500; color: #8ec5d6; margin-top: 4px')}>General physician</p>
                <p style={sx(`${meta}; margin-top: 8px`)}>ACKO Clinic, Koramangala</p>
                <p style={sx(meta)}>Speaks Tamil, English</p>
              </div>
            </div>
            <dl style={sx('margin: 20px 0 0; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.08); display: flex; justify-content: space-between; align-items: baseline; gap: 12px; font-size: 14px')}>
              <dt style={sx('color: #a3a2b5')}>{v.docKey}</dt>
              <dd style={sx(`margin: 0; text-align: right; font-weight: 500; color: ${v.docC}`)}>{v.docStatus}</dd>
            </dl>
            {v.notBooked && <button onClick={v.book} style={sx('width: 100%; margin-top: 20px; min-height: 50px; padding: 0 22px; border-radius: 999px; border: 0; background: linear-gradient(180deg, #ffffff, #e8e7ef); color: #0b0b12; font-size: 17px; font-weight: 600; letter-spacing: -0.01em; box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), 0 6px 18px rgba(0,0,0,0.28); cursor: pointer')}>Book consultation</button>}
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
                <span style={sx('font-size: 12px; color: #8f8ea3')}>{d.dow}</span>
                <span style={sx(`font-family: ${FONT}; font-size: 18px; font-weight: 500`)}>{d.num}</span>
                <span aria-hidden="true" style={sx(`width: 5px; height: 5px; border-radius: 3px; background: ${d.dot}`)} />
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
            <p style={sx('margin-top: 6px; font-size: 14px; font-weight: 300; line-height: 1.5; color: #a3a2b5')}><span className="sr">Baymax says: </span>{v.daySummary}</p>
          </div>
          <ul style={sx('list-style: none; margin: 0 0 -8px; padding: 0')}>
            {v.entries.map((e, i) => (
              <li key={e.id}>
                {e.canEdit ? (
                  <button onClick={e.open} aria-label={e.aria} style={sx(`width: 100%; min-height: 77px; text-align: left; border: 0; border-top: ${i ? '1px solid rgba(255,255,255,0.07)' : '0'}; background: none; cursor: pointer; display: flex; gap: 16px; align-items: center; padding: 8px 0`)}>
                  <span aria-hidden="true" style={sx(`flex: none; width: 40px; height: 40px; border-radius: 12px; background: ${e.tint}; color: ${e.c}; font-size: 12px; font-weight: 600; letter-spacing: 0.02em; display: flex; align-items: center; justify-content: center`)}><Glyph g={e.g} size={18} /></span>
                  <span style={sx('flex: 1; min-width: 0')}><span style={sx('display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 500; line-height: 1.3')}>{e.title}<Icon name="edit" size={14} color="#8f8ea3" style={{ flex: 'none' }} /></span><span style={sx(`display: block; ${meta}; font-weight: 300; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`)}>{time12(e.t)} · {e.src}</span></span>
                  <span style={sx('text-align: right; white-space: nowrap')}><span style={sx(`display: block; font-family: ${FONT}; font-size: 16px; font-weight: 600; line-height: 1.3; color: ${e.vc}`)}>{e.val}</span>{e.stLabel && <span style={sx(`display: block; font-size: 12px; font-weight: 500; margin-top: 4px; color: ${e.vc}`)}>{e.stLabel}</span>}</span>
                  </button>
                ) : (
                  <div aria-label={e.aria} role="group" style={sx(`width: 100%; min-height: 77px; box-sizing: border-box; border-top: ${i ? '1px solid rgba(255,255,255,0.07)' : '0'}; display: flex; gap: 16px; align-items: center; padding: 8px 0`)}>
                  <span aria-hidden="true" style={sx(`flex: none; width: 40px; height: 40px; border-radius: 12px; background: ${e.tint}; color: ${e.c}; font-size: 12px; font-weight: 600; letter-spacing: 0.02em; display: flex; align-items: center; justify-content: center`)}><Glyph g={e.g} size={18} /></span>
                  <span style={sx('flex: 1; min-width: 0')}><span style={sx('display: flex; align-items: center; gap: 8px; font-size: 16px; font-weight: 500; line-height: 1.3')}>{e.title}</span><span style={sx(`display: block; ${meta}; font-weight: 300; margin-top: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis`)}>{time12(e.t)} · {e.src}</span></span>
                  <span style={sx('text-align: right; white-space: nowrap')}><span style={sx(`display: block; font-family: ${FONT}; font-size: 16px; font-weight: 600; line-height: 1.3; color: ${e.vc}`)}>{e.val}</span>{e.stLabel && <span style={sx(`display: block; font-size: 12px; font-weight: 500; margin-top: 4px; color: ${e.vc}`)}>{e.stLabel}</span>}</span>
                  </div>
                )}
              </li>
            ))}
            {v.noEntries && <li style={sx('padding: 20px 0; text-align: center; color: #a3a2b5')}>Nothing of this kind on this day.</li>}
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
        <div role="group" aria-label="Time range" style={sx('align-self: flex-start; display: flex; gap: 2px; padding: 4px; border-radius: 999px; background: rgba(255,255,255,0.06)')}>
          {v.ranges.map(r => <button key={r.label} onClick={r.pick} aria-pressed={r.pressed} aria-label={r.aria} style={sx(`min-height: 36px; min-width: 56px; padding: 0 14px; border: 0; border-radius: 999px; cursor: pointer; font-size: 14px; font-weight: 500; background: ${r.bg}; color: ${r.fg}`)}>{r.label}</button>)}
        </div>

        <section aria-labelledby="h-story" style={sx('border-radius: 24px; padding: 28px 24px 24px; background: linear-gradient(140deg, rgba(124,92,255,0.42), rgba(47,159,224,0.18)); border: 1px solid rgba(167,139,250,0.32)')}>
          <h2 id="h-story" style={sx(`${eyebrow}; color: #c9bffc`)}>Baymax's {v.rangeWord} story</h2>
          <p style={sx(`font-family: ${FONT}; font-size: 20px; font-weight: 500; line-height: 1.45; margin-top: 12px`)}>{v.story}</p>
          <button onClick={v.askStory} style={sx('width: 100%; margin-top: 32px; min-height: 50px; padding: 0 22px; border-radius: 999px; border: 0; background: linear-gradient(180deg, #ffffff, #e8e7ef); color: #0b0b12; font-size: 17px; font-weight: 600; letter-spacing: -0.01em; box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), 0 6px 18px rgba(0,0,0,0.28); cursor: pointer')}>Ask Baymax why</button>
        </section>
        </div>

        <section aria-labelledby="h-meds" style={sx(card)}>
          <div style={sx(cardHead)}><h2 id="h-meds" style={sx(cardLabel)}>Medicines this week</h2><p style={sx('font-size: 14px; color: #86c9a0')}>19 of 20 taken</p></div>
          <div role="img" aria-label="All morning doses taken. Sunday afternoon taken late. Sunday night missed. Monday night still due." style={sx('display: grid; grid-template-columns: 84px repeat(7, minmax(0, 1fr)); column-gap: 6px; row-gap: 8px; align-items: center')}>
            {v.medGrid.map((c, i) => <span key={i} aria-hidden="true" style={sx(`height: ${c.hd ? 20 : 32}px; border-radius: 10px; box-sizing: border-box; border: ${c.bd || 0}; background: ${c.bg}; color: ${c.fg}; font-size: ${c.lab || c.hd ? 13 : 14}px; font-weight: ${c.lab || c.hd ? 400 : 600}; display: flex; align-items: center; justify-content: ${c.j}`)}>{c.t}</span>)}
          </div>
          <p aria-hidden="true" style={sx('display: flex; gap: 20px; flex-wrap: wrap; font-size: 12px; color: #a3a2b5; margin-top: 20px; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.08)')}><span>✓ Taken</span><span>L Late</span><span>✕ Missed</span><span>· Due</span></p>
        </section>

        <section aria-labelledby="h-sleep" style={sx(card)}>
          <div style={sx(cardHead)}><h2 id="h-sleep" style={sx(cardLabel)}>Sleep</h2><p style={sx(meta)}>Average {v.sleepAvg}</p></div>
          <div role="img" aria-label={v.sleepAria} style={sx(`display: flex; align-items: flex-end; gap: ${v.barGap}; height: 100px`)}>
            {v.sleepBars.map((b, i) => <div key={i} aria-hidden="true" style={sx(`flex: 1; min-width: 0; border-radius: 999px; height: ${b.h}; background: ${b.c}`)} />)}
          </div>
          <p aria-hidden="true" style={sx('display: flex; justify-content: space-between; font-size: 12px; color: #a3a2b5; margin-top: 8px')}><span>{v.rStart}</span><span>Amber: under 6 hours</span><span>Today</span></p>
        </section>

        <section aria-labelledby="h-pat" style={sx(card)}>
          <div style={sx(cardHead)}><h2 id="h-pat" style={sx(cardLabel)}>A pattern I noticed</h2></div>
          <h3 style={sx('font-size: 16px; font-weight: 500; line-height: 1.4')}>Short nights lead to a tired voice</h3>
          <p style={sx(`${meta}; line-height: 1.5; margin-top: 4px`)}>{v.copy.patBody}</p>
          <div aria-hidden="true" style={sx('display: flex; gap: 8px; margin-top: 24px')}>
            {v.pairs.map(p => (
              <div key={p.d} style={sx('flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 6px')}>
                <span style={sx('height: 8px; border-radius: 4px; background: #e6c46a')} />
                <span style={sx(`height: 8px; border-radius: 4px; background: ${p.c}`)} />
                <span style={sx('font-size: 12px; color: #8f8ea3; text-align: center; margin-top: 6px; white-space: nowrap')}>{p.d}</span>
              </div>
            ))}
          </div>
          <p aria-hidden="true" style={sx('display: flex; gap: 16px; flex-wrap: wrap; font-size: 12px; color: #a3a2b5; margin-top: 16px')}><span style={sx('display: flex; align-items: center; gap: 6px')}><span style={sx('width: 12px; height: 6px; border-radius: 3px; background: #e6c46a')} />Short night</span><span style={sx('display: flex; align-items: center; gap: 6px')}><span style={sx('width: 12px; height: 6px; border-radius: 3px; background: #a78bfa')} />Tired voice</span><span style={sx('display: flex; align-items: center; gap: 6px')}><span style={sx('width: 12px; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.14)')} />Sounded fine</span></p>
        </section>

        <section aria-labelledby="h-temp" style={sx(card)}>
          <div style={sx(cardHead)}><h2 id="h-temp" style={sx(cardLabel)}>Temperature</h2><p style={sx('font-size: 14px; color: #fcd34d')}>{v.tempNote}</p></div>
          <svg width="100%" height="130" viewBox="0 0 310 130" preserveAspectRatio="none" role="img" aria-label={v.tempAria} style={sx('display: block; margin-bottom: 8px')}>
            <rect x="0" y="62" width="310" height="34" rx="6" fill="rgba(255,255,255,0.10)" />
            <polyline points={v.tempPts} fill="none" stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          </svg>
          <p aria-hidden="true" style={sx('display: flex; justify-content: space-between; font-size: 12px; color: #a3a2b5')}><span>{v.rStart}</span><span>{v.copy.tempLegend}</span><span>Today</span></p>
        </section>

        <section aria-labelledby="h-rep" style={sx(`border-radius: 24px; padding: 20px 24px; background: linear-gradient(160deg, rgba(52,211,153,0.14), rgba(52,211,153,0.04)); border: 0.5px solid rgba(52,211,153,0.30); ${glassFx}; display: flex; gap: 16px; align-items: center`)}>
          <span aria-hidden="true" style={sx('flex: none; width: 32px; height: 32px; border-radius: 16px; background: rgba(52,211,153,0.16); color: #86c9a0; font-size: 16px; font-weight: 600; display: flex; align-items: center; justify-content: center')}>✓</span>
          <div style={sx('flex: 1; min-width: 0')}>
            <h2 id="h-rep" style={sx('font-size: 16px; font-weight: 500; line-height: 1.4')}>Dr. Priya has these trends</h2>
            <p style={sx(`${meta}; line-height: 1.5; margin-top: 4px`)}>{v.copy.repBody}</p>
          </div>
        </section>
        {this.Toast(v)}
      </main>
    );
  }

  Talk(v) {
    return (
      <div role="dialog" aria-modal="true" aria-label="Talk to Baymax" style={sx('position: absolute; inset: 0; background: radial-gradient(300px 360px at 50% 0%, rgba(124,92,255,0.45), rgba(124,92,255,0) 70%), #07080d; box-shadow: 0 0 0 100vmax #07080d; clip-path: inset(0 -100vmax); display: flex; flex-direction: column')}>
<div className="scr" ref={this.chatRef} style={sx('flex: 1; overflow-y: auto; padding: 16px 20px 16px; display: flex; flex-direction: column; gap: 16px')}>
          <div style={sx('display: flex; align-items: center; gap: 12px; margin-left: -4px')}>
            <button onClick={v.closeTalk} aria-label="Close and go back" style={sx(roundBtn)}><BackIcon /></button>
            <h1 style={sx(`flex: 1; font-family: ${FONT}; font-size: 20px; font-weight: 500`)}>Talk to Baymax</h1>
          </div>
          <div style={sx('display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 6px 0 4px')}>
            <div aria-hidden="true" style={sx('position: relative; width: 110px; height: 110px; display: flex; align-items: center; justify-content: center')}>
              {v.isListening && <>
                <span style={sx('position: absolute; inset: 0; border-radius: 55px; border: 2px solid #67e8f9; animation: ring 1.4s ease-out infinite')} />
                <span style={sx('position: absolute; inset: 0; border-radius: 55px; border: 2px solid #a78bfa; animation: ring 1.4s ease-out .7s infinite')} />
              </>}
              <span style={sx(`width: 100px; height: 100px; border-radius: 50px; background: radial-gradient(circle at 50% 35%, #1b1c24, #050507); border: 4px solid #9a9ca3; display: flex; align-items: center; justify-content: center; gap: 12px; box-shadow: 0 0 40px ${v.faceGlow}; box-sizing: border-box`)}>
                {this.Eyes(v, false)}
              </span>
            </div>
            <p aria-live="polite" style={sx(`font-family: ${FONT}; font-size: 20px; font-weight: 500`)}>{v.talkTitle}</p>
            <p style={sx('font-size: 14px; color: #b8b7c8; text-align: center')}>I speak Tamil and English. Every answer also appears as text.</p>
            {v.showWave && (
              <div aria-hidden="true" style={sx('display: flex; gap: 4px; align-items: center; height: 26px')}>
                {v.waveBars.map((w, i) => <span key={i} style={sx(`display: block; width: 4px; height: 26px; border-radius: 2px; background: ${w.c}; animation: wave 0.9s ease-in-out infinite; animation-delay: ${w.d}`)} />)}
              </div>
            )}
          </div>
          <div role="log" aria-live="polite" aria-label="Conversation" style={sx('display: flex; flex-direction: column; gap: 12px')}>
            {v.msgs.map(m => (
              <div key={m.id} style={sx(`display: flex; justify-content: ${m.side}`)}>
                <div style={sx(`max-width: 86%; padding: 12px 16px; border-radius: ${m.rad}; background: ${m.bg}; border: 1px solid ${m.bd}`)}>
                  <p><span className="sr">{m.who}: </span>{m.text}</p>
                  {m.isBars && (
                    <div role="img" aria-label="Sleep, last 7 nights: about 7 hours most nights, 5 hours Sunday, 5 and a half Monday." style={sx('display: flex; align-items: flex-end; gap: 8px; height: 64px; margin-top: 12px')}>
                      {m.bars.map(b => (
                        <div key={b.d} aria-hidden="true" style={sx('flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px')}>
                          <div style={sx(`width: 100%; border-radius: 6px; height: ${b.h}; background: ${b.c}`)} />
                          <div style={sx('font-size: 12px; color: #b8b7c8')}>{b.d}</div>
                        </div>
                      ))}
                    </div>
                  )}
                  {m.isLine && <>
                    <svg width="230" height="70" viewBox="0 0 230 70" role="img" aria-label={`Temperature over 7 days, steady near 36.7 degrees Celsius, rising to 37.7 today, above ${v.isAmma ? 'your' : 'her'} normal band.`} style={sx('display: block; margin-top: 12px; max-width: 100%')}>
                      <rect x="0" y="34" width="230" height="22" rx="5" fill="rgba(255,255,255,0.10)" />
                      <polyline points={m.pts} fill="none" stroke="#fbbf24" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <p style={sx('font-size: 12px; color: #b8b7c8')}>{v.copy.normalLegend}</p>
                  </>}
                  {m.isRows && (
                    <ul style={sx('list-style: none; margin: 10px 0 0; padding: 0; display: flex; flex-direction: column; gap: 8px')}>
                      {m.rows.map(r => (
                        <li key={r.k} style={sx('display: flex; gap: 8px; align-items: center; font-size: 14px; padding: 8px 10px; border-radius: 10px; background: rgba(255,255,255,0.06)')}>
                          <span aria-hidden="true" style={sx(`width: 8px; height: 8px; border-radius: 4px; background: ${r.c}`)} />
                          <span style={sx('flex: 1; color: #dcdae6')}>{r.k}</span>
                          <span style={sx('font-weight: 600')}>{r.v}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {m.isLogged && (
                    <div style={sx('display: flex; align-items: center; gap: 12px; margin-top: 12px; padding: 10px 12px; border-radius: 14px; background: rgba(103,232,249,0.12); border: 1px solid rgba(103,232,249,0.35)')}>
                      <span aria-hidden="true" style={sx('flex: none; width: 30px; height: 30px; border-radius: 15px; background: #67e8f9; color: #0b0b12; font-size: 12px; font-weight: 700; display: flex; align-items: center; justify-content: center')}>{m.g}</span>
                      <div style={sx('flex: 1')}><p style={sx('font-weight: 600')}>{m.val}</p><p style={sx('font-size: 12px; color: #b8b7c8')}>{v.copy.logged}</p></div>
                      <button onClick={v.goJournal} style={sx('min-height: 44px; padding: 0 18px; border-radius: 999px; border: 0.5px solid rgba(255,255,255,0.20); background: rgba(255,255,255,0.10); backdrop-filter: blur(20px) saturate(160%); -webkit-backdrop-filter: blur(20px) saturate(160%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.14); color: #f4f3f8; font-size: 15px; font-weight: 500; letter-spacing: -0.01em; cursor: pointer')}>View</button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div style={sx('padding: 8px 16px 22px; display: flex; flex-direction: column; gap: 12px; border-top: 1px solid rgba(255,255,255,0.08); background: rgba(10,11,18,0.92)')}>
          <div className="scr" style={sx('display: flex; gap: 8px; overflow-x: auto; margin: 0 -16px; padding: 0 16px')}>
            {v.sugs.map(s => <button key={s.label} onClick={s.pick} style={sx(chip)}>{s.label}</button>)}
          </div>
          <form onSubmit={v.submit} style={sx('display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 16px; border-radius: 999px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.16)')}>
            <label style={sx('flex: 1; display: flex')}>
              <span className="sr">Message Baymax</span>
              <input value={v.input} onChange={v.setInput} placeholder="Ask or log something" style={sx('flex: 1; min-width: 0; min-height: 44px; border: 0; background: transparent; font-size: 16px; color: #f4f3f8; outline-offset: 4px')} />
            </label>
            <button type="button" onClick={v.mic} aria-label="Speak to Baymax" style={sx('flex: none; width: 48px; height: 48px; border-radius: 24px; border: 0; background: linear-gradient(135deg,#8b6dff,#2f9fe0); box-shadow: inset 0 1px 0 rgba(255,255,255,0.35), 0 4px 14px rgba(124,92,255,0.35); color: #ffffff; cursor: pointer; display: flex; align-items: center; justify-content: center')}><MicIcon /></button>
          </form>
        </div>
      </div>
    );
  }

  Device(v) {
    const tile = `border-radius: 20px; padding: 16px; ${glass}`;
    const tLabel = 'display: block; font-size: 14px; color: #b8b7c8';
    const big = `display: block; font-family: ${FONT}; font-size: 22px; font-weight: 600; margin-top: 4px`;
    const tHint = 'display: block; font-size: 14px; margin-top: 2px';
    return (
      <div role="dialog" aria-modal="true" aria-label="Baymax device" style={sx('position: absolute; inset: 0; background: radial-gradient(300px 360px at 50% 0%, rgba(56,189,248,0.22), rgba(56,189,248,0) 70%), #07080d; box-shadow: 0 0 0 100vmax #07080d; clip-path: inset(0 -100vmax); display: flex; flex-direction: column')}>
        <div className="scr" style={sx('flex: 1; overflow-y: auto; padding: 16px 20px 40px')}>
          <div style={sx('display: flex; align-items: center; gap: 12px; margin-left: -4px')}>
            <button onClick={v.closeDevice} aria-label="Close and go back" style={sx(roundBtn)}><BackIcon /></button>
            <span style={sx('margin-left: auto; display: flex; align-items: center; gap: 8px; height: 32px; padding: 0 12px; border-radius: 999px; background: rgba(74,222,128,0.12); border: 1px solid rgba(74,222,128,0.35); color: #86efac; font-size: 14px; font-weight: 500')}>
              <span aria-hidden="true" className="live-dot" />Online
            </span>
          </div>
          <div style={sx('padding: 16px 0 24px')}>
            <h1 style={sx(`font-family: ${FONT}; font-size: 28px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.1`)}>{v.copy.device}</h1>
            <p style={sx('font-size: 14px; font-weight: 300; color: #b8b7c8; margin-top: 6px')}>Bedroom · on the dock</p>
          </div>
          <main style={sx(`${page}; gap: 16px`)}>
            <div style={sx('display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px')}>
              <div style={sx('border-radius: 20px; padding: 16px; background: rgba(74,222,128,0.12); border: 1px solid rgba(74,222,128,0.35)')}><span style={sx(tLabel)}>Battery</span><span style={sx(big)}>82%</span><span style={sx(`${tHint}; color: #86efac`)}>Charging</span></div>
              <button onClick={v.toggleMic} aria-pressed={v.micPressed} aria-label={`Microphone. ${v.micLabel}. ${v.micHint}`} style={sx(`position: relative; text-align: left; border-radius: 20px; padding: 16px; background: ${v.micBg}; border: 1px solid ${v.micBd}; cursor: pointer`)}>
                <span aria-hidden="true" style={sx(`position: absolute; top: 14px; right: 14px; width: 38px; height: 23px; border-radius: 12px; padding: 2px; box-sizing: border-box; background: ${v.micTrack}; transition: background .25s; display: flex`)}><span style={sx(`width: 19px; height: 19px; border-radius: 10px; background: ${v.micKnob}; display: block; transform: translateX(${v.micSide === 'flex-end' ? 15 : 0}px); box-shadow: 0 3px 8px rgba(0,0,0,0.18), 0 1px 1px rgba(0,0,0,0.12); transition: transform .25s cubic-bezier(.3,.7,.4,1)`)} /></span>
                <span style={sx(tLabel)}>Microphone</span>
                <span style={sx(big)}>{v.micLabel}</span>
                <span style={sx(`${tHint}; color: ${v.micC}`)}>{v.micHint}</span>
              </button>
              <div style={sx(tile)}>
                <span style={sx(tLabel)}>Voice volume</span>
                <div style={sx('display: flex; align-items: center; gap: 8px; margin-top: 8px')}>
                  <button onClick={v.volDown} aria-label="Lower volume" style={sx('width: 44px; height: 44px; border-radius: 999px; border: 0.5px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.10); backdrop-filter: blur(20px) saturate(160%); -webkit-backdrop-filter: blur(20px) saturate(160%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.16), 0 4px 12px rgba(0,0,0,0.25); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 18px')}>−</button>
                  <span aria-live="polite" style={sx(`flex: 1; text-align: center; font-family: ${FONT}; font-size: 20px; font-weight: 600`)}>{v.vol}</span>
                  <button onClick={v.volUp} aria-label="Raise volume" style={sx('width: 44px; height: 44px; border-radius: 999px; border: 0.5px solid rgba(255,255,255,0.18); background: rgba(255,255,255,0.10); backdrop-filter: blur(20px) saturate(160%); -webkit-backdrop-filter: blur(20px) saturate(160%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.16), 0 4px 12px rgba(0,0,0,0.25); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 18px')}>+</button>
                </div>
              </div>
              <div style={sx(tile)}><span style={sx(tLabel)}>Connection</span><span style={sx(big)}>Strong</span><span style={sx(`${tHint}; color: #a3a2b5`)}>Data SIM</span></div>
            </div>
            <section aria-labelledby="h-rt" style={sx(card)}>
              <div style={sx(`${cardHead}; ${v.isAmma ? 'display: block; ' : ''}margin-bottom: 8px`)}><h2 id="h-rt" style={sx(cardLabel)}>{v.copy.routineTitle}</h2>{v.isAmma && <p style={sx(`${meta}; margin-top: 6px; line-height: 1.5`)}>{v.copy.routineNote}</p>}</div>
              <div style={sx('margin-bottom: -8px')}>
                {v.routine.map((r, i) => (
                  <div key={r.what} style={sx(`display: flex; align-items: center; gap: 12px; padding: 8px 0; border-top: ${i ? '1px solid rgba(255,255,255,0.08)' : '0'}`)}>
                    <span style={sx('width: 64px; flex: none; font-size: 14px; color: #a3a2b5')}>{r.t}</span>
                    <span style={sx('flex: 1; font-weight: 500')}>{r.what}</span>
                    {v.isAmma ? <span style={sx(`flex: none; min-width: 44px; text-align: right; font-size: 14px; font-weight: 500; color: ${r.state === 'On' ? '#dcdae6' : '#8f8ea3'}`)}>{r.state}</span> : (
                    <button onClick={r.toggle} role="switch" aria-checked={r.pressed} aria-label={`${r.what} at ${r.t}`} style={sx('width: 56px; height: 44px; border: 0; background: none; padding: 0; cursor: pointer; display: flex; align-items: center; justify-content: flex-end')}>
                        <span style={sx(`width: 40px; height: 24px; border-radius: 12px; padding: 2px; box-sizing: border-box; background: ${r.track}; transition: background .25s; display: flex`)}><span style={sx(`width: 20px; height: 20px; border-radius: 10px; background: ${r.knob}; display: block; transform: translateX(${r.side === 'flex-end' ? 16 : 0}px); box-shadow: 0 3px 8px rgba(0,0,0,0.18), 0 1px 1px rgba(0,0,0,0.12); transition: transform .25s cubic-bezier(.3,.7,.4,1)`)} /></span>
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
                    <li key={m.name} style={sx(`display: flex; gap: 12px; align-items: flex-start; padding: 16px 0; border-top: ${i ? '1px solid rgba(255,255,255,0.08)' : '0'}`)}>
                      <span style={sx('flex: 1; min-width: 0')}>
                        <span style={sx('display: block; font-size: 16px; font-weight: 500; line-height: 1.4')}>{m.name}</span>
                        <span style={sx(`display: block; ${meta}; font-weight: 300; margin-top: 4px`)}>{m.what}</span>
                      </span>
                      <span style={sx('text-align: right; font-size: 14px; color: #dcdae6; line-height: 1.6; white-space: nowrap')}>{m.times.map(t => <span key={t} style={sx('display: block')}>{t}</span>)}</span>
                    </li>
                  ))}
                </ul>
                <p style={sx(`${meta}; padding-top: 16px; border-top: 1px solid rgba(255,255,255,0.08)`)}>{v.copy.doseNote}</p>
              </div>
            </section>
            <section aria-labelledby="h-share" style={sx(card)}>
              <div style={sx(cardHead)}><h2 id="h-share" style={sx(cardLabel)}>{v.copy.shareTitle}</h2></div>
              <div>
                <ul style={sx('list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 12px; font-size: 16px')}>
                  <li style={sx('display: flex; gap: 12px')}><span aria-hidden="true" style={sx('color: #86efac')}>✓</span><span><span className="sr">Shared: </span>Daily summary and medicines</span></li>
                  <li style={sx('display: flex; gap: 12px')}><span aria-hidden="true" style={sx('color: #86efac')}>✓</span><span><span className="sr">Shared: </span>Health answers and emergencies</span></li>
                  <li style={sx('display: flex; gap: 12px; color: #b8b7c8')}><span aria-hidden="true" style={sx('color: #fca5a5')}>✕</span><span>{v.copy.recordings}</span></li>
                </ul>
                <p style={sx(`${meta}; margin-top: 16px; padding-top: 12px; border-top: 1px solid rgba(255,255,255,0.08)`)}>{v.copy.shareNote}</p>
              </div>
            </section>
          </main>
        </div>
      </div>
    );
  }

  LogMenu(v) {
    const label = `font-family: ${FONT}; font-size: 14px; font-weight: 700; letter-spacing: 0.06em; color: #f4f3f8`;
    const item = 'display: flex; align-items: center; gap: 16px; min-height: 52px; border: 0; background: none; cursor: pointer; padding: 0; animation: pop .28s ease-out both';
    return (
      <div role="dialog" aria-modal="true" aria-label={v.copy.logAria} style={sx('position: absolute; inset: 0; background: rgba(3,3,8,0.8); backdrop-filter: blur(10px); box-shadow: 0 0 0 100vmax rgba(3,3,8,0.8); clip-path: inset(0 -100vmax)')}>
        <button onClick={v.closeLog} aria-label="Close log menu" tabIndex={-1} style={sx('position: absolute; inset: 0; border: 0; background: transparent; cursor: default')} />
        <div style={sx('position: absolute; right: 22px; bottom: 104px; display: flex; flex-direction: column; align-items: flex-end; gap: 12px')}>
          <button onClick={v.logByVoice} style={sx(item + '; animation-delay: .32s')}>
            <span style={sx(label)}>TELL BUDDY</span>
            <span aria-hidden="true" style={sx('width: 52px; height: 52px; border-radius: 26px; background: linear-gradient(135deg,#7c5cff,#2f9fe0); color: #ffffff; display: flex; align-items: center; justify-content: center')}><MicIcon /></span>
          </button>
          {v.logTypes.map(t => (
            <button key={t.label} onClick={t.pick} style={sx(`${item}; animation-delay: ${t.delay}`)}>
              <span style={sx(label)}>{t.caps}</span>
              <span aria-hidden="true" style={sx(`width: 52px; height: 52px; border-radius: 26px; background: #3a3c4c; border: 1px solid rgba(255,255,255,0.18); color: ${t.c}; font-size: 14px; font-weight: 700; display: flex; align-items: center; justify-content: center; box-sizing: border-box`)}><Glyph g={t.g} size={20} /></span>
            </button>
          ))}
        </div>
        <button onClick={v.closeLog} aria-label="Close log menu" style={sx('position: absolute; right: 16px; bottom: 24px; width: 64px; height: 64px; border-radius: 32px; border: 0.5px solid rgba(255,255,255,0.10); background: rgba(26,27,38,0.88); backdrop-filter: blur(20px) saturate(160%); -webkit-backdrop-filter: blur(20px) saturate(160%); box-shadow: inset 0 0.5px 0 rgba(255,255,255,0.14), 0 16px 40px rgba(0,0,0,0.5); color: #f4f3f8; cursor: pointer; display: flex; align-items: center; justify-content: center')}>
          <Icon name="close" />
        </button>
      </div>
    );
  }

  Sheet(v) {
    const field = 'min-height: 50px; border-radius: 16px; border: 1px solid rgba(255,255,255,0.22); background: rgba(255,255,255,0.06); padding: 0 16px; font-size: 16px; color: #f4f3f8';
    const lab = 'display: flex; flex-direction: column; gap: 8px; font-size: 14px; color: #c9c7d6';
    return (
      <div style={sx('position: absolute; inset: 0; background: rgba(3,3,8,0.7); backdrop-filter: blur(8px); box-shadow: 0 0 0 100vmax rgba(3,3,8,0.7); clip-path: inset(0 -100vmax); display: flex; align-items: flex-end')}>
        <form onSubmit={v.save} role="dialog" aria-modal="true" aria-label={v.sheetTitle} style={sx('width: 100%; border-radius: 32px 32px 0 0; padding: 14px 20px 30px; background: #12131c; border-top: 1px solid rgba(255,255,255,0.14); display: flex; flex-direction: column; gap: 12px')}>
          <div aria-hidden="true" style={sx('width: 40px; height: 4px; border-radius: 2px; background: rgba(255,255,255,0.25); margin: 0 auto 4px')} />
          <h2 style={sx(`font-family: ${FONT}; font-size: 22px; font-weight: 500`)}>{v.sheetTitle}</h2>
          <label style={sx(lab)}>{v.fieldLabel}
            <span style={sx('display: flex; align-items: center; gap: 8px')}>
              <input autoFocus value={v.dVal} onChange={v.setVal} placeholder={v.fieldPh} style={sx('flex: 1; min-width: 0; ' + field)} />
              <span style={sx('min-width: 44px; font-size: 16px; color: #dcdae6')}>{v.fieldUnit}</span>
            </span>
          </label>
          <label style={sx(lab)}>Time<input value={v.dTime} onChange={v.setTime} placeholder="e.g. 7:42 pm" inputMode="text" autoComplete="off" style={sx(field)} /></label>
          <p style={sx('font-size: 14px; color: #b8b7c8')}>{v.sheetHint}</p>
          <div style={sx('display: flex; gap: 8px')}>
            {v.canDelete && <button type="button" onClick={v.del} style={sx('min-height: 44px; padding: 0 18px; border-radius: 999px; border: 0.5px solid rgba(255,255,255,0.20); background: rgba(255,255,255,0.10); backdrop-filter: blur(20px) saturate(160%); -webkit-backdrop-filter: blur(20px) saturate(160%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.14); color: #fca5a5; font-size: 15px; font-weight: 500; letter-spacing: -0.01em; cursor: pointer')}>Delete</button>}
            <button type="button" onClick={v.closeSheet} style={sx('flex: 1; min-height: 50px; padding: 0 22px; border-radius: 999px; border: 0.5px solid rgba(255,255,255,0.20); background: rgba(255,255,255,0.10); backdrop-filter: blur(20px) saturate(160%); -webkit-backdrop-filter: blur(20px) saturate(160%); box-shadow: inset 0 1px 0 rgba(255,255,255,0.14); color: #f4f3f8; font-size: 17px; font-weight: 500; letter-spacing: -0.01em; cursor: pointer')}>Cancel</button>
            <button type="submit" style={sx('flex: 1; min-height: 50px; padding: 0 22px; border-radius: 999px; border: 0; background: linear-gradient(180deg, #ffffff, #e8e7ef); color: #0b0b12; font-size: 17px; font-weight: 600; letter-spacing: -0.01em; box-shadow: inset 0 1px 0 rgba(255,255,255,0.9), 0 6px 18px rgba(0,0,0,0.28); cursor: pointer')}>Save</button>
          </div>
        </form>
      </div>
    );
  }

  render() {
    const v = this.renderVals();
    return (
      <div className="phone" style={sx(`position: relative; font-family: ${FONT}; font-size: 16px; line-height: 1.45; color: #f4f3f8; background: transparent`)}>

        <div className="scr" ref={this.scrollRef} style={sx('position: absolute; inset: 0; overflow-y: auto; padding: 0 20px 184px')}>
          <header style={sx('padding: 20px 0 24px; display: flex; align-items: center; gap: 12px')}>
            <div style={sx('flex: 1; min-width: 0')}>
              <p style={sx('font-size: 14px; color: #b8b7c8; margin-bottom: 6px')}>{v.pageSub}</p>
              <h1 style={sx(`font-family: ${FONT}; font-size: 28px; font-weight: 500; letter-spacing: -0.02em; line-height: 1.1`)}>{v.pageTitle}</h1>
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
          <button onClick={v.openLog} aria-label={v.copy.logAria} aria-expanded="false" style={sx('position: absolute; right: 16px; bottom: 24px; width: 64px; height: 64px; border-radius: 32px; background: rgba(26,27,38,0.88); backdrop-filter: blur(40px) saturate(160%); -webkit-backdrop-filter: blur(40px) saturate(160%); border: 0.5px solid rgba(255,255,255,0.10); box-shadow: inset 0 0.5px 0 rgba(255,255,255,0.14), 0 16px 40px rgba(0,0,0,0.5); color: #f4f3f8; cursor: pointer; display: flex; align-items: center; justify-content: center')}>
            <Icon name="plus" size={28} />
          </button>
        )}

        <nav aria-label="Main" style={sx('position: absolute; left: 16px; right: 92px; bottom: 24px; display: flex; gap: 2px; padding: 4px; border-radius: 32px; background: rgba(26,27,38,0.88); backdrop-filter: blur(40px) saturate(160%); -webkit-backdrop-filter: blur(40px) saturate(160%); border: 0.5px solid rgba(255,255,255,0.10); box-shadow: inset 0 0.5px 0 rgba(255,255,255,0.14), 0 16px 40px rgba(0,0,0,0.5)')}>
          {v.tabs.map(t => (
            <button key={t.label} onClick={t.pick} aria-current={t.cur === 'page' ? 'page' : undefined} style={sx(`flex: 1; min-height: 56px; border: 0; border-radius: 28px; cursor: pointer; background: ${t.cur === 'page' ? 'rgba(255,255,255,0.13)' : 'transparent'}; color: ${t.cur === 'page' ? '#c4b5fd' : '#e4e3ee'}; font-size: 16px; font-weight: ${t.cur === 'page' ? 600 : 500}; display: flex; align-items: center; justify-content: center; transition: background 0.2s`)}>
              {t.label}
            </button>
          ))}
        </nav>

        {v.talkOpen && this.Talk(v)}
        {v.deviceOpen && this.Device(v)}
        {v.logOpen && this.LogMenu(v)}
        {v.sheetOpen && this.Sheet(v)}
      </div>
    );
  }
}
