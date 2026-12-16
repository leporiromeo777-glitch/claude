// Estrae i dizionari T (testi) e PH (placeholder) da i18n.js e salva la mappa italiano -> inglese.
import fs from 'node:fs';
const src = fs.readFileSync(process.argv[2], 'utf8');
function grab(name) {
  const start = src.indexOf('var ' + name + ' = {');
  if (start < 0) throw new Error('missing ' + name);
  let i = src.indexOf('{', start), depth = 0, inStr = null, esc = false;
  for (let j = i; j < src.length; j++) {
    const c = src[j];
    if (inStr) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === inStr) inStr = null; continue; }
    if (c === '"' || c === "'") { inStr = c; continue; }
    if (c === '/' && src[j + 1] === '/') { j = src.indexOf('\n', j); continue; }
    if (c === '{') depth++;
    if (c === '}') { depth--; if (depth === 0) return new Function('return ' + src.slice(i, j + 1))(); }
  }
}
const norm = s => s.replace(/\s+/g, ' ').trim();
const out = { T: {}, PH: {} };
for (const [k, v] of Object.entries(grab('T'))) if (v && v.en != null) out.T[norm(k)] = v.en;
for (const [k, v] of Object.entries(grab('PH'))) if (v && v.en != null) out.PH[norm(k)] = v.en;
fs.writeFileSync(process.argv[3], JSON.stringify(out, null, 1));
console.log('T', Object.keys(out.T).length, 'PH', Object.keys(out.PH).length);
