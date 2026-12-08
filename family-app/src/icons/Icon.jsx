import React from 'react';
import { NOIR } from './noir.js';

// <Icon name="home" size={20} /> draws a NOIR icon in the current text colour.
// Icons are decorative (hidden from screen readers); the button or label next to them carries the meaning.
export default function Icon({ name, size = 20, color, style }) {
  const body = NOIR[name];
  if (!body) return null;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false"
      style={{ flex: 'none', display: 'block', color, ...style }}
      dangerouslySetInnerHTML={{ __html: body }} />
  );
}
