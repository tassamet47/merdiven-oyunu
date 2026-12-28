// Oyunun kuralları: bölüm üretimi ve koşu. Çizim yok, botla ölçülebilir.
export const AR = .28, HIZ = 7, EN = 2.15, SON = 15, BOLUM = 30, CARPAN = [1, 2, 3, 4, 5, 6, 8, 10]; // AR: iki basamak arası (metre)
export const rast = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const fiyat = n => Math.round(60 * 1.42 ** n / 5) * 5, ilkN = n => 1 + n, cekim = n => n * .07, kazanc = n => 1 + n * .15;
const kari = r => { const a = [0, 1, 2]; for (let i = 2; i; i--) { const j = r() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
export function kur(no, up, kol = 0) {
  const r = rast(no * 7919 + 13), W = { no, up, b: [], p: [], t: [], k: [], s: [], plat: [], olay: [], st: 'kos', n: ilkN(up.mer), c: r() * 3 | 0, x: 0, d: 0, y: 0, v: 0, q: 0, para: 0, sar: 0, zam: 0, yan: 0, kes: 0 };
  let d = 16, y = 0, top = 0, a = -14, c0 = W.c, son = null; const f = Math.min(.44, .26 + no * .007) * .88 ** Math.min(5, kol), kisim = 2 + Math.min(3, no / 4 | 0) + (no > 1 ? 1 : 0), seri = (m, zig) => {
    let K = kari(r); if (no === 1 && !top) K = [(c0 + 1) % 3, c0, (c0 + 2) % 3]; if (son && K.join() === son) K = [K[1], K[2], K[0]]; for (let i = 0; i < m; i++) { if (zig && i === (m >> 1)) { K = [K[1], K[2], K[0]]; d += 4; } for (let l = 0; l < 3; l++) W.b.push({ x: (l - 1) * 1.5, d, y, c: K[l] }); d += 1.15; } son = K.join(); top += m; };
  const para = () => { const x = (r() * 3 | 0) - 1; for (let i = 0; i < 4; i++) W.p.push({ x: x * 1.5, d: d + i * .9, y }); d += 5.5; };
  for (let s = 0; s < kisim; s++) {
    for (let g = 0; g < 2; g++) { seri(4 + (r() * 3 | 0), no > 2 && r() < .45); d += 4.6;
      if (no > 1 && r() < Math.min(.8, .3 + no * .03)) { const cift = no > 9 && r() < .4; W.t.push({ d: d + 1, y, x: 0, g: cift ? .8 : 1.45, w: 1.1 + Math.min(.7, no * .025), f: r() * 6, o: cift ? -1.1 : 0 }); if (cift) W.t.push({ d: d + 1, y, x: 0, g: .8, w: 1.1, f: r() * 6, o: 1.1 }); d += 4.5; } else if (r() < .6) para(); }
    if (no > 1 && (s % 2 === 1 || (s === 0 && no === 2)) && s < kisim) { const i = r() * 3 | 0; W.k.push({ d: d + 1, y, l: i, r: (i + 1 + (r() * 2 | 0)) % 3 }); d += 6; }
    const h = Math.max(Math.round(Math.min(5, top * .5) * .9 ** kol), Math.round(top * f)), bos = no > 3 && s % 2 === (no % 2) && r() < .8; d += 1.5;
    W.s.push({ tip: bos ? 'bosluk' : 'duvar', d, y, h }); W.plat.push({ a, b: d, y }); if (bos) d += Math.max(1.4, h * AR); else y += h * AR; a = d; d += 6;
  }
  seri(6, false); d += 2; const B = Math.ceil((top + 3) / 8); W.top = top; W.kule = { d: d + 3, y, B, h: B * 8 }; W.plat.push({ a, b: d + 3, y }); return W;
}
export const testereX = (t, z) => t.o + Math.sin(z * t.w + t.f) * t.g;
// tx: gitmek istediğin yer (-EN..EN)
export function adim(W, dt, tx) {
  W.zam += dt; W.kes = Math.max(0, W.kes - dt); const o = W.olay; if (W.st === 'bitti' || W.st === 'kaldi') return;
  if (W.st === 'kos') {
    const e = Math.max(-EN, Math.min(EN, tx)), dx = Math.max(-9 * dt, Math.min(9 * dt, (e - W.x) * Math.min(1, dt * 13))); W.x += dx; W.yan += ((dt ? dx / dt : 0) - W.yan) * Math.min(1, dt * 9); W.v += (HIZ - W.v) * Math.min(1, dt * 3.5); W.d += W.v * dt; const c = cekim(W.up.cek);
    for (const b of W.b) { if (b.al || b.d > W.d + .6) continue; if (b.d < W.d - .7) { b.al = 2; continue; } const u = Math.abs(b.x - W.x), be = b.c === W.c; if (u < (be ? .72 + c : .5)) { b.al = 1; if (be) { W.n++; o.push(['al', b]); } else { const v = Math.min(W.n, 1); W.n -= v; o.push(['yanlis', b, v]); } } }
    for (const p of W.p) if (!p.al && Math.abs(p.d - W.d) < .6 && Math.abs(p.x - W.x) < .75 + c) { p.al = 1; W.para++; o.push(['para', p]); }
    for (const t of W.t) if (!t.al && Math.abs(t.d - W.d) < .45 && Math.abs(testereX(t, W.zam) - W.x) < .78) { t.al = 1; const v = Math.min(W.n, Math.max(2, Math.ceil(W.n * .2))); W.n -= v; W.kes = .5; W.v *= .45; o.push(['kes', t, v]); }
    for (const k of W.k) if (!k.al && W.d >= k.d) { k.al = 1; const y = W.x < 0 ? k.l : k.r; if (y !== W.c) { W.c = y; o.push(['renk', y]); } }
    const s = W.s.find(s => !s.al); if (s && W.d >= s.d - .5) { W.d = s.d - .5; W.v = 0; W.yan = 0; W.q = 0; s.al = 1; W.eng = s; W.ok = W.n >= s.h; W.st = s.tip === 'duvar' ? 'tirman' : 'kopru'; o.push([W.st, s]); }
    if (W.d >= W.kule.d - .5) { W.d = W.kule.d - .5; W.st = 'kule'; W.v = 0; W.yan = 0; W.q = 0; W.hed = Math.min(W.n, W.kule.h) * AR; o.push(['kule']); }
  } else if (W.st === 'tirman') { const s = W.eng, H = s.h * AR; W.q += dt; const hz = Math.max(3.4, H / 2.2), t = W.q - .3, u = W.ok ? H : Math.min(H, W.n * AR) * .8; if (t > 0) { const g = t * hz; if (W.ok) { if (g < H) W.y = s.y + g; else { const e = Math.min(1, (g - H) / 1.1); W.y = s.y + H; W.d = s.d - .5 + e * 1.1; if (e === 1) { W.st = 'kos'; W.v = 3; o.push(['ustte', s]); } } } else if (g < u) W.y = s.y + g; else { const a = t - u / hz - .35; W.y = s.y + Math.max(0, u - Math.max(0, a) * 4); if (a * 4 > u + .8) kaldi(W); } }
  } else if (W.st === 'kopru') { const s = W.eng, L = Math.max(1.4, s.h * AR); W.q += dt; if (W.ok) { if (W.q > .5) { W.v = 5.5; W.d += W.v * dt; if (W.d > s.d + L + .6) { W.st = 'kos'; o.push(['ustte', s]); } } } else if (W.q > 1.7) kaldi(W);
  } else if (W.st === 'kule') { W.q += dt; const t = W.q - .35; if (t > 0) { const g = t * Math.max(3.4, W.hed / 3.6); if (g < W.hed) W.y = W.kule.y + g; else { W.y = W.kule.y + W.hed; const tam = W.n >= W.kule.h, e = Math.min(1, (g - W.hed) / 1.3); if (tam) W.d = W.kule.d - .5 + e * 2; if (e === 1) { W.bant = Math.max(0, Math.min(7, Math.floor((W.n - (tam ? 1 : 0)) / W.kule.B))); W.zirve = tam; W.odul = Math.round((W.para + 8 + W.no * 2) * CARPAN[W.bant] * kazanc(W.up.kaz)); W.st = 'bitti'; o.push(['bitti']); } } } }
}
function kaldi(W) { W.st = 'kaldi'; W.odul = Math.round((W.para + 6) * kazanc(W.up.kaz)); W.eksik = W.eng.h - W.n; W.olay.push(['kaldi']); }
// Bot: bec 0..1 arası beceri; testler ve denge ölçümü için
export function bot(W, bec, R = Math.random) { const A = W.bo ??= { ne: -1, x: 0 }, l = W.b.find(b => !b.al && b.c === W.c && b.d > W.d + .2); if (!l || l.d - W.d > 9) { const p = W.p.find(p => !p.al && p.d > W.d); return p && p.d - W.d < 7 ? p.x : 0; } const an = l.d + '_' + l.x; if (A.x !== l.x || A.ne < l.d - 3) { A.hata = R() > bec ? (R() * 3 | 0) * 1.5 - 1.5 : null; } A.ne = l.d; A.x = l.x; let x = A.hata ?? l.x; const t = W.t.find(t => !t.al && t.d > W.d && t.d - W.d < 3); if (t && bec > .5) { const q = testereX(t, W.zam + (t.d - W.d) / HIZ); x = q > 0 ? -1.9 : 1.9; } return x; }
