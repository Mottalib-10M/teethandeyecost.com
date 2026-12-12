import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const list = (h: Helpers) => h.M.cabinets('bridge_unit', 'UK');
const of = (h: Helpers, qui: string) => list(h).find((c) => c.qui === qui)!;
const note = (h: Helpers, qui: string, re: RegExp) => Number(of(h, qui).lignes.map((l) => l.quoi).join(' ').match(re)![1]);
const pontic = (h: Helpers) => note(h, 'Barnton Dental', /separately from (\d+)/);
const vague = (h: Helpers) => list(h).filter((c) => c.lignes.some((l) => /does not say per unit/.test(l.quoi))).length;
const mid = (h: Helpers, s: Soin, q = 1) => h.M.resume(s, 'UK')!.milieu * q;
export default definePage({
  id: 'uk-dental-bridge-cost', pays: 'UK', slug: 'dental-bridge-cost', order: 13, groupe: 'teeth',
  nav: 'Dental bridge', card: 'The price per unit, the real total, and the bridge against an implant.',
  postes: [{ soin: 'bridge_unit', q: 3 }, { soin: 'hygienist', q: 1 }],
  faits: ['uk-eng-band3', 'uk-wal-crown-bridge', 'uk-wal-cap', 'uk-sco-share', 'uk-ni-cap', 'uk-gdc-2.4.2'],
  related: ['uk-dental-implants-cost', 'uk-dental-crown-cost', 'uk-dentures-cost'],
  title: 'Dental Bridge Cost UK 2026: Price per Unit and Total',
  description: 'Dental bridge cost in the UK in 2026: the price per unit at each clinic, the total for two, three or four units, NHS charges, and the bridge or implant sum.',
  h1: 'Dental bridge cost in the UK: multiply the unit price',
  intro: (h) => `A three-unit bridge, which fills one gap, usually costs ${h.r('bridge_unit', 3)} privately in the UK. Clinics advertise the price of one unit, ${h.r('bridge_unit')}, so multiply before you compare.`,
  resume: (h) => `Clinics in the United Kingdom sell bridges by the unit, and one unit usually costs ${h.r('bridge_unit')}. A unit is one tooth of the bridge, counting the false tooth and the crowns that hold it on either side. To fill a single gap with a conventional bridge you normally pay for three, so the usual total is ${h.r('bridge_unit', 3)}, with a middle of ${h.m('bridge_unit', 3)}. These figures come from ${h.n('bridge_unit')}. On the NHS in England the whole bridge costs ${h.o('uk-eng-band3')}, however many units it has. In Wales a bridge of up to three units is ${h.o('uk-wal-crown-bridge')} plus laboratory fees. Compared with an implant and its crown, at ${h.m('implant_single')}, a private three-unit bridge is cheaper at middle prices. For two missing teeth side by side, four units usually cost ${h.r('bridge_unit', 4)}, so count the teeth on your plan first.`,
  faqs: (h) => [
    { q: 'What does “per unit” mean on a bridge quote?', a: `One unit is one tooth in the bridge, real or false. A bridge over one missing tooth, held by a crown on each neighbour, has three. At the middle price of ${h.m('bridge_unit')} a unit, that makes ${h.m('bridge_unit', 3)}. When a price looks too good, check this first: ${vague(h)} of the clinics in our list do not say if their figure is per unit or for the bridge.` },
    { q: 'How much does a bridge for two missing teeth cost?', a: `If the two gaps are side by side, the bridge usually has four units, two false teeth and one crown at each end. That costs ${h.r('bridge_unit', 4)}. Two implants would usually cost ${h.r('implant_single', 2)}. Ask your dentist if the supporting teeth are strong enough for a longer bridge, as that decides whether this option is open to you.` },
    { q: 'Is a bridge better value than an implant?', a: `It costs less at the start: ${h.eur(mid(h, 'implant_single') - mid(h, 'bridge_unit', 3))} less at middle prices for one gap. Value depends on how long each would last in your mouth, which no price list can tell. Ask your dentist to give you a realistic lifespan for both, then divide each price by the years. Ask also what a replacement would involve.` },
    { q: 'Can I get a dental bridge on the NHS?', a: `Bridges are in Band 3 in England, ${h.o('uk-eng-band3')} for the course of treatment. Wales has a package covering a bridge of up to three units, and Scotland and Northern Ireland charge ${h.v('uk-sco-share')}% of the cost to patients who are not exempt. An NHS dentist decides with you what your mouth needs, so being on the list does not mean a bridge will be offered.` },
    { q: 'What happens to the price if a supporting tooth needs treatment?', a: `It goes up, and by more than a detail. A root canal on a premolar usually costs ${h.r('root_canal_premolar')}. Ask your dentist to check both supporting teeth before you accept the bridge, and to write down what they found. Finding the problem after the bridge is fitted would be worse, since reaching the tooth could mean working through a new crown.` },
  ],
  body: (h) => `<h2>From the unit price to the real total</h2>
${h.tQuantites('bridge_unit', [1, 2, 3, 4, 5, 6], 'Usual private bill by number of units')}
<p>Read the advert, then go to the row that matches your plan. If one tooth is missing and both neighbours carry a crown, that is three units. Two units means the false tooth is held from one side only. If you were given a price with no number of units beside it, you cannot use it yet.</p>
<h3>Not every unit costs the same</h3>
<p>Most clinics in our list print one price per unit. One Edinburgh practice does not: it prints ${h.eur(of(h, 'Barnton Dental').prix)} for each supporting crown and from ${h.eur(pontic(h))} for the false tooth in the middle. Three units there start at ${h.eur(2 * of(h, 'Barnton Dental').prix + pontic(h))}, when three times the unit price would give ${h.eur(3 * of(h, 'Barnton Dental').prix)}. Ask whether the false tooth has its own price. On a long bridge the saving repeats with each one.</p>
<h3>Material</h3>
<p>Another Edinburgh clinic charges ${h.eur(of(h, 'Edinburgh Dental').prix)} a unit for porcelain on metal and ${h.eur(note(h, 'Edinburgh Dental', /zirconia (\d+)/))} for an all-ceramic one. On three units that is ${h.eur(3 * (note(h, 'Edinburgh Dental', /zirconia (\d+)/) - of(h, 'Edinburgh Dental').prix))} of difference for the same gap. At the back of the mouth, ask whether the dearer one brings anything apart from its looks.</p>
<h2>Bridge, implant, denture: the same gap, three bills</h2>
${h.table(['For one missing tooth', 'Usual price', 'Against the bridge, at middle prices'], [
    ['Three-unit bridge', h.r('bridge_unit', 3), '–'],
    ['Implant with its crown', h.r('implant_single'), `${h.eur(mid(h, 'implant_single') - mid(h, 'bridge_unit', 3))} more`],
    ['Partial denture', h.r('denture_partial'), `${h.eur(mid(h, 'bridge_unit', 3) - mid(h, 'denture_partial'))} less`],
  ], 'Private prices in the UK', ['l', 'r', 'r'])}
<p>The bridge sits in the middle on price. What you give in exchange is the state of the neighbours: a conventional bridge rests on crowns, and a crown goes over a tooth that has been cut to fit. If those teeth already have large fillings or old crowns, you lose little. If they have never been touched, say to your dentist that you would like to understand what will be removed.</p>
<p>The gap in price widens with the space to fill. For two missing teeth side by side, four units cost ${h.m('bridge_unit', 4)} at the middle price, against ${h.m('implant_single', 2)} for two implants. But a longer bridge asks more of the two teeth that carry it. For wider spaces ask for a plan with two implants and a bridge between them, and compare totals. See ${h.a('uk-dental-implants-cost', 'implant prices and their extras')} for what that quote must contain.</p>
<h2>What the NHS charges for a bridge</h2>
<p>In England there is no price per unit. A bridge is a Band 3 treatment at ${h.o('uk-eng-band3')}, and that single charge takes in the examination and any fillings in the same course (${h.src('uk-eng-band3', 'NHS')}). The private middle price for three units is about ${h.num(mid(h, 'bridge_unit', 3) / h.v('uk-eng-band3'), 1)} times that.</p>
<p>In Wales the package is ${h.o('uk-wal-crown-bridge')} for up to two crowns or a three-unit bridge (${h.src('uk-wal-crown-bridge', 'Welsh Government')}). The laboratory adds its fee, and the course is capped at ${h.o('uk-wal-cap')}. If your bridge has four units, ask how the package applies. In Scotland and Northern Ireland you pay a share, and the bill stops at ${h.o('uk-ni-cap')}.</p>
<p>If an NHS practice tells you a bridge is not suitable, ask what they advise in its place, and what that costs under the NHS. ${h.a('uk-dentures-cost', 'A partial denture')} is in the same band in England, so your charge would not change.</p>
<h2>Hidden lines on a bridge quote</h2>
<p><strong>Treatment under the crowns.</strong> The teeth that carry the bridge must be sound. A filling or a root canal there is charged on top.</p>
<p><strong>The temporary bridge.</strong> You may wear one while the laboratory works. Ask if it is in the price and who pays if it breaks.</p>
<p><strong>Removing an old bridge.</strong> If you are replacing one, ask for the removal fee. None of the prices in our table mentions it.</p>
<p><strong>Keeping it clean.</strong> A bridge is brushed differently under the false tooth. A hygienist visit usually costs ${h.r('hygienist')}. The calculator on this page starts with one, so that you see a first year and not only the fitting.</p>
<h2>Comparing two quotes without being fooled</h2>
<p>Rewrite both on one sheet. Put the number of units, the price per unit, the material, then each extra. Divide the total by the units. A clinic at ${h.eur(h.M.resume('bridge_unit', 'UK')!.q1)} per unit that adds a temporary bridge and a consultation can end up dearer than one at ${h.m('bridge_unit')} with both included.</p>
<p>The unit price should also look familiar. A single crown usually costs ${h.r('crown')}, and a bridge unit is close to that. If your quote has units far above the same clinic’s ${h.a('uk-dental-crown-cost', 'price for a crown')}, ask what explains it. UK dentists are expected to give clear price information on their websites (${h.src('uk-gdc-2.4.2', 'General Dental Council')}), so you can check the crown price yourself before you ask.</p>
<p>Finish with the years. What guarantee is given on the bridge, and does it cover the supporting teeth? If one of them fails, the whole bridge is lost, not a third of it. A clinic that has thought about this will have an answer ready.</p>
<h2>Unit prices, clinic by clinic</h2>
<details><summary>Show the ${h.num(list(h).length)} clinics</summary>
${h.tCliniques('bridge_unit', 'Price of one bridge unit')}
</details>`,
});
