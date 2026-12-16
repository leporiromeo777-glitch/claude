// Traduce in inglese i nodi di testo e i placeholder di una pagina HTML usando il dizionario del sito.
// Uso: node translate-html.mjs dict.json file.html [...]  -> riscrive i file, stampa i testi non tradotti.
import fs from 'node:fs';
const [dictPath, ...files] = process.argv.slice(2);
const { T, PH } = JSON.parse(fs.readFileSync(dictPath, 'utf8'));
const norm = s => s.replace(/\s+/g, ' ').trim();
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', laquo: '«', raquo: '»', middot: '·', hellip: '…', egrave: 'è', eacute: 'é', agrave: 'à', ograve: 'ò', ugrave: 'ù', igrave: 'ì', times: '×', euro: '€', copy: '©' };
const dec = s => s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => e[0] === '#' ? String.fromCodePoint(e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10)) : (ENT[e.toLowerCase()] ?? m));
const enc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const encAttr = s => enc(s).replace(/"/g, '&quot;');
const missing = {};
for (const f of files) {
  let html = fs.readFileSync(f, 'utf8');
  const bodyAt = html.search(/<body[\s>]/i);
  const head = html.slice(0, bodyAt), body = html.slice(bodyAt);
  // separa blocchi da non toccare (script, style, commenti) dal resto
  const parts = body.split(/(<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->)/i);
  let hit = 0, miss = [];
  for (let p = 0; p < parts.length; p += 2) {
    parts[p] = parts[p].replace(/>([^<]+)</g, (m, txt) => {
      const d = dec(txt);
      if (!d.trim()) return m;
      const en = T[norm(d)];
      if (en == null) { if (/[a-zà-ù]{3,}/i.test(d)) miss.push(norm(d)); return m; }
      hit++;
      return '>' + (d.match(/^\s*/)[0]) + enc(en) + (d.match(/\s*$/)[0]) + '<';
    }).replace(/placeholder="([^"]*)"/g, (m, v) => {
      const en = PH[norm(dec(v))];
      return en == null ? m : 'placeholder="' + encAttr(en) + '"';
    });
  }
  fs.writeFileSync(f, head + parts.join(''));
  missing[f] = [...new Set(miss)];
  console.log(f, 'tradotti', hit, 'mancanti', missing[f].length);
}
fs.writeFileSync('/tmp/claude-0/s/253497111582/scratchpad/missing.json', JSON.stringify(missing, null, 1));
