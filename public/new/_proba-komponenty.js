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

// ── мова (22.12): <html lang> ставить скрипт у сторінці; tr({uk, en}) повертає текст поточною мовою
const lang = () => root.lang === 'en' ? 'en' : 'uk';
const tr = o => (o && typeof o === 'object' && 'uk' in o) ? o[lang()] : o;
const UI = {
  readCase: { uk: 'Читати кейс →', en: 'Read case →' },
  readLinkedIn: { uk: 'Читати в LinkedIn ↗', en: 'Read on LinkedIn ↗' },
  soon: { uk: 'Скоро', en: 'Coming soon' },
};

// ── кейси (тексти погоджено 22.12, факти лише зі слів Стасі). Тизера-речення під назвою нема: вистачає назви й тегів
const CASES = [
  { kind: 'Lagom · навчальний проєкт · листопад 2026',
    title: { uk: 'Як довести trial start до 10%: ресерч, гіпотеза і пейвол для AI-трекера калорій', en: 'How to get trial start to 10%: research, a hypothesis and a paywall for an AI calorie tracker' },
    mark: { uk: 'до 10%', en: 'to 10%' },   // 22.12, Стася: обводимо цифри, «це важливіше» → «відсотки та прийменник поруч»
    problem: 'Трекери перетворюють їжу на цифри, норми й борги. Ще й виглядають однаково.', fact: '10%', factNote: 'ціль trial start, гіпотеза',
    tags: { uk: ['Навчальний проєкт', 'B2C', 'Брендинг', 'UI'], en: ['Case study', 'B2C', 'Branding', 'UI'] },
    bg: '#E6DCCB', shots: ['img/lagom-welcome.png', 'img/lagom-home.png'], short: 'Lagom', pocketShot: 'img/lagom-home.png', framed: true },
  // RockIn під NDA. 🟡 «проєкт» у «Комерційний проєкт» — Стася: «можливо»
  { kind: 'RockIn · комерційний · травень 2026',
    title: { uk: 'Довший онбординг і нові пейволи: конверсія пейволу зросла на 38–44%', en: 'Longer onboarding and new paywalls: paywall conversion grew by 38–44%' },
    mark: { uk: 'на 38–44%', en: 'by 38–44%' },
    problem: 'Треба було одним рішенням підняти Trial Start і зібрати дані про аудиторію для маркетингу.', fact: '+44%', factNote: 'iOS · +38% Android',
    tags: { uk: ['Комерційний проєкт', 'iOS і Android', 'Метрики', 'B2C'], en: ['Commercial project', 'iOS & Android', 'Metrics', 'B2C'] },
    bg: '#DCD6F0', shots: ['img/rockin-onboarding.png', null], short: 'RockIn' },
  // третій кейс (рішення 22.12): не ховаємо — картка з підписом «Скоро»; обкладинку Стася зробить
  { kind: 'Кейс 3', title: UI.soon, problem: '', tags: { uk: [], en: [] }, soon: true, short: 'Кейс 3' },
  // 22.12, Стася: 4-те місце в сітці 2×2 — теж «Скоро» (порожня клітинка — не те)
  { kind: 'Кейс 4', title: UI.soon, problem: '', tags: { uk: [], en: [] }, soon: true, short: 'Кейс 4' }
];

