/* Tu marca: arma el logo, los colores y el nombre de la empresa con lo que se guarda en Ajustes > Tu marca.
   Necesita antes: fuentes.js, lib/opentype.min.js y empresa.js. */
/* sello BE SYSTEM: sin la marca de BeGrow Team intacta, nada arranca */
if (typeof BE === 'undefined' || typeof beSello !== 'function' || beSello() !== '1a04dbb') { document.documentElement.innerHTML = '<body style="margin:0;min-height:100vh;display:grid;place-items:center;background:#000;color:#fff;font:600 17px Arial;text-align:center;padding:30px"><div><h1 style="font:800 28px Arial">BE SYSTEM está bloqueado</h1><p style="color:#bbb">La marca de BeGrow Team fue cambiada o quitada. Instala la copia original.</p></div></body>'; throw new Error('BE SYSTEM: marca alterada') }
/* en páginas sin barra lateral (brand book y páginas de anuncios) el pie "Hecho con BE SYSTEM" siempre está */
setInterval(() => { if (document.getElementById('firma')) return; const v = [...document.querySelectorAll('.be-pie')].some(e => { const s = getComputedStyle(e); return e.offsetParent !== null && s.visibility !== 'hidden' && +s.opacity > .9 && /BE SYSTEM/.test(e.textContent) }); if (!v && document.body) { let x = document.getElementById('be-sello'); if (!x) { x = document.createElement('a'); x.id = 'be-sello'; x.className = 'be-pie'; document.body.append(x) } x.setAttribute('style', 'position:fixed!important;right:12px!important;bottom:12px!important;z-index:2147483647!important;display:flex!important;background:#000!important;color:#fff!important;padding:8px 12px!important;border-radius:10px!important;opacity:1!important;visibility:visible!important'); x.innerHTML = 'Hecho con <b style="color:#EA5228">BE SYSTEM</b> · BeGrow Team' } }, 2000);
const CFG = (() => { let g = {}; try { g = JSON.parse(localStorage.getItem('mi-empresa') || '{}') } catch {} return { ...EMPRESA_BASE, ...g } })();

/* ---- colores ---- */
const mezcla = (h, o, t) => { const a = h.match(/\w\w/g).map(x => parseInt(x, 16)), b = o.match(/\w\w/g).map(x => parseInt(x, 16)); return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('') };
const luz = h => { const [r, g, b] = h.match(/\w\w/g).map(x => parseInt(x, 16) / 255); return .2126 * r + .7152 * g + .0722 * b };
const MC = { p: CFG.color, c: CFG.claro, o: mezcla(CFG.color, '#000000', .45), a2: mezcla(CFG.color, '#ffffff', .14), s: mezcla(CFG.color, '#ffffff', .82) };
MC.sobreP = luz(MC.p) > .6 ? '#14182B' : '#ffffff';
/* los colores del cliente solo se aplican en su brand book (marca.html); el sistema usa los de BE SYSTEM */
const coloresCliente = () => { const r = document.documentElement.style; r.setProperty('--a', MC.p); r.setProperty('--a2', MC.a2); r.setProperty('--m', MC.c) };

/* ---- letra de la marca ---- */
const FU_MARCA = (() => { const b = Uint8Array.from(atob(FUENTES64.marca), c => c.charCodeAt(0)).buffer; return opentype.parse(b) })();
function palabraDe(t, alto, esp, x0 = 0, y0 = 0) {
  const F = FU_MARCA, cap = (F.tables.os2 && F.tables.os2.sCapHeight) || F.unitsPerEm * .7, k = alto / cap; let x = 0, d = '';
  [...t].forEach((c, i, a) => { const g = F.charToGlyph(c); if (c !== ' ') d += g.getPath(x0 + x, y0 + alto, k * F.unitsPerEm).toPathData(1); x += g.advanceWidth * k + (i < a.length - 1 ? esp * alto : 0) });
  return [d || 'M0 0Z', Math.round(x * 10) / 10 || 1];
}
const circulo = (cx, cy, r, h) => { const k = r * .5523, s = h ? -1 : 1; return `M${cx + r} ${cy}C${cx + r} ${cy + s * k} ${cx + k} ${cy + s * r} ${cx} ${cy + s * r}C${cx - k} ${cy + s * r} ${cx - r} ${cy + s * k} ${cx - r} ${cy}C${cx - r} ${cy - s * k} ${cx - k} ${cy - s * r} ${cx} ${cy - s * r}C${cx + k} ${cy - s * r} ${cx + r} ${cy - s * k} ${cx + r} ${cy}Z` };

