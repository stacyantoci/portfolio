// Проба компонентів. Справжні компоненти з React Bits і Magic UI (папка _lib),
// перекладаються з JSX просто в браузері (Babel). На живому сайті це зробить Astro.
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
const h = React.createElement;
const $ = s => document.querySelector(s);
const root = document.documentElement;

// ── завантажувач: читає .jsx/.tsx, прибирає імпорт CSS (CSS підключено в <head>), перекладає Babel'ем
async function loadComponent(path, patch = s => s) {
  let src = await (await fetch(path)).text();
  src = patch(src.replace(/^\s*import\s+['"][^'"]+\.css['"];?\s*$/gm, '').replace(/^\s*['"]use client['"];?/m, ''));
  const presets = [['react', { runtime: 'automatic' }]];
  if (path.endsWith('.tsx')) presets.push(['typescript', { isTSX: true, allExtensions: true }]);
  const code = Babel.transform(src, { presets, filename: path, sourceType: 'module' }).code;
  return import(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
}

const loadImg = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });
const css = name => getComputedStyle(root).getPropertyValue(name).trim();

// ── кейси (тексти з кейси/*.md, без вигадок)
const CASES = [
  { kind: 'Lagom · навчальний проєкт · листопад 2026', title: 'Як довести trial start до 10%: ресерч, гіпотеза і пейвол для AI-трекера калорій',
    problem: 'Трекери перетворюють їжу на цифри, норми й борги. Ще й виглядають однаково.', fact: '10%', factNote: 'ціль trial start, гіпотеза',
    tags: ['Ресерч', 'Гіпотеза', 'Пейвол', 'Брендинг'], bg: '#E6DCCB', shots: ['img/lagom-welcome.png', 'img/lagom-home.png'], short: 'Lagom', pocketShot: 'img/lagom-home.png', framed: true },
  { kind: 'RockIn · комерційний · травень 2026', title: 'Довший онбординг і нові пейволи: конверсія пейволу зросла на 38–44%',
    problem: 'Треба було одним рішенням підняти Trial Start і зібрати дані про аудиторію для маркетингу.', fact: '+44%', factNote: 'iOS · +38% Android',
    tags: ['Онбординг', 'Пейволи', 'Метрики', 'iOS і Android'], bg: '#DCD6F0', shots: ['img/rockin-onboarding.png', null], short: 'RockIn' },
  { kind: 'Кейс 3 · ще обираємо', title: 'Тут буде третій кейс', problem: 'Дизайн-система, Ukropter чи щось інше: вирішимо окремо.',
    tags: [], soon: true, short: 'Кейс 3' }
];

// ── лицьовий бік бейджа: малюю сама сторінка (4 поля; наліпку прибрано 18.12), потім замінимо картинкою з Figma
async function paintBadge(style) {
  const B = style === 'a'
    ? { card: '#EFE3BE', ink: '#171512', line: '#17151299', stickerBg: '#FFE97A', stickerInk: '#1E3BB3', note: 'First Time Writing', noteSize: 40 }
    : { card: '#B9B35A', ink: '#1C1C14', line: '#1C1C1499', stickerBg: '#F5C842', stickerInk: '#1C1C14', note: 'First Time Writing', noteSize: 40 };   // рукописне — First Time Writing! (18.12)
  await Promise.all([document.fonts.load(`400 40px "${B.note}"`), document.fonts.load(`700 32px "Fixel Text"`), document.fonts.load(`400 24px "Fixel Text"`), document.fonts.ready]);
  const [photo, buddy] = await Promise.all([loadImg('img/portrait.jpg'), loadBuddy()]);
  const W = 1024, H = 728, mono = '"Fixel Text", system-ui, sans-serif';   // написи бейджа — Fixel (18.12, замість Courier)

  const front = document.createElement('canvas'); front.width = W; front.height = H;
  const x = front.getContext('2d');
  x.fillStyle = B.card; x.fillRect(0, 0, W, H);
  x.setLineDash([18, 12]); x.lineWidth = 3; x.strokeStyle = B.line; x.beginPath(); x.roundRect(30, 30, W - 60, H - 60, 40); x.stroke(); x.setLineDash([]);
  // фото
  const px = 70, py = 140, pw = 290, ph = 350;
  x.strokeStyle = B.ink; x.lineWidth = 2; x.strokeRect(px - 12, py - 12, pw + 24, ph + 24);
  if (photo) { const s = Math.min(photo.width / pw, photo.height / ph); x.drawImage(photo, (photo.width - pw * s) / 2, (photo.height - ph * s) * .2, pw * s, ph * s, px, py, pw, ph); }
  // заголовок
  x.fillStyle = B.ink; x.font = `bold 62px ${mono}`; x.fillText('ПОСВІДЧЕННЯ', 400, 150);
  // поля
  const fields = [['Ім\'я', 'СТАСЯ АНТОЧ'], ['Посада', 'ПРОДУКТОВА ДИЗАЙНЕРКА'], ['', 'B2C · МОБІЛКА'], ['Статус', 'ВІДКРИТА ДО РОБОТИ']];
  let y = 190; x.lineWidth = 2;
  fields.forEach(([label, value], i) => {
    const rowH = label ? 82 : 52;
    if (label) { x.strokeRect(400, y, 560, rowH + (fields[i + 1] && !fields[i + 1][0] ? 52 : 0)); x.font = `24px ${mono}`; x.fillText(label, 418, y + 30); }
    x.font = `bold 32px ${mono}`;
    if (i === 3) { x.fillStyle = '#2E9B63'; x.beginPath(); x.arc(428, y + 62, 9, 0, 7); x.fill(); x.fillStyle = B.ink; x.fillText(value, 448, y + 72); }
    else x.fillText(value, 418, y + (label ? 68 : 36));
    y += rowH;
  });
  // наліпку «дозволено: меми в презентаціях» прибрано (18.12, Стася)
  // «потягни мене ↓» — тепер на самому бейджі, у порожньому низу картки (18.12: «зараз не зрозуміло, до чого він»).
  // 51 px на картці 1024 = 20 px на екрані (картка показується шириною 402 px: 51 × 402 / 1024 ≈ 20) — рукописне 20 з кита
  x.save(); x.translate(W - 110, H - 110); x.rotate(-0.07); x.font = `400 51px "${B.note}"`; x.textAlign = "right"; x.fillStyle = B.stickerInk; x.fillText("потягни мене ↓", 0, 0); x.restore();

  // зворот: міні-Стася
  const back = document.createElement('canvas'); back.width = W; back.height = H;
  const b = back.getContext('2d'); b.fillStyle = B.card; b.fillRect(0, 0, W, H);
  b.setLineDash([18, 12]); b.lineWidth = 3; b.strokeStyle = B.line; b.beginPath(); b.roundRect(30, 30, W - 60, H - 60, 40); b.stroke(); b.setLineDash([]);
  if (buddy) { b.imageSmoothingEnabled = false; const s = 420 / buddy.height; b.drawImage(buddy, (W - buddy.width * s) / 2, 150, buddy.width * s, 420); }
  b.fillStyle = B.ink; b.font = `400 ${B.noteSize}px "${B.note}"`; b.textAlign = 'center'; b.fillText('о, ти мене перевернула', W / 2, 640);
  return { front: front.toDataURL('image/png'), back: back.toDataURL('image/png'), strap: style === 'a' ? '#1E3BB3' : '#55620F' };
}

// піксельний персонаж: прибираю чорне тло, обрізаю
let buddyCache;
async function loadBuddy() {
  if (buddyCache) return buddyCache;
  const img = await loadImg('character/cf7f292b-ddfc-48c4-8610-8b8eb1c128ea.webp'); if (!img) return null;
  const t = document.createElement('canvas'); t.width = img.width; t.height = img.height;
  const x = t.getContext('2d'); x.drawImage(img, 0, 0);
  const d = x.getImageData(0, 0, t.width, t.height); let x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0;
  for (let y = 0; y < t.height; y++) for (let i = 0; i < t.width; i++) {
    const k = (y * t.width + i) * 4;
    if (d.data[k] + d.data[k + 1] + d.data[k + 2] < 70) d.data[k + 3] = 0;
    else { x0 = Math.min(x0, i); y0 = Math.min(y0, y); x1 = Math.max(x1, i); y1 = Math.max(y1, y); }
  }
  x.putImageData(d, 0, 0);
  const c = document.createElement('canvas'); c.width = x1 - x0 + 1; c.height = y1 - y0 + 1;
  c.getContext('2d').drawImage(t, x0, y0, c.width, c.height, 0, 0, c.width, c.height);
  return (buddyCache = c);
}

// ── шар бейджа на всю ширину: картку не обрізає, а текст і кнопки під шаром клікаються.
// Полотно ловить мишку лише тоді, коли курсор над карткою.
function badgeLayer() {
  const layer = $('#badge'), gl = () => layer.querySelector('.lanyard-canvas');
  let dragging = false;
  const probe = (x, y) => {   // питаю сам компонент, чи курсор над карткою
    const c = gl(); if (!c) return false;
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y, pointerType: 'mouse' }));
    return c.style.cursor === 'grab' || c.style.cursor === 'grabbing';
  };
  addEventListener('pointermove', e => {
    const c = gl(); if (!c || dragging || e.pointerType === 'touch') return;
    if (e.target === c) { if (!c.style.cursor) c.style.pointerEvents = 'none'; }
    else c.style.pointerEvents = probe(e.clientX, e.clientY) ? 'auto' : 'none';
  }, { passive: true });
  addEventListener('pointerdown', e => {   // натискання (мишка без наведення або палець): якщо влучив у картку — передаю компоненту
    const c = gl(); if (!c) return;
    if (e.target === c) { dragging = true; return; }
    if (probe(e.clientX, e.clientY)) {
      c.style.pointerEvents = 'auto'; dragging = true; e.preventDefault();
      c.dispatchEvent(new PointerEvent('pointerdown', { clientX: e.clientX, clientY: e.clientY, pointerId: e.pointerId, pointerType: e.pointerType, button: 0, isPrimary: true }));
    }
  }, { capture: true });
  addEventListener('pointerup', e => {   // відпустили: якщо курсор уже не над карткою — віддаю кліки сторінці
    dragging = false; const { clientX: x, clientY: y } = e;
    setTimeout(() => { const c = gl(); if (c) c.style.pointerEvents = e.pointerType !== 'touch' && probe(x, y) ? 'auto' : 'none'; }, 60);
  }, { passive: true });
  addEventListener('pointercancel', () => { dragging = false; const c = gl(); if (c) c.style.pointerEvents = 'none'; }, { passive: true });
}

