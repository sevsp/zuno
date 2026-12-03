import en from './en.json';
import es from './es.json';

export const languages = ['en', 'es'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

const dictionaries = { en, es };
export type Dict = typeof en;

export const getDict = (lang: Lang): Dict => dictionaries[lang];

/** Páginas del sitio. '' es la home. */
export const pages = ['', 'about', 'essence', 'gallery', 'contact'] as const;
export type PageSlug = (typeof pages)[number];

export const pagePath = (lang: Lang, slug: PageSlug = '') =>
  slug ? `/${lang}/${slug}/` : `/${lang}/`;

/** Para getStaticPaths de cada página: genera /en/... y /es/... */
export const langPaths = () => languages.map((lang) => ({ params: { lang } }));

export const isLang = (value: string | undefined): value is Lang =>
  languages.includes(value as Lang);
