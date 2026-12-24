/**
 * Winter easter egg (proba base/_proba-moroz-2.html, chosen 24.12.2026). Idea: "Frozen Session" by RenderLoop UI (21st.dev); own code, no libraries.
 * The visitor leaves the tab or the window → frost grows from the edges (7 s); comes back → 0.5 s, or the first move of the mouse → the ice cracks under the cursor.
 * Only layers on top of the page (home/Frost.astro), the page itself is not touched. Off on touch screens. From 1 March 2027 → rain.
 */
const $ = s => document.querySelector(s), grey = $('.frost--cold'), haze = $('.frost--glass'), cv = $('.frost--ice'), cx = cv.getContext('2d');
const touch = matchMedia('(hover: none)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const GROW = 7000, DELAY = 500, N = 140;   // growth 7 s; back → 0.5 s; N — portions of growth
const TONE = '255,255,255';
let W, H, D, B = [], drawn = 0, t0 = 0, raf = 0, frozen = false, broken = false, thawT = 0, backAt = 0, travel = 0, at = null;   // backAt — when they came back; at — the cursor
const R = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a);

/* GROWTH: all twigs grow at once, step by step, and stop when they run into another one, like real ice */
function grow() {
  D = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * D; H = cv.height = innerHeight * D;
  B = Array.from({ length: N }, () => []); drawn = 0;
  const m = Math.min(W, H), C = 2.4 * D, st = 2.6 * D, gw = Math.ceil(W / C) + 1, gh = Math.ceil(H / C) + 1, occ = new Int32Array(gw * gh), P = 2 * (W + H), T = 210;
  let tips = [], id = 0; const wait = [];
  for (let p = 0; p < P; p += R(7, 26) * D) {
    let x, y, a;
    if (p < W) [x, y, a] = [p, 0, Math.PI / 2]; else if (p < W + H) [x, y, a] = [W, p - W, Math.PI];
    else if (p < 2 * W + H) [x, y, a] = [p - W - H, H, -Math.PI / 2]; else [x, y, a] = [0, p - 2 * W - H, 0];
    const c = Math.max(0, 1 - Math.hypot(Math.min(x, W - x), Math.min(y, H - y)) / (m * .75));      // 1 in a corner, 0 in the middle of an edge
    let da = Math.atan2(H / 2 - y, W / 2 - x) - a; da = Math.atan2(Math.sin(da), Math.cos(da));
    const big = R() < .3;
    wait.push([(1 - c) * 60 * R(.5, 1) + R(14) | 0, { x, y, a: a + da * c * .7 + R(-.45, .45), left: m * (big ? R(.1, .2) + c * R(.15, .42) : R(.03, .09) + c * .12), full: 1, dep: 0, id: ++id, par: 0, gap: 2, b: R(-.02, .02), age: 0 }]);
  }
  wait.sort((a, b) => a[0] - b[0]); let q = 0;
  for (let t = 0; t < T; t++) {
    while (q < wait.length && wait[q][0] <= t) { const f = wait[q++][1]; f.full = f.left; tips.push(f); }
    const k = Math.min(N - 1, t / T * N | 0), next = [];
    for (const f of tips) {
      f.a += f.b + R(-.045, .045); if (R() < .02) f.b = R(-.03, .03);
      const nx = f.x + Math.cos(f.a) * st, ny = f.y + Math.sin(f.a) * st, c = (ny / C | 0) * gw + (nx / C | 0);
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const o = occ[c]; if (o && o !== f.id && !(f.age < 3 && o === f.par)) continue;                 // taken — the twig stops
      occ[c] = f.id; (B[k][f.dep] ||= []).push(f.x, f.y, nx, ny);
      f.x = nx; f.y = ny; f.left -= st; f.age++;
      if (f.dep < 2 && --f.gap <= 0) {
        const l = Math.min(f.left, f.full * .5) * R(.45, .8) * (f.dep ? .55 : .75);
        if (l > st * 1.5) for (const s of [-1, 1]) if (R() < .9) next.push({ x: nx, y: ny, a: f.a + s * R(.92, 1.12), left: l, full: l, dep: f.dep + 1, id: ++id, par: f.id, gap: R(1, 3) | 0, b: -s * R(.004, .02), age: 0 });
        f.gap = f.dep ? R(2, 4) | 0 : R(2, 5) | 0;
      }
      if (f.left > 0) next.push(f);
    }
    tips = next;
  }
  for (let i = 0; i < 900; i++) {                                   // fine sparkling dust, denser to the edges
    const e = Math.pow(R(), 2.2) * m * .42, s = R(4) | 0, x = s === 0 ? e : s === 1 ? W - e : R(W), y = s === 2 ? e : s === 3 ? H - e : R(H), k = Math.min(N - 1, (.25 + e / m * 1.5) * N | 0);
    (B[k][3] ||= []).push(x, y, x + R(1.6) * D, y + R(1.6) * D);
  }
}
function stroke(bucket) {
  const w = [1.5, .95, .6, 1.3], al = [.95, .85, .7, .8]; cx.setTransform(1, 0, 0, 1, 0, 0); cx.lineCap = 'round';
  bucket.forEach((a, i) => {
    const p = new Path2D(); for (let j = 0; j < a.length; j += 4) { p.moveTo(a[j], a[j + 1]); p.lineTo(a[j + 2], a[j + 3]); }
    if (i < 2) { cx.strokeStyle = `rgba(${TONE},.05)`; cx.lineWidth = 11 * D; cx.stroke(p); }     // milky bloom around the twigs
    cx.strokeStyle = `rgba(${TONE},${al[i]})`; cx.lineWidth = w[i] * D; cx.stroke(p);
  });
}
function paint(now) {                                               // draws only new portions; a hidden tab costs nothing, it catches up on return
  const k = Math.min(N, Math.ceil((now - t0) / GROW * N)); while (drawn < k) stroke(B[drawn++]);
  if (drawn < N && frozen) raf = requestAnimationFrame(paint);
}

