/**
 * Treatment bill: several treatments × quantities → the usual bill in one country, then a quote set against it and the
 * share an insurer pays. Every range comes from lib/engine (`total`). First render = the page's own bill; the shared
 * link is applied after mount (§17.5). Nothing typed leaves the browser.
 */
import { useEffect, useState } from 'react';
import SelectField from '../ui/SelectField';
import NumberField from '../ui/NumberField';
import { Shell, Head, Rows, Note, EtapeSuivante } from '../calc/kit';
import { REPLI, Chevron } from '../calc/MiniSim';
import { PAYS, SOINS, affiche, base, cabinets, cliniques, juger, plage, prix, resume, soinsDe, total, type Pays, type Poste, type Soin } from '../../lib/engine';
import { P } from '../../lib/engine/params';
import { readParams, updateURL } from '../../lib/url-state';
import type { Ton } from '../../lib/mini-types';

interface Props { id: string; pays?: Pays; postes: Poste[]; methodHref?: string }
const T = P.soins as Record<Soin, { label: string; nom: string; unite: string; pluriel: string; max: number }>;
const S = P.sources as Record<string, { url: string; published: string | null; retrieved: string }>;
/** Label inside a sentence: first letter down, acronyms kept (LASIK, SMILE, OCT). */
const petit = (s: string) => (/^([A-Z]{2}|Invisalign|All-on)/.test(s) ? s : s.charAt(0).toLowerCase() + s.slice(1));
const MAX_LIGNES = 6;
const jour = (iso: string) => new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Help under a choice that a patient cannot make from its name alone. */
const AIDE: Partial<Record<Soin, string>> = {
  root_canal_front: 'Incisors and canines, the teeth you see when you smile.',
  root_canal_premolar: 'The two teeth behind the canine. Not sure which one? Your quote or your dentist can say.',
  root_canal_molar: 'The big chewing teeth at the very back. Not sure? A premolar, just in front, usually costs less.',
  extraction_simple: 'The tooth comes out in one piece. Not sure? Ask your dentist which word is on the plan.',
  extraction_surgical: 'The tooth is broken or stuck, so the dentist cuts the gum or the tooth. Not sure? Ask which word is on the plan.',
};
/** What a quote often leaves out, for the treatments listed and not already among them. */
const absents = (ps: Poste[]) => {
  const a = (...s: Soin[]) => ps.some((p) => s.includes(p.soin)), x: string[] = [];
  if (a('implant_single', 'implant_all_on_4')) x.push('the 3D scan', 'a bone graft if you need one');
  if (a('invisalign_full', 'invisalign_lite', 'braces_metal', 'braces_ceramic')) x.push('the retainers you wear afterwards');
  if (a('root_canal_front', 'root_canal_premolar', 'root_canal_molar') && !a('crown')) x.push('the crown or filling that goes on top');
  if (a('laser_lasik', 'laser_surface', 'laser_smile', 'icl', 'lens_replacement')) x.push('the check before surgery');
  if (!x.length && a('filling_white', 'crown', 'extraction_simple', 'extraction_surgical', 'wisdom_tooth') && !a('xray_small')) x.push('X-rays');
  return [...x, 'follow-up visits'].join(', ').replace(/, ([^,]*)$/, ' and $1');
};

const SUITE = {
  aucun: () => 'Ask your clinic for a written quote that lists every item, then type its total here.',
  bas: (x: string) => `It can be a good price, or a quote with something left out. Ask in writing if it covers ${x}.`,
  courant: (x: string) => `Ask in writing if the price covers ${x}, and what happens if the plan changes halfway.`,
  haut: (x: string) => `Ask for the price of each item, and if it covers ${x}. Then get a second written quote.`,
} as const;

