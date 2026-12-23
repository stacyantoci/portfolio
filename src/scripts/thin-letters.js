// "Under the cursor" (21.12): every letter within 160 px of the mouse gets thinner, 800 → 100. Mouse only.
// Used by the big phrases: "Product designer" (hero) and "Let's talk." (footer). Styles: .w in global.css
export function thinLetters(lines) {
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  lines.forEach((l) => {
    l.innerHTML = l.textContent.split(' ').map((w) => `<span class="w">${[...w].map((c) => `<span>${c}</span>`).join('')}</span>`).join(' ');
  });
  const letters = lines.flatMap((l) => [...l.querySelectorAll('.w span')]);
  const BASE = 800, TO = 100, RAD = 160;
  let raf = 0;
  addEventListener('mousemove', (e) => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => letters.forEach((s) => {
      const r = s.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      const k = Math.max(0, 1 - d / RAD);
      s.style.fontWeight = k ? String(Math.round(BASE + (TO - BASE) * k)) : '';
    }));
  });
}
