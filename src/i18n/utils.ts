import { getRelativeLocaleUrl } from 'astro:i18n';
import { defaultLang, type Lang } from './ui';

/** Language-aware link: url('uk', 'cases/foo') -> /portfolio/uk/cases/foo/ */
export function url(lang: Lang, path = '') {
  return getRelativeLocaleUrl(lang, path);
}

/** Same page in the other language. */
export function switchLangUrl(currentPath: string, target: Lang) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  let rest = currentPath.startsWith(base) ? currentPath.slice(base.length) : currentPath;
  rest = rest.replace(/^\/uk(?=\/|$)/, '');
  rest = rest.replace(/^\//, '');
  return url(target, rest);
}

export function langFromId(id: string): Lang {
  return id.endsWith('/uk') ? 'uk' : defaultLang;
}

export function slugFromId(id: string) {
  return id.split('/')[0];
}

/** `hidden: true` cases get no page on the live site; the branch preview and local dev still build them. */
export function hasPage(entry: { data: { hidden: boolean } }) {
  return import.meta.env.DEV || process.env.PREVIEW === '1' || !entry.data.hidden;
}

/** Drafts are hidden on the live site but visible in local dev (`npm run dev`). */
export function isPublished(entry: { data: { draft: boolean } }) {
  return import.meta.env.DEV || !entry.data.draft;
}