/* CRACK: like real glass — rays from the hit and uneven rings, small pieces in the middle, large at the edges */
function shatter() {
  const img = document.createElement('canvas'); img.width = W; img.height = H; img.getContext('2d').drawImage(cv, 0, 0);
  const hit = at ? [at[0] * D, at[1] * D] : [W * R(.42, .58), H * R(.36, .5)], far = Math.hypot(W, H) / 2, K = 26, S = [];
  const ang = Array.from({ length: K }, (_, i) => (i + R(-.36, .36)) / K * Math.PI * 2), ring = [.035, .085, .16, .27, .42, .64, .95, 1.45];
  const pt = ring.map((r, n) => ang.map(a => { const q = r * far * R(.8, 1.2), b = a + R(-.05, .05) * (n ? 1 : 0); return [hit[0] + Math.cos(b) * q, hit[1] + Math.sin(b) * q]; }));
  const add = q => {
    const xs = q.map(p => p[0]), ys = q.map(p => p[1]), x = xs.reduce((a, b) => a + b) / q.length, y = ys.reduce((a, b) => a + b) / q.length;
    const bx = Math.max(0, Math.min(...xs) | 0), by = Math.max(0, Math.min(...ys) | 0), bw = Math.min(W, Math.ceil(Math.max(...xs))) - bx, bh = Math.min(H, Math.ceil(Math.max(...ys))) - by;
    if (bw <= 0 || bh <= 0) return;                                 // the piece is off the screen
    const r = Math.hypot(x - hit[0], y - hit[1]) / far;
    S.push({ q, x, y, r, bx, by, bw, bh, d: 240 + r * 420 + R(160), vx: (x - hit[0]) / far * R(.08, .3) * D, vy: R(-.22, .04) * D, w: R(-.0026, .0026), g: R(.0017, .0028) * D, l: R(.06, .26) });
  };
  for (let k = 0; k < K; k++) { const n = (k + 1) % K; add([hit, pt[0][k], pt[0][n]]);
    for (let i = 0; i < ring.length - 1; i++) { const a = pt[i][k], b = pt[i][n], c = pt[i + 1][n], d = pt[i + 1][k], f = R();
      if (f < .4) add([a, b, c, d]); else if (f < .7) { add([a, b, c]); add([a, c, d]); } else { add([a, b, d]); add([b, c, d]); } } }
  const s0 = performance.now();
  (function fall(now) {
    const t = now - s0; cx.setTransform(1, 0, 0, 1, 0, 0); cx.clearRect(0, 0, W, H); let live = false;
    for (const s of S) {
      const u = Math.max(0, t - s.d), y = s.vy * u + s.g * u * u / 2; if (s.y + y > H + 200 * D) continue; live = true;
      cx.setTransform(1, 0, 0, 1, s.x + s.vx * u, s.y + y); cx.rotate(s.w * u); cx.globalAlpha = Math.max(0, 1 - u / 1300);
      cx.beginPath(); s.q.forEach((p, i) => cx[i ? 'lineTo' : 'moveTo'](p[0] - s.x, p[1] - s.y)); cx.closePath();
      cx.save(); cx.clip(); if (s.bw > 0 && s.bh > 0) cx.drawImage(img, s.bx, s.by, s.bw, s.bh, s.bx - s.x, s.by - s.y, s.bw, s.bh);
      cx.fillStyle = `rgba(214,230,248,${s.l * Math.min(1, t / 160)})`; cx.fill(); cx.restore();
      if (t > s.r * 200) { cx.lineWidth = 2.6 * D; cx.strokeStyle = 'rgba(70,95,130,.16)'; cx.stroke(); cx.lineWidth = .9 * D; cx.strokeStyle = 'rgba(255,255,255,.9)'; cx.stroke(); }   // cracks run away from the hit
    }
    cx.globalAlpha = 1;
    if (live && t < 2600) raf = requestAnimationFrame(fall); else clear();
  })(s0);
}
function clear() { cx.setTransform(1, 0, 0, 1, 0, 0); cv.width = cv.height = 0; frozen = false; }

