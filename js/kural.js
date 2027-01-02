// Oyunun kuralları: bölüm üretimi ve koşu. Çizim yok, botla ölçülebilir.
export const AR = .28, HIZ = 7.8, EN = 2.15, SON = 15, AY = 1500, CARPAN = [1, 2, 3, 4, 5, 6, 8, 10], KIS = 5; // AR: iki basamak arası (metre), KIS: trambolini kaçırınca giden basamak
export const SERI = 12, SEK = 2; // kendi renginden hiç kaçırmadan toplanan her 12 basamak 2 basamak hediye eder
export const rast = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const fiyat = n => Math.round(60 * 1.42 ** n / 5) * 5, ilkN = n => 1 + n, cekim = n => n * .07, kazanc = n => 1 + n * .15;
// Öbür geliştirmeler. boy: bir basamak kaç metre, cift: kaç basamakta bir fazladan gelir, celik: testerenin kestiği pay, yedek: duvarda kapatılan eksik, tutum: kaç basamakta bir harcanmaz
export const boy = n => .5 + n * .05, cift = n => n ? 17 - n : 0, celik = n => .2 * (1 - n * .06), yedek = n => Math.ceil(n * .6), tutum = n => n ? 17 - n : 0;
const kari = (r, n = 3) => { const a = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i; i--) { const j = r() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const yolY = (A, u) => A.y0 + (A.y1 - A.y0) * u + 4 * A.P * u * (1 - u);
// Engeller: duvar (üstüne çıkılır), yari (yanından dolaşılır), ara (trambolin), tel (ipte kayılır)
export function kur(no, up, kol = 0, ay = 0) {
  up = { mer: 0, cek: 0, kaz: 0, boy: 0, cif: 0, cel: 0, yed: 0, tut: 0, ...up }; const r = rast(no * 7919 + 13), W = { no, up, ay, m: 0, al: 0, hr: 0, r: kari(r, 4).slice(0, 3), b: [], p: [], t: [], k: [], s: [], plat: [], olay: [], st: 'kos', n: ilkN(up.mer), c: 0, x: 0, d: 0, y: 0, ky: 0, v: 0, q: 0, para: 0, zam: 0, yan: 0, kes: 0, sik: 0, sr: 0 };
  // top: hatasız toplayanın, E: arada kaçıranın elindeki basamak. Duvarlar bundan harcatır, bu yüzden her kapıda doğru renk önemlidir
  let d = 15, y = 0, E = 1, top = 1, a = -16, onc = '', sonX = 0; const f = Math.min(.54, .4 + no * .008) * .84 ** Math.min(5, kol), kisim = 2 + Math.min(4, (no + 1) / 3 | 0);
  // Üç rengin miktarı eşit değil: Z çok, F az, O ikisinin arası
  const seri = (Z, F, O, m, zig) => { let K = kari(r).map(i => [Z, O, F][i]); const kac = c => c === Z ? m : c === F ? Math.max(1, Math.round(m * .22)) : Math.round(m * .45), var_ = [0, 1, 2].map(c => { const A = kari(r, m); return new Set(A.slice(0, kac(c))); }); for (let i = 0; i < m; i++) { if (zig && i === (m >> 1)) { K = [K[1], K[2], K[0]]; d += 3.6; } for (let l = 0; l < 3; l++) if (var_[K[l]].has(i)) W.b.push({ x: (l - 1) * 1.5, d, y, c: K[l] }); d += 1.05; } sonX = K.indexOf(Z) - 1; E += m * .8; top += m; };
  // Renk kapısı: biri çok olan renk, öbürleri az olanlar; ileriye bakıp seçilir
  const kapi = m => { const [Z, F, O] = kari(r), uc3 = no > 7 && r() < .45, D = uc3 ? [Z, F, O] : [Z, no < 4 || r() < .65 ? F : O], L = kari(r, D.length).map(i => D[i]); W.k.push({ d: d + 1, y, L, z: Z }); d += 5; seri(Z, F, O, m, m > 8 && r() < .3 + no * .02); };
  const para = (x = ((r() * 3 | 0) - 1) * 1.5, n = 4) => { for (let i = 0; i < n; i++) W.p.push({ x, d: d + i * .95, y }); d += n * .95 + 1.5; };
  const yari = () => { const s = Math.sign(sonX) || (r() < .5 ? -1 : 1), h = Math.max(2, Math.round(Math.min(7, 2 + no * .2 + r() * 2) * .9 ** kol)); W.s.push({ tip: 'yari', d, y, h, x0: s > 0 ? -.55 : -2.65, x1: s > 0 ? 2.65 : .55 }); d += 3.4; para(s * 1.5, 5); };
  const HAVUZ = no === 1 ? ['duvar', 'ara'] : no === 2 ? ['duvar', 'ara', 'tel'] : null;
  for (let s = 0; s < kisim; s++) {
    const grup = no > 4 && r() < .5 ? 2 : 1; for (let g = 0; g < grup; g++) {
      if (no === 1 && !s) seri(0, 1, 2, 7, 0); else kapi(7 + (r() * 4 | 0)); if (no > 1 && r() < .35) { d += 1.6; yari(); d += 1; } else { d += 3.4;
        if (no > 2 && r() < Math.min(.7, .28 + no * .03)) { const cift = no > 9 && r() < .4; W.t.push({ d: d + 1, y, g: cift ? .8 : 1.45, w: 1.1 + Math.min(.6, no * .02), f: r() * 6, o: cift ? -1.1 : 0 }); if (cift) W.t.push({ d: d + 1, y, g: .8, w: 1.1, f: r() * 6, o: 1.1 }); d += 4.5; E *= .88; } else if (r() < .75) para(); }
      if (g < grup - 1) d += 5; }
    let tip = HAVUZ ? HAVUZ[s % HAVUZ.length] : ['duvar', 'ara', 'duvar', 'tel', 'duvar'][r() * 5 | 0]; if (tip === onc && !HAVUZ && tip !== 'duvar') tip = 'duvar'; if (tip !== 'duvar' && y < -4) tip = 'duvar'; onc = tip; d += 1.5;
    if (tip === 'duvar') { const h = Math.max(3, Math.round(E * f)); E -= h; top -= h; W.s.push({ tip, d, y, h }); W.plat.push({ a, b: d, y }); y += h * AR; a = d; d += 8; }
    else if (tip === 'ara') { d += 3.4; const L = 6 + r() * 2.4, y2 = y + (no === 1 ? .4 : -1.9 + r() * 3.4), tx = no === 1 ? 0 : ((r() * 3 | 0) - 1) * 1.4, S = { tip, d, y, L, y2, tx, td: d - 1.5, h: KIS + 1 }; W.s.push(S); const A = ziplayis(S); for (let i = 1; i < 6; i++) { const u = i / 6; W.p.push({ x: tx, d: A.d0 + (A.d1 - A.d0) * u, y: yolY(A, u) + .5 }); } W.plat.push({ a, b: d, y }); y = y2; d += L; a = d; d += 7.5; }
    else { d += 2; const L = 14 + r() * 5, y2 = y - 2.4 - r() * 1.4; W.s.push({ tip, d, y, L, y2, h: 1 }); for (let i = 2; i < 8; i++) { const u = i / 8.5; W.p.push({ x: 0, d: d + L * u, y: y + (y2 - y) * u + .25 }); } W.plat.push({ a, b: d, y }); y = y2; d += L; a = d; d += 6; }
  }
  kapi(8); d += 3; const B = Math.max(2, Math.ceil((top + 2) / 8)); W.top = top; W.kule = { d: d + 3, y, B, h: B * 8 }; W.plat.push({ a, b: d + 3, y }); return W;
}
const ziplayis = s => ({ d0: s.td, y0: s.y, d1: s.d + s.L + 2, y1: s.y2, P: 2.3 + Math.max(0, s.y2 - s.y) * .5, T: 1.35 });
const uc = (W, A) => { W.A = A; W.q = 0; W.st = 'ucus'; };
export const YOL = 5.2, kapiNo = (k, x) => Math.max(0, Math.min(k.L.length - 1, Math.floor((x / YOL + .5) * k.L.length)));
export const testereX = (t, z) => t.o + Math.sin(z * t.w + t.f) * t.g;
// tx: gitmek istediğin yer (-EN..EN)
export function adim(W, dt, tx) {
  W.zam += dt; const o = W.olay; if (W.st === 'bitti' || W.st === 'kaldi') return; const up = W.up, c = cekim(up.cek);
  const yana = k => { const e = Math.max(-EN, Math.min(EN, tx)), dx = Math.max(-9 * dt, Math.min(9 * dt, (e - W.x) * Math.min(1, dt * 13))) * k; W.x += dx; W.yan += ((dt ? dx / dt : 0) - W.yan) * Math.min(1, dt * 9); };
  if (W.st === 'kos' || W.st === 'ucus' || W.st === 'tel') for (const p of W.p) if (!p.al && Math.abs(p.d - W.d) < .6 && Math.abs(p.x - W.x) < .8 + c && Math.abs(p.y - W.y) < 1.6) { p.al = 1; W.para++; o.push(['para', p]); }
  if (W.st === 'kos') {
    yana(1); W.v += (HIZ - W.v) * Math.min(1, dt * 3.5); W.d += W.v * dt; W.ky = W.y;
    if (W.yn) { const s = W.yn; if (W.d > s.d + 1.3) W.yn = 0; else W.x = s.x0 < -1 ? Math.max(W.x, s.x1 + .3) : Math.min(W.x, s.x0 - .3); }
    for (const b of W.b) { if (b.al || b.d > W.d + .6) continue; if (b.d < W.d - .7) { b.al = 2; if (b.c === W.c) W.sr = 0; continue; } const u = Math.abs(b.x - W.x), be = b.c === W.c; if (u < (be ? .72 + c : .5)) { b.al = 1; if (be) { W.n++; o.push(['al', b]); if (++W.sr % SERI === 0) { W.n += SEK; o.push(['seri', W.sr]); } const q = cift(up.cif); if (q && ++W.al % q === 0) { W.n++; o.push(['cift', b]); } } else { W.sr = 0; const v = Math.min(W.n, 1); W.n -= v; o.push(['yanlis', b, v]); } } }
    for (const t of W.t) if (!t.al && Math.abs(t.d - W.d) < .45 && Math.abs(testereX(t, W.zam) - W.x) < .78) { t.al = 1; W.sr = 0; const v = Math.min(W.n, Math.max(up.cel > 4 ? 1 : 2, Math.ceil(W.n * celik(up.cel)))); W.n -= v; W.v *= .45; o.push(['kes', t, v]); }
    for (const k of W.k) if (!k.al && W.d >= k.d) { k.al = 1; const y = k.L[kapiNo(k, W.x)]; if (y !== W.c) { W.c = y; o.push(['renk', y]); } }
    const s = W.s.find(s => !s.al);
    if (s?.tip === 'ara') { if (!s.kac && W.d >= s.td) { if (Math.abs(W.x - s.tx) < 1.12) { s.al = 1; W.tr = s; uc(W, ziplayis(s)); o.push(['zipla', s]); } else s.kac = 1; } else if (W.d >= s.d - .3) { s.al = 1; W.eng = s; if (W.n > KIS) { W.n -= KIS; uc(W, { d0: W.d, y0: W.y, d1: s.d + s.L + .9, y1: s.y2, P: 1 + Math.max(0, s.y2 - s.y) * .7, T: 1.05, kisa: 1 }); o.push(['kisa', s, KIS]); } else { W.st = 'dusus'; W.q = 0; W.d0 = W.d; W.y0 = W.y; o.push(['dusus', s]); } } }
    else if (s && W.d >= s.d - .5) { s.al = 1; if (s.tip === 'yari' && (W.x < s.x0 - .22 || W.x > s.x1 + .22)) W.yn = s; else { W.d = s.d - .5; W.v = 0; W.yan = 0; W.q = 0; W.eng = s; if (s.tip !== 'tel' && W.n < s.h && !W.yed && W.n + yedek(up.yed) >= s.h) { W.yed = s.h - W.n; W.n = s.h; o.push(['yedek', W.yed]); } W.ok = W.n >= s.h; W.n0 = W.n; W.hr = 0; W.x0 = W.x; W.st = s.tip === 'tel' ? 'tel' : 'tirman'; o.push([W.st, s]); } }
    if (W.d >= W.kule.d - .5) { W.d = W.kule.d - .5; W.st = 'kule'; W.v = 0; W.yan = 0; W.q = 0; W.hr = 0; W.hed = Math.min(W.n, W.kule.h) * AR; o.push(['kule']); }
  } else if (W.st === 'ucus') { const A = W.A; W.q += dt; const u = Math.min(1, W.q / A.T); yana(.55); W.d = A.d0 + (A.d1 - A.d0) * u; W.y = yolY(A, u); W.ky = A.y0 + (A.y1 - A.y0) * u; if (u === 1) { W.y = A.y1; W.v = HIZ * .9; W.st = 'kos'; o.push(['kon', W.A]); }
  } else if (W.st === 'dusus') { W.q += dt; W.d = W.d0 + W.q * 3.4; W.y = W.y0 + 1.6 * W.q - 9 * W.q * W.q; if (W.q > 1.35) kaldi(W);
  } else if (W.st === 'tel') { const s = W.eng; W.q += dt; const u = Math.max(0, W.q - .25) / (s.L / 9.5), k = Math.min(1, W.q / .4); W.x = W.x0 * (1 - k); if (u < 1) { W.d = s.d - .5 + (s.L + 1.2) * u; W.y = s.y + (s.y2 - s.y) * u + .35 * Math.min(1, u * 8, (1 - u) * 8); W.ky = s.y + (s.y2 - s.y) * u; } else { W.d = s.d + s.L + .7; W.y = W.ky = s.y2; W.v = HIZ; W.st = 'kos'; o.push(['kon', s]); }
  } else if (W.st === 'tirman') { const s = W.eng, H = s.h * AR, yr = s.tip === 'yari'; W.q += dt; const hz = Math.max(4.4, H / 1.9), t = W.q - .3, u = W.ok ? H : Math.min(H, W.n * AR) * .8; if (t > 0) { const g = t * hz; if (W.ok) { harca(W, Math.min(s.h, g / AR | 0)); W.n = W.n0 - W.hr + (tutum(up.tut) ? W.hr / tutum(up.tut) | 0 : 0); if (g < H) W.y = s.y + g; else { const e = Math.min(1, (g - H) / 1.3); W.y = s.y + H; W.d = s.d - .5 + e * 1.2; if (e === 1) { o.push(['ustte', s]); W.v = 4.5; if (yr) uc(W, { d0: W.d, y0: W.y, d1: s.d + 2.9, y1: s.y, P: .25, T: .42 }); else W.st = 'kos'; } } } else if (g < u) W.y = s.y + g; else { const a = t - u / hz - .35; W.y = s.y + Math.max(0, u - Math.max(0, a) * 4); if (a * 4 > u + .8) kaldi(W); } } W.ky = yr ? s.y : W.y;
  } else if (W.st === 'kule') { W.q += dt; const t = W.q - .35; if (t > 0) { const g = t * Math.max(4, W.hed / 3.6); harca(W, Math.min(W.n, W.kule.h, g / AR | 0)); if (g < W.hed) W.y = W.kule.y + g; else { W.y = W.kule.y + W.hed; const tam = W.n >= W.kule.h, e = Math.min(1, (g - W.hed) / 1.3); if (tam) W.d = W.kule.d - .5 + e * 2; if (e === 1) { W.bant = Math.max(0, Math.min(7, Math.floor((W.n - (tam ? 1 : 0)) / W.kule.B))); W.zirve = tam; W.odul = Math.round((W.para + 8 + W.no * 2) * CARPAN[W.bant] * kazanc(W.up.kaz)); W.st = 'bitti'; o.push(['bitti']); } } } W.ky = W.y; }
}
const harca = (W, k) => { if (k > W.hr) { W.m += (k - W.hr) * boy(W.up.boy); W.hr = k; W.olay.push(['eksil']); } }; // çıkılan her basamak merdivenden gider
// Yarışta elenme yok: yetmeyen biraz bekler, tam yetecek basamakla çıkar ve tepeye boş elle varır
export const BEKLE = 2;
function kurtar(W) { const s = W.eng; W.kur = (W.kur || 0) + 1; if (W.st === 'dusus') Object.assign(W, { st: 'kos', d: s.d + s.L + 1.4, x: 0, y: s.y2, ky: s.y2, v: 0, q: 0, yan: 0 }); else Object.assign(W, { n: s.h, n0: s.h, hr: 0, ok: true, y: s.y, q: .3 - BEKLE }); W.olay.push(['kurtar', s]); }
function kaldi(W) { if (W.co) return kurtar(W); W.st = 'kaldi'; W.odul = Math.round((W.para + 6) * kazanc(W.up.kaz)); W.eksik = Math.max(1, W.eng.h - W.n); W.olay.push(['kaldi']); }
// Bot: bec 0..1 arası beceri; testler ve denge ölçümü için
export function bot(W, bec, R = Math.random) {
  const s = W.s.find(s => !s.al); if (s && s.tip === 'ara' && s.d - W.d < 9 && s.d > W.d) { s.bo ??= R() > bec ? -s.tx || 2 : s.tx; return s.bo; } if (W.st === 'ucus' && W.tr) return W.x;
  if (s && s.tip === 'yari' && s.d - W.d < 1.8 && W.n < s.h) { s.bo ??= R() > bec ? W.x : s.x0 < -1 ? 1.6 : -1.6; return s.bo; }
  const kp = W.k.find(k => !k.al); if (kp && kp.d - W.d < 9 && !W.b.some(b => !b.al && b.c === W.c && b.d > W.d + .2 && b.d < kp.d)) { kp.bo ??= R() > bec ? R() * kp.L.length | 0 : kp.L.indexOf(kp.z); return ((kp.bo + .5) / kp.L.length - .5) * YOL; }
  const A = W.bo ??= { ne: -1, x: 0 }, l = W.b.find(b => !b.al && b.c === W.c && b.d > W.d + .2); if (!l || l.d - W.d > 9) { const p = W.p.find(p => !p.al && p.d > W.d); return p && p.d - W.d < 7 ? p.x : W.x; } const an = l.d; if (A.x !== l.x || A.ne < l.d - 3) { A.hata = R() > bec ? (R() * 3 | 0) * 1.5 - 1.5 : null; } A.ne = an; A.x = l.x; let x = A.hata ?? l.x; const t = W.t.find(t => !t.al && t.d > W.d && t.d - W.d < 3); if (t && bec > .5) { const q = testereX(t, W.zam + (t.d - W.d) / HIZ); x = q > 0 ? -1.9 : 1.9; } return x; }
