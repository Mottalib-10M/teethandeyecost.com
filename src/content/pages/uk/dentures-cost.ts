import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const full = (h: Helpers) => h.M.cabinets('denture_full_arch', 'UK');
const part = (h: Helpers) => h.M.cabinets('denture_partial', 'UK');
const vague = (h: Helpers) => full(h).filter((c) => c.lignes.some((l) => /one arch or both/.test(l.quoi))).length;
const pair = (h: Helpers) => full(h).flatMap((c) => { const p = part(h).find((x) => x.qui === c.qui); return p ? [{ c, p }] : []; });
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'UK')!; return h.M.plage(t.bas, t.haut, 'UK'); };
export default definePage({
  id: 'uk-dentures-cost', pays: 'UK', slug: 'dentures-cost', order: 12, groupe: 'teeth',
  nav: 'Dentures', card: 'Full set or partial, one jaw or both, private and NHS.',
  postes: [{ soin: 'denture_full_arch', q: 2 }, { soin: 'extraction_simple', q: 3 }],
  faits: ['uk-eng-band3', 'uk-eng-appliance-replacement', 'uk-wal-denture', 'uk-wal-cap', 'uk-sco-share', 'uk-sco-cap', 'uk-ni-share', 'uk-cma-from-dentures'],
  related: ['uk-all-on-4-cost', 'uk-dental-bridge-cost', 'uk-tooth-extraction-cost', 'uk-dental-implants-cost'],
  title: 'Dentures Cost UK 2026: Full Set and Partial Prices',
  description: 'Dentures cost in the UK in 2026: private prices for a full or partial denture, the total for both jaws, NHS charges in each nation and what quotes leave out.',
  h1: 'What dentures cost in the UK: full, partial, one jaw or both',
  intro: (h) => `A private full denture usually costs ${h.r('denture_full_arch')} for one jaw and a partial denture ${h.r('denture_partial')}. An NHS denture in England is ${h.o('uk-eng-band3')}, for one jaw or two.`,
  resume: (h) => `Dentures are priced by the jaw, which is why two people with “a set” can be quoted very different sums. At private dentists in the United Kingdom a full denture for one jaw usually costs ${h.r('denture_full_arch')}, and both jaws ${h.r('denture_full_arch', 2)}. A partial denture, for when some teeth remain, usually costs ${h.r('denture_partial')}. The full-denture figure rests on ${h.n('denture_full_arch')}, and ${vague(h)} of those pages do not say whether the price is for one jaw or two. The NHS is far cheaper if you can find a place: ${h.o('uk-eng-band3')} in England for the whole course of treatment, and ${h.o('uk-wal-denture')} plus laboratory fees in Wales for an upper and lower set. Extractions, a temporary denture and later adjustments can be separate private lines. Ask for them before you compare two totals, because the lower price may simply contain less.`,
  faqs: (h) => [
    { q: 'How much is a full set of dentures, top and bottom?', a: `Privately, usually ${h.r('denture_full_arch', 2)} for both jaws if each is charged at the single-jaw price. One Belfast clinic publishes a price for the pair, ${h.eur(Number(full(h).find((c) => c.qui.startsWith('Morrison'))!.lignes[0].quoi.match(/(\d+) for both/)![1]))}. Because several pages do not say if their figure is for one jaw or two, ask this first when you ring.` },
    { q: 'Are NHS dentures free for pensioners?', a: `Do not assume so from your age alone. In Wales people aged 60 or over get a free examination, but the treatment that follows is charged unless they are exempt for another reason. In Scotland the examination is free for everyone. Ask the practice to check which exemption fits your income or benefits before the denture is ordered.` },
    { q: 'What do I pay if I lose my NHS denture?', a: `In England there is a separate charge for replacing an NHS appliance, ${h.o('uk-eng-appliance-replacement')} for one. That is well below the full Band 3 charge, so ask for it by name. For a private denture the clinic’s own terms apply: ask whether they keep the mould, and what a copy would cost.` },
    { q: 'Is a partial denture cheaper than a bridge?', a: `Yes at private prices. The middle price is ${h.m('denture_partial')} for a partial denture and ${h.m('bridge_unit', 3)} for a three-unit bridge. The denture comes out and the bridge stays in. If several teeth are missing in different places, the gap grows, as one denture may fill them all while each space would need its own bridge.` },
    { q: 'How long will I be without teeth?', a: `Ask before any tooth is taken out. Some plans include a denture fitted straight after the extractions, then a final one when the gums have settled. Others leave a wait in between. If the plan has two dentures, check that both are in the price. If it has one, ask who pays for relining it once your gums have changed shape.` },
  ],
  body: (h) => `<h2>Full or partial: two price lists</h2>
${h.tSoins(['denture_full_arch', 'denture_partial'], 'Private denture prices in the UK')}
<p>A full denture replaces every tooth in one jaw. A partial one fills gaps between teeth you still have. You might expect the partial to cost a fraction of the full. It does not: at middle prices it costs ${h.num((100 * h.M.resume('denture_partial', 'UK')!.milieu) / h.M.resume('denture_full_arch', 'UK')!.milieu)}% as much. You pay for the visits, the mould and the laboratory, and those exist in both cases.</p>
<p>Here are the clinics that publish the two.</p>
<details><summary>Show the ${h.num(pair(h).length)} clinics with both prices</summary>
${h.table(['Clinic', 'Partial', 'Full'], pair(h).map(({ c, p }) => [`${c.qui}, ${c.ville}`, h.eur(p.prix), h.eur(c.prix)]), 'Partial and full denture at the same clinic, starting prices included', ['l', 'r', 'r'])}
</details>
<p>At some clinics the two prices are the same or nearly so. There, one last weak tooth changes nothing on the bill, and the question of keeping it should be settled on comfort and hold. Your dentist can tell you whether that tooth helps the denture stay in place.</p>
<h2>The question to ask first: one jaw or both?</h2>
<p>A price list that says “full acrylic denture” may mean the upper set, the lower set, or the pair. ${vague(h)} clinics in our list leave it open. We treated each price as one jaw, so the top of the range may hold a few prices that are for two.</p>
${h.tQuantites('denture_full_arch', [1, 2], 'Usual private bill, one jaw and both')}
<p>If your quote is around the two-jaw line, find the words “upper and lower” on it. If they are missing, have them added. A misunderstanding here doubles the bill. Ask also whether both jaws made together cost less than twice one, since the fittings can share the same visits.</p>
<h2>NHS dentures in England, Wales, Scotland and Northern Ireland</h2>
<p>In England a denture falls in Band 3. You pay ${h.o('uk-eng-band3')} once for the course of treatment, extractions and fillings included (${h.src('uk-eng-band3', 'NHS dental charges')}). Take someone who needs three teeth out and a set for both jaws: privately that usually costs ${bill(h, ['denture_full_arch', 2], ['extraction_simple', 3])}. This is one of the treatments where an NHS place saves most.</p>
<p>Wales has a denture package at ${h.o('uk-wal-denture')} for upper and lower. Laboratory fees are added, so ask for the total, which cannot pass ${h.o('uk-wal-cap')} for a course (${h.src('uk-wal-denture', 'Welsh Government')}). In Scotland the patient pays ${h.v('uk-sco-share')}% of the cost up to ${h.o('uk-sco-cap')} (${h.src('uk-sco-cap', 'Scottish Government')}). Northern Ireland also charges ${h.v('uk-ni-share')}% to people who are not exempt.</p>
<p>An NHS dentist may also offer you a private denture. If so, ask what is better about it, in words you could repeat to a friend: the look of the teeth, the material, the number of fittings. Then decide if that is worth the difference to you.</p>
<h2>What can be missing from a private quote</h2>
<h3>The laboratory</h3>
<p>One Cardiff practice writes that its laboratory fee is included. If your quote is silent, ask. If that fee turns out to be missing, get its amount before you agree to anything.</p>
<h3>Teeth to remove first</h3>
<p>A simple extraction usually costs ${h.r('extraction_simple')} per tooth. Three of them add ${h.r('extraction_simple', 3)} to your plan. ${h.a('uk-tooth-extraction-cost', 'Extraction prices')} also cover the surgical kind, which costs more.</p>
<h3>Adjustments</h3>
<p>A new denture can rub. Ask how many adjustment visits are in the price and for how many months. Ask too what a reline costs, and what a repair costs if you drop it. These small sums are easy to overlook, but you may pay them for as long as you wear the denture.</p>
<h2>Number of teeth and material on a partial</h2>
<p>Most of the partial prices in our list are marked acrylic, the plastic kind. If your dentist suggests a metal frame or a flexible base, our range does not apply, and you should ask for the acrylic price too so that you have something to compare.</p>
<p>Some clinics give a partial price for one to three teeth, which implies that a larger one costs more. Count the teeth on your plan before you compare. For a single missing tooth, look at the other ways to fill it: ${h.a('uk-dental-bridge-cost', 'a bridge')} or ${h.a('uk-dental-implants-cost', 'an implant')}. Both cost more, and both stay in your mouth.</p>
<h2>When a fixed set is offered instead</h2>
<p>Some clinics will show you fixed teeth on four implants. The middle price is ${h.m('implant_all_on_4')} per jaw, against ${h.m('denture_full_arch')} for a denture. If a denture slips and you have had it adjusted more than once, the idea deserves a look. If you have not yet worn one, ask what it would cost to start with the denture and move to ${h.a('uk-all-on-4-cost', 'implants')} later. Starting with the cheaper option keeps your money in the bank while you find out.</p>
<h2>Check the price before the mould is taken</h2>
<p>The competition authority found that ${h.v('uk-cma-from-dentures')}% of denture prices on practice websites were starting prices (${h.src('uk-cma-from-dentures', 'CMA interim report')}). The final figure depends on choices made early, such as the type of teeth. Settle them, get the total in writing, and only then let the laboratory begin. Once a denture has been made to your mouth, nobody else can use it, so ask what you owe if you are not satisfied at the first fitting.</p>
<h3>Every denture price we read</h3>
<details><summary>Show the ${h.num(full(h).length)} clinics</summary>
${h.tCliniques('denture_full_arch', 'Full denture, counted as one jaw')}
</details>
<details><summary>Show the ${h.num(part(h).length)} partial denture prices</summary>
${h.tCliniques('denture_partial', 'Partial denture at each clinic')}
</details>`,
});
