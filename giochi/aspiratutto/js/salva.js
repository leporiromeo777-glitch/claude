// Salvataggio: subito nel browser; se la pagina gira su claude.ai anche nell'account, così segue il giocatore su altri dispositivi.
(function (G) {
  const CHIAVE = 'aspiratutto/2'; const D = G.disco = { nube: null, stato: 'locale' };
  let doc = null, scrive = false, coda = null, ultima = 0;
  const testo = s => { const o = { ...s }; for (const k in o) if (k[0] === '_') delete o[k]; return JSON.stringify(o); };
  D.leggi = () => { try { const t = localStorage.getItem(CHIAVE); return t ? JSON.parse(t) : null; } catch (e) { return null; } };
  D.scrivi = (s, forza) => {
    s.ultimo = Date.now(); const t = testo(s);
    try { localStorage.setItem(CHIAVE, t); } catch (e) {}
    if (doc && (forza || Date.now() - ultima > 45000)) { coda = t; manda(); }
  };
  async function manda() {
    if (scrive || !coda) return; scrive = true; const t = coda; coda = null; ultima = Date.now();
    try { await doc.set({ dati: t, quando: Date.now() }); D.stato = 'account'; } catch (e) { D.stato = 'locale'; }
    scrive = false;
  }
  // Tra due salvataggi vince quello azzerato più di recente, poi quello giocato più a lungo.
  D.meglio = (a, b) => { if (!a) return b; if (!b) return a; if ((a.gen || 0) !== (b.gen || 0)) return (a.gen || 0) > (b.gen || 0) ? a : b; return (b.giocato || 0) > (a.giocato || 0) + 1 ? b : a; };
  D.collega = async (trovato) => {
    try {
      if (!window.claude || !window.claude.use) return;
      const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]); if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      const d = db.doc('data/users/' + id + '/aspiratutto2'); const snap = await d.get();
      if (!snap.exists && snap.metadata && snap.metadata.fromCache) return;
      let letto = null; if (snap.exists) { try { letto = JSON.parse(snap.data().dati); } catch (e) {} }
      doc = d; D.stato = 'account'; trovato(letto);
    } catch (e) {}
  };
  D.codice = s => btoa(unescape(encodeURIComponent(testo(s))));
  D.daCodice = c => { try { const s = JSON.parse(decodeURIComponent(escape(atob(c.trim())))); return s && s.v === 2 && s.pot && s.st ? s : null; } catch (e) { return null; } };
})(window.G);
