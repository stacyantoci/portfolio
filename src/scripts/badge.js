// @ts-nocheck
/*
 * Hero badge (home): the card face is painted on a canvas here, the strap and physics come from lanyard.js (three.js).
 * Ported from the home proba (base/_proba-komponenty.js, 18–22.12). Texts and images come from data-* on #badge.
 * three.js loads separately (dynamic import → its own file), at once and in parallel with everything else.
 * Until it is here, a ready picture of the same badge stands in its place (src/assets/home/bejdzh-*.webp, shot from the live 3D; text or photo of the badge changed → shoot again).
 * Phone — the card alone; wide screens — with a long strap, cut off behind the menu.
 */
import { afterHero, heroDone } from './after-hero.js';

const root = document.documentElement;
const css = (name) => getComputedStyle(root).getPropertyValue(name).trim();
const loadImg = (src) => new Promise((r) => { if (!src) return r(null); const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = src; });

// phone: the card floats, no strap — nothing to pull, a tap flips it (25.12)
const isPhone = () => innerWidth < 720;
// wide screens: when the 3D card takes over from the picture, it sways a little on its strap — alive, and can be pulled (27.12). Speed of the push
const NUDGE = .8;   // tilts it by about 6°, calm again in under 3 s

// Card face 1024 × 728, shown ~402 px wide (× 0.39): 46 px handwriting on the card = 18 on screen.
async function paintBadge(layer, withKid) {
  const T = JSON.parse(layer.dataset.text);
  const ink = css('--ink-900'), card = css('--badge-card'), line = ink + '99', muted = css('--text-muted');
  const note = '"Retrievse NC", "Note Fallback", sans-serif', mono = '"Fixel Text", system-ui, sans-serif';
  await Promise.all([
    document.fonts.load('400 40px "Retrievse NC"'), document.fonts.load('400 40px "Note Fallback"', '↓ʼ'),
    document.fonts.load('700 32px "Fixel Text"'), document.fonts.load('400 24px "Fixel Text"'),
    document.fonts.load('500 32px "Fixel N"', T.fields.map((f) => f[1]).join('')),
  ]).catch(() => {});
  const [photo, kid] = await Promise.all([loadImg(layer.dataset.photo), withKid ? loadImg(layer.dataset.kid) : null]);
  const hint = isPhone() ? T.tap : T.pull;
  const W = 1024, H = 728;

  const front = document.createElement('canvas'); front.width = W; front.height = H;
  const x = front.getContext('2d');
  x.fillStyle = card; x.fillRect(0, 0, W, H);
  x.setLineDash([18, 12]); x.lineWidth = 3; x.strokeStyle = line; x.beginPath(); x.roundRect(30, 30, W - 60, H - 60, 40); x.stroke(); x.setLineDash([]);
  // photo (face is left of centre → crop shifted left: .3)
  const px = 70, py = 140, pw = 290, ph = 350;
  x.strokeStyle = ink; x.lineWidth = 2; x.strokeRect(px - 12, py - 12, pw + 24, ph + 24);
  if (photo) { const s = Math.min(photo.width / pw, photo.height / ph); x.drawImage(photo, (photo.width - pw * s) * .3, (photo.height - ph * s) * .2, pw * s, ph * s, px, py, pw, ph); }
  x.fillStyle = ink; x.font = `bold 62px ${mono}`; x.fillText(T.title, 400, 150);
  // fields: labels 28 px (≈ 11 on screen), values Fixel 500 narrow caps (Fixel N); 3 rows × 100 = bottom of the photo
  let y = 190; x.lineWidth = 2;
  T.fields.forEach(([label, value], i) => {
    x.strokeRect(400, y, 560, 100); x.font = `28px ${mono}`; x.fillText(label, 418, y + 36);
    x.font = `500 32px "Fixel N", ${mono}`;
    if (i === T.fields.length - 1) { x.fillStyle = css('--state-success'); x.beginPath(); x.arc(428, y + 70, 9, 0, 7); x.fill(); x.fillStyle = ink; x.fillText(value, 448, y + 80); }
    else x.fillText(value, 418, y + 80);
    y += 100;
  });
  // "pull me ↓" in the empty bottom right: grey + 1.4 stroke (no stroke is "pale", dark "shouts"), one stroke of the pen under it
  x.save(); x.translate(W - 110, H - 110); x.rotate(-0.07); x.font = `400 46px ${note}`; x.textAlign = 'right';
  x.fillStyle = x.strokeStyle = muted; x.lineWidth = 1.4; x.lineJoin = 'round'; x.strokeText(hint, 0, 0); x.fillText(hint, 0, 0);
  const w = x.measureText(hint).width; x.strokeStyle = css('--mark-color'); x.lineWidth = 6; x.lineCap = 'round';
  if (w < 200) x.translate(0, 9);   // under a short word the stroke steps lower, clear of the letters
  x.beginPath(); x.moveTo(-w, 14); x.bezierCurveTo(-w * .8, 8, -w * .66, 13, -w * .5, 8); x.bezierCurveTo(-w * .34, 5, -w * .18, 10, -w * .02, 5); x.stroke();
  x.restore();

  // back: a childhood photo in a thin frame, a handwritten note about the monkey with an arrow
  const back = document.createElement('canvas'); back.width = W; back.height = H;
  const b = back.getContext('2d'); b.fillStyle = card; b.fillRect(0, 0, W, H);
  b.setLineDash([18, 12]); b.lineWidth = 3; b.strokeStyle = line; b.beginPath(); b.roundRect(30, 30, W - 60, H - 60, 40); b.stroke(); b.setLineDash([]);
  if (kid) {
    b.drawImage(kid, 302, 76, 420, 480); b.strokeStyle = ink; b.lineWidth = 2; b.strokeRect(290, 64, 444, 504);
    b.save(); b.translate(862, 236); b.rotate(-0.06); b.fillStyle = b.strokeStyle = muted; b.lineWidth = 1.2; b.lineJoin = 'round'; b.font = `400 38px ${note}`; b.textAlign = 'center';
    T.note.forEach((l, i) => { b.strokeText(l, 0, i * 42); b.fillText(l, 0, i * 42); }); b.restore();
    b.strokeStyle = css('--mark-color'); b.lineWidth = 6; b.lineCap = b.lineJoin = 'round';
    b.beginPath(); b.moveTo(872, 306); b.bezierCurveTo(876, 352, 830, 384, 758, 384); b.moveTo(782, 364); b.lineTo(756, 384); b.lineTo(784, 402); b.stroke();
  }
  b.fillStyle = b.strokeStyle = muted; b.lineWidth = 1.4; b.lineJoin = 'round'; b.font = `400 46px ${note}`; b.textAlign = 'center';
  b.strokeText(T.back, W / 2, 640); b.fillText(T.back, W / 2, 640);
  return { front: front.toDataURL('image/png'), back: back.toDataURL('image/png'), strap: css('--badge-strap'), card };
}

