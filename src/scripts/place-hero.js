/*
 * Goes into the page as is, right after the hero (Hero.astro), and runs BEFORE the first paint: the room for the badge, its picture and the width of the lead
 * are right from the very start, so the text never jumps (27.12: it used to move by 16 px or more once the scripts had come). badge.js calls it again on resize and after the fonts.
 */
(() => {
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

  const layer = document.getElementById('badge'), spacer = document.querySelector('.hero__badge'), text = document.querySelector('.hero__text');
  const title = document.getElementById('hero'), lead = document.querySelector('.hero__lead');
  window.placeHero = () => {
    // width of the page, not innerWidth: on Android that one is sometimes wider for a moment while the page opens (anything that sticks out counts), and the badge
    // with the text came one frame too big and too low (Stacy's Pixel, 28.12)
    const W = document.documentElement.clientWidth;
    // the lead is as wide as the title (not narrower than 680: a 2-line title would make a 4-line lead); phone: the width is in CSS
    lead.style.maxWidth = '';
    if (W >= 720) { lead.style.maxWidth = 'none'; lead.style.maxWidth = Math.max(680, Math.round(title.getBoundingClientRect().width)) + 'px'; }
    const Y0 = layer.offsetTop, stage = layer.closest('.stage');
    const m = document.querySelector('.top__menu').getBoundingClientRect();
    // The strap hangs from the middle of the menu pill. The header is fixed and the first screen starts at the top of the page, so the menu
    // position in the window is enough. Never subtract the current top of .stage: near the footer it has scrolled away (up to -562 px),
    // and a resize or zoom there put the anchor below the card: no strap, the card shakes (23.12)
    // Phone: no strap; the invisible one starts above the window, so the card only sways a little
    const anchorTopPx = (W < 720 ? -20 : Math.round(m.top + m.height / 2)) - Y0;
    const screenH = screenHeight(), textH = text.offsetHeight, wide = W >= 720;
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
      top = 96; const full = Math.min(286, (W - 32) / 1.406, Math.round(screenH * .4));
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
  };
  window.placeHero();
})();
