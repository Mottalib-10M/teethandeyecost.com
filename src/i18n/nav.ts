import { route, type Locale } from './routes';
import { PAGES, pageById, pagesDe } from '../lib/guides';
import { PAYS } from '../lib/engine/index';
import { P } from '../lib/engine/params';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; sub?: string; links: NavLink[] }
const CORE: Record<string, string> = { home: 'Bill calculator', method: 'How we work it out', about: 'About', widget: 'Put the calculator on your site', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' };
const COURT: Record<string, string> = { UK: 'UK', AU: 'Australia', CA: 'Canada', IE: 'Ireland', NZ: 'New Zealand' };
export const label = (id: string, _l: Locale = 'en') => CORE[id] ?? pageById(id)?.nav ?? id;
const link = (id: string, l: Locale): NavLink => ({ href: route(id, l), label: label(id, l) });
const pays = (l: Locale, max: number): NavCategory[] => PAYS.filter((p) => PAGES.some((x) => x.pays === p))
  .map((p) => ({ label: COURT[p], sub: `Prices in ${P.pays[p].dans}`, links: pagesDe(p).slice(0, max).map((x) => link(x.id, l)) }));
export const navCategories = (l: Locale): NavCategory[] => pays(l, 7);
export const navDirect = (l: Locale): NavLink[] => [link('about', l)];
export const footerColumns = (l: Locale): NavCategory[] => [...pays(l, 99), { label: 'This site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, l)) }];
export const popularLinks = (_l: Locale): NavLink[] => [];
