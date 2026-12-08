// Demo-only switch between Karthik's app, Amma's app and Dr. Priya's clinic dashboard.
// A small tab on the right edge opens a side menu listing every interface.
// Each item is a plain link, so each view keeps its own page and address.
import React, { useEffect, useRef, useState } from 'react';
import { sx } from './sx.js';
import Icon from './icons/Icon.jsx';

const VIEWS = [
  { key: 'family', href: '/', label: "Karthik's app", hint: 'Son · family app', icon: 'mobile' },
  { key: 'amma', href: '/?as=amma', label: "Amma's app", hint: 'Parent · simple view', icon: 'mobile' },
  { key: 'clinic', href: '/clinic.html', label: 'ACKO Clinic portal', hint: 'Doctor · web dashboard', icon: 'doctor' },
];

const FONT = '"Euclid Circular B", Figtree, system-ui, sans-serif';

const Grid = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    {[[4, 4], [14, 4], [4, 14], [14, 14]].map(([x, y]) => <rect key={x + '-' + y} x={x} y={y} width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.5" />)}
  </svg>
);
const Tick = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12.5L10 17.5L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

export default function ViewSwitch({ current }) {
  const [open, setOpen] = useState(false);
  const btn = useRef(null), panel = useRef(null);

  useEffect(() => {
    if (!open) return;
    const first = panel.current && panel.current.querySelector('a, button');
    if (first) first.focus();
    const onKey = e => {
      if (e.key === 'Escape') { setOpen(false); btn.current && btn.current.focus(); }
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll('a, button');
        if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => { setOpen(false); btn.current && btn.current.focus(); };

  return (
    <div style={sx(`font-family: ${FONT}`)}>
      <style>{`
        .vs-tab { transition: padding .15s ease, background .15s ease }
        .vs-tab:hover { padding-right: 14px !important; background: #000 !important }
        .vs-item:hover { background: #f4f4f5 !important }
        .vs-tab:focus-visible, .vs-item:focus-visible, .vs-x:focus-visible { outline: 3px solid #0066cc; outline-offset: 2px }
        @media (max-width: 640px) {
          .vs-tab { padding: 12px 3px !important; border-radius: 10px 0 0 10px !important; box-shadow: 0 2px 8px rgba(0,0,0,0.16) !important }
          .vs-tab:hover { padding-right: 3px !important }
          .vs-tab::before { content: ''; position: absolute; top: 0; bottom: 0; right: 0; width: 44px }
          .vs-tab .vs-label { display: none }
        }
        @keyframes vs-in { from { transform: translateX(16px); opacity: 0 } to { transform: none; opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .vs-panel { animation: none !important } .vs-tab { transition: none } }
      `}</style>

      {/* The tab on the right edge */}
      <button ref={btn} className="vs-tab" onClick={() => setOpen(true)} aria-expanded={open} aria-controls="vs-panel" aria-label="Switch interface"
        style={sx('position: fixed; z-index: 90; right: 0; top: 50%; transform: translateY(-50%); display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 14px 10px; border: 0; border-radius: 12px 0 0 12px; background: #1d1d1f; color: #ffffff; cursor: pointer; box-shadow: 0 4px 16px rgba(0,0,0,0.18)')}>
        <Grid />
        <span className="vs-label" aria-hidden="true" style={sx('writing-mode: vertical-rl; transform: rotate(180deg); font-size: 13px; font-weight: 500; letter-spacing: 0.02em')}>Views</span>
      </button>

      {open && (
        <div onMouseDown={e => { if (e.target === e.currentTarget) close(); }} style={sx('position: fixed; inset: 0; z-index: 100; background: rgba(15,15,20,0.24)')}>
          <nav ref={panel} id="vs-panel" className="vs-panel" aria-label="Switch view"
            style={sx('position: absolute; right: 12px; top: 50%; transform: translateY(-50%); width: min(340px, calc(100vw - 24px)); box-sizing: border-box; padding: 20px; border-radius: 16px; background: #ffffff; color: #1d1d1f; box-shadow: 0 24px 64px rgba(0,0,0,0.24); animation: vs-in .18s ease-out')}>
            <div style={sx('display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px')}>
              <div>
                <h2 style={sx('margin: 0; font-size: 16px; font-weight: 600')}>Switch interface</h2>
                <p style={sx('margin: 2px 0 0; font-size: 13px; color: #6b6b70')}>See Baymax from each person's side</p>
              </div>
              <button className="vs-x" onClick={close} aria-label="Close" style={sx('flex: none; width: 36px; height: 36px; border-radius: 10px; border: 1px solid #e8e8ea; background: #ffffff; color: #1d1d1f; display: flex; align-items: center; justify-content: center; cursor: pointer')}><Icon name="close" size={16} /></button>
            </div>
            <ul style={sx('list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px')}>
              {VIEWS.map(v => {
                const on = v.key === current;
                return (
                  <li key={v.key}>
                    <a className="vs-item" href={v.href} aria-current={on ? 'page' : undefined}
                      style={sx(`display: flex; align-items: center; gap: 12px; min-height: 56px; padding: 10px 12px; border-radius: 12px; text-decoration: none; color: #1d1d1f; background: ${on ? '#f4f4f5' : '#ffffff'}; border: 1px solid ${on ? '#d4d4d8' : '#eeeef0'}`)}>
                      <span aria-hidden="true" style={sx(`flex: none; width: 36px; height: 36px; border-radius: 10px; display: flex; align-items: center; justify-content: center; background: ${on ? '#1d1d1f' : '#f4f4f5'}; color: ${on ? '#ffffff' : '#48484a'}`)}><Icon name={v.icon} size={18} /></span>
                      <span style={sx('flex: 1; min-width: 0; display: flex; flex-direction: column')}>
                        <span style={sx('font-size: 15px; font-weight: 500')}>{v.label}</span>
                        <span style={sx('font-size: 13px; color: #6b6b70')}>{v.hint}</span>
                      </span>
                      {on && <span style={sx('display: inline-flex; align-items: center; gap: 4px; font-size: 12px; color: #48484a')}><Tick />Viewing</span>}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
