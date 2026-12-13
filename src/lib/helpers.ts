/** Writing tools (`Helpers`) handed to each page, tied to the page's country. */
import { route, ROUTES } from '../i18n/routes';
import { P } from './engine/params';
import * as M from './engine/index';
import type { Pays, Soin } from './engine/index';
import type { Helpers } from './guide-types';
import { formatNumber, displayDate } from './format';
interface Fait { value: number | string; url: string; source_title: string }
const F = P.officiel as unknown as Record<string, Fait>;
const T = P.soins as Record<Soin, { label: string; groupe: string }>;
export const fait = (id: string): Fait => { const f = F[id]; if (!f) throw new Error(`unknown official fact ${id}`); return f; };
const besoin = (s: Soin, p: Pays) => { const r = M.resume(s, p); if (!r) throw new Error(`no published price for ${s} in ${p}`); return r; };

/** `lus` collects every treatment a page quotes, so that its foot lists all the fee pages behind it. */
export function helpers(pays: Pays, lus = new Set<Soin>()): Helpers {
  const need = (s: Soin, p: Pays) => { lus.add(s); return besoin(s, p); };
  const table: Helpers['table'] = (headers, rows, caption, align = []) => {
    const al = (i: number) => (align[i] === 'r' ? 'text-right' : 'text-left');
    return `<div class="not-prose my-6 overflow-x-auto"><table class="w-full text-sm">${caption ? `<caption class="mb-2 text-left text-sm text-navy-800">${caption}</caption>` : ''}<thead><tr>${headers.map((h, i) => `<th scope="col" class="border-b-2 border-accent-500 px-3 py-2 font-semibold text-navy-900 ${al(i)}">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, i) => `<td class="tabular-nums border-b border-navy-200 px-3 py-2 text-navy-900 ${al(i)}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  };
  return {
    P, M, table,
    a: (id, text) => { if (!ROUTES.some((r) => r.id === id)) throw new Error(`unknown page ${id}`); return `<a href="${route(id, 'en')}">${text}</a>`; },
    num: (n, d = 0) => formatNumber(n, d, 'en'),
    date: (iso) => displayDate(iso, 'en-GB'),
    src: (id, text) => `<a href="${fait(id).url}" target="_blank" rel="noopener noreferrer">${text}</a>`,
    v: (id) => { const n = Number(fait(id).value); if (!Number.isFinite(n)) throw new Error(`official fact ${id} is not a number`); return n; },
    o: (id) => { const n = Number(fait(id).value); if (!Number.isFinite(n)) throw new Error(`official fact ${id} is not a number`); return `${P.pays[pays].signe}${n.toLocaleString('en-GB', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 })}`; },
    r: (s, q = 1) => { const r = need(s, pays); return M.plage(r.q1 * q, r.q3 * q, pays); },
    m: (s, q = 1) => M.prix(need(s, pays).milieu * q, pays),
    bh: (s) => { const r = need(s, pays); return M.plage(r.bas, r.haut, pays); },
    n: (s) => M.base(need(s, pays)),
    eur: (n) => M.prix(n, pays),
    tSoins: (soins, caption) => table(['Treatment', 'Usual price', 'Middle price', 'Lowest to highest', 'Clinics read'], soins.flatMap((s) => { lus.add(s); const r = M.resume(s, pays); return r ? [[T[s].label, M.plage(r.q1, r.q3, pays), M.prix(r.milieu, pays), M.plage(r.bas, r.haut, pays), String(r.n)]] : []; }), caption, ['l', 'r', 'r', 'r', 'r']),
    tCliniques: (s, caption, max = 99) => lus.add(s) && table([T[s].groupe === 'eyes' ? 'Clinic or optician' : 'Clinic', 'Town', 'Published price'], M.cabinets(s, pays).map((c) => ({ ...c, lo: Math.min(...c.lignes.map((l) => l.min)), hi: Math.max(...c.lignes.map((l) => l.max)) })).sort((a, b) => a.lo - b.lo || a.hi - b.hi).slice(0, max).map((c) => [c.lignes.every((l) => l.quoi.startsWith('Members price')) ? `${c.qui} (members)` : c.qui, c.ville, M.affiche(c.lo, c.hi, c.des, pays)]), caption, ['l', 'l', 'r']),
    tQuantites: (s, qs, caption) => { const r = need(s, pays), x = (P.soins as Record<Soin, { unite: string; pluriel: string }>)[s]; return table(['How many', 'Usual bill', 'Middle'], qs.map((q) => [`${q} ${q > 1 ? x.pluriel : x.unite}`, M.plage(r.q1 * q, r.q3 * q, pays), M.prix(r.milieu * q, pays)]), caption, ['l', 'r', 'r']); },
  };
}