// ── лицьовий бік бейджа: малюю сама сторінка (4 поля; наліпку прибрано 18.12). 21.12: Стася НЕ переробляє бейдж у Figma — лишається цей
async function paintBadge(style) {
  style = String(style).split('|')[0];   // подія може прийти як «стиль|обведення» — для бейджа важить лише стиль
  const ink = css('--raw-ink-900');   // проба палітри (21.12): p1–p3 беруть кольори бейджа з CSS (--badge-card, --badge-strap)
  // 22.12: старі набори А і Б прибрано — кольори бейджа завжди з палітри (CSS): картка — акцент 1, шнурок — #111
  const B = { card: css('--badge-card'), ink, line: ink + '99', stickerBg: css('--raw-deco'), stickerInk: ink, noteSize: 46, strap: css('--badge-strap') };
  B.note = '"Retrievse NC", "Note Fallback", cursive';   // рукописне — Retrievse NC (21.12); стрілки й ʼ — з 'Note Fallback', як у CSS
  await Promise.all([document.fonts.load('400 40px "Retrievse NC"'), document.fonts.load('400 40px "Note Fallback"', '↓ʼ'), document.fonts.load(`700 32px "Fixel Text"`), document.fonts.load(`400 24px "Fixel Text"`), document.fonts.ready]);
  const [photo, buddy] = await Promise.all([loadImg('img/me.png'), loadBuddy()]);
  const W = 1024, H = 728, mono = '"Fixel Text", system-ui, sans-serif';   // написи бейджа — Fixel (18.12, замість Courier)

  const front = document.createElement('canvas'); front.width = W; front.height = H;
  const x = front.getContext('2d');
  x.fillStyle = B.card; x.fillRect(0, 0, W, H);
  x.setLineDash([18, 12]); x.lineWidth = 3; x.strokeStyle = B.line; x.beginPath(); x.roundRect(30, 30, W - 60, H - 60, 40); x.stroke(); x.setLineDash([]);
  // фото
  const px = 70, py = 140, pw = 290, ph = 350;
  x.strokeStyle = B.ink; x.lineWidth = 2; x.strokeRect(px - 12, py - 12, pw + 24, ph + 24);
  if (photo) { const s = Math.min(photo.width / pw, photo.height / ph); x.drawImage(photo, (photo.width - pw * s) * .3, (photo.height - ph * s) * .2,   /* 22.12: нове фото me.png — обличчя лівіше центру, кадр зсунуто ліворуч (.3 замість .5) */ pw * s, ph * s, px, py, pw, ph); }
  // заголовок
  // «ПОСВІДЧЕННЯ» — Fixel Text Bold (21.12: Display пробували, Стася: «дисплеєм я б не робила»)
  const en = lang() === 'en';   // 22.12: бейдж теж двомовний (🟡 бейдж ще опрацюємо окремо)
  x.fillStyle = B.ink; x.font = `bold 62px ${mono}`; x.fillText(en ? 'ID CARD' : 'ПОСВІДЧЕННЯ', 400, 150);
  // Бейдж — декоративний, його розміри поза шкалою кита (21.12). Картка 1024 px показується шириною 402 (× 0,39).
  // Значення — 500, капсом (21.12): 400 «сіріло» — штрих ≈ 1 px розмивається при зменшенні; 700 — «забагато болда». Variable Fixel на ширині Text (75% = condensed)
  const vw = 500;
  await document.fonts.load(`${vw} 32px "Fixel V"`, 'СТАСЯ АНТОЧ');
  // поля (22.12): посаду прибрано — вона вже в дисплеї хіро. Статус: пошук із січня–лютого 2027. Пасхалку «Попередній відділ: бухгалтерія» не ставимо
  const fields = en
    ? [['Name', 'STACY ANTOCH'], ['Specialization', 'B2C · MOBILE'], ['Status', 'OPEN TO WORK']]
    : [['Ім\'я', 'СТАСЯ АНТОЧ'], ['Спеціалізація', 'B2C · МОБІЛКА'], ['Статус', 'ВІДКРИТА ДО РОБОТИ']];
  // Підписи — 28 px ≈ 11 px на екрані (21.12, Стася: 9 не читається, 13 — замала різниця зі значеннями 13).
  // 22.12: полів 3 замість 4 → рядок 100 (було 88): 190 + 3 × 100 = 490 = низ фото, блок рівний з фото
  const L = { size: 28, rowH: 100, lbl: 36, val: 80, dot: 70 };
  let y = 190; x.lineWidth = 2;
  fields.forEach(([label, value], i) => {
    const rowH = label ? L.rowH : 52;
    if (label) { x.strokeRect(400, y, 560, rowH + (fields[i + 1] && !fields[i + 1][0] ? 52 : 0)); x.font = `${L.size}px ${mono}`; x.fillText(label, 418, y + L.lbl); }
    x.font = `${vw} 32px "Fixel V", ${mono}`; x.fontStretch = 'condensed';   // значення — капсом, без жирного (21.12, Стася: «забагато болда»)
    if (i === fields.length - 1) { x.fillStyle = '#2E9B63'; x.beginPath(); x.arc(428, y + L.dot, 9, 0, 7); x.fill(); x.fillStyle = B.ink; x.fillText(value, 448, y + L.val); }
    else x.fillText(value, 418, y + (label ? L.val : 36));
    y += rowH;
  });
  // наліпку «дозволено: меми в презентаціях» прибрано (18.12, Стася)
  // «потягни мене ↓» — тепер на самому бейджі, у порожньому низу картки (18.12: «зараз не зрозуміло, до чого він»).
  // 41 px на картці 1024 = 16 px на екрані (картка показується шириною 402 px: 41 × 402 / 1024 ≈ 16) — рукописне 16 (21.12, було 20)
  x.save(); x.translate(W - 110, H - 110); x.rotate(-0.07); x.font = `400 46px ${B.note}`; x.textAlign = "right"; const pull = en ? 'pull me ↓' : 'потягни мене ↓'; x.fillStyle = x.strokeStyle = css('--text-muted'); x.lineWidth = 1.4; x.lineJoin = 'round';   /* 22.12: рукописне 18 на екрані (46 × 402 / 1024). Стася: сірий без штриха — «блідо», темний зі штрихом — «кричить» → середина: сірий #5E5E5E + штрих 1,4 */ x.strokeText(pull, 0, 0); x.fillText(pull, 0, 0);
  // ПРОБА 21.12 «Обведення»: рожева хвиля під «потягни мене» (як Стася підкреслила на скріні); на полотні — без анімації
  if (root.dataset.marks && root.dataset.marks !== 'off') {
    const w = x.measureText(pull).width; x.strokeStyle = css('--mark-color'); x.lineWidth = 7; x.lineCap = 'round';
    x.beginPath(); x.moveTo(-w, 16); x.bezierCurveTo(-w * .82, 6, -w * .66, 24, -w * .49, 14); x.bezierCurveTo(-w * .33, 6, -w * .18, 22, -w * .02, 10); x.stroke();
  }
  x.restore();

  // зворот: міні-Стася
  const back = document.createElement('canvas'); back.width = W; back.height = H;
  const b = back.getContext('2d'); b.fillStyle = B.card; b.fillRect(0, 0, W, H);
  b.setLineDash([18, 12]); b.lineWidth = 3; b.strokeStyle = B.line; b.beginPath(); b.roundRect(30, 30, W - 60, H - 60, 40); b.stroke(); b.setLineDash([]);
  if (buddy) { b.imageSmoothingEnabled = false; const s = 420 / buddy.height; b.drawImage(buddy, (W - buddy.width * s) / 2, 150, buddy.width * s, 420); }
  b.fillStyle = b.strokeStyle = css('--text-muted'); b.lineWidth = 1.4; b.lineJoin = 'round'; b.font = `400 ${B.noteSize}px ${B.note}`;   /* зворот — теж 18, темним і з тим самим штрихом */ b.textAlign = 'center'; { const t = en ? 'oh, you flipped me' : 'о, ти мене перевернула'; b.strokeText(t, W / 2, 640); b.fillText(t, W / 2, 640); }
  return { front: front.toDataURL('image/png'), back: back.toDataURL('image/png'), strap: B.strap, card: B.card };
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

// ── зони, де курсор ховається (там лупа або пігулка «Читати кейс»)
const LENS_AREA = '.focus-lens, [data-lens], .pocket__box, .g-card';   // 22.12: конверти → картки гірлянди   // тут коло ховається (лупа або пігулка «Читати кейс»)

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
  const [{ default: Lanyard }] = await Promise.all([   // 22.12: мокап iPhone (Lightswind) був лише для «Sticky» — прибрано
    loadComponent('_lib/Lanyard.jsx', s => s.replace('alpha: true,', 'alpha: true, preserveDrawingBuffer: true,')
      // ЗМІНА: фото на бейджі блимало (тіло картки проступало крізь лице): камера ближня межа 0.1 → 1, лице над тілом 0.0006 → 0.002
      .replace('new THREE.PerspectiveCamera(FOV, 1, 0.1, 200)', 'new THREE.PerspectiveCamera(FOV, 1, 1, 200)')
      .replaceAll('THICKNESS / 2 + BEVEL + 0.0006', 'THICKNESS / 2 + BEVEL + 0.002')
      .replace('const anchorY = viewHeight / 2 + 0.2;', 'const anchorY = viewHeight / 2 - (globalThis.LANYARD_TOP_PX || 0) / view.height * viewHeight;'))   // ЗМІНА: шнурок кріпиться не над полотном, а на висоті пігулки меню
  ]);


  function App() {
    const [style, setStyle] = useState(root.dataset.style);
    const [badge, setBadge] = useState(null);
    const [frame, setFrame] = useState(badgeFrame);
    useEffect(() => { const on = e => setStyle(e.detail); addEventListener('style', on); return () => removeEventListener('style', on); }, []);
    useEffect(() => { const on = e => setStyle(s => String(s).split('|')[0] + '|' + e.detail); addEventListener('lang', on); return () => removeEventListener('lang', on); }, []);   // 22.12: інша мова → бейдж перемальовується
    useEffect(() => { let t; const on = () => { clearTimeout(t); t = setTimeout(() => setFrame(badgeFrame()), 150); }; addEventListener('resize', on); return () => removeEventListener('resize', on); }, []);
    useEffect(() => { paintBadge(style).then(setBadge); }, [style]);
    return badge && h(Lanyard, { key: badge.strap, frontImage: badge.front, backImage: badge.back, cardColor: badge.card,
      orientation: 'landscape', finish: 'matte', strapColor: badge.strap, metal: 'silver', size: frame.size, strapLength: frame.strapLength, breeze: 0.3, cornerRadius: 0.35 });
  }
  createRoot($('#badge').appendChild(document.createElement('div'))).render(h(App));
  $('#badge').lastChild.style.cssText = 'position:absolute;inset:0';
  badgeLayer();

  // 22.12: старий кружечок (Magic UI Pointer) прибрано — Стасі не подобався; курсори тепер з Cursor Lab (унизу файлу)
  if (matchMedia('(pointer: fine)').matches) root.classList.add('blob');   // на телефоні курсора нема

  // ── кейси: КИШЕНЯ — основний варіант (17.12). Папка — рамка й фон; на наведенні телефон виростає, теги вилітають
  // 22.12: заглушку «Скоро буде» на 4-му місці прибрано — тепер «Скоро» — це сама картка третього кейсу (клас pocket--extra лишився в CSS)
  // ПРОБА 21.12 «обведення»: рожеві лінії «від руки» навколо ключового слова назви (як у Fixel: векторна лінія, малюється, коли доїжджає до екрана).
  // Обводка поки схематична, акценти Стася ще вирішує. Кожна позначка має овал і риску; яку показати — вирішує перемикач «Обведення»
  const markSvg = '<svg class="m-oval" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M80 5C62 0 22 1 9 11C-3 21 9 35 45 37C80 39 99 31 97 19C95 8 72 2 38 6"/></svg>'
    + '<svg class="m-under" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M2 8C18 4 34 10 51 6C67 3 82 9 98 4"/></svg>';
  const mark = c => { const title = tr(c.title), m = tr(c.mark); return m ? title.replace(m, `<span class="mark mark--oval">${m}${markSvg}</span>`) : title; };   // 21.12: у кейсах поки всюди овал
  const markIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('drawn'); markIO.unobserve(e.target); } }), { rootMargin: '0px 0px -30% 0px' });
  const pill = $('#pill');
  const renderPockets = () => {
    $('#pocket-wrap').innerHTML = CASES.map((c, i) => {
      const shot = c.pocketShot || (c.shots && c.shots[0]);
      const tags = tr(c.tags);
      return `<a class="pocket" href="${c.soon ? '#cases' : `#case-${i + 1}`}">
        <div class="pocket__box"${c.soon ? ` data-pill="${tr(UI.soon)}"` : ''}>
          <div class="pocket__back"></div>
          ${shot ? `<div class="pocket__phone${c.framed ? ' pocket__phone--bare' : ''}"><img src="${shot}" alt=""></div>` : `<div class="pocket__phone pocket__phone--ph t-caption"></div>`}
          <div class="pocket__front"></div>
        </div>
        <h3 class="pocket__title t-h3">${mark(c)}</h3>
        ${tags.length ? `<p class="pocket__tags t-body-sm">${tags.map(t => `<span>${t}</span>`).join('')}</p>` : ''}
      </a>`;
    }).join('');
    // обведення малюється, коли кишеня доїжджає до 70% висоти екрана (один раз); після зміни мови — одразу, якщо кишеня вже вище цієї лінії
    document.querySelectorAll('.pocket .mark').forEach(m => m.getBoundingClientRect().top < innerHeight * .7 ? m.classList.add('drawn') : markIO.observe(m));
    document.querySelectorAll('.pocket__box').forEach(b => {
      b.addEventListener("pointerenter", () => { pill.textContent = b.dataset.pill || tr(UI.readCase); });   // та сама пігулка і на листах, там інший текст
      b.addEventListener('pointermove', e => { if (e.pointerType === 'touch') return; pill.style.left = e.clientX + 'px'; pill.style.top = e.clientY + 'px'; pill.classList.add('on'); });
      b.addEventListener('pointerleave', () => pill.classList.remove('on'));
    });
  };
  renderPockets(); window.tieShort?.($('#pocket-wrap'));   // 22.12: короткі слова не висять у кінці рядка
  // на хіро (формула) тло стоїть на місці, до 70% екрана не доїде — малюю через 1 с після відкриття
  setTimeout(() => document.querySelectorAll('.formula .mark').forEach(m => m.classList.add('drawn')), 1000);

  addEventListener("lang", renderPockets);   // 22.12: запасний варіант кейсів «Sticky» прибрано (Стася) — лише кишені 2×2

  $('#load').textContent = '';
}

// ── про мене: заглушка дошки FigJam. Розкладку потім заберемо з Figma (x, y, нахил)
(function board() {
  const box = $('#board'), cv = $('#board-canvas'); if (!box) return;
  // 22.12: окремого тексту «Про мене» нема — факти йдуть підписами до фото (рішення Стасі). 🟡 чернетки підписів: напрямок ок, Стася ще підкрутить.
  // Стікери з думками прибрано: їхні тексти не з цього списку. Підпис у кілька рядків → нижній ряд фото опущено на 60–90 px
  const PHOTOS = [   // x, y — від лівого верхнього кута дошки 1800×1100; r — нахил
    { x: 480, y: 300, r: 4, ph: { uk: 'музика', en: 'music' }, t: { uk: 'Чим ближче дедлайн, тим важчий рок', en: 'The closer the deadline, the heavier the rock' } },
    { x: 790, y: 380, r: -3, ph: { uk: 'кава, Тбілісі', en: 'coffee, Tbilisi' }, t: { uk: 'Я наполовину складаюсь з кави', en: 'I’m half made of coffee' } },
    { x: 1100, y: 330, r: 2, ph: { uk: 'сноуборд', en: 'snowboard' }, t: { uk: 'Коли чогось боюсь, роблю це наляканою', en: 'When I’m scared of something, I do it scared' } },
    { x: 620, y: 720, r: -5, ph: { uk: 'Гоґвортс', en: 'Hogwarts' }, t: { uk: 'Маю в щоденнику зауваження, що читала Гаррі Поттера на уроках', en: 'I have a note in my school diary for reading Harry Potter in class' } },
    { x: 960, y: 770, r: 5, ph: { uk: 'Дюна', en: 'Dune' }, t: { uk: '«Непереможна імператриця Дюни» © чоловік', en: '“The invincible Empress of Dune” © my husband' } },
  ];
  const REACTS = [{ x: 760, y: 340, r: -8, e: '👍' }, { x: 1150, y: 730, r: 6, e: '❤️' }, { x: 585, y: 670, r: -4, e: '<b>+1</b>' }, { x: 1300, y: 300, r: 10, e: '⭐' }];
  const render = () => { cv.innerHTML =
    `<span class="board__label t-body-sm" style="left:480px;top:200px">${tr({ uk: 'Поза роботою', en: 'Off work' })}</span>` +
    PHOTOS.map(p => `<figure class="board__pol" style="left:${p.x}px;top:${p.y}px;--r:${p.r}deg"><span class="board__pin"></span><div class="ph t-caption">${tr({ uk: 'тут фото', en: 'photo' })}: ${tr(p.ph)}</div><figcaption class="t-caption">${tr(p.t)}</figcaption></figure>`).join('') +
    REACTS.map(s => `<span class="board__react" style="left:${s.x}px;top:${s.y}px;--r:${s.r}deg" aria-hidden="true">${s.e}</span>`).join(''); };
  render(); window.tieShort?.(cv); addEventListener('lang', render);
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

// ── відгуки: ГІРЛЯНДА (рішення 22.12, замість конвертів). Мотузка — ланцюжок точок (Verlet, як у CodePen): кожна точка «летить» далі з тією ж швидкістю,
// гравітація тягне вниз, сусідні точки тримаються на однаковій відстані з запасом 3,5 % — тому мотузка провисає. Точки, на яких висять картки, важчі.
// Мишка зачіпає мотузку м'яко (Стася: перша версія «занадто різко»). Вужче 1024 px: та сама гірлянда гортається вбік
(function garland() {
  const box = $('#garland'); if (!box) return;
  const cards = [...box.querySelectorAll('.g-card')], pill = $('#pill'), G = .35, K = .975;
  const HEART = '<svg viewBox="0 0 30 28"><path d="M15 27C5 19 1 14 1 8.5 1 4.4 4.2 1 8 1c3 0 5.4 1.8 7 4.5C16.6 2.8 19 1 22 1c3.8 0 7 3.4 7 7.5C29 14 25 19 15 27z" fill="var(--a1)" stroke="var(--a1-strong)" stroke-width="1.5"/></svg>';
  box.querySelectorAll('.g-pin').forEach(p => p.innerHTML = HEART);   // сердечко на прищепці, як у пробі
  const bow = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s} 1)" fill="none" stroke="var(--string)" stroke-width="1.5" stroke-linecap="round"><path d="M0 0 C-10 -12 -22 -4 -12 2 C-6 5 -2 2 0 0"/><path d="M0 0 C-4 10 -10 20 -14 26"/><path d="M0 0 C-1 12 -2 20 -6 30"/></g>`;
  let ropes = [];
  // 22.12, Стася: на вузьких екранах — та сама одна гірлянда, що «охайно гортається» вбік (не 3 ряди). Стрічка (track) ширша за екран:
  // поля 40 · картка · 40 · картка · 40 · картка · 40; під час гортання прив'язується до центру картки (scroll-snap)
  const track = box.querySelector('.garland__track'), svg = track.querySelector('.garland__rope'), GAP = 40;
  const build = () => {
    const narrow = innerWidth < 1024, wrapW = box.clientWidth;
    const cw = narrow ? Math.min(300, Math.round(innerWidth * .78)) : Math.min(300, Math.round(wrapW * .27));
    box.style.setProperty('--card-w', cw + 'px');
    const W = narrow ? GAP * 4 + cw * 3 : wrapW;
    track.style.width = narrow ? W + 'px' : '';
    track.style.height = Math.max(...cards.map(c => c.offsetHeight)) + 240 + 'px';   // висота — під найвищу картку + провис мотузки
    const FR = narrow ? cards.map((_, i) => (GAP + cw / 2 + i * (cw + GAP)) / W) : [.17, .5, .83];   // широкий екран: підвіс на 17 · 50 · 83 %
    track.querySelectorAll('.g-snap').forEach(s => s.remove());
    if (narrow) FR.forEach(v => { const s = document.createElement('i'); s.className = 'g-snap'; s.style.left = v * W + 'px'; track.appendChild(s); });
    const N = 41, ax = W * .02, bx = W * .98, ay = 36;
    const at = FR.map(v => Math.round((N - 1) * v));
    const pts = Array.from({ length: N }, (_, i) => { const x = ax + (bx - ax) * i / (N - 1); return { x, y: ay, px: x, py: ay, pin: i === 0 || i === N - 1 }; });
    svg.querySelector('.bows').innerHTML = bow(ax, ay, 1) + bow(bx, ay, -1);
    ropes = [{ host: track, path: svg.querySelector('.rope'), own: cards, at, pts, N, seg: (bx - ax) / (N - 1) * 1.035, mouse: null }];
  };
  box.addEventListener('pointermove', e => !reduce && ropes.forEach(r => {   // «менше руху» в системі — мишка мотузку не чіпає
    const b = r.host.getBoundingClientRect(), m = { x: e.clientX - b.left, y: e.clientY - b.top };
    if (r.mouse) { const dx = Math.max(-6, Math.min(6, m.x - r.mouse.x)), dy = Math.max(-6, Math.min(6, m.y - r.mouse.y));
      r.pts.forEach(p => { if (p.pin) return; const d = Math.hypot(p.x - m.x, p.y - m.y); if (d < 60) { const f = (1 - d / 60) * .14; p.px -= dx * f; p.py -= dy * f; } }); }
    r.mouse = m;
  }), { passive: true });
  box.addEventListener('pointerleave', () => ropes.forEach(r => r.mouse = null));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const step = () => {
    ropes.forEach(r => {
      const { pts, N, at, seg } = r;
      pts.forEach((p, i) => { if (p.pin) return; const vx = (p.x - p.px) * K, vy = (p.y - p.py) * K; p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + G * (at.includes(i) ? 4 : 1); });
      for (let it = 0; it < 14; it++) for (let i = 0; i < N - 1; i++) {
        const a = pts[i], b = pts[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, diff = (d - seg) / d * .5;
        if (!a.pin) { a.x += dx * diff; a.y += dy * diff; } if (!b.pin) { b.x -= dx * diff; b.y -= dy * diff; }
      }
      let d = `M${pts[0].x} ${pts[0].y}`; for (let i = 1; i < N - 1; i++) d += ` Q${pts[i].x} ${pts[i].y} ${(pts[i].x + pts[i + 1].x) / 2} ${(pts[i].y + pts[i + 1].y) / 2}`;
      r.path.setAttribute('d', d + ` L${pts[N - 1].x} ${pts[N - 1].y}`);
      r.own.forEach((c, j) => { const k = at[j], p = pts[k], a = pts[k - 1], b = pts[k + 1];
        const tilt = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI * .22, swing = Math.max(-8, Math.min(8, (p.x - p.px) * -3));
        c.style.transform = `translate(${p.x}px,${p.y + 16}px) rotate(${tilt + swing}deg)`; });
    });
    requestAnimationFrame(step);
  };
  // лапки на фоні (22.12): стоять нерухомо — місце беру один раз, коли мотузка заспокоїлась (≈2 с після збирання)
  const Q1 = track.querySelector('.g-q1'), Q3 = track.querySelector('.g-q3'); let qt;
  const placeQuotes = () => { if (!Q1) return; if (!cards[2].style.transform) { qt = setTimeout(placeQuotes, 500); return; }   // листки ще не повісились — чекаю
    const T = track.getBoundingClientRect(), a = cards[0].getBoundingClientRect(), c = cards[2].getBoundingClientRect();   // обрис листка з нахилом
    Q1.style.transform = `translate(${Math.round(a.left - T.left - 52)}px,${Math.round(a.top - T.top - 49)}px)`;   // глиф виступає з-за верхнього лівого кута першого
    Q3.style.transform = `translate(${Math.round(c.right - T.left + 78 - Q3.offsetWidth)}px,${Math.round(c.bottom - T.top + 121 - Q3.offsetHeight)}px)`;   // з-за нижнього правого кута третього
    Q1.classList.add('on'); Q3.classList.add('on'); };
  const rebuild = () => { build(); [Q1, Q3].forEach(q => q?.classList.remove('on')); clearTimeout(qt); qt = setTimeout(placeQuotes, reduce ? 50 : 2000); };
  new IntersectionObserver(es => { if (es[0].isIntersecting) { clearTimeout(qt); qt = setTimeout(placeQuotes, 300); } }).observe(box);   // гірлянда зʼявилась на екрані — уточнюю місце
  rebuild(); let t; addEventListener('resize', () => { clearTimeout(t); t = setTimeout(rebuild, 150); }); addEventListener('lang', () => setTimeout(rebuild, 50));
  requestAnimationFrame(step);
  // підказка біля курсора, як на кишенях: «Читати в LinkedIn ↗»
  cards.forEach(c => {
    c.addEventListener('pointerenter', () => { pill.textContent = tr(UI.readLinkedIn); });
    c.addEventListener('pointermove', p => { if (p.pointerType === 'touch') return; pill.style.left = p.clientX + 'px'; pill.style.top = p.clientY + 'px'; pill.classList.add('on'); });
    c.addEventListener('pointerleave', () => pill.classList.remove('on'));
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
const sync = () => document.querySelectorAll('.probe button[data-set]').forEach(b => b.setAttribute('aria-pressed', root.dataset[b.dataset.set] === b.dataset.val));
// 22.12: панель за замовчуванням згорнута; розгорнута — якщо так лишила минулого разу
try { if (localStorage.getItem('probe-open')) { const p = document.querySelector('.probe'), t = p.querySelector('.probe__toggle'); p.classList.remove('min'); t.setAttribute('aria-expanded', 'true'); t.textContent = 'проба ▾'; } } catch {}
document.querySelector('.probe').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.classList.contains('probe__toggle')) { const p = b.parentElement, min = !p.classList.toggle('min'); b.setAttribute('aria-expanded', min); b.textContent = min ? 'проба ▾' : 'проба ▴'; try { localStorage.setItem('probe-open', min ? '1' : ''); } catch {} return; }   // 22.12: згорнути / розгорнути панель
  root.dataset[b.dataset.set] = b.dataset.val; sync();
  if (b.dataset.set === 'style' || b.dataset.set === 'marks') dispatchEvent(new CustomEvent('style', { detail: root.dataset.style + '|' + root.dataset.marks }));   // бейдж перемальовується й від «Обведення» (риска під «потягни мене»)
  dispatchEvent(new Event('resize'));
});
sync();
main().catch(err => { $('#load').textContent = 'помилка: ' + err.message; console.error(err); });

// ── КУРСОРИ (рішення 22.12): Sticker Arrow — з Cursor Lab (github.com/oleksand4rux-del/cursor-lab).
// MIT License, Copyright (c) 2026 Oleksandr Yeromin. Перенесено з їхніх звичайних JS-фрагментів, параметри — їхні типові.
// Кольори змінено під світле тло (у бібліотеці білі, на темному). На живому сайті — покласти текст ліцензії MIT поруч із кодом.
// Над кишенями й листами курсор ховається, як і зараз (там пігулка). Лише мишка
(function cursors() {
  if (!matchMedia('(pointer: fine)').matches) return;
  const INK = '17,17,17', lerp = (a, b, n) => a + (b - a) * n;
  let mx = -100, my = -100, over = false, hot = false, cur = null, raf = 0;
  const trail = [];
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; trail.push({ x: mx, y: my, t: performance.now() }); if (trail.length > 6) trail.shift(); }, { passive: true });
  addEventListener('pointerover', e => { over = !!e.target.closest?.(LENS_AREA); hot = !!e.target.closest?.('a, button, [tabindex]'); });
  addEventListener('pointerdown', e => cur?.down?.(e));
  const el = (css, html = '') => { const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:fixed;top:0;left:0;pointer-events:none;will-change:transform;z-index:205;' + css; d.innerHTML = html; document.body.appendChild(d); return d; };

  // курсор-картинка: правило cursor:url() для всієї сторінки. Над кишенями й листами: hover — інша картинка (стрілка лишається, поруч наліпка-підпис);
  // без hover — курсор ховається (там пігулка), як і решта
  const drawn = (inner, hx, hy, hover = null) => {
    const url = s => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32">${s}</svg>`).replace(/'/g, '%27')}") ${hx} ${hy}, auto`;
    const st = document.createElement('style');
    st.textContent = `html.blob,html.blob *{cursor:${url(inner)}!important} html.blob :is(${LENS_AREA}),html.blob :is(${LENS_AREA}) *{cursor:${hover ? url(hover) : 'none'}!important}`;
    document.head.appendChild(st);
    return { tick() {}, destroy() { st.remove(); } };
  };
  const KINDS = {
    // 22.12: обрано Sticker Arrow (Figma, Love Arrow, Dot & Ring, Liquid Glass, сніжинку прибрано). Вкладка «Design» Cursor Lab, MIT: картинка-курсор SVG 32×32, її малює система.
    // На кейсах і листах стрілка лишається, контур стає кольором дії (з палітри), поруч — біла наліпка-підпис
    sticker() {
      const P = '<path d="M7.5 5.5 L24.5 14 L16.8 16.6 L13.4 24.2 Z"/>', g = (fill, stroke, w, x = '') => `<g fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${x}>${P}</g>`;
      // 22.12, Стася: контур і тінь — наш нейтральний #111 (в оригіналі коричневий #2b1d10); на кейсах і листах контур стає кольором дії, як і наліпка-підпис
      const art = ink => g('rgba(17,17,17,.24)', 'rgba(17,17,17,.24)', 5.4, ' transform="translate(.7 1.4)"') + g('#ffffff', '#ffffff', 5.4) + g('#ffffff', ink, 1.7);
      return drawn(art('#111111'), 7, 5, art(css('--raw-accent')));
    },
  };
  function set(kind) {
    cancelAnimationFrame(raf); cur?.destroy(); cur = null;
    if (!KINDS[kind]) return;
    cur = KINDS[kind]();
    const loop = t => { cur.tick(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop);
  }
  new MutationObserver(() => set(root.dataset.cursor)).observe(root, { attributes: true, attributeFilter: ['data-cursor'] });
  addEventListener('style', () => requestAnimationFrame(() => set(root.dataset.cursor)));   // 22.12: інша палітра — курсор бере нові кольори
  set(root.dataset.cursor);
})();

