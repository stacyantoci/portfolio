// @ts-nocheck
/*
 * Phone: one swipe = one block of the home page (25.12, chosen by Stacy on her Pixel). CSS scroll-snap was too hard and its easing cannot be tuned.
 * The native fling is stopped at the end of a swipe and the page glides to the next stop, so nothing is skipped.
 * Stops: the top · every section heading on the header line (33) · every next case, its phone 16 under the header (88) · the open footer.
 * Where a block does not fit the window (very low screen, enlarged text) scrolling stays entirely native, otherwise a part of it could not be reached.
 */
export function settle() {
  const phone = matchMedia('(max-width: 719px)'), calm = matchMedia('(prefers-reduced-motion: reduce)'), root = document.documentElement;
  const LINE = 33, CASE = 88;
  const heads = [...document.querySelectorAll('.sheet .sec__head')], cases = [...document.querySelectorAll('.pocket .pocket__phone')].filter((e) => e.getClientRects().length).slice(1);
  const end = () => root.scrollHeight - innerHeight;
  const stops = () => {
    const at = (m) => (e) => Math.round(scrollY + e.getBoundingClientRect().top - m);
    return [0, ...heads.map(at(LINE)), ...cases.map(at(CASE)), end()].sort((a, b) => a - b);
  };
  const nearest = (y) => stops().reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a));
  const fits = () => innerHeight >= 540 && stops().every((s, i, S) => !i || s - S[i - 1] < innerHeight * 1.35);
  const off = () => !phone.matches || document.querySelector('.top.is-open') || !fits();

  let raf = 0, touching = false;
  const halt = () => { cancelAnimationFrame(raf); raf = 0; };
  const glide = (to, ms, ease) => {
    halt(); const from = scrollY, t0 = performance.now();
    if (Math.abs(to - from) < 2) return;
    if (calm.matches) { scrollTo({ top: to, behavior: 'instant' }); return; }
    const step = (t) => {
      const k = Math.min(1, Math.max(0, (t - t0) / ms)); scrollTo({ top: from + (to - from) * ease(k), behavior: 'instant' });
      raf = k < 1 ? requestAnimationFrame(step) : 0;
    };
    raf = requestAnimationFrame(step);
  };
  const inOut = (k) => (k < .5 ? 4 * k ** 3 : 1 - (2 - 2 * k) ** 3 / 2), out = (k) => 1 - (1 - k) ** 3;

  // the finger always wins
  let sy = 0, tx = 0, ty = 0, trail = [];
  addEventListener('touchstart', (e) => { touching = true; halt(); sy = scrollY; tx = e.touches[0].clientX; ty = e.touches[0].clientY; trail = [[e.timeStamp, ty]]; }, { passive: true });
  addEventListener('touchmove', (e) => { trail.push([e.timeStamp, e.touches[0].clientY]); if (trail.length > 6) trail.shift(); }, { passive: true });
  addEventListener('wheel', halt, { passive: true });

  let timer = 0;
  const rest = () => {   // the page has stopped between the blocks: a slow drag, a tap in the middle of a glide
    if (off() || touching || raf) return;
    const to = nearest(scrollY); glide(to, Math.min(800, 420 + Math.abs(to - scrollY)), inOut);
  };
  const wait = (ms) => { clearTimeout(timer); timer = setTimeout(rest, ms); };
  addEventListener('scroll', () => { if (!raf) wait(140); }, { passive: true });

  const lift = (e) => {
    touching = e.touches.length > 0; if (touching) return; wait(140);
    if (e.type !== 'touchend' || off()) return;
    const p = e.changedTouches[0], dy = ty - p.clientY, [t, y] = trail[0], v = (y - p.clientY) / Math.max(1, e.timeStamp - t);   // px per ms, + down the page
    if (Math.abs(p.clientX - tx) > Math.abs(dy) || Math.abs(dy) < 12) return;   // sideways (testimonials, photos) or a tap
    const S = stops(), dir = Math.sign(dy), flick = Math.abs(v) > .25 || Math.abs(dy) > innerHeight * .2;
    const next = dir > 0 ? S.find((s) => s > sy + 8) : S.findLast((s) => s < sy - 8);
    const to = flick ? next ?? nearest(scrollY) : nearest(scrollY);
    root.style.overflow = 'hidden'; setTimeout(() => { root.style.overflow = ''; }, 80);   // stops the native fling
    glide(to, 520 + Math.min(300, Math.abs(to - scrollY) * .35), out);
  };
  addEventListener('touchend', lift, { passive: true }); addEventListener('touchcancel', lift, { passive: true });
}