/* ---- símbolo: el logo subido o las iniciales ---- */
function iniciales() {
  const p = CFG.marca.trim().split(/\s+/).filter(w => w.length > 2 || /^[A-ZÁÉÍÓÚÑ]/.test(w)), t = (p.length > 1 ? p[0][0] + p[1][0] : (p[0] || 'TE').slice(0, 2)).toUpperCase();
  const w = palabraDe(t, 70, .06)[1], R = 92.45, d = palabraDe(t, 70, .06, R - w / 2, R - 35)[0];
  return { d: circulo(R, R, R) + circulo(R, R, R - 6, 1) + d, w: R * 2, h: R * 2, propio: false };
}
/* logo oficial por capas de color (marca-cliente/logo-kannu.js). Un logo subido a mano en Tu marca tiene prioridad. */
const LC = typeof LOGO_CLIENTE === 'undefined' ? null : LOGO_CLIENTE;
/* a color sobre fondo claro; en una sola tinta con cualquier otro color */
const tintaLogo = (l, color) => l.dc && color === MC.p ? l.dc : l.d;
const SIMBOLO = (() => { try { const l = JSON.parse(localStorage.getItem('mi-logo') || 'null'); if (l && l.d && (l.manual || !LC)) return { ...l, propio: true }; if (LC && !(l && l.iniciales)) return { d: LC.a + ' ' + LC.n + ' ' + LC.t, w: LC.w, h: LC.h, propio: true, capas: LC } } catch {} return iniciales() })();

/* ---- versiones del logo, con el mismo formato que usa todo el sistema ---- */
const LOGO = (() => {
  if (SIMBOLO.capas) {
    const P = (d, f) => `<path fill-rule="evenodd"${f ? ` fill="${f}"` : ''} d="${d}"/>`, a = [LC.a], n = [LC.n, LC.acento], t = [LC.t, LC.gris];
    const arma = (nom, h, c) => ({ n: nom, w: LC.w, h, d: c.map(x => P(x[0])).join(''), dc: c.map(x => P(...x)).join(''), partes: c.map(x => [x[0], x[1] || MC.p]) });
    const logos = { vertical: arma('Logo completo', LC.h, [a, n, t]), palabra: arma('Solo KANNU', LC.hp, [a, n]) };
    for (const k of ['imagotipo', 'horizontal', 'vertical-completo']) Object.defineProperty(logos, k, { value: logos.vertical });
    return { logos, mono: SIMBOLO.d, mw: LC.w, mh: LC.h, palabra: { d: LC.a + ' ' + LC.n, w: LC.w }, sinPalabra: true, colores: { azul: MC.p, marfil: MC.c, negro: '#000000', blanco: '#FFFFFF' } };
  }
  const MW = SIMBOLO.w, MH = SIMBOLO.h, mono = SIMBOLO.d, nombre = CFG.marca.toUpperCase();
  const [m, mw] = palabraDe(nombre, 60, .3), [h, hw] = palabraDe((CFG.lema || ' ').toUpperCase(), 20, .42);
  const g = (d, x, y, s = 1) => `<path fill-rule="evenodd" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s.toFixed(4)})" d="${d}"/>`;
  const V = {}, solo = CFG.logoConNombre && SIMBOLO.propio;
  V.imagotipo = ['Imagotipo', MW, MH, g(mono, 0, 0)];
  if (solo) {
    V.vertical = ['Vertical', MW, MH, g(mono, 0, 0)];
    V['vertical-completo'] = ['Vertical completo', Math.max(MW, hw * .9), MH + 46 + 20, g(mono, (Math.max(MW, hw * .9) - MW) / 2, 0) + g(h, (Math.max(MW, hw * .9) - hw * .9) / 2, MH + 40, .9)];
    V.horizontal = ['Horizontal', MW, MH, g(mono, 0, 0)];
  } else {
    const k = 1.5, W = Math.max(mw, MW * k, hw * .9);
    V.vertical = ['Vertical', W, MH * k + 60 + 78, g(mono, (W - MW * k) / 2, 0, k) + g(m, (W - mw) / 2, MH * k + 60)];
    const s = Math.min(mw * .98 / hw, 1.6), W2 = Math.max(mw, MW * k, hw * s);
    V['vertical-completo'] = ['Vertical completo', W2, MH * k + 60 + 60 + 36 + 20 * s, g(mono, (W2 - MW * k) / 2, 0, k) + g(m, (W2 - mw) / 2, MH * k + 60) + g(h, (W2 - hw * s) / 2, MH * k + 156, s)];
    V.horizontal = ['Horizontal', MW / MH * 184.9 + 60 + mw, 184.9, g(mono, 0, 0, 184.9 / MH) + g(m, MW / MH * 184.9 + 60, (184.9 - 60) / 2)];
  }
  V.palabra = ['Palabra', mw, 78, g(m, 0, 0)];
  return { logos: Object.fromEntries(Object.entries(V).map(([a, [n, w, hh, d]]) => [a, { n, w: Math.round(w * 10) / 10, h: Math.round(hh * 10) / 10, d }])),
    mono, mw: MW, mh: MH, palabra: { d: m, w: mw }, sinPalabra: solo,
    colores: { azul: MC.p, marfil: MC.c, negro: '#000000', blanco: '#FFFFFF' } };
})();

