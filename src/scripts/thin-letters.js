// "Under the cursor" (21.12): every letter within 160 px of the mouse gets thinner, 800 → 100.
// Phone (26.12): a short tap on the phrase sends a wave of thin letters from the finger, then everything is back.
// Used by the big phrases: "Product designer" (hero) and "Let's talk" (footer). Styles: .w in global.css
import { afterHero } from './after-hero.js';

const BASE = 800, TO = 100;
// the phrase stands in the light static font; the variable one replaces it unnoticed (same letters, same widths) and makes the effect possible
const variable = (lines) => afterHero.then(loadVariable).then(() => { lines.forEach((l) => { l.style.fontFamily = '"Fixel V", "Fixel D", sans-serif'; }); });
// Safari often drops this font at the very moment it is asked for and does not ask again (27.12). The same file fetched as plain data comes every time,
// so we take it that way: at once, and once more 2 s later. One loading for all the phrases.
let loading;
const loadVariable = () => (loading ??= document.fonts.load('800 40px "Fixel V"').then((f) => { if (!f.length) throw 0; }).catch(() => again(0).catch(() => again(2000))));
const again = async (ms) => {
  await new Promise((r) => setTimeout(r, ms));
  const rule = [...document.styleSheets].flatMap((s) => { try { return [...s.cssRules]; } catch { return []; } })
    .find((r) => r instanceof CSSFontFaceRule && /Fixel V/.test(r.style.getPropertyValue('font-family')));
  const url = new URL(rule.style.getPropertyValue('src').match(/url\(["']?([^"')]+)/)[1], rule.parentStyleSheet.href || location.href);
  const file = await fetch(url); if (!file.ok) throw 0;
  const face = new FontFace('Fixel V', await file.arrayBuffer(), { weight: '100 900', stretch: '75% 100%', ascentOverride: '85.16%', descentOverride: '14.84%', lineGapOverride: '0%' });
  document.fonts.add(await face.load());
};
const split = (l) => { l.innerHTML = l.textContent.split(' ').map((w) => `<span class="w">${[...w].map((c) => `<span>${c}</span>`).join('')}</span>`).join(' '); };
const lettersOf = (lines) => lines.flatMap((l) => [...l.querySelectorAll('.w span')]);
const far = (s, x, y) => { const r = s.getBoundingClientRect(); return Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2)); };

export function thinLetters(lines) {
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) variable(lines).then(() => mouse(lines), () => {}); else tap(lines);
}

function mouse(lines) {
  lines.forEach(split);
  const letters = lettersOf(lines), RAD = 160;
  let raf = 0;
  addEventListener('mousemove', (e) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => letters.forEach((s) => {
      const k = Math.max(0, 1 - far(s, e.clientX, e.clientY) / RAD);
      s.style.fontWeight = k ? String(Math.round(BASE + (TO - BASE) * k)) : '';
    }));
  });
}

// Only listens: a swipe scrolls as usual, a long press selects the text, links and buttons get their taps first.
// The phrase is split into letters only for the time of the wave, so it stays plain text for screen readers.
function tap(lines) {
  if (!lines.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const REACH = 340, SPEED = .9, HOLD = 230;   // how far the wave goes, px · ms per px · how long a letter stays thin
  let x = 0, y = 0, t = 0, busy = true;   // until the variable font is here
  variable(lines).then(() => { busy = false; }, () => {});
  const inside = () => lines.some((l) => { const r = l.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; });
  addEventListener('touchstart', (e) => { t = e.touches.length === 1 ? e.timeStamp : 0; x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  addEventListener('touchend', (e) => {
    const p = e.changedTouches[0];
    if (busy || !t || e.timeStamp - t > 350 || Math.hypot(p.clientX - x, p.clientY - y) > 10) return;
    if (!(e.target instanceof Element) || e.target.closest('a, button, .top, .sheet') || !inside()) return;
    busy = true; const text = lines.map((l) => l.textContent); lines.forEach(split);
    let end = 0;
    lettersOf(lines).map((s) => [s, far(s, x, y)]).forEach(([s, d]) => {
      const k = Math.max(0, 1 - d / REACH), at = 20 + d * SPEED; if (!k) return;
      setTimeout(() => { s.style.fontWeight = String(Math.round(BASE + (TO - BASE) * k)); }, at);
      setTimeout(() => { s.style.fontWeight = ''; }, at + HOLD); end = Math.max(end, at + HOLD);
    });
    setTimeout(() => { lines.forEach((l, i) => { l.textContent = text[i]; }); busy = false; }, end + 300);   // .25 s — the transition of a letter
  }, { passive: true });
}
