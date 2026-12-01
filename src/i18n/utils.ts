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