function freeze() {
  if (touch) return; clearTimeout(thawT); if (frozen) return;   // left again before the crack: keep waiting
  frozen = true; broken = false; backAt = travel = 0; at = null; cancelAnimationFrame(raf);
  grow(); t0 = performance.now(); grey.classList.add('on'); haze.classList.add('on'); raf = requestAnimationFrame(paint);
}
function thaw(delay = DELAY) {
  if (!frozen || broken) return; clearTimeout(thawT);
  thawT = setTimeout(() => { broken = true; cancelAnimationFrame(raf);
    if (calm) { clear(); off(); } else { shatter(); setTimeout(off, 420); } }, delay);
}
const off = () => { grey.classList.remove('on'); haze.classList.remove('on'); };

addEventListener('blur', freeze);
const back = () => { if (frozen && !backAt) backAt = performance.now(); thaw(); };
document.addEventListener('visibilitychange', () => document.hidden ? freeze() : back());
addEventListener('focus', back);
/* The visitor moves → no waiting: the ice cracks under the cursor even if it has not grown yet.
   After the return it stays at least 0.3 s, or nobody would notice it; moves in the first 0.8 s do not count (the mouse is still leaving the window) */
const act = e => {
  if (!frozen || broken) return; const now = performance.now();
  if (e.type === 'pointermove') { at = [e.clientX, e.clientY]; if (!backAt && now - t0 < 800) return; travel += Math.abs(e.movementX) + Math.abs(e.movementY); if (travel < 24) return; }
  thaw(backAt ? Math.max(0, 300 - (now - backAt)) : 0);
};
['pointermove', 'pointerdown', 'wheel', 'keydown'].forEach(n => addEventListener(n, act, { passive: true }));
