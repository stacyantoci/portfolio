/**
 * 404: the snake (28.12, proba base/_proba-404.html). It eats the dots of the canvas, never the ones on the digits.
 * A mix of Snake 1997 and Snake II: edges are open, biting itself ends the game, +1 cell for every 8 dots,
 * a bug that sits for a few seconds takes a whole circle of dots. Layers from below: snake → 404 (relief) → dots → texts.
 * Control: swipe or tap · arrows, WASD, click; Space or the white button = pause. Light: one step 7 times a second, dots are drawn once and only wiped.
 */
const $ = (s) => document.querySelector(s);
const mood = $('.nf__mood'), face = $('.nf__face'), hint = $('.nf__say'), again = $('.nf__again'), button = again.querySelector('button'), words = JSON.parse($('.nf__lang').dataset.words);

const STEP = 20, PX = 2, START = 5, GROW = 8, FULL = .9, BUG_EVERY = 9, BUG_LIFE = 7;            // dots every 20 px, a cell of the snake = 1 dot, a "pixel" = 2 px
const cv = $('.nf__dots'), cs = $('.nf__snake'), d = cv.getContext('2d'), s = cs.getContext('2d');
const css = (n) => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const DOT = css('--canvas-dot'), INK = css('--ink-900'), PEACH = css('--peach'), DARK = css('--peach-dark'), RING = css('--orange');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const speed = 7;                                 // steps per second
let rest, morph = 1;                             // the pose at the start: rest.k is the scale, morph 0 → 1 takes it to the size of the game
let slim = false;                                // small digits (a phone): the snake is slimmer, 12 px instead of 16, and starts with 4 cells, not 5
let W, H, cols, rows, dots, total, eaten, grow, bug, bugAt, won, paused, caught, body, dir, queue, target, state, timer = 0;

const pct = () => (won ? 100 : Math.min(99, Math.round(eaten / total / FULL * 100)));
const bugs = (forms, lang) => {                 // plural forms; none caught: nothing to say
  const f = forms.split('|'), i = { one: 0, few: 1 }[new Intl.PluralRules(lang).select(caught)] ?? f.length - 1;
  return caught ? f[i].replace('{n}', caught) : '';
};
const say = () => {
  const fill = (x) => x.replace('{n}', pct());
  $('.nf__hint').setAttribute('aria-live', state === 'play' && !paused ? 'off' : 'polite');       // the counter is not read out at every step
  face.style.display = state === 'play' ? 'none' : '';
  // after the game: mood + dots, then the bugs (the second line on a phone). No bugs: mood, then the dots
  const got = won ? words.win : fill(words.score), more = bugs(words.bugs, document.documentElement.lang), feel = won ? words.full : words.good;
  mood.textContent = state === 'end' ? (more ? `${feel} ${got},` : feel) : state === 'play' ? '' : words.hungry;
  hint.textContent = state === 'end' ? more || got : state === 'play' ? (paused ? fill(words.paused) : got) : matchMedia('(pointer: coarse)').matches ? words.touch : words.keys;
  button.textContent = state === 'wait' ? words.play : state === 'end' ? words.again : paused ? words.go : words.pause;
};
const dot = (p, r, c) => { d.fillStyle = c; d.beginPath(); d.arc(p.x, p.y, r, 0, 7); d.fill(); };
const wipe = (p) => d.clearRect(p.x - STEP / 2, p.y - STEP / 2, STEP, STEP);

