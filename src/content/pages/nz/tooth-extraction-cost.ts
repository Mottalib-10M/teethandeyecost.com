import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Cabinet } from '../../../lib/engine/index';
type S = Parameters<Helpers['r']>[0];
type Bill = Parameters<Helpers['M']['total']>[0];
const R = (h: Helpers, s: S) => h.M.resume(s, 'NZ')!;
const L = (h: Helpers, s: S, qui: string) => h.M.LIGNES.filter((l) => l.pays === 'NZ' && l.soin === s && l.qui.startsWith(qui))[0];
const de = (h: Helpers, s: S, qui: string) => { const l = L(h, s, qui); return h.M.affiche(l.min, l.max, l.des, 'NZ'); };
const dit = (h: Helpers, s: S, qui: string, re: RegExp) => { const m = L(h, s, qui).quoi.match(re); if (!m) throw new Error(`note not found: ${qui} ${re}`); return m[1]; };
const bill = (h: Helpers, x: Bill) => { const t = h.M.total(x, 'NZ')!; return h.M.plage(t.bas, t.haut, 'NZ'); };
/** Clinics that print both a simple and a surgical price. */
const deux = (h: Helpers) => h.M.cabinets('extraction_simple', 'NZ').flatMap((a) => { const b = h.M.cabinets('extraction_surgical', 'NZ').find((x) => x.qui === a.qui); return b ? [[a, b] as [Cabinet, Cabinet]] : []; });
const VISITE: Bill = [{ soin: 'checkup_new', q: 1 }, { soin: 'xray_small', q: 1 }, { soin: 'extraction_simple', q: 1 }];
export default definePage({
  id: 'nz-tooth-extraction-cost', pays: 'NZ', slug: 'tooth-extraction-cost', order: 2, groupe: 'teeth',
  nav: 'Extractions and wisdom teeth', card: 'Simple, surgical and wisdom tooth removal, and what the gap costs afterwards.',
  postes: VISITE,
  faits: ['nzda_ext_surg', 'winz_dental_max', 'winz_dental_scope', 'free_dental_u18'],
  related: ['nz-dental-costs-help', 'nz-tooth-filling-and-root-canal-cost', 'nz-dental-crown-cost', 'nz-home'],
  title: 'Tooth Extraction Cost NZ 2026: Simple, Surgical, Wisdom',
  description: 'Tooth extraction cost in NZ in 2026: simple, surgical and wisdom tooth prices from named clinics, what changes the fee, and how Work and Income can help you.',
  h1: 'Tooth extraction cost in NZ, wisdom teeth included',
  intro: (h) => `In NZ, a simple tooth extraction usually costs ${h.r('extraction_simple')} and a surgical one ${h.r('extraction_surgical')}. For a wisdom tooth, ${R(h, 'wisdom_tooth').n} clinics print a price, from ${h.bh('wisdom_tooth')}.`,
  resume: (h) => `Having a tooth taken out in New Zealand usually costs ${h.r('extraction_simple')} when it comes out whole, in New Zealand dollars. The middle price is ${h.m('extraction_simple')}, from ${h.n('extraction_simple')}. A surgical extraction, where the dentist has to cut the gum or divide the tooth, usually costs ${h.r('extraction_surgical')}. Wisdom teeth rarely have a line of their own: only ${R(h, 'wisdom_tooth').n} practices print one, and they run from ${h.bh('wisdom_tooth')} per tooth. Others put them under “simple” or under “surgical”, so the word on the price list matters as much as the number. People on a low income can ask Work and Income for help with an extraction, up to ${h.o('winz_dental_max')} in any 52 weeks, and this money is usually not paid back. Before you agree, ask which kind of extraction you are being quoted for, and what the bill becomes if the tooth breaks on the way out.`,
  faqs: (h) => [
    { q: 'How much does it cost to take out four wisdom teeth in New Zealand?', a: `At the ${R(h, 'wisdom_tooth').n} practices with a wisdom tooth price, four would come to ${h.M.plage(4 * R(h, 'wisdom_tooth').bas, 4 * R(h, 'wisdom_tooth').haut, 'NZ')} if each were charged in full. Those are fees at dental practices. Sedation, a large X-ray or a hospital operation would be extra, and we have no reliable price for them. Ask if all four need to go.` },
    { q: 'Is the injection included in the price of an extraction?', a: `Marina Dentists in Auckland says that anaesthesia is included. Most other pages say nothing, so check. The local injection that numbs the tooth and sedation that makes you drowsy are two separate things. If you want the second because you are nervous, ask for its price and who will watch over you, before the day.` },
    { q: 'What if a simple extraction turns into a surgical one?', a: `You may pay the higher price. At clinics that print both, the step up at the middle of their prices runs from ${h.eur(Math.min(...deux(h).map(([a, b]) => b.prix - a.prix)))} to ${h.eur(Math.max(...deux(h).map(([a, b]) => b.prix - a.prix)))}. Ask the dentist to tell you before they change method, and to write the highest possible figure on the quote. They can usually judge the risk from the X-ray.` },
    { q: 'Can my 17-year-old have a tooth removed for free?', a: `Basic dental care is free in New Zealand until a person turns 18 (${h.src('free_dental_u18', 'KidsHealth')}). Ask the practice whether it treats teenagers under the public scheme, and if this extraction counts as basic care. Teeth removed to make room for braces may be handled differently, so get a clear yes or no before the appointment.` },
    { q: 'Is it cheaper to pull a tooth than to fix it?', a: `On the day, nearly always, unless a filling would do. A molar root canal and a crown come to ${bill(h, [{ soin: 'root_canal_molar', q: 1 }, { soin: 'crown', q: 1 }])} in our price list. But a gap that you later fill with an implant costs more than both. Ask yourself first whether you would live with the space.` },
  ],
  body: (h) => `<h2>Tooth extraction cost at NZ dentists</h2>
${h.tCliniques('extraction_simple', 'One simple extraction, cheapest first')}
<p>${R(h, 'extraction_simple').des} of these ${R(h, 'extraction_simple').n} prices say “from”. An extraction is hard to price before the dentist has seen the root, so a starting price is normal here. What is not normal is learning the final price afterwards. Ask for both ends when you ring.</p>
<p>The lists do not all count the same way. Smart Dental Care in Dunedin puts wisdom teeth in this line. The Dentist NZ in Auckland starts at ${h.eur(L(h, 'extraction_simple', 'The Dentist').min)} and goes up to ${dit(h, 'extraction_simple', 'The Dentist', /Up to (\$[\d,]+)/)} for a surgical case. The Wellington Dental Practice shows a range for a simple extraction that reaches what others charge for surgery.</p>
<h2>Simple or surgical: what the change costs</h2>
${h.tSoins(['extraction_simple', 'extraction_surgical'], 'The two kinds of extraction in New Zealand, per tooth')}
<p>Simple means the tooth is loosened and lifted out in one piece. Surgical means the dentist must open the gum, remove a little bone or cut the tooth into parts. A tooth broken at the gum line, one with curved roots, or one that was root-filled years ago is more likely to end up in the second group.</p>
${h.table(['Clinic', 'Simple', 'Surgical', 'Step up'], deux(h).map(([a, b]) => [a.qui, h.eur(a.prix), h.eur(b.prix), h.eur(Math.round(b.prix) - Math.round(a.prix))]), 'Both prices at the same clinic. A printed range counts at its middle.', ['l', 'r', 'r', 'r'])}
<p>The last column is your risk if the tooth does not cooperate. At Chew Dental and Marina Dentists it is small. At Team Dental, Tam Dental Group and The Wellington Dental Practice it is about the price of a filling. So with a difficult tooth, the clinic with the lowest simple price is not always the one with the lowest bill.</p>
<p>The dentists’ association found a middle fee of ${h.o('nzda_ext_surg')} for a surgical extraction in its ${h.src('nzda_ext_surg', '2025 survey of members')}. The websites we read sit higher, at ${h.m('extraction_surgical')}. Our list is short, with ${R(h, 'extraction_surgical').n} clinics, and two of them quote wide ranges. If you are offered a price close to the survey figure, it is below most of our list.</p>
<h2>Wisdom tooth removal</h2>
${h.tCliniques('wisdom_tooth', 'Wisdom tooth removal, per tooth')}
<p>Three prices cannot make a national average. They do show the spread, and why it exists. Chew Dental uses one “from” price for every surgical extraction, wisdom teeth included. The Tam Dental figure is for surgery from the outset. A wisdom tooth that has come through straight may be a simple extraction at another practice, with a smaller bill.</p>
<p>Three facts about your tooth decide the fee. Is it through the gum or still under it? Is it upper or lower? How close are its roots to the nerve in the jaw? An X-ray answers all of them. If you are sent to a specialist, ask your dentist to send the picture with you, so that you do not pay for a second one.</p>
<h3>Before you say yes to all four</h3>
<p>Dentists sometimes propose to remove the four together, for one recovery instead of two. That can make sense. It also multiplies the bill, so ask about each tooth by itself: what is wrong with it today, and what would happen if you left it? A healthy one that gives no trouble deserves a better reason than “while we are there”.</p>
<h2>The full bill for one appointment</h2>
<p>You have toothache and no regular dentist. The calculator opens with that case: an exam, one X-ray and a simple extraction.</p>
${h.tSoins(['checkup_new', 'extraction_simple', 'hygienist'], 'What the first appointment can include')}
<p>The exam, one X-ray at ${h.m('xray_small')} and the extraction come to ${bill(h, VISITE)}. Several practices include X-rays in the first check-up, so that line can vanish. A clean is in the table because it may be suggested the same day. It can wait until the wound has healed, and you can say so.</p>
<p>Other items to ask about: stitches, a visit to check the wound, medicine from the pharmacy, and a higher rate for an evening or weekend appointment. Not one of the fee pages behind our table explains all of these.</p>
<h2>What happens to the gap</h2>
<p>For a wisdom tooth, nothing has to fill it. For other teeth, the extraction is only the first bill.</p>
${h.table(['What you do next', 'Extraction and replacement together', 'Clinics behind the replacement'], ([['Leave the space', null, 1], ['Partial denture', 'denture_partial', 1], ['Bridge of three units', 'bridge_unit', 3], ['Implant with its crown', 'implant_single', 1]] as Array<[string, S | null, number]>).map(([t, s, q]) => [t, bill(h, [{ soin: 'extraction_simple', q: 1 }, ...(s ? [{ soin: s, q }] : [])]), s ? String(R(h, s).n) : '–']), 'A simple extraction, then each way to deal with the gap', ['l', 'r', 'r'])}
<p>The last column is a warning: few New Zealand clinics publish these prices. Take the order of size from the table, and the amount from your own quote. If the tooth can still be saved, compare with the price of ${h.a('nz-tooth-filling-and-root-canal-cost', 'a filling or a root canal')} before you lose it for good. An extraction is the one treatment nobody can undo.</p>
<p>Ask when the replacement could start, and what you would wear in the meantime. If you cannot decide now, ask which choices would still be open in a year.</p>
<h2>Paying less for an extraction</h2>
<p><strong>Work and Income.</strong> Extractions are on its list of essential treatment, unless the tooth is removed for braces (${h.src('winz_dental_scope', 'information for dentists')}). The help goes up to ${h.o('winz_dental_max')} in 52 weeks, which at middle prices covers a simple extraction twice over. You can apply without being on a benefit. Income and savings limits are set out on ${h.a('nz-dental-costs-help', 'our page about help with dental costs')}.</p>
<p><strong>Ring around.</strong> The gap between the cheapest and the dearest simple extraction on our list is ${h.eur(Math.round(R(h, 'extraction_simple').haut) - Math.round(R(h, 'extraction_simple').bas))}. Three phone calls can be worth an hour of your time. Tell each practice which tooth it is and whether it is broken, and ask for the likely price and the worst one.</p>
<p><strong>Do it once.</strong> If two teeth have to go, ask for a price for both in the same visit. You are already numb, and the exam is already paid for.</p>
<p>Leave the phone calls aside if your face is swelling, if you have a fever, or if it hurts to swallow. Those signs need care today, at any price.</p>`,
});
