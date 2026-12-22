// Carica i modelli costruiti in Blender (js/modelli3d.js) e li veste con un solo materiale che riconosce legno, stoffa, metallo...
(function (G) {
  const T = THREE, geo = {}; let buf = null;
  G.caricaModelli = async () => {
    const s = atob(G.D3B), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); G.D3B = null;
    buf = await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
  };
  // geometria di un modello; r = mezza larghezza voluta (0: misure originali)
  G.geo = (id, r = 0, lod = 'h') => {
    const k = id + '|' + r + lod; if (geo[k]) return geo[k]; const [o, nv, ni, sc] = G.D3[id][lod], al = n => n + (4 - n % 4) % 4; let p = o;
    const P = new Int16Array(buf, p, nv * 3); p += al(nv * 6); const N = new Int8Array(buf, p, nv * 3); p += al(nv * 3); const C = new Uint8Array(buf, p, nv * 4); p += al(nv * 4); const I = new Uint16Array(buf, p, ni);
    const F = new Float32Array(nv * 3), col = new Uint8Array(nv * 3), mt = new Float32Array(nv); let mx = 0, y0 = 1e9, y1 = -1e9; for (let i = 0; i < nv * 3; i++) F[i] = P[i] / 32767 * sc;
    if (r) { const H = G.D3[id].h; const mis = G.misura(id); mx = mis.r; y0 = mis.y0; } const q = r ? r / mx : 1, dy = r ? y0 : 0;
    for (let i = 0; i < nv; i++) { F[i * 3] *= q; F[i * 3 + 1] = (F[i * 3 + 1] - dy) * q; F[i * 3 + 2] *= q; y1 = Math.max(y1, F[i * 3 + 1]); col[i * 3] = C[i * 4]; col[i * 3 + 1] = C[i * 4 + 1]; col[i * 3 + 2] = C[i * 4 + 2]; mt[i] = C[i * 4 + 3]; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(F, 3)); g.setAttribute('normal', new T.BufferAttribute(N, 3, true)); g.setAttribute('color', new T.BufferAttribute(col, 3, true)); g.setAttribute('mt', new T.BufferAttribute(mt, 1)); g.setIndex(new T.BufferAttribute(I, 1)); g.altezza = y1; g.scala = q; return geo[k] = g;
  };
  const mis = {}; G.misura = id => { if (mis[id]) return mis[id]; const [o, nv, , sc] = G.D3[id].h, P = new Int16Array(buf, o, nv * 3); let r = 0, y0 = 1e9; for (let i = 0; i < nv * 3; i += 3) { r = Math.max(r, Math.hypot(P[i], P[i + 2])); y0 = Math.min(y0, P[i + 1]); } return mis[id] = { r: r / 32767 * sc, y0: y0 / 32767 * sc }; };
  // mt: 0 plastica, 1 opaco, 2 legno, 3 stoffa, 4 metallo, 5 lucido, 6 foglia, 7 pietra, 8 luce; +16 = prende la tinta della copia
  G.materiale = (tinta = '#ffffff') => {
    const m = new T.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 1 }); m.userData.t = { value: new T.Color(tinta).convertSRGBToLinear() }; m.userData.c = { value: new T.Vector4(1, 1, 1, 0) };
    m.onBeforeCompile = s => {
      s.uniforms.uTinta = m.userData.t; s.uniforms.uColpo = m.userData.c;
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float mt; varying float vMt; varying vec3 vO; varying float vOro; uniform vec3 uTinta;').replace('#include <color_vertex>', `vColor = pow(color, vec3(2.2)); vMt = mod(mt, 16.0); vO = position; vOro = 0.0; vec3 tt = uTinta;
        #ifdef USE_INSTANCING_COLOR
          tt *= min(instanceColor, vec3(1.0)); if (instanceColor.r > 1.4) { vOro = 1.0; vColor = vec3(1.0, 0.62, 0.12) * (0.35 + 0.65 * dot(vColor, vec3(0.33))); }
        #endif
        if (mt > 15.5 && vOro < 0.5) vColor *= tt;`);
      s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        varying float vMt; varying vec3 vO; varying float vOro; uniform vec4 uColpo;
        float h3(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
        float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
        bool e(float k) { return abs(vMt - k) < 0.4; }`)
        .replace('#include <color_fragment>', `#include <color_fragment>
        float ru = 0.42, me = 0.0, det = 0.0;
        if (e(1.0)) { ru = 0.85; det = (n3(vO * 22.0) - 0.5) * 0.10; } else if (e(2.0)) { ru = 0.62; det = (n3(vec3(vO.x * 34.0, vO.y * 5.0, vO.z * 34.0)) - 0.5) * 0.42; }
        else if (e(3.0)) { ru = 0.96; det = (n3(vO * 70.0) - 0.5) * 0.30; } else if (e(4.0)) { ru = 0.30; me = 0.75; } else if (e(5.0)) { ru = 0.14; }
        else if (e(6.0)) { ru = 0.62; det = (n3(vO * 16.0) - 0.5) * 0.28; } else if (e(7.0)) { ru = 0.9; det = (n3(vO * 13.0) - 0.5) * 0.26 + (n3(vO * 46.0) - 0.5) * 0.16; }
        if (vOro > 0.5) { ru = 0.22; me = 0.9; det = 0.0; }
        diffuseColor.rgb *= 1.0 + det; diffuseColor.rgb = mix(diffuseColor.rgb, uColpo.rgb, uColpo.a);`)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = ru;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = me;')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n if (e(8.0)) totalEmissiveRadiance += diffuseColor.rgb * 0.85; if (vOro > 0.5) totalEmissiveRadiance += vec3(0.22, 0.12, 0.0);\n float orlo = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 3.0); totalEmissiveRadiance += diffuseColor.rgb * orlo * 0.5;');
    }; return m;
  };
  // luce d'ambiente riflessa: una stanza finta con cielo, terra e finestre luminose
  G.ambiente = (r, alto, basso, terra) => { const s = new T.Scene(), c = document.createElement('canvas'); c.width = 4; c.height = 128; const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, 128); g.addColorStop(0, alto); g.addColorStop(0.48, basso); g.addColorStop(0.52, terra); g.addColorStop(1, terra); x.fillStyle = g; x.fillRect(0, 0, 4, 128); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; s.add(new T.Mesh(new T.SphereGeometry(20, 24, 16), new T.MeshBasicMaterial({ map: t, side: T.BackSide }))); for (const [a, b, d, w] of [[-7, 9, 6, 5], [8, 7, -5, 4], [2, 12, 9, 5]]) { const m = new T.Mesh(new T.PlaneGeometry(w, w), new T.MeshBasicMaterial({ color: new T.Color(5, 4.7, 4.2), side: T.DoubleSide })); m.position.set(a, b, d); m.lookAt(0, 0, 0); s.add(m); } const pm = new T.PMREMGenerator(r), e = pm.fromScene(s, 0.03).texture; pm.dispose(); return e; };
  G.impostaRenderer = r => { r.outputEncoding = T.sRGBEncoding; r.toneMapping = T.LinearToneMapping; r.toneMappingExposure = 0.72; };
})(window.G);
