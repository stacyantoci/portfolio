// Fonts for the cut-out letters, grouped the way newspapers use type (all with Cyrillic, all on Google Fonts).
// head: big headline letters (Didone, condensed grotesque, Clarendon-like slab)
// body: small letters cut from the running text (book/news antiquas, now and then a typewriter)
// No italics: a Cyrillic italic т looks like m and the name stops reading
export interface RansomFont { css: string; weight: number; italic?: boolean }

export const HEAD: RansomFont[] = [
  { css: "'Playfair Display', serif", weight: 900 },
  { css: "'Prata', serif", weight: 400 },
  { css: "'Oswald', sans-serif", weight: 700 },
  { css: "'PT Sans Narrow', sans-serif", weight: 700 },
  { css: "'Roboto Slab', serif", weight: 800 },
];
export const BODY: RansomFont[] = [
  { css: "'Old Standard TT', serif", weight: 400 },
  { css: "'Old Standard TT', serif", weight: 700 },
  { css: "'PT Serif', serif", weight: 400 },
  { css: "'PT Serif', serif", weight: 700 },
  { css: "'Tinos', serif", weight: 700 },
  { css: 'var(--font-mono)', weight: 400 }, // PT Mono is already loaded site-wide
];

const FAMILIES = [
  'Playfair+Display:wght@900', 'Prata', 'Oswald:wght@700', 'PT+Sans+Narrow:wght@700', 'Roboto+Slab:wght@800',
  'Old+Standard+TT:wght@400;700', 'PT+Serif:wght@400;700', 'Tinos:wght@700',
];

/** Google Fonts URL that loads only the glyphs of these texts (in both cases), a few KB */
export function ransomFontUrl(texts: string[]) {
  const all = texts.join('').replace(/\s/g, '');
  const glyphs = [...new Set(all + all.toUpperCase() + all.toLowerCase())].join('');
  return `https://fonts.googleapis.com/css2?${FAMILIES.map((f) => `family=${f}`).join('&')}&text=${encodeURIComponent(glyphs)}&display=swap`;
}
