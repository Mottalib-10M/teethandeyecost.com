/**
 * Published dental and eye prices: one calculation behind every range on the site (MASTERFACTORY §17.9 point 4).
 *  - one voice per clinic: several lines of one provider in one town become a single price (the middle of its lowest and
 *    highest line), so a chain with a long menu does not weigh more than a small practice;
 *  - a chain that prints the same price in several towns also counts once (50 branches with one national eye test fee are one
 *    price, not 50);
 *  - usual range = the middle half of those clinic prices (25th to 75th percentile) from 5 clinics up, the whole spread below;
 *  - middle price = their median; lowest and highest = the amounts printed, not the middle of a clinic's own spread;
 *  - « from » prices count at the amount shown, and every result says how many there are: the real bill can be higher.
 */
import { P } from './params';

export type Pays = keyof typeof P.pays;
export type Soin = keyof typeof P.soins;
export interface Ligne { pays: Pays; soin: Soin; qui: string; ville: string; zone: string; min: number; max: number; des: boolean; quoi: string; src: string }
export interface Cabinet { qui: string; ville: string; villes: number; zone: string; prix: number; des: boolean; lignes: Ligne[] }
export interface Resume { pays: Pays; soin: Soin; n: number; des: number; bas: number; haut: number; q1: number; milieu: number; q3: number; moinsCher: Cabinet }

export const PAYS = Object.keys(P.pays) as Pays[];
export const SOINS = Object.keys(P.soins) as Soin[];
export const LIGNES = P.prix as unknown as Ligne[];
/** Below this number of clinics the middle half means nothing: the whole spread is shown instead. */
export const SEUIL_QUARTS = 5;

export function cabinets(soin: Soin, pays: Pays): Cabinet[] {
  const m = new Map<string, Ligne[]>();
  for (const l of LIGNES) if (l.soin === soin && l.pays === pays) { const k = `${l.qui}|${l.ville}`; m.set(k, [...(m.get(k) ?? []), l]); }
  const parPrix = new Map<string, Cabinet>();
  for (const ls of m.values()) {
    const min = Math.min(...ls.map((l) => l.min)), max = Math.max(...ls.map((l) => l.max)), k = `${ls[0].qui}|${min}|${max}`, deja = parPrix.get(k);
    if (deja) { deja.villes++; deja.ville = `${deja.villes} towns`; deja.zone = ''; deja.des ||= ls.some((l) => l.des); deja.lignes.push(...ls); continue; }
    parPrix.set(k, { qui: ls[0].qui, ville: ls[0].ville, villes: 1, zone: ls[0].zone, prix: (min + max) / 2, des: ls.some((l) => l.des), lignes: [...ls] });
  }
  return [...parPrix.values()].sort((a, b) => a.prix - b.prix || a.qui.localeCompare(b.qui));
}

/** Percentile by linear interpolation on a sorted list. */
export function centile(tri: number[], p: number): number {
  const i = (tri.length - 1) * p, b = Math.floor(i);
  return tri[b] + ((tri[b + 1] ?? tri[b]) - tri[b]) * (i - b);
}

const DEJA = new Map<string, Resume | null>();
export function resume(soin: Soin, pays: Pays): Resume | null {
  const k = `${soin}|${pays}`;
  if (DEJA.has(k)) return DEJA.get(k)!;
  const c = cabinets(soin, pays), x = c.map((y) => y.prix), peu = c.length < SEUIL_QUARTS;
  const bas = Math.min(...c.flatMap((y) => y.lignes.map((l) => l.min))), haut = Math.max(...c.flatMap((y) => y.lignes.map((l) => l.max)));
  const r = c.length ? { pays, soin, n: c.length, des: c.filter((y) => y.des).length, bas, haut, q1: peu ? bas : centile(x, 0.25), milieu: centile(x, 0.5), q3: peu ? haut : centile(x, 0.75), moinsCher: c[0] } : null;
  DEJA.set(k, r);
  return r;
}
/** Treatments with at least one published price in a country, in the order of the list. */
export const soinsDe = (pays: Pays): Soin[] => SOINS.filter((s) => resume(s, pays));

export interface Poste { soin: Soin; q: number }
export interface Total { bas: number; milieu: number; haut: number; postes: Array<Poste & { r: Resume; bas: number; milieu: number; haut: number }>; clinicsMin: number }
/** A bill: each treatment × quantity, added up. Treatments without a published price are left out, never guessed. */
export function total(postes: Poste[], pays: Pays): Total | null {
  const ls = postes.flatMap((p) => { const r = resume(p.soin, pays); return r && p.q > 0 ? [{ ...p, r, bas: r.q1 * p.q, milieu: r.milieu * p.q, haut: r.q3 * p.q }] : []; });
  if (!ls.length) return null;
  const s = (k: 'bas' | 'milieu' | 'haut') => ls.reduce((t, l) => t + l[k], 0);
  return { bas: s('bas'), milieu: s('milieu'), haut: s('haut'), postes: ls, clinicsMin: Math.min(...ls.map((l) => l.r.n)) };
}

export type Verdict = 'bas' | 'courant' | 'haut';
/** Where a quote sits against the usual range of the same bill. */
export const juger = (devis: number, t: { bas: number; haut: number }): Verdict => (devis < t.bas ? 'bas' : devis > t.haut ? 'haut' : 'courant');

/** Whole units; the grouping is the same in the five countries. The sign is the one people there use. */
export const prix = (n: number, pays: Pays) => `${P.pays[pays].signe}${Math.round(n).toLocaleString('en-GB')}`;
export const plage = (a: number, b: number, pays: Pays) => (Math.round(a) === Math.round(b) ? prix(a, pays) : `${prix(a, pays)} to ${prix(b, pays)}`);
/** A price as the clinic prints it: « from £500 » for a floor, « £500 to £700 or more » when the floor is itself a range. */
export const affiche = (a: number, b: number, des: boolean, pays: Pays) => (!des ? plage(a, b, pays) : Math.round(a) === Math.round(b) ? `from ${prix(a, pays)}` : `${plage(a, b, pays)} or more`);
export const cliniques = (n: number) => `${n} clinic${n > 1 ? 's' : ''}`;
/** « 28 clinics, 19 of them showing a “from” price » */
export const base = (r: Resume) => `${cliniques(r.n)}${r.des ? r.des === r.n ? (r.n > 1 ? ', all showing a “from” price' : ', showing a “from” price') : `, ${r.des} of them showing a “from” price` : ''}`;
export const sourcesDe = (soins: Soin[], pays: Pays) => [...new Set(LIGNES.filter((l) => l.pays === pays && soins.includes(l.soin)).map((l) => l.src))];
