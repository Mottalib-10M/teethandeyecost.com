/** One page = one data file in `src/content/pages/<country>/`. Routes, menus, footer, sitemap, schemas and sources are read from it. */
import type { Params } from './engine/params';
import type { Pays, Poste, Soin } from './engine/index';
export interface FAQ { q: string; a: string }
/** Writing tools given to every page: links, tables and the engine, so that no price is ever typed by hand. */
export interface Helpers {
  /** Internal link by page id. Throws when the page does not exist. */
  a: (id: string, text: string) => string;
  num: (n: number, decimals?: number) => string;
  date: (iso: string) => string;
  table: (headers: string[], rows: Array<Array<string | number>>, caption?: string, align?: Array<'l' | 'r'>) => string;
  /** Link to an official fact's source, by its id in data/releves/*-officiel.json. */
  src: (id: string, text: string) => string;
  /** An official fact's value, by id. */
  v: (id: string) => number;
  /** An official amount as published, pence included: « £27.90 ». Use it for every public charge, refund or limit. */
  o: (id: string) => string;
  /** Usual range in words: « £600 to £895 ». */
  r: (s: Soin, q?: number) => string;
  /** Middle price. */
  m: (s: Soin, q?: number) => string;
  /** Lowest to highest clinic. */
  bh: (s: Soin) => string;
  /** « 35 clinics, 22 of them showing a “from” price ». */
  n: (s: Soin) => string;
  /** Any amount in the page's currency. */
  eur: (n: number) => string;
  /** Table of treatments: usual range, middle, lowest to highest, clinics. */
  tSoins: (soins: Soin[], caption: string) => string;
  /** Every clinic's price for one treatment. */
  tCliniques: (s: Soin, caption: string, max?: number) => string;
  /** Usual bill for 1, 2, 4… units. */
  tQuantites: (s: Soin, quantites: number[], caption: string) => string;
  P: Params;
  M: typeof import('./engine/index');
}
export interface PageDef {
  /** `<country>-<slug>`, e.g. `uk-dental-implants-cost`. */
  id: string; pays: Pays; slug: string;
  /** Position in the country's lists; the first six are in the menu. */
  order: number;
  groupe: 'teeth' | 'smile' | 'eyes' | 'paying';
  /** The bill the page's calculator starts from. */
  postes: Poste[];
  /** Official facts cited on the page (ids): they join the sources at the foot. */
  faits?: string[];
  related: string[];
  nav: string; card: string;
  /** 50 to 60 characters, key term first. */ title: string;
  /** 150 to 160 characters. */ description: string;
  h1: string;
  /** The answer, 1 to 3 lines, with the key figure. */ intro: (h: Helpers) => string;
  /** Quotable paragraph, at least 120 words (§21). */ resume: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
  body: (h: Helpers) => string;
}
export const definePage = (p: PageDef): PageDef => p;
