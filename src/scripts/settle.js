// @ts-nocheck
/*
 * Phone: soft settling at the blocks of the home page (25.12). CSS scroll-snap was too hard on a Pixel and its easing cannot be tuned.
 * Stops: the top · every section heading on the header line (33) · every next case, its phone 16 under the header (88) · the open footer.
 *   a (default) — scrolling is entirely native; when it has stopped near a block, the page glides to it.
 *   b (?scroll=b, on trial) — one swipe = one block: the native fling is stopped, the page glides to the next stop, so nothing is skipped.
 * One of the two stays after Stacy tries them on her phone.
 */
export function settle() {
  const phone = matchMedia('(max-width: 719px)'), calm = matchMedia('(prefers-reduced-motion: reduce)'), root = document.documentElement;
  const mode = new URLSearchParams(location.search).get('scroll') === 'b' ? 'b' : 'a';
  const LINE = 33, CASE = 88, NEAR = .3;   // NEAR — how close to a stop, in window heights, the page starts to glide to it
  const heads = [...document.querySelectorAll('.sheet .sec__head')], cases = [...document.querySelectorAll('.pocket .pocket__phone')].filter((e) => e.getClientRects().length).slice(1);
  const end = () => root.scrollHeight - innerHeight;
  const stops = () => {
    const at = (m) => (e) => Math.round(scrollY + e.getBoundingClientRect().top - m);
    return [0, ...heads.map(at(LINE)), ...cases.map(at(CASE)), end()].sort((a, b) => a - b);
  };
  const nearest = (y) => stops().reduce((a, b) => (Math.abs(b - y) < Math.abs(a - y) ? b : a));
  const off = () => !phone.matches || document.querySelector('.top.is-open');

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
  const rest = () => {   // the page has stopped by itself
    if (off() || touching || raf) return;
    const y = scrollY, to = nearest(y), d = Math.abs(to - y);
    if (d > 2 && d < innerHeight * NEAR) glide(to, 420 + d, inOut);
  };
  const wait = (ms) => { clearTimeout(timer); timer = setTimeout(rest, ms); };
  addEventListener('scroll', () => { if (!raf) wait(140); }, { passive: true });

  const lift = (e) => {
    touching = e.touches.length > 0; if (touching) return; wait(140);
    if (mode !== 'b' || e.type !== 'touchend' || off()) return;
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