// ── курсор: маленьке прозоре коло (Magic UI Pointer). Над картинками з лупою коло ховається, і з'являється лупа.
const LENS_AREA = '.focus-lens, [data-lens], .pocket__box, .letters .env';   // тут коло ховається (лупа або пігулка «Читати кейс»)

// ── розмір шару й картки: шар від верху сторінки до кінця першого екрана + запас 240 px
const CARD_TOP_MIN = 168;   // щонайменше: шапка (низ 72) → бейдж: 96
function badgeFrame() {
  const layer = $("#badge"), spacer = $(".hero2__badge");
  const Y0 = layer.offsetTop;   // шар від верху тла (0): бейдж може злітати аж до краю екрана, не обрізаючись
  const m = $(".top__menu").getBoundingClientRect(), st = $(".stage").getBoundingClientRect();
  globalThis.LANYARD_TOP_PX = Math.round(m.top + m.height / 2 - st.top);   // шнурок висить із середини пігулки меню
  const card = Math.min(286, (innerWidth - 48) / 1.406);           // висота картки, px (на телефоні менша)
  // фраза (заголовок + підзаголовок) — рівно посередині першого екрана по висоті; бейдж висить над нею, шнурок подовжується сам
  const screenH = innerHeight, textH = $('.hero2__text').offsetHeight;
  const groupH = card + 96 + textH;
  const CARD_TOP = Math.max(CARD_TOP_MIN, Math.round(screenH / 2 - textH / 2 - 96 - card));
  spacer.style.height = CARD_TOP + card + 96 + 'px';   // бейдж → заголовок: 96
  const H = Math.max(Math.round(screenH) - Y0, CARD_TOP + groupH + 240 - Y0);   // полотно на весь перший екран, щоб бейдж ніде не обрізався прямою лінією
  layer.style.height = H + 'px';
  return { size: card / H, strapLength: Math.min(1, Math.max(0, ((CARD_TOP - Y0) / H - 0.12) / 0.3)) };
}

