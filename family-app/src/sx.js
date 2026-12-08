// Turns a CSS string like "width: 10px; font-size: 14px" into a React style object.
// It lets the screens keep the design file's styles almost word for word.
const cache = new Map();

export function sx(str) {
  let out = cache.get(str);
  if (out) return out;
  out = {};
  for (const part of str.split(';')) {
    const i = part.indexOf(':');
    if (i < 0) continue;
    const key = part.slice(0, i).trim();
    if (!key) continue;
    const prop = key.startsWith('--') ? key : key.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    out[prop] = part.slice(i + 1).trim();
  }
  if (cache.size < 3000) cache.set(str, out);
  return out;
}