function setup() {
  clearInterval(timer); timer = 0;
  W = innerWidth; H = innerHeight;
  const k = Math.min(devicePixelRatio || 1, 2);
  for (const c of [cv, cs]) { c.width = W * k; c.height = H * k; c.style.width = W + 'px'; c.style.height = H + 'px'; c.getContext('2d').setTransform(k, 0, 0, k, 0, 0); }
  state = 'wait'; eaten = 0; total = 1; grow = 0; bug = null; won = false; paused = false; caught = 0;
  button.style.minWidth = '';                          // one width for all three words, so the buttons do not shift
  button.style.minWidth = Math.max(...[words.play, words.pause, words.go, words.again].map((x) => { button.textContent = x; return Math.ceil(button.getBoundingClientRect().width); })) + 'px';
  say();
  $('.nf__ghost').style.height = $('.nf__text').offsetHeight + 'px';   // 404 lies in the back layer, the text in the front one: the same place in both
  // which dots lie on the digits
  const num = $('.nf__num'), r = num.getBoundingClientRect(), st = getComputedStyle(num), f = parseFloat(st.fontSize);
  const g = Object.assign(document.createElement('canvas'), { width: W, height: H }).getContext('2d', { willReadFrequently: true });
  g.font = `800 ${st.fontSize} 'Fixel D'`; if ('letterSpacing' in g) g.letterSpacing = st.letterSpacing;
  g.fillText('404', r.left, r.top + r.height / 2 - f / 2 + f * .8516);   // Fixel: ascent 85.16 %
  const px = g.getImageData(0, 0, W, H).data;
  // the place of the snake at the start is read from the digits themselves: under the bar of the first 4, close to its leg
  const ink = (x, y) => px[(Math.round(y) * W + Math.round(x)) * 4 + 3] > 127;
  let xs = r.left + f * .45, base = Math.round(r.top + r.height * .9);
  while (ink(xs, r.top + r.height * .5)) xs++;
  while (ink(xs - 4, base)) base++;                                        // the bottom of the 4
  let leg = Math.round(xs) - 6, bar = base - 4; while (ink(leg, bar)) leg--;   // the left edge of the leg
  while (!ink(leg - 10, bar)) bar--;                                       // the bottom of the bar
  cols = Math.floor(W / STEP) + 1; rows = Math.floor(H / STEP) + 1; slim = f < 300;
  dots = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const x = i * STEP, y = j * STEP; dots.push({ x, y, i, j, on: true, own: x >= 0 && y >= 0 && x < W - 1 && y < H - 1 && ink(x, y) }); }
  d.clearRect(0, 0, W, H); dots.forEach((p) => dot(p, 1.1, DOT));
  total = dots.filter((p) => !p.own).length;
  // the same pose on every screen: the snake is scaled to fill the space between the bar and the baseline of the digits, 2 px of air
  const fit = (base - bar - 4) / (STEP + 16);
  rest = { k: fit, x: leg - 1 - 8 * fit, y: base - 1 - 8 * fit }; morph = 0;
  const hx = Math.round(rest.x / STEP), hy = Math.round(rest.y / STEP);
  body = Array.from({ length: START }, (_, i) => ({ x: hx - Math.max(0, i - 1), y: hy - Math.min(i, 1) })); dir = { x: 0, y: 1 }; queue = []; target = null;
  say(); draw();
}
const same = (a, b) => a.x === b.x && a.y === b.y;
const wrap = (c) => ({ x: (c.x + cols) % cols, y: (c.y + rows) % rows });
const inside = (c) => c.x >= 0 && c.y >= 0 && c.x < cols && c.y < rows;
function bite(x, y) {                          // dots on the digits are never eaten
  const c = wrap({ x, y }), p = dots[c.y * cols + c.x]; if (!p.on || p.own) return 0;
  p.on = false; wipe(p); eaten++; return 1;
}
function hatch() {                             // the bug: 6–14 steps from the head, not under the text, the digits or the snake
  const h = body[0], shut = [];                // the lines and buttons themselves: between them the bug may sit
  document.querySelectorAll('.nf__text h1, .nf__text p, .nf__text .btn, .top__logo, .top__menu, .top__lang, .top__burger, .preview-badge').forEach((e) => {
    if (getComputedStyle(e).visibility === 'hidden') return;   // the closed phone menu covers the whole screen
    const g = document.createRange(); g.selectNodeContents(e);
    shut.push(...(e.matches('h1, p') ? g.getClientRects() : [e.getBoundingClientRect()]));
  });
  const free = dots.map((p) => ({ x: p.i, y: p.j, p })).filter((c) => {
    const far = Math.abs(c.x - h.x) + Math.abs(c.y - h.y);
    return far >= 6 && far <= 14 && c.x > 0 && c.y > 0 && c.p.x < W - 20 && c.p.y < H - 20 && !body.some((b) => same(b, c))
      && !shut.some((r) => r.width && c.p.x > r.left - 14 && c.p.x < r.right + 14 && c.p.y > r.top - 14 && c.p.y < r.bottom + 14)   // the bug is 18 px: half 9 + 5 of air
      && !dots.some((q) => q.own && Math.abs(q.x - c.p.x) <= STEP && Math.abs(q.y - c.p.y) <= STEP);
  });
  if (free.length) { const c = free[Math.floor(Math.random() * free.length)]; bug = { x: c.x, y: c.y, t: BUG_LIFE }; }
}
const BUG = ['.1..1.', '..11..', '1.11.1', '.1111.', '1.11.1', '.1..1.'];   // 6 × 6 "pixels" of 3 px
// 8 bit: a cell = 10 × 10 "pixels" of 2 px
function draw() {
  s.clearRect(0, 0, W, H);
  if (bug && (bug.t > 2 || Math.floor(bug.t * 5) % 2)) {                     // blinks for the last 2 s
    s.fillStyle = INK; BUG.forEach((row, y) => [...row].forEach((v, x) => { if (v === '1') s.fillRect(bug.x * STEP - 9 + x * 3, bug.y * STEP - 9 + y * 3, 3, 3); }));
  }
  s.save();
  if (morph < 1) {
    const h = body[0], g = 1 - morph, k = 1 + (rest.k - 1) * g;
    s.translate(h.x * STEP + (rest.x - h.x * STEP) * g, h.y * STEP + (rest.y - h.y * STEP) * g); s.scale(k, k); s.translate(-h.x * STEP, -h.y * STEP);
  }
  const dab = morph < 1 ? PX + .5 : PX;                                    // a fractional scale: no gaps between the "pixels"
  const N = STEP / PX, m = slim && morph ? 2 : 1, half = STEP / 2 - m * PX;
  body.forEach((c, i) => {
    const X = c.x * STEP - STEP / 2, Y = c.y * STEP - STEP / 2, near = [body[i - 1], body[i + 1]].filter(Boolean);
    const open = (dx, dy) => near.some((b) => (b.x - c.x + cols + 1) % cols - 1 === dx && (b.y - c.y + rows + 1) % rows - 1 === dy);
    const L = open(-1, 0), R = open(1, 0), U = open(0, -1), D = open(0, 1);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const l = x < m, r = x >= N - m, u = y < m, b = y >= N - m;
      if ((l || r) && (u || b)) continue;
      if ((l && !L) || (r && !R) || (u && !U) || (b && !D)) continue;
      const edge = (x === m && !L) || (x === N - m - 1 && !R) || (y === m && !U) || (y === N - m - 1 && !D);
      const spot = i % 2 === 1 && Math.abs(x - N / 2 + .5) < 1 && Math.abs(y - N / 2 + .5) < 1;
      s.fillStyle = edge || spot ? DARK : PEACH; s.fillRect(X + x * PX, Y + y * PX, dab, dab);
    }
  });
  const h = body[0], cx = h.x * STEP, cy = h.y * STEP, eye = half > 6 ? 4 : 3;
  s.fillStyle = INK;
  for (const k of [-1, 1]) s.fillRect(cx + dir.x * 3 + (dir.y ? k * half / 2 : 0) - eye / 2, cy + dir.y * 3 + (dir.x ? k * half / 2 : 0) - eye / 2, eye, eye);
  s.restore();
  if (state === 'play' && target && !(bug && same(bug, target))) { s.strokeStyle = RING; s.lineWidth = 2; s.beginPath(); s.arc(target.x * STEP, target.y * STEP, 8, 0, 7); s.stroke(); }   // where it is going
}
const busy = (c) => body.slice(0, -1).some((b) => same(b, c));
function aim() {                               // to the place of the click. It does not dodge its own tail
  const h = body[0]; if (same(h, target)) { target = null; return; }
  const far = (c) => Math.abs(c.x - target.x) + Math.abs(c.y - target.y);
  const ways = [dir, { x: dir.y, y: dir.x }, { x: -dir.y, y: -dir.x }].map((v) => ({ v, c: { x: h.x + v.x, y: h.y + v.y } })).filter(({ c }) => inside(c));
  if (ways.length) dir = ways.reduce((a, b) => (far(b.c) < far(a.c) ? b : a)).v;
}
function tick() {
  if (document.hidden || paused || $('.top.is-open')) return;   // waits while the tab is hidden or the phone menu is open
  if (queue.length) { const q = queue.shift(); if (q.x !== -dir.x || q.y !== -dir.y) dir = q; } else if (target) aim();
  const h = wrap({ x: body[0].x + dir.x, y: body[0].y + dir.y });            // over the edge: comes out on the other side
  if (busy(h)) return over();
  body.unshift(h);
  // the mouth takes 3 dots: its own and one on each side
  grow += bite(h.x, h.y) + bite(h.x + dir.y, h.y + dir.x) + bite(h.x - dir.y, h.y - dir.x);
  if (grow >= GROW) grow -= GROW; else body.pop();
  if (bug) {
    if (same(h, bug)) { caught++; const R = total < 1500 ? 3 : 5;   // dots a bug clears: up to 37 on a small field (a phone), up to 89 on a big one
      for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) if (x * x + y * y <= R * R + 1 && inside({ x: bug.x + x, y: bug.y + y })) bite(bug.x + x, bug.y + y); bug = null; bugAt = BUG_EVERY; }
    else if ((bug.t -= 1 / pace()) <= 0) { bug = null; bugAt = BUG_EVERY; }
  } else if ((bugAt -= 1 / pace()) <= 0) hatch();
  if (eaten / total >= FULL) { won = true; return over(); }
  draw(); say();
}
function over() {
  clearInterval(timer); state = 'end'; target = null; queue = []; bug = null;
  say();
  // the dots of 404 stay as they are. Won: the rest of the background goes, only 404 is left
  const list = won ? dots.filter((p) => p.on && !p.own) : [], show = wipe;
  if (still) { s.clearRect(0, 0, W, H); list.forEach(show); return; }
  let n = 0; timer = setInterval(() => {       // as on the Nokia: blinks and is gone
    if (++n % 2) s.clearRect(0, 0, W, H); else draw();
    if (n < 7) return;
    clearInterval(timer); timer = 0;
    const t0 = performance.now(), left = list.slice();
    (function go(t) { if (state !== 'end') return; for (let i = left.length - 1; i >= 0; i--) if (left[i].x / W * 800 <= t - t0) { show(left[i]); left.splice(i, 1); } if (left.length) requestAnimationFrame(go); })(t0);
  }, 160);
}
// on a small field (a phone) a longer snake is up to 10% slower: 7 → 6.3 steps a second
const pace = () => speed * (total < 1500 ? 1 - .1 * Math.min(1, (body.length - START) / 20) : 1);
const run = () => { clearTimeout(timer); timer = setTimeout(() => { tick(); if (state === 'play') run(); }, 1000 / pace()); };
// start: in 0.2 s the snake takes the size of the game and its place on the grid of dots; on a phone the tail is one cell shorter
function wake() {
  if (slim) body.pop();
  timer = setTimeout(run, still ? 0 : 200); const t0 = performance.now();
  (function go(t) { if (state !== 'play') return; morph = still ? 1 : Math.min(1, Math.max(.01, (t - t0) / 200)); draw(); if (morph < 1) requestAnimationFrame(go); })(t0);
}
function start() {
  if (state === 'end') return false;
  if (state === 'wait') { state = 'play'; bugAt = 2; wake(); say(); }
  if (paused) { paused = false; say(); }       // a turn or a tap goes on with the game
  return true;
}
/** The white button and Space: play · pause · resume · play again */
const toggle = () => { if (state === 'wait') return start(); if (state === 'end') { setup(); start(); return; } if (state === 'play') { paused = !paused; say(); } };
const turn = (x, y) => { if (!start()) return; target = null; if (queue.length < 2) queue.push({ x, y }); };