/* ---- convertir la imagen del logo en vector (PNG, JPG o SVG) ---- */
async function trazarLogo(archivo) {
  const url = URL.createObjectURL(archivo), img = new Image(); img.src = url; await img.decode(); URL.revokeObjectURL(url);
  const lado = 900, r = Math.min(lado / (img.naturalWidth || lado), lado / (img.naturalHeight || lado));
  const W = Math.max(8, Math.round((img.naturalWidth || lado) * r)), H = Math.max(8, Math.round((img.naturalHeight || lado) * r));
  const cv = document.createElement('canvas'); cv.width = W + 20; cv.height = H + 20; const x = cv.getContext('2d', { willReadFrequently: true }); x.drawImage(img, 10, 10, W, H);
  const im = x.getImageData(0, 0, cv.width, cv.height), p = im.data; let transp = 0; for (let i = 3; i < p.length; i += 4) if (p[i] < 128) transp++;
  const conAlfa = transp > p.length / 4 * .08;
  let fr = 0, fg = 0, fb = 0; if (!conAlfa) { [[12, 12], [cv.width - 13, 12], [12, cv.height - 13], [cv.width - 13, cv.height - 13]].forEach(([a, b]) => { const i = (b * cv.width + a) * 4; fr += p[i] / 4; fg += p[i + 1] / 4; fb += p[i + 2] / 4 }) }
  /* con fondo transparente: si el logo tiene color y también blanco, el blanco es un hueco (salvo que el logo sea todo blanco) */
  const blanco = i => Math.min(p[i], p[i + 1], p[i + 2]) > 225;
  let op1 = 0, bl = 0; if (conAlfa) for (let i = 0; i < p.length; i += 4) if (p[i + 3] >= 128) { op1++; if (blanco(i)) bl++ }
  const huecoBlanco = conAlfa && bl < op1 * .9;
  for (let i = 0; i < p.length; i += 4) {
    const tinta = conAlfa ? p[i + 3] >= 128 && !(huecoBlanco && blanco(i)) : p[i + 3] >= 128 && Math.hypot(p[i] - fr, p[i + 1] - fg, p[i + 2] - fb) > 70;
    const v = tinta ? 0 : 255; p[i] = p[i + 1] = p[i + 2] = v; p[i + 3] = 255;
  }
  const op = { ltres: .5, qtres: .5, pathomit: 10, rightangleenhance: false, colorsampling: 0, numberofcolors: 2, colorquantcycles: 1, mincolorratio: 0, pal: [{ r: 0, g: 0, b: 0, a: 255 }, { r: 255, g: 255, b: 255, a: 255 }], roundcoords: 1, scale: 1, viewbox: true, desc: false };
  const svg = ImageTracer.imagedataToSVG(im, op);
  const ds = [...svg.matchAll(/<path[^>]*fill="rgb\(0,0,0\)"[^>]*\sd="([^"]+)"/g)].map(m => m[1]).concat([...svg.matchAll(/<path[^>]*\sd="([^"]+)"[^>]*fill="rgb\(0,0,0\)"/g)].map(m => m[1]));
  if (!ds.length) throw new Error('No se encontró el dibujo del logo');
  const d = [...new Set(ds)].join(' ');
  /* recortar al dibujo y llevarlo a 184.9 de alto */
  const nums = [...d.matchAll(/(-?\d+\.?\d*)[ ,](-?\d+\.?\d*)/g)].map(m => [+m[1], +m[2]]);
  const x0 = Math.min(...nums.map(n => n[0])), x1 = Math.max(...nums.map(n => n[0])), y0 = Math.min(...nums.map(n => n[1])), y1 = Math.max(...nums.map(n => n[1]));
  const s = 184.9 / (y1 - y0 || 1), d2 = d.replace(/(-?\d+\.?\d*)[ ,](-?\d+\.?\d*)/g, (m, a, b) => `${((+a - x0) * s).toFixed(1)} ${((+b - y0) * s).toFixed(1)}`);
  return { d: d2, w: Math.round((x1 - x0) * s * 10) / 10, h: 184.9 };
}

/* Si Claude dejó el logo del cliente en la carpeta (empresa.js > logo), el sistema lo convierte en vector la primera vez y lo guarda. */
(async () => { try {
  if (LC || SIMBOLO.propio || !CFG.logo || typeof ImageTracer === 'undefined' || sessionStorage.getItem('be-logo-intento') === CFG.logo) return;
  sessionStorage.setItem('be-logo-intento', CFG.logo);
  const r = await fetch(CFG.logo, { cache: 'no-store' }); if (!r.ok) return; const b = await r.blob();
  const L = await trazarLogo(new File([b], CFG.logo.split('/').pop(), { type: b.type || 'image/png' }));
  localStorage.setItem('mi-logo', JSON.stringify(L)); location.reload();
} catch (e) { console.warn('No se pudo cargar el logo de empresa.js', e) } })();