async function main() {
  const [{ default: Lanyard }, { Iphone16Pro }, { Pointer }] = await Promise.all([
    loadComponent('_lib/Lanyard.jsx', s => s.replace('alpha: true,', 'alpha: true, preserveDrawingBuffer: true,')
      // ЗМІНА: фото на бейджі блимало (тіло картки проступало крізь лице): камера ближня межа 0.1 → 1, лице над тілом 0.0006 → 0.002
      .replace('new THREE.PerspectiveCamera(FOV, 1, 0.1, 200)', 'new THREE.PerspectiveCamera(FOV, 1, 1, 200)')
      .replaceAll('THICKNESS / 2 + BEVEL + 0.0006', 'THICKNESS / 2 + BEVEL + 0.002')
      .replace('const anchorY = viewHeight / 2 + 0.2;', 'const anchorY = viewHeight / 2 - (globalThis.LANYARD_TOP_PX || 0) / view.height * viewHeight;')),   // ЗМІНА: шнурок кріпиться не над полотном, а на висоті пігулки меню
    loadComponent('_lib/iphone16-pro.tsx'),
    loadComponent('_lib/pointer.tsx', s => s.replace('containerRef.current?.parentElement', 'document.body').replace(/import\s*\{\s*cn\s*\}\s*from\s*["']@\/lib\/utils["']/, 'const cn = (...a) => a.filter(Boolean).join(" ")'))
  ]);

  const phone = (src, key) => src
    ? h('div', { className: 'phone', key }, h(Iphone16Pro, { src, finish: 'natural', showStatusBar: false, showHomeIndicator: false }))   // мокап Lightswind iPhone 16 Pro
    : h('div', { className: 'phone ph t-caption', key, style: { aspectRatio: '433/882', position: 'static' } }, 'тут новий пейвол');

  function App() {
    const [style, setStyle] = useState(root.dataset.style);
    const [badge, setBadge] = useState(null);
    const [frame, setFrame] = useState(badgeFrame);
    useEffect(() => { const on = e => setStyle(e.detail); addEventListener('style', on); return () => removeEventListener('style', on); }, []);
    useEffect(() => { let t; const on = () => { clearTimeout(t); t = setTimeout(() => setFrame(badgeFrame()), 150); }; addEventListener('resize', on); return () => removeEventListener('resize', on); }, []);
    useEffect(() => { paintBadge(style).then(setBadge); }, [style]);
    return badge && h(Lanyard, { frontImage: badge.front, backImage: badge.back, cardColor: style === 'a' ? '#EFE3BE' : '#B9B35A',
      orientation: 'landscape', finish: 'matte', strapColor: badge.strap, metal: 'silver', size: frame.size, strapLength: frame.strapLength, breeze: 0.3, cornerRadius: 0.35 });
  }
  createRoot($('#badge').appendChild(document.createElement('div'))).render(h(App));
  $('#badge').lastChild.style.cssText = 'position:absolute;inset:0';
  badgeLayer();

  if (matchMedia('(pointer: fine)').matches) {   // на телефоні курсора нема
    root.classList.add('blob');
    function Cursor() {
      const [over, setOver] = useState(false);
      useEffect(() => { const on = e => setOver(!!e.target.closest?.(LENS_AREA)); addEventListener('pointerover', on); return () => removeEventListener('pointerover', on); }, []);
      return h(Pointer, { style: { x: '-50%', y: '-50%', zIndex: 200 }, animate: { scale: over ? 3 : 1, opacity: over ? 0 : 1 }, transition: { duration: .2 } }, h('div', { className: 'dot' }));
    }
    const layer = document.body.appendChild(document.createElement('div')); layer.className = 'cursor-layer';
    createRoot(layer).render(h(Cursor));
  }

  // ── кейси: КИШЕНЯ — основний варіант (17.12). Папка — рамка й фон; на наведенні телефон виростає, теги вилітають
  const SPOTS = [['-520px', '-215px', '20deg'], ['-595px', '-140px', '-5deg'], ['505px', '-185px', '-14deg'], ['540px', '-100px', '11deg'], ['-565px', '-68px', '6deg']];
  $('#pocket-wrap').innerHTML = CASES.map((c, i) => {
    const shot = c.pocketShot || (c.shots && c.shots[0]);
    const tags = c.soon ? ['ще обираємо'] : [c.kind.split(' · ')[1][0].toUpperCase() + c.kind.split(' · ')[1].slice(1), ...c.tags];
    return `<a class="pocket" href="#case-${i + 1}">
      <div class="pocket__box">
        ${tags.slice(0, 5).map((t, j) => `<span class="sticker" style="--x:calc(-50% + ${SPOTS[j][0]});--rx:calc(-50% + ${parseInt(SPOTS[j][0]) * 0.62}px);--ry:${[-6, -22, -14, 4, 10][j]}px;--y:${SPOTS[j][1]};--r:${SPOTS[j][2]}">${t}</span>`).join('')}
        <div class="pocket__back"></div>
        ${shot ? `<div class="pocket__phone${c.framed ? ' pocket__phone--bare' : ''}"><img src="${shot}" alt=""></div>` : '<div class="pocket__phone pocket__phone--ph t-caption">тут скрін</div>'}
        <div class="pocket__front"></div>
      </div>
      <h3 class="pocket__title t-h2">${c.title}</h3>
      <p class="pocket__tags t-body-sm">${tags.map(t => `<span>${t}</span>`).join('')}</p>
    </a>`;
  }).join('');
  const pill = $('#pill');
  document.querySelectorAll('.pocket__box').forEach(b => {
    b.addEventListener("pointerenter", () => { pill.textContent = "Читати кейс →"; });   // та сама пігулка і на листах, там інший текст
    b.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; pill.style.left = e.clientX + 'px'; pill.style.top = e.clientY + 'px'; pill.classList.add('on'); });
    b.addEventListener('pointerleave', () => pill.classList.remove('on'));
  });

  // ── кейси: sticky (запасний, 17.12). Текст зліва стоїть, перемикається, коли справа доходить нова обкладинка
  $('#st-txt').innerHTML = CASES.map((c, i) => `<article data-i="${i}">
    <div class="dots">${CASES.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
    <p class="t-caption muted">${c.kind}</p>
    <h3 class="t-h3">${c.title}</h3>
    <p class="case__problem t-body-sm">${c.problem}</p>
    ${c.fact ? `<p class="case__fact"><span class="t-fact">${c.fact}</span><small>${c.factNote}</small></p>` : ''}
    ${c.tags.length ? `<div class="tags t-caption">${c.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
    ${c.soon ? '' : `<a class="case__more t-button" href="#case-${i + 1}">Читати кейс →</a>`}</article>`).join('');
  createRoot($('#st-cov')).render(h(React.Fragment, null, CASES.map((c, i) => h('div', { className: 'cov', 'data-i': i, 'data-lens': '', key: i, style: { background: c.bg || 'var(--bg-sunken)' } },
    c.soon ? h('div', { className: 'ph t-caption', style: { width: '60%', aspectRatio: '4/3' } }, 'тут буде обкладинка') : c.shots.map(phone)))));
  const stArts = [...$('#st-txt').children], stShow = i => stArts.forEach(a => a.classList.toggle('on', +a.dataset.i === i));
  stShow(0);
  const stIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) stShow(+e.target.dataset.i); }), { rootMargin: '-45% 0px -45% 0px' });
  const stWatch = () => { const els = $('#st-cov').querySelectorAll('.cov'); if (els.length) els.forEach(el => stIO.observe(el)); else setTimeout(stWatch, 100); };   // чекаю, поки React намалює обкладинки
  stWatch();

  $('#load').textContent = '';
}

// ── про мене: заглушка дошки FigJam. Розкладку потім заберемо з Figma (x, y, нахил)
(function board() {
  const box = $('#board'), cv = $('#board-canvas'); if (!box) return;
  const PHOTOS = [   // x, y — від лівого верхнього кута дошки 1800×1100; r — нахил
    { x: 790, y: 380, r: -3, t: 'кава, Тбілісі' },
    { x: 480, y: 300, r: 4, t: 'за Дюною' },
    { x: 1100, y: 330, r: 2, t: 'сноуборд' },
    { x: 620, y: 650, r: -5, t: 'дитячий малюнок' },
    { x: 960, y: 690, r: 5, t: 'робочий стіл' },
    { x: 1350, y: 620, r: -2, t: 'тут фото' },
    { x: 230, y: 560, r: 3, t: 'тут фото' },
  ];
  // стікери: лише справжнє з «про мене.md»; тексти — чернетка, перепише Стася. Кольори тимчасові (FigJam-подібні)
  const NOTES = [
    { x: 40, y: 260, r: -3, c: '#FFE58A', t: 'Граю в Дюну заради процесу. З ШІ — десь 50/50' },
    { x: 300, y: 840, r: 3, c: '#CDBDFF', t: 'Найсмачніша кава — з вершками, вдома з мамою' },
    { x: 1250, y: 880, r: -2, c: '#BFE8C6', t: 'Linkin Park досі в плейлисті' },
  ];
  const REACTS = [{ x: 760, y: 340, r: -8, e: '👍' }, { x: 1070, y: 650, r: 6, e: '❤️' }, { x: 585, y: 600, r: -4, e: '<b>+1</b>' }, { x: 1330, y: 575, r: 10, e: '⭐' }];
  cv.innerHTML =
    `<span class="board__label t-body-sm" style="left:480px;top:200px">Поза роботою</span>` +
    PHOTOS.map(p => `<figure class="board__pol" style="left:${p.x}px;top:${p.y}px;--r:${p.r}deg"><span class="board__pin"></span><div class="ph t-caption">тут фото</div><figcaption class="t-caption">${p.t}</figcaption></figure>`).join('') +
    NOTES.map(n => `<div class="board__note t-body-sm" style="left:${n.x}px;top:${n.y}px;--r:${n.r}deg;--c:${n.c}"><span>${n.t}</span><small class="t-caption">Stacy Antoci</small></div>`).join('') +
    REACTS.map(s => `<span class="board__react" style="left:${s.x}px;top:${s.y}px;--r:${s.r}deg" aria-hidden="true">${s.e}</span>`).join('');
  let x = 0, y = 0, vx = 0, vy = 0, drag = null, raf = 0;
  const W = 1800, H = 1100;
  const clamp = () => { x = Math.min(0, Math.max(box.clientWidth - W, x)); y = Math.min(0, Math.max(box.clientHeight - H, y)); };
  const paint = () => { clamp(); cv.style.transform = `translate3d(${x}px,${y}px,0)`; };
  const center = () => { x = (box.clientWidth - W) / 2; y = (box.clientHeight - H) / 2; paint(); };   // старт посередині, краї за кадром
  const glide = () => { vx *= 0.92; vy *= 0.92; x += vx; y += vy; paint(); if (Math.abs(vx) + Math.abs(vy) > 0.3) raf = requestAnimationFrame(glide); };   // інерція після відпускання
  box.addEventListener('pointerdown', e => { cancelAnimationFrame(raf); drag = { px: e.clientX, py: e.clientY, t: e.timeStamp }; vx = vy = 0; box.setPointerCapture(e.pointerId); box.classList.add('is-drag'); });
  box.addEventListener('pointermove', e => {
    if (!drag) return;
    const dx = e.clientX - drag.px, dy = e.clientY - drag.py, dt = Math.max(1, e.timeStamp - drag.t);
    x += dx; y += dy; vx = dx / dt * 16; vy = dy / dt * 16; drag = { px: e.clientX, py: e.clientY, t: e.timeStamp }; paint();
  });
  const up = () => { if (!drag) return; drag = null; box.classList.remove('is-drag'); raf = requestAnimationFrame(glide); };
  box.addEventListener('pointerup', up); box.addEventListener('pointercancel', up);
  addEventListener('resize', paint);
  center();
})();

// ── відгуки-листи: розкладка зигзагом + відкриття під час гортання (А з проби _proba-lysty)
// кожен лист піднімається на висоту свого тексту (--lift); конверт стоїть так, щоб його лист не зачепив конверт над ним
// на тому самому боці, і щонайменше на 40 нижче низу попереднього (відкриваються по одному)
(function letters() {
  const box = $('.letters'); if (!box) return;
  const envs = [...box.querySelectorAll(".env")], GAP = 40;   // 40 — з кита
  const layout = () => {
    const one = innerWidth < 720, tops = [], bottoms = [];
    envs.forEach((e, i) => {
      const h = e.offsetHeight, lift = e.querySelector('blockquote').offsetHeight + 20 + 28;   // текст + відступ зверху + запас над конвертом
      e.style.setProperty('--lift', lift + 'px');
      let top = ((one ? bottoms[i - 1] : bottoms[i - 2]) ?? 0) + GAP + lift;
      if (i > 0) top = Math.max(top, bottoms[i - 1] + GAP);
      tops[i] = top; bottoms[i] = top + h; e.style.top = top + 'px';
    });
    box.style.height = Math.max(...bottoms) + "px";
  };
  layout(); addEventListener('resize', layout); document.fonts?.ready.then(layout); document.fonts?.addEventListener('loadingdone', layout);   // шрифт листа довантажився — висоти інші
  // відкривається, коли верх конверта доїжджає до 55% висоти екрана; гортаєш назад — закривається
  const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) x.target.classList.add('open'); else if (x.boundingClientRect.top > 0) x.target.classList.remove('open'); }), { rootMargin: '0px 0px -45% 0px' });
  envs.forEach(e => io.observe(e));
  // клік / тап / Enter на конверті → рекомендації в LinkedIn (нова вкладка); на наведенні курсор стає пігулкою «Читати в LinkedIn ↗», як «Читати кейс» на кишенях (18.12)
  const url = box.dataset.href, pill = $("#pill");
  envs.forEach(e => {
    e.addEventListener("click", () => window.open(url, "_blank", "noopener"));
    e.addEventListener("keydown", k => { if (k.key === "Enter") window.open(url, "_blank", "noopener"); });
    e.addEventListener("pointerenter", () => { pill.textContent = "Читати в LinkedIn ↗"; });
    e.addEventListener("pointermove", p => { if (p.pointerType === "touch") return; pill.style.left = p.clientX + "px"; pill.style.top = p.clientY + "px"; pill.classList.add("on"); });
    e.addEventListener("pointerleave", () => pill.classList.remove("on"));
  });
})();

// ── пасхалка «мороз» (В2 з проби _proba-moroz): пішла в інше вікно / вкладку → сайт замерзає; повернулась → 1,5 с і тане
(function frost() {
  if (matchMedia('(hover: none)').matches) return;   // телефон: вимкнено
  const THAW_DELAY = 1500, THAW_MS = 1200;
  const B = document.body.appendChild(document.createElement('div')); B.className = 'frost frost-b'; B.setAttribute('aria-hidden', 'true');
  const A = document.body.appendChild(document.createElement('div')); A.className = 'frost frost-a'; A.setAttribute('aria-hidden', 'true');
  let createFrost = null, inst = null, frozen = false, thawT = 0, offT = 0;
  loadComponent('_lib/Frost.tsx').then(m => { createFrost = m.createFrost; });   // крига Canvas UI вантажиться заздалегідь
  A.addEventListener('pointermove', e => { B.style.setProperty('--mx', e.clientX + 'px'); B.style.setProperty('--my', e.clientY + 'px'); });   // курсор протоплює дірку і в склі
  function freeze() {
    if (frozen || !createFrost) return;
    clearTimeout(thawT); clearTimeout(offT); frozen = true;
    root.classList.add('frozen');
    [A, B].forEach(f => { f.classList.remove('thaw'); f.classList.add('on'); });
    A.innerHTML = '<canvas class="src"></canvas><div></div><canvas class="out"></canvas>';
    inst = createFrost({ source: A.querySelector('.src'), content: A.querySelector('div'), output: A.querySelector('.out') }, { introDuration: 2.5, opacity: 0.85, strength: 0.8, meltRadius: 0.2 });
    B.style.removeProperty('--mx'); B.style.removeProperty('--my');
    requestAnimationFrame(() => requestAnimationFrame(() => B.classList.add('grow')));
  }
  function thaw() {
    if (!frozen) return;
    clearTimeout(thawT);
    thawT = setTimeout(() => {
      [A, B].forEach(f => f.classList.add('thaw'));
      offT = setTimeout(() => { [A, B].forEach(f => f.classList.remove('on', 'thaw', 'grow')); inst?.destroy(); inst = null; A.innerHTML = ''; root.classList.remove('frozen'); frozen = false; }, THAW_MS);
    }, THAW_DELAY);
  }
  const freezeIfOn = () => { if (root.dataset.frost !== "off") freeze(); };   // у панелі проби «Мороз: ні» — щоб не замерзало, поки Стася пише в чат (18.12). На живому сайті — завжди так
  addEventListener("blur", freezeIfOn);
  addEventListener('focus', thaw);
  document.addEventListener("visibilitychange", () => document.hidden ? freezeIfOn() : thaw());
})();

// ── «шторка»: у кінці сторінки порожнє місце заввишки з контакти, щоб аркуш доїхав і відкрив їх повністю
(function reveal() {
  const box = $('#contact-box'), space = $('#contact');
  const fit = () => { space.style.height = box.offsetHeight + 'px'; };
  new ResizeObserver(fit).observe(box); fit();
})();

// ── панель проби
const sync = () => document.querySelectorAll('.probe button').forEach(b => b.setAttribute('aria-pressed', root.dataset[b.dataset.set] === b.dataset.val));
document.querySelector('.probe').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  root.dataset[b.dataset.set] = b.dataset.val; sync();
  if (b.dataset.set === 'style') dispatchEvent(new CustomEvent('style', { detail: b.dataset.val }));
  dispatchEvent(new Event('resize'));
});
sync();
main().catch(err => { $('#load').textContent = 'помилка: ' + err.message; console.error(err); });