const KEYS = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
addEventListener('keydown', (e) => { const k = KEYS[e.code]; if (!k || $('.top.is-open') || e.metaKey || e.ctrlKey || e.altKey) return; e.preventDefault(); if (!e.repeat) turn(...k); });

// finger or mouse: slide = turn (no need to lift the finger), tap = crawl here
const field = $('.nf__field'); let from = null, moved = false;
field.addEventListener('pointerdown', (e) => { from = [e.clientX, e.clientY]; moved = false; field.setPointerCapture(e.pointerId); });
field.addEventListener('pointermove', (e) => {
  if (!from) return; const x = e.clientX - from[0], y = e.clientY - from[1];
  if (Math.max(Math.abs(x), Math.abs(y)) < 16) return;
  moved = true; from = [e.clientX, e.clientY];
  const v = Math.abs(x) > Math.abs(y) ? [Math.sign(x), 0] : [0, Math.sign(y)], last = queue.at(-1) || dir;
  if (state === 'wait' || last.x !== v[0] || last.y !== v[1]) turn(...v);
});
field.addEventListener('pointerup', (e) => {
  if (from && !moved && start()) { queue = []; target = { x: Math.min(cols - 1, Math.max(0, Math.round(e.clientX / STEP))), y: Math.min(rows - 1, Math.max(0, Math.round(e.clientY / STEP))) }; }
  from = null;
});
field.addEventListener('pointercancel', () => { from = null; });

button.onclick = toggle;
addEventListener('keydown', (e) => { if (e.code === 'Space' && !e.repeat && !$('.top.is-open') && !e.target.closest('a, button')) { e.preventDefault(); toggle(); } });
let w0 = innerWidth, h0 = innerHeight;
addEventListener('resize', () => { if (state !== 'wait' && innerWidth === w0 && Math.abs(innerHeight - h0) < 120) return; w0 = innerWidth; h0 = innerHeight; setup(); });   // the address bar of a phone does not reset the game
Promise.all(["800 100px 'Fixel D'", "16px 'Fixel Text'", "700 16px 'Fixel Text'", "16px 'Retrievse NC'"].map((f) => document.fonts.load(f, '404 aя'))).finally(setup);