export default function BillTool({ id, pays: fixe, postes: depart, methodHref }: Props) {
  const [pays, setPays] = useState<Pays>(fixe ?? 'UK');
  const [postes, setPostes] = useState<Poste[]>(depart);
  const [devis, setDevis] = useState(0);
  const [part, setPart] = useState(0);
  const [plafond, setPlafond] = useState(0);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [copie, setCopie] = useState(false);
  const [ouvert, setOuvert] = useState(false);
  const marque = (k: string) => { setCopie(false); setTouched((t) => (t[k] ? t : { ...t, [k]: true })); };

  useEffect(() => {
    const u = readParams(window.location.search), n = (k: string, max: number) => Math.min(max, Math.max(0, Number(u.get(k)) || 0));
    const p = u.get('country'); let c = fixe ?? 'UK';
    if (!fixe) {
      if (p && (PAYS as string[]).includes(p)) c = p as Pays;
      else { const nav = ({ GB: 'UK', AU: 'AU', CA: 'CA', IE: 'IE', NZ: 'NZ' } as Record<string, Pays>)[(navigator.language.split('-')[1] ?? '').toUpperCase()]; if (nav) c = nav; }
      setPays(c);
    }
    const b = (u.get('bill') ?? '').split(',').map((x) => x.split(':')).filter(([s]) => (SOINS as string[]).includes(s))
      .slice(0, MAX_LIGNES).map(([s, q]) => ({ soin: s as Soin, q: Math.min(T[s as Soin].max, Math.max(1, Math.round(Number(q)) || 1)) }));
    if (b.length) { setPostes(b); marque('bill'); }
    if (n('quote', 1e6)) { setDevis(n('quote', 1e6)); marque('quote'); }
    setPart(n('share', 100)); setPlafond(n('limit', 1e6));
  }, []);
  useEffect(() => { updateURL({ country: fixe ? undefined : pays, bill: postes.map((p) => `${p.soin}:${p.q}`).join(','), quote: devis || undefined, share: part || undefined, limit: plafond || undefined }); }, [pays, postes, devis, part, plafond]);

  const dispo = soinsDe(pays), signe = P.pays[pays].signe;
  const changer = (i: number, x: Partial<Poste>) => { marque('bill'); setPostes((l) => l.map((p, j) => (j === i ? { ...p, ...x } : p))); };
  const t = total(postes, pays);
  const sans = postes.filter((p) => !resume(p.soin, pays));
  const v = t && devis > 0 ? juger(devis, t) : null;
  const ton: Ton | undefined = v === 'courant' ? 'favorable' : v === 'haut' ? 'attention' : undefined;
  // The insurer pays a share of the bill, never more than what is left of its yearly limit (no limit typed = none).
  const facture = devis > 0 ? devis : t?.milieu ?? 0;
  const rembourse = Math.min(facture * part / 100, plafond || Infinity);

  const form = (
    <>
      {!fixe && <SelectField id={`${id}-pays`} label="Where will you be treated?" value={pays} onChange={(x) => { marque('pays'); setPays(x as Pays); }} options={PAYS.map((p) => ({ value: p, label: P.pays[p].nom }))} />}
      <fieldset className="space-y-3">
        <legend className="text-base font-semibold text-navy-900">{`Your treatment${fixe ? ` in ${P.pays[pays].dans}` : ''}`}</legend>
        {postes.map((p, i) => {
          const choix = dispo.includes(p.soin) ? dispo : [p.soin, ...dispo];
          return (
            <div key={i} className="grid grid-cols-[minmax(0,1fr)_6rem] items-start gap-x-3 border-t border-navy-200 pt-3">
              <SelectField id={`${id}-soin-${i}`} label={postes.length > 1 ? `Treatment ${i + 1}` : 'Treatment'} value={p.soin} onChange={(x) => changer(i, { soin: x as Soin, q: Math.min(p.q, T[x as Soin].max) })} options={choix.map((s) => ({ value: s, label: T[s].label }))} aideId={AIDE[p.soin] && `${id}-aide-${i}`} />
              {T[p.soin].max > 1 && <NumberField id={`${id}-q-${i}`} label={`How many ${T[p.soin].pluriel}?`} value={p.q} min={1} max={T[p.soin].max} onChange={(q) => changer(i, { q: Math.round(q) })} lang="en" />}
              {AIDE[p.soin] && <p id={`${id}-aide-${i}`} className="col-span-2 mt-1 text-sm text-navy-700">{AIDE[p.soin]}</p>}
              {postes.length > 1 && <button type="button" onClick={() => { marque('bill'); setPostes((l) => l.filter((_, j) => j !== i)); }} className="col-span-2 w-fit text-sm text-accent-700 underline">{`Remove ${petit(T[p.soin].label)}`}</button>}
            </div>
          );
        })}
        {postes.length < MAX_LIGNES && <button type="button" onClick={() => { marque('bill'); const s = dispo.find((x) => !postes.some((p) => p.soin === x)) ?? dispo[0]; setPostes((l) => [...l, { soin: s, q: 1 }]); }} className="min-h-11 rounded-lg border-2 border-accent-500 px-4 py-2 text-sm font-semibold text-accent-700 hover:bg-accent-50">+ Add another treatment</button>}
      </fieldset>
      <NumberField id={`${id}-devis`} label="The quote you were given (optional)" value={devis} onChange={(x) => { marque('quote'); setDevis(x); }} unit={signe} max={1_000_000} help="Total for the treatments listed here. It stays on this page: no name, no e-mail." lang="en" />
      <details className="group" open={part > 0 || undefined}>
        <summary className={REPLI}>Add what your insurance pays<Chevron /></summary>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <NumberField id={`${id}-part`} label="Share it pays back" value={part} onChange={(x) => { marque('part'); setPart(x); }} unit="%" max={100} help="Look for “benefit” or “rebate” in your policy." lang="en" />
          <NumberField id={`${id}-plafond`} label="Most it will still pay this year" value={plafond} onChange={(x) => { marque('part'); setPlafond(x); }} unit={signe} max={1_000_000} help="Leave empty if there is no limit." lang="en" />
        </div>
      </details>
    </>
  );

  const extremes = t ? plage(t.postes.reduce((s, p) => s + p.r.bas * p.q, 0), t.postes.reduce((s, p) => s + p.r.haut * p.q, 0), pays) : '';
  const result = t ? (
    <>
      <div data-verdict={v ?? undefined}>
        <Head label={`Usual bill in ${P.pays[pays].dans}`} value={plage(t.bas, t.haut, pays)} ton={ton}
          rappel={v ? `${plage(t.bas, t.haut, pays)}. Your ${prix(devis, pays)} is ${v === 'courant' ? 'inside' : v === 'bas' ? 'below' : 'above'}.` : undefined}
          reponse={v ? `${prix(devis, pays)} is ${v === 'courant' ? 'in the usual range' : v === 'bas' ? 'below the usual range' : 'above the usual range'}` : undefined}
          sub={`The middle price is ${prix(t.milieu, pays)}.${v && devis !== Math.round(t.milieu) ? ` Your quote is ${prix(Math.abs(devis - Math.round(t.milieu)), pays)} ${devis > t.milieu ? 'more' : 'less'}${v === 'haut' ? `, and ${prix(devis - Math.round(t.haut), pays)} above the top of the usual range` : v === 'courant' && devis > t.bas + 0.75 * (t.haut - t.bas) ? ', near the top of the usual range' : ''}.` : ''}`} />
      </div>
      <Rows rows={[
        ...(t.postes.length > 1 || t.postes[0].q > 1 ? t.postes.map((p) => [`${T[p.soin].label} × ${p.q}`, plage(p.bas, p.haut, pays)] as [string, string]) : []),
        ...(extremes !== plage(t.bas, t.haut, pays) ? [['From the lowest clinic to the highest', extremes] as [string, string]] : []),
        ...(part > 0 ? [[`Your insurer pays, on ${prix(facture, pays)}`, prix(rembourse, pays)] as [string, string], ['You pay', prix(facture - rembourse, pays), true] as [string, string, boolean]] : []),
      ]} />
      <Note>{`Prices from ${t.postes.map((p) => `${cliniques(p.r.n)} for ${petit(T[p.soin].label)}`).join('; ')}.`}{t.postes.some((p) => p.r.des) ? ' Some write “from”, which is their lowest price: you may pay more.' : ''}</Note>
      {postes.some((p) => p.soin === 'checkup_new') && postes.some((p) => p.soin === 'hygienist') && <Note>Some clinics include a clean in the new patient visit. Ask before you count both.</Note>}
      {(pays === 'AU' || pays === 'NZ') && postes.some((p) => p.soin === 'contacts_monthly') && <Note>The contact lens prices here are for daily disposable lenses, both eyes, 30 days.</Note>}
      {sans.length > 0 && <Note>{`Not counted: ${sans.map((p) => petit(T[p.soin].label)).join(', ')}. We found no published price in ${P.pays[pays].dans}.`}</Note>}
      <EtapeSuivante texte={SUITE[v ?? 'aucun'](absents(postes))} />
      <p className="mt-3 text-sm"><button type="button" className="text-accent-700 underline" onClick={() => { const q = new URLSearchParams({ ...(fixe ? {} : { country: pays }), bill: postes.map((p) => `${p.soin}:${p.q}`).join(','), ...(devis ? { quote: String(devis) } : {}) }); navigator.clipboard?.writeText(`${window.location.origin}${window.location.pathname}?${q}`).then(() => setCopie(true), () => setCopie(false)); }}>{copie ? 'Link copied' : 'Copy this result as a link'}</button></p>
      <details data-details className="group mt-3 border-t border-navy-200 pt-3 text-sm">
        <summary className={REPLI}>How sure is this?<Chevron /></summary>
        <Rows rows={t.postes.map((p) => [`${T[p.soin].label}, lowest to highest clinic`, plage(p.r.bas, p.r.haut, pays)] as [string, string])} />
        <Note>{t.postes.map((p) => `${T[p.soin].label}: ${base(p.r)}`).join('. ')}.</Note>
        <Note>{'“Usual” is the middle half of the clinics when there are five or more, and all of them when there are fewer. '}{methodHref && <a href={methodHref} className="underline">How we work it out</a>}</Note>
      </details>
    </>
  ) : <Head label={P.pays[pays].nom} value="No published price found" sub="No clinic we could read publishes this price. Pick another treatment; we do not guess." />;

  const listes = t ? t.postes.filter((p, i, a) => a.findIndex((x) => x.soin === p.soin) === i) : [];
  const after = listes.length > 0 && (
    <details className="group mt-5 border-t border-navy-200 pt-4" data-lignes onToggle={(e) => setOuvert((e.target as HTMLDetailsElement).open)}>
      <summary className={REPLI}>See each clinic’s price and where we read it<Chevron /></summary>
      {ouvert && <p className="mt-3 text-sm text-navy-700">Your town is not here? We list only clinics whose own website shows a price we could read.</p>}
      {ouvert && listes.map((p) => (
        <div key={p.soin} className="mt-4">
          <p className="font-semibold text-navy-900">{T[p.soin].label}</p>
          <ul className="mt-2 grid gap-2 md:grid-cols-2">{cabinets(p.soin, pays).flatMap((c) => c.lignes).map((l, i) => (
            <li key={i} className="rounded-lg border border-navy-200 bg-white p-3 text-sm">
              <p className="flex items-baseline justify-between gap-3"><span className="font-semibold text-navy-900">{l.qui}</span><span className="tabular-nums shrink-0 font-semibold text-navy-900">{affiche(l.min, l.max, l.des, pays)}</span></p>
              <p className="text-navy-700">{[l.ville, l.zone].filter(Boolean).join(', ')}{l.quoi ? ` · ${l.quoi}` : ''}</p>
              <p className="mt-1 text-xs text-navy-700"><a href={S[l.src].url} target="_blank" rel="nofollow noopener noreferrer" className="underline">Price page</a> · {S[l.src].published ? `dated ${S[l.src].published}, ` : ''}read on {jour(S[l.src].retrieved)}</p>
            </li>))}</ul>
        </div>))}
    </details>
  );
  const suppose = `Example: ${depart.map((p) => `${p.q} × ${petit(T[p.soin].label)}`).join(', ')}, ${P.pays[pays].nom}`;
  return <Shell id={id} lang="en" form={form} result={result} after={after} exemple={{ touched, suppose, champs: [{ options: dispo }, {}] }} />;
}
