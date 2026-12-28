/** Shapes of the hand-drawn marks (24.12), drawn by the pen: --pen in tokens.css, filter #ruchka in BaseLayout. */
const OVALS = [
  'M74 4C52-2 20 0 8 12-3 25 14 37 46 38 80 39 101 30 98 17 95 5 64 0 28 6',
  'M20 35C-2 30-3 11 22 4 48-2 88 0 97 14 104 28 78 39 44 38 20 37 2 30 4 17',
];
/** Oval around the key words; neighbours get different ones. */
export const oval = (i = 0) => `<svg class="m-oval" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="${OVALS[i % OVALS.length]}"/></svg>`;
/** Underline: one stroke, no way back. */
export const under = '<svg class="m-under" viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M2 7C22 3 44 8 62 5 76 3 88 5 98 3"/></svg>';

/** Strike-through (28.12): one quick stroke over a word, a little uphill, sticks out on both sides. The word stays readable. */
export const strike = '<svg class="m-strike" viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true"><path vector-effect="non-scaling-stroke" d="M1 13C16 10 27 13.5 43 10.5 58 7.5 71 11 99 5.5"/></svg>';
