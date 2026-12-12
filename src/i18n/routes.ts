import { makeRouter, type RouteDef } from './routes-core';
import { PAGES } from '../lib/guides';
export const LOCALES = ['en'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';
const R = (id: string, en: string, noindex = false): RouteDef<Locale> => ({ id, paths: { en: `/en/${en}` }, ...(noindex ? { noindex } : {}) });
export const ROUTES: RouteDef<Locale>[] = [
  R('home', ''),
  ...PAGES.map((p) => R(p.id, `${p.pays.toLowerCase()}/${p.slug ? `${p.slug}/` : ''}`)),
  R('method', 'method/'), R('about', 'about/'),
  R('widget', 'widget/', true), R('contact', 'contact/', true), R('editorial', 'editorial-policy/', true),
  R('privacy', 'privacy/', true), R('terms', 'legal-notice/', true), R('cookies', 'cookies/', true),
];
export const { NOINDEX_PATHS, route, altPaths } = makeRouter(LOCALES, ROUTES);
