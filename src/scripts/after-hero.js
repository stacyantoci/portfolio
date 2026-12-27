// @ts-nocheck
/*
 * The queue (27.12): everything below the first screen starts loading only after the badge is on screen, so nothing competes with it on a weak connection.
 * Opens earlier if the visitor starts scrolling, and in any case after 6 s.
 */
let open;
export const afterHero = new Promise((r) => { open = r; });
export const heroDone = () => open();
setTimeout(heroDone, 6000);
const early = () => { if (scrollY > innerHeight * .1) { heroDone(); removeEventListener('scroll', early); } };
addEventListener('scroll', early, { passive: true }); early();

// pictures written as data-src / data-srcset get their addresses when the queue opens
export const wakeImages = (imgs) => afterHero.then(() => imgs.forEach((i) => {
  if (i.dataset.srcset) i.srcset = i.dataset.srcset;
  if (i.dataset.src) i.src = i.dataset.src;
}));