// First screen fits the window (23.12): badge, strap and gap grow with its height, then the layer gets its size.
// The layer goes from the top of the hero to the end of the first screen + 240 reserve, so the card is never cut by a straight line.
const mix = (a, b, k) => a + (b - a) * Math.min(1, Math.max(0, k));

// height of the window with the phone address bar shown (100svh): does not jump while scrolling
function screenHeight() {
  let probe = document.getElementById('svh');
  if (!probe) {
    probe = document.createElement('i'); probe.id = 'svh';
    probe.style.cssText = 'position:fixed;top:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none';
    document.body.append(probe);
  }
  return probe.offsetHeight;
}

function badgeFrame(layer, spacer, text) {
  const Y0 = layer.offsetTop, stage = layer.closest('.stage');
  const m = document.querySelector('.top__menu').getBoundingClientRect();
  // The strap hangs from the middle of the menu pill. The header is fixed and the first screen starts at the top of the page, so the menu
  // position in the window is enough. Never subtract the current top of .stage: near the footer it has scrolled away (up to -562 px),
  // and a resize or zoom there put the anchor below the card: no strap, the card shakes (23.12)
  // Phone: no strap; the invisible one starts above the window, so the card only sways a little
  const anchorTopPx = (isPhone() ? -20 : Math.round(m.top + m.height / 2)) - Y0;
  const screenH = screenHeight(), textH = text.offsetHeight, wide = innerWidth >= 720;
  // under the text: from 720 the row with the formula and "to cases" (136), on a phone the bottom padding of .stage
  const free = screenH - textH - (wide ? 136 : parseFloat(getComputedStyle(stage).paddingBottom));
  let top, gap, card;   // top of the card · card → title · card height
  if (wide) {   // laptop (up to 780 high) → large (from 900)
    const k = (screenH - 780) / 120;
    top = Math.round(mix(104, 168, k)); gap = Math.round(mix(40, 96, k));
    card = Math.max(120, Math.min(Math.round(mix(195, 286, (screenH - 685) / 215)), free - top - gap));
    if (k >= 1) top = Math.max(168, Math.round(screenH / 2 - textH / 2 - gap - card));   // tall screen: the phrase sits in the middle
  } else {
    // phone (25.12): the card is as wide as the content; the header ends at 72, then 24 of air
    top = 96; const full = Math.min(286, (innerWidth - 32) / 1.406, Math.round(screenH * .4));
    card = Math.max(120, Math.min(full, free - top - 32)); gap = Math.min(56, Math.max(32, Math.round(free - top - card)));
  }
  spacer.style.height = top + card + gap + 'px';
  const still = layer.querySelector('.badge-still');   // the picture stands exactly where the 3D card will hang
  if (still) {   // both pictures were shot at a card 286 high, 2 px of the file = 1 px, and touch its bottom edge with a margin of 2 px
    const k = card / 286, [w, h] = wide ? [816, 1061] : [814, 581], y = top + card * 1.0332 + 2 * k - h / 2 * k;
    still.style.top = y + 'px'; still.style.width = w / 2 * k + 'px';
    still.style.clipPath = wide ? `inset(${Math.max(0, m.top + m.height / 2 - y)}px 0 0)` : '';
  }
  stage.style.top = Math.min(0, screenH - stage.offsetHeight) + 'px';   // still taller than the window (tiny phones): scrolls to its own end before the sheet covers it
  const H = Math.max(screenH - Y0, top + card + gap + textH + 240 - Y0);
  layer.style.height = H + 'px';
  return { size: card / H, strapLength: Math.min(1, Math.max(0, ((top - Y0) / H - 0.05) / 0.37)), anchorTopPx, bare: !wide };
}

