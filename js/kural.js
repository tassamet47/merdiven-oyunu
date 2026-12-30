// Oyunun kuralları: çizim yok, botla ölçülebilir.
// Döngü: dik duran merdivenin tepesini sürükle, yükselirken basamak topla (merdivenin uzar), tepeyi bir adanın üstüne getirip daya, merdiveni yukarı çek, yeniden uzat.
// Uzun merdiven ağır ve yaylı döner: hızlı savurursan devrilir. Ada atlamak ödüllüdür ama merdivenin uzun olmasını ister.
export const AR = .5, SON = 15, AY = 1500, CARPAN = [1, 2, 3, 4, 5, 6, 8, 10], EN = 3.9, TT = .8, UST = 1.35, ALT = .05;
export const rast = s => () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
export const fiyat = n => Math.round(60 * 1.42 ** n / 5) * 5, ilkN = n => 11 + n, cekim = n => n * .06, kazanc = n => 1 + n * .15;
// boy: bir basamak kaç metre sayılır, cift: kaç basamakta bir iki sayılır, celik: sönüm, yedek: bölümde kaç düşüş bedava, tutum: düşünce giden pay
export const boy = n => .5 + n * .05, cift = n => n ? 17 - n : 0, celik = n => n * .014, yedek = n => Math.ceil(n / 5), tutum = n => .3 * (1 - n * .055);
export const sinir = L => .8 / (1 + Math.max(0, L - 4) * .075); // bu açıyı (radyan) geçen merdiven devrilir; uzadıkça daralır
export function kur(no, up, kol = 0, ay = 0) {
  up = { mer: 0, cek: 0, kaz: 0, boy: 0, cif: 0, cel: 0, yed: 0, tut: 0, ...up }; const r = rast(no * 7919 + 13), N0 = ilkN(up.mer), W = { no, up, ay, N0, n: N0, m: 0, al: 0, st: 'uza', zam: 0, q: 0, a: 0, av: 0, L: 1.2, bx: 0, by: 0, para: 0, dus: 0, atla: 0, day: 0, ip: yedek(up.yed), b: [], p: [], s: [], k: [], r: [], olay: [], c: (no - 1) % 4, hr: 0, x: 0, y: 0, top: N0 };
  const H = 24 + Math.min(34, no * 1.7), en = no < 3 ? 2.7 : Math.max(1.6, 2.5 - no * .03); W.s.push({ x: 0, y: 0, w: 3.2, i: 0, al: 1 }); let x = 0, y = 0, yn = r() < .5 ? 1 : -1;
  while (y < H) { const g = 3 + Math.min(.8, no * .05) + r() * .8; y += g; const son = y >= H; let nx = son ? 0 : Math.max(-2.65, Math.min(2.65, x + yn * (2.1 + r() * .8))); if (!son && Math.abs(nx - x) < 1.9) { yn = -yn; nx = Math.max(-2.65, Math.min(2.65, x + yn * (2.1 + r() * .8))); } yn = nx > 1.2 ? -1 : nx < -1.2 ? 1 : r() < .5 ? 1 : -1; W.s.push({ x: nx, y, w: son ? 5.2 : en, i: W.s.length, son }); x = nx; }
  // basamaklar: adalar arasında kıvrılan yol + kenarda toplu öbekler; altın: adanın ters yanında
  for (let i = 1; i < W.s.length; i++) { const a = W.s[i - 1], b = W.s[i], h = b.y - a.y, k = 3 + (r() < .5 ? 1 : 0); for (let j = 0; j < k; j++) { const u = (j + 1.2) / (k + .6); W.b.push({ x: a.x + (b.x - a.x) * u * .82 + Math.sin(u * 3.14) * (r() - .5) * 1.2, y: a.y + 1.2 + (h - 1.7) * u }); }
    if (i > 1 && r() < .55) { const s = b.x > 0 ? -1 : 1, cx = s * (2.2 + r() * .9), cy = b.y + .3; for (const [q, w] of [[0, .5], [-.42, 0], [.42, 0]]) W.b.push({ x: cx + q, y: cy + w, ob: 1 }); } else if (r() < .75) { const s = b.x > 0 ? -1 : 1, cx = s * (1.6 + r() * 1.5); for (let j = 0; j < 3; j++) W.p.push({ x: cx, y: b.y - .4 + j * .75 }); }
    if (no > 2 && i > 2 && !b.son && r() < Math.min(.6, .2 + no * .02)) W.k.push({ y: b.y - h * .5, x: 0, hz: (1.5 + r() * 1.1) * (r() < .5 ? 1 : -1), f: r() * 12 });
    else if (no > 4 && i > 2 && !b.son && r() < Math.min(.7, .3 + no * .02)) W.r.push({ y0: a.y + .6, y1: b.y + .4, g: (r() < .5 ? 1 : -1) * (.5 + Math.min(.5, no * .015)) }); }
  const S = W.s.at(-1), top = N0 + W.b.length; W.top = top; W.kule = { y: S.y, B: Math.max(3, Math.ceil(top * .98 / 8)) }; W.kule.h = W.kule.B * 8; return W;
}
export const tepe = W => ({ x: W.bx + Math.sin(W.a) * W.L, y: W.by + Math.cos(W.a) * W.L }), uz = W => W.n * AR + .4, yeter = (W, s) => Math.hypot(s.x - W.bx, s.y + .5 - W.by) <= uz(W);
export const kusX = (k, z) => { const u = ((z * Math.abs(k.hz) + k.f) % 13) - 6.5; return k.hz > 0 ? u : -u; };
// tx: tepenin gitmesini istediğin yer (dünya x'i)
export function adim(W, dt, tx) {
  W.zam += dt; const o = W.olay, up = W.up; if (W.st === 'bitti') return;
  if (W.st === 'uza') {
    W.q += dt; const Lm = uz(W); if (W.geri) { W.L -= 3.4 * dt; if (W.L < 3) W.geri = 0; } else if (W.L < Lm) { W.L = Math.min(Lm, W.L + (2.5 + Math.min(.9, W.no * .03)) * dt); W.bek = 0; } else if ((W.bek = (W.bek || 0) + dt) > (W.day || W.no > 1 ? 1.6 : 4)) { W.geri = 1; W.bek = 0; W.kol = Math.min(4, (W.kol || 0) + .5); const h = !W.s.some(s => s.i > W.day && yeter(W, s)); if (h) W.n++; o.push(['yetmedi', h]); }
    const sn = sinir(W.L), t = Math.max(-TT * sn, Math.min(TT * sn, Math.asin(Math.max(-.95, Math.min(.95, (tx - W.bx) / Math.max(1, W.L)))))), w = Math.max(1.7, 5.6 / (1 + W.L / 12)), ze = Math.max(.11, .56 - W.L * .034) + celik(up.cel) + (W.kol || 0) * .14; let f = 0; const T0 = tepe(W); for (const g of W.r) if (T0.y > g.y0 && T0.y < g.y1) f += g.g * sn * 2.6; f += sn * Math.sin(W.zam * 1.15) * Math.min(1.1, Math.max(0, W.L - 5) * .11);
    f *= .6 ** (W.kol || 0); W.av += (w * w * (t - W.a) - 2 * ze * w * W.av + f) * dt; W.a += W.av * dt; W.ruz = f; const T1 = tepe(W); W.x = T1.x; W.y = T1.y;
    const c = .62 + cekim(up.cek); for (const b of W.b) if (!b.al && Math.abs(b.y - T1.y) < 1.3 && Math.hypot(b.x - T1.x, (b.y - T1.y) * .8) < c) { b.al = 1; W.n++; o.push(['al', b]); const q = cift(up.cif); if (q && ++W.al % q === 0) { W.n++; o.push(['cift', b]); } }
    for (const p of W.p) if (!p.al && Math.hypot(p.x - T1.x, (p.y - T1.y) * .8) < c + .1) { p.al = 1; W.para++; o.push(['para', p]); }
    for (const k of W.k) if (!k.al) { const x = kusX(k, W.zam); if (Math.hypot(x - T1.x, k.y - T1.y) < .7) { k.al = 1; W.av += Math.sign(k.hz) * sn * Math.max(1.3, 2.6 - celik(up.cel) * 5); o.push(['kus', k, x]); } }
    W.teh = Math.abs(W.a) / sn; if (W.teh > 1) return devril(W);
    for (const s of W.s) if (s.i > W.day && T1.y > s.y + ALT && T1.y < s.y + UST && Math.abs(T1.x - s.x) < s.w / 2 + .1) { const at = s.i - W.day - 1, once = W.by; W.st = 'daya'; W.q = 0; W.s1 = s; W.x0 = T1.x; W.dy = s.y - once; W.atla += at; o.push(['daya', s, at]); if (at) { const h = at * 2; W.n += h; W.hed = h; } W.m += (s.y - once) * boy(up.boy) * 1.2; W.para += Math.floor((W.dy / 4.4) ** 1.6); W.day = s.i; W.kol = 0; for (const v of W.s) if (v.i <= s.i) v.al = 1; break; }
  } else if (W.st === 'daya') { W.q += dt; if (W.q >= 1) { const s = W.s1; W.bx = s.x; W.by = s.y; W.a = 0; W.av = 0; W.L = 1.2; W.geri = 0; W.bek = 0; W.q = 0; W.x = s.x; if (s.son) { W.st = 'kule'; W.hr = 0; W.hed = Math.min(W.n, W.kule.h) * AR; o.push(['kule']); } else { W.st = 'uza'; o.push(['hazir']); } } }
  else if (W.st === 'dusus') { W.q += dt; const g = Math.sign(W.a0); W.a = W.a0 + g * Math.min(1.25 - Math.abs(W.a0) + .3, W.q * W.q * 3.2); if (W.q > 1.15) { W.st = 'uza'; W.a = W.av = 0; W.L = 1.2; W.geri = 0; W.bek = 0; W.q = 0; o.push(['kalk']); } }
  else if (W.st === 'kule') { W.q += dt; const t = W.q - .3; if (t > 0) { const g = Math.min(W.hed, t * Math.max(5, W.hed / 3.4)); W.y = W.kule.y + g; W.hr = Math.floor(g / AR + .001); if (g >= W.hed && t > W.hed / Math.max(5, W.hed / 3.4) + .35) { W.zirve = W.n >= W.kule.h; W.bant = Math.max(0, Math.min(7, Math.floor((W.n - 1) / W.kule.B))); W.m += W.hed * boy(up.boy) * .6; W.odul = Math.round((W.para + 8 + W.no * 2) * CARPAN[W.bant] * kazanc(up.kaz)); W.st = 'bitti'; o.push(['bitti']); } } }
}
function devril(W) { W.st = 'dusus'; W.q = 0; W.a0 = W.a; W.dus++; W.kol = Math.min(4, (W.kol || 0) + 1); W.L0 = W.L; if (W.ip > 0) { W.ip--; W.olay.push(['dusus', 0]); return; } const v = Math.min(W.n - W.N0, Math.ceil(W.n * tutum(W.up.tut))); W.n -= Math.max(0, v); W.olay.push(['dusus', Math.max(0, v)]); }
// Bot: bec 0..1. Usta uzanabildiği en yüksek adayı seçer ve yavaş sürer; acemi yakındakine gider, hızlı savurur.
export function bot(W, bec, dt = 1 / 60, R = Math.random) {
  const B = W.bo ??= { x: 0, d: -1, t: 0 }; if (W.st !== 'uza') { B.x = W.st === 'daya' ? W.s1.x : W.bx; B.d = -1; return B.x; } if (B.d !== W.day || (B.t -= dt) < 0) { B.d = W.day; B.t = 1.2; const A = W.s.filter(s => s.i > W.day && Math.hypot(s.x - W.bx, s.y + .5 - W.by) < uz(W) * .97 && s.y > tepe(W).y - 1), k = A.length ? (R() < bec ? Math.min(A.length - 1, Math.floor(bec * 3.2)) : 0) : -1; B.h = k < 0 ? null : A[k]; B.sap = (R() - .5) * (1 - bec) * 3.4; }
  const T = tepe(W); let h = B.h ? B.h.x : 0; const y = B.h ? B.h.y : 99; if (y - T.y > 1.4) { const b = W.b.find(b => !b.al && b.y > T.y - .3 && b.y < T.y + 2.2 && (b.x - T.x) ** 2 < 9); if (b) h = b.x; const e = W.s.find(s => s.i > W.day && s !== B.h && s.y > T.y - 1.5 && s.y < T.y + 2.2); if (e && bec > .4 && Math.abs(h - e.x) < e.w / 2 + .5) h = e.x + (e.x > 0 ? -1 : 1) * (e.w / 2 + .75); } h += B.sap;
  const v = (bec > .9 ? 6 : 7 + (1 - bec) * 16) * dt; B.x += Math.max(-v, Math.min(v, h - B.x)); return B.x; }
