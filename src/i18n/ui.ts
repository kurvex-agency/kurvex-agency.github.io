import { en } from './en';
import { ar } from './ar';
import { ku } from './ku';

export const langs = ['en', 'ku', 'ar'] as const;
export type Lang = (typeof langs)[number];
export type Dict = typeof en;

export const langMeta: Record<Lang, { code: string; dir: 'ltr' | 'rtl'; label: string; short: string }> = {
  en: { code: 'en', dir: 'ltr', label: 'English', short: 'EN' },
  ku: { code: 'ckb', dir: 'rtl', label: 'کوردی', short: 'KU' },
  ar: { code: 'ar', dir: 'rtl', label: 'العربية', short: 'AR' },
};

const dicts: Record<Lang, Dict> = { en, ku, ar };

export const t = (lang: Lang): Dict => dicts[lang];
export const isLang = (x: string | undefined): x is Lang => !!x && (langs as readonly string[]).includes(x);

/** For getStaticPaths: one page per language. */
export const langPaths = () => langs.map((lang) => ({ params: { lang } }));

/** Fill {placeholders} in a translated string. */
export const fmt = (s: string, vars: Record<string, string>) =>
  s.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? '');
