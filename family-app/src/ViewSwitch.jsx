// Demo-only switch between Karthik's app, Amma's app and Dr. Priya's clinic dashboard.
// It's a pair of plain links, so each view keeps its own page and address.
import React from 'react';
import { sx } from './sx.js';
import Icon from './icons/Icon.jsx';

const VIEWS = [
  { key: 'family', href: '/', label: 'Karthik', hint: 'son', icon: 'mobile' },
  { key: 'amma', href: '/?as=amma', label: 'Amma', hint: 'parent', icon: 'mobile' },
  { key: 'clinic', href: '/clinic.html', label: 'Clinic', hint: 'doctor', icon: 'doctor' },
];

export default function ViewSwitch({ current }) {
  return (
    <nav aria-label="Switch view" style={sx('display: flex; justify-content: center; padding: 10px 16px; background: #0f0e14; border-bottom: 1px solid rgba(255,255,255,0.08); box-sizing: border-box; width: 100%; font-family: "Euclid Circular B", system-ui, sans-serif')}>
      <style>{'@media (max-width: 480px) { .vs-hint { display: none } }'}</style>
      <div style={sx('display: flex; gap: 4px; padding: 4px; border-radius: 999px; background: rgba(255,255,255,0.08); border: 1px solid rgba(255,255,255,0.14)')}>
        {VIEWS.map(v => {
          const on = v.key === current;
          return (
            <a key={v.key} href={v.href} aria-current={on ? 'page' : undefined}
              style={sx(`display: flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 16px; border-radius: 999px; text-decoration: none; white-space: nowrap; font-size: 14px; font-weight: ${on ? 600 : 500}; background: ${on ? '#f4f3f8' : 'transparent'}; color: ${on ? '#0b0b12' : '#d6d4e2'}`)}>
              <Icon name={v.icon} size={18} />
              {v.label}
              <span className="vs-hint" style={sx(`font-size: 12px; font-weight: 500; color: ${on ? '#5f5d68' : '#9a99ad'}`)}>{v.hint}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}
