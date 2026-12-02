// Fonts for the cut-out letters (all with Cyrillic, all on Google Fonts). Like letters cut from real print,
// they're mostly regular and light: Didones, book and news antiquas, a thin geometric grotesque; a few bold.
// No italics: a Cyrillic italic т looks like m and the name stops reading.
export interface RansomFont { css: string; weight: number }

export const FONTS: RansomFont[] = [
  { css: "'Playfair Display', serif", weight: 400 },
  { css: "'Playfair Display', serif", weight: 700 },
  { css: "'Prata', serif", weight: 400 },
  { css: "'Old Standard TT', serif", weight: 400 },
  { css: "'PT Serif', serif", weight: 400 },
  { css: "'Tinos', serif", weight: 400 },
  { css: "'Cormorant Garamond', serif", weight: 600 },
  { css: "'Jost', sans-serif", weight: 300 },
  { css: "'Jost', sans-serif", weight: 500 },
  { css: "'Oswald', sans-serif", weight: 300 },
  { css: "'PT Sans Narrow', sans-serif", weight: 400 },
  { css: 'var(--font-mono)', weight: 400 }, // PT Mono is already loaded site-wide
];

const FAMILIES = [
  'Playfair+Display:wght@400;700', 'Prata', 'Old+Standard+TT', 'PT+Serif', 'Tinos', 'Cormorant+Garamond:wght@600',
  'Jost:wght@300;500', 'Oswald:wght@300', 'PT+Sans+Narrow',
];

/** Google Fonts URL that loads only the glyphs of these texts (in both cases), a few KB */
export function ransomFontUrl(texts: string[]) {
  const all = texts.join('').replace(/\s/g, '');
  const glyphs = [...new Set(all + all.toUpperCase() + all.toLowerCase())].join('');
  return `https://fonts.googleapis.com/css2?${FAMILIES.map((f) => `family=${f}`).join('&')}&text=${encodeURIComponent(glyphs)}&display=swap`;
}