// The layer spans the full width so the card is never cut, but text and buttons under it stay clickable:
// the canvas catches the mouse only while the pointer is over the card (asked from the component itself, via its cursor).
function routePointer(layer) {
  const gl = () => layer.querySelector('.lanyard-canvas');
  let dragging = false;
  // only what really hit the first screen: under an open menu or the sheet the badge must not hear anything (25.12)
  const onStage = (e) => !!e.target.closest?.('.stage');
  const probe = (x, y) => {
    const c = gl(); if (!c) return false;
    c.dispatchEvent(new PointerEvent('pointermove', { clientX: x, clientY: y, pointerType: 'mouse' }));
    return c.style.cursor === 'grab' || c.style.cursor === 'grabbing';
  };
  addEventListener('pointermove', (e) => {
    const c = gl(); if (!c || dragging || e.pointerType === 'touch') return;
    if (e.target === c) { if (!c.style.cursor) c.style.pointerEvents = 'none'; }
    else c.style.pointerEvents = onStage(e) && probe(e.clientX, e.clientY) ? 'auto' : 'none';
  }, { passive: true });
  addEventListener('pointerdown', (e) => {   // a press (mouse without hover, or a finger) on the card → hand it to the component
    const c = gl(); if (!c) return;
    if (e.target === c) { dragging = true; return; }
    if (onStage(e) && probe(e.clientX, e.clientY)) {
      c.style.pointerEvents = 'auto'; dragging = true; e.preventDefault();
      c.dispatchEvent(new PointerEvent('pointerdown', { clientX: e.clientX, clientY: e.clientY, pointerId: e.pointerId, pointerType: e.pointerType, button: 0, isPrimary: true }));
    }
  }, { capture: true });
  addEventListener('pointerup', (e) => {
    dragging = false; const { clientX: x, clientY: y } = e;
    setTimeout(() => { const c = gl(); if (c) c.style.pointerEvents = e.pointerType !== 'touch' && probe(x, y) ? 'auto' : 'none'; }, 60);
  }, { passive: true });
  addEventListener('pointercancel', () => { dragging = false; const c = gl(); if (c) c.style.pointerEvents = 'none'; }, { passive: true });
}

export async function initBadge() {
  const layer = document.getElementById('badge'), spacer = document.querySelector('.hero__badge'), text = document.querySelector('.hero__text');
  if (!layer || !spacer || !text) return heroDone();
  const place = () => badgeFrame(layer, spacer, text);
  place();   // the room for the badge and its picture are there from the very start
  document.fonts.ready.then(place);
  try {
    const [{ mountLanyard }, face] = await Promise.all([import('./lanyard.js'), paintBadge(layer)]);
    const still = layer.querySelector('.badge-still'), host = layer.appendChild(document.createElement('div'));
    host.className = 'lanyard';
    host.style.opacity = '0';
    const lanyard = mountLanyard(host, {
      frontImage: face.front, backImage: face.back, cardColor: face.card, strapColor: face.strap,
      orientation: 'landscape', finish: 'matte', metal: 'silver', breeze: 0.3, cornerRadius: 0.35, intro: false, ...place(),
    });
    if (!lanyard) { host.remove(); return; }   // no WebGL: the picture stays
    setTimeout(() => { host.style.opacity = ''; still.classList.add('off'); if (!isPhone()) setTimeout(() => lanyard.nudge(NUDGE), 200); }, 400);   // the 3D card has its face on by now
    routePointer(layer);
    const refresh = () => lanyard.update(place());
    document.fonts.ready.then(refresh);   // the text height may have changed
    let t;
    addEventListener('resize', () => { clearTimeout(t); t = setTimeout(refresh, 150); });
    // the photo on the back is seen only after a flip, so it comes last
    afterHero.then(() => paintBadge(layer, true)).then((full) => lanyard.update({ backImage: full.back }));
  } finally { heroDone(); }
}
