import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers, s: Soin) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === s).sort((a, b) => a.min - b.min);
const px = (h: Helpers, s: Soin, qui: string, quoi = '') => { const l = L(h, s).find((x) => x.qui.startsWith(qui) && x.quoi.includes(quoi))!; return `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'CA')}`; };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };
const enseigne = (h: Helpers) => h.M.cabinets('eye_test', 'CA').filter((c) => c.lignes.every((l) => l.quoi.includes('LensCrafters'))).length;
/** « retina imaging 50 extra » : the extra written on the booking pages. */
const photo = (h: Helpers) => { const x = L(h, 'eye_test').flatMap((l) => { const m = l.quoi.match(/retina imaging (\d+) extra/); return m ? [Number(m[1])] : []; }); return { n: x.length, r: h.M.plage(Math.min(...x), Math.max(...x), 'CA') }; };
const parProvince = (h: Helpers) => ([['Ontario', 'ON'], ['Alberta', 'AB'], ['British Columbia', 'BC'], ['Quebec', 'QC']] as const).map(([nom, z]) => {
  const x = h.M.cabinets('eye_test', 'CA').filter((c) => c.lignes.some((l) => l.zone === z)).map((c) => c.prix).sort((a, b) => a - b);
  return [nom, h.eur(h.M.centile(x, 0.5)), h.M.plage(x[0], x[x.length - 1], 'CA'), String(x.length)];
});

export default definePage({
  id: 'ca-eye-exam-cost', pays: 'CA', slug: 'eye-exam-cost', order: 13, groupe: 'eyes', nav: 'Eye exam', card: 'Adult exams by province, OCT scans and first glasses.',
  postes: [{ soin: 'eye_test', q: 1 }, { soin: 'oct_scan', q: 1 }, { soin: 'glasses_single', q: 1 }],
  faits: ['on_eye_under20', 'on_eye_20plus_condition', 'on_eye_65', 'ab_eye', 'ab_eye_adults', 'bc_eye', 'mb_eye', 'metc_eligible'],
  related: ['ca-laser-eye-surgery-cost', 'ca-canadian-dental-care-plan-cost', 'ca-home'],
  title: 'Eye Exam Cost Canada 2026: Prices, OCT and Who Is Free',
  description: 'Eye exam cost in Canada in 2026 for adults: usual optometrist fees by province, the extra for an OCT scan or retina photo, and the ages that are covered.',
  h1: 'Eye exam prices in Canada, and who does not pay',
  intro: (h) => `An adult eye exam usually costs ${h.r('eye_test')} in Canada. An OCT scan, when it is charged apart, usually adds ${h.r('oct_scan')}.`,
  resume: (h) => `An eye exam for an adult usually costs ${h.r('eye_test')} in Canada, with a middle price of ${h.m('eye_test')}. We read ${h.n('eye_test')}. One thing to know about this list: ${h.num(enseigne(h))} of them are independent optometrists who work at a LensCrafters store and show their fee on its booking pages. Each sets its own price, but the list leans toward shopping centres. Children and older people often pay nothing, or only part, because several provinces cover them. Between those ages, most healthy adults pay. The fee does not always contain the same tests. Some offices include a photo of the retina or an OCT scan, which looks at the layers at the back of the eye. Others charge extra for it. So compare the exam and the images together. Glasses are a separate purchase: you can take your prescription to another shop.`,
  faqs: (h) => [
    { q: 'Is an eye exam free in Ontario?', a: `For some people. The public plan pays for one full exam every ${h.v('on_eye_under20')} months up to age 19, and every ${h.v('on_eye_65')} months from age 65. Between 20 and 64, it pays only if you have one of the conditions on its ${h.src('on_eye_20plus_condition', 'official list')}. Everyone else pays the optometrist’s own fee. Bring your health card, and ask when you book whether your case is covered.` },
    { q: 'Does Alberta Health cover eye exams for adults?', a: `Not routine ones between 19 and 64, according to the ${h.src('ab_eye_adults', 'province’s list')}. People of 18 and under and of 65 and over have one complete exam a year, counted from July to June. The public payment may not cover the whole fee, and the optometrist can charge an extra amount, so even a covered patient should ask. One Edmonton office also says an OCT scan may be covered when it is medically necessary.` },
    { q: 'Should I pay extra for an OCT scan at my eye exam?', a: `Ask what the optometrist hopes to see. Family history of glaucoma, diabetes or a change in your sight are reasons to say yes. If it is offered to everyone as a matter of course, ask if it can wait until next time. Where it is charged apart, it is usually ${h.r('oct_scan')}. Some offices already have it in the fee, so check that you are not comparing two different exams.` },
    { q: 'Can I take my prescription from a Canadian optometrist to another store?', a: 'Ask for a copy before you leave, and use it wherever you like the price. Ask for the distance between your pupils too, because online shops need it and it is not always written down. If the new glasses feel wrong, the shop and the optometrist may each point at the other. Keep both receipts, and ask each one how long you have to come back for a free check.' },
    { q: 'How long does an adult eye prescription stay valid?', a: 'The optometrist writes a date on it, and shops look at that date. We have not recorded a rule for each province, so go by what your paper says. If it ends next month and you want a second pair, order now. If your sight has changed or you have headaches, a new exam is worth more than a new pair made from old numbers.' },
  ],
  body: (h) => `<h2>Adult eye exam fees in Canada</h2>
${h.table(['Province', 'Middle price', 'Lowest to highest', 'Fees read'], parProvince(h), 'Adult eye exam by province, where we could read several fees.', ['l', 'r', 'r', 'r'])}
<p>The differences between offices in one province are larger than those between provinces. So moving your booking across the city can matter more than where in Canada you live. Manitoba has a single price in our list, and Saskatchewan and the Atlantic provinces have none, so we leave them out of the table.</p>
<details><summary>See every exam price</summary>${h.tCliniques('eye_test', 'Published eye exam prices for adults in Canada, lowest first.')}</details>
<h2>Why so many of these prices come from one store name</h2>
<p>LensCrafters stores work alongside optometrists and list their exam fee when you book. That gives us many readable prices. It does not mean the store sets them. The doctors are independent, and two of them in the same city can charge very different fees. In Toronto, Yorkville Eye Care asks ${px(h, 'eye_test', 'Yorkville')}, and Drs. Parsons, Tong, Tieu and Associates ask ${px(h, 'eye_test', 'Drs. Parsons, Tong, Tieu')}. The lowest fee in the whole list, ${px(h, 'eye_test', 'Aaron Yau')}, is also at one of these stores, in London, Ontario.</p>
<p>It has two effects for you. First, these are starting prices, so ask about the rest. Second, the neighbourhood optometrist with no price online is missing from our list. Call one. You may hear a similar fee with more tests in it.</p>
<h2>OCT, retina photo, drops: what the fee covers</h2>
${h.table(['Office', 'Exam price', 'What its page says'], L(h, 'eye_test').filter((l) => /included/.test(l.quoi) && !/LensCrafters/.test(l.quoi)).map((l) => [l.qui, `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'CA')}`, l.quoi.replace(/\b\d{3,4}\b/g, (x) => h.eur(Number(x)))]), 'Canadian offices that include images in the exam price.', ['l', 'r', 'l'])}
<p>A retina photo shows the surface at the back of the eye. An OCT scan shows the layers under it. Pupil drops let the optometrist look inside directly, and your sight is blurred for a few hours, so do not plan to drive.</p>
<p>Which of these do you need? Tell the optometrist about your health, your family’s eye problems and the medicine you take, then ask what each test would change. A test that leads to a decision is worth its price. An image kept “for the file” may be useful next time, and you can fairly ask to put it off.</p>
<p>On the LensCrafters pages, ${h.num(photo(h).n)} price lines name a retina photo as an extra, from ${photo(h).r}. Now look at the table. Asgarpour Optometry in Vancouver has the OCT and the images in a fee of ${px(h, 'eye_test', 'Asgarpour')}. Someone who pays a middling exam fee and then adds the photo can end up well above that.</p>
${h.tCliniques('oct_scan', 'OCT scan prices in Canada when the scan is charged apart.')}
<h2>Ages and conditions that are covered</h2>
${h.table(['Province', 'Public cover for a full exam'], [
    [h.src('on_eye_65', 'Ontario'), `19 and under: every ${h.v('on_eye_under20')} months. 65 and over: every ${h.v('on_eye_65')} months. Ages 20 to 64: only with a listed condition, every ${h.v('on_eye_20plus_condition')} months.`],
    [h.src('ab_eye', 'Alberta'), '18 and under, 65 and over: one a year, and the office may add a charge. Ages 19 to 64: routine exams not covered.'],
    [h.src('bc_eye', 'British Columbia'), '18 and under, 65 and over: one a year. Ages 19 to 64: only when medically needed.'],
  ], 'Read on the three provinces’ own pages.')}
<p>For the other provinces we only have a ${h.src('mb_eye', 'summary from the optometrists’ association')} dated December 2024. Rules may have changed since, so check with your province before you rely on it. In every province, ask one more thing when you book: “Is there any fee on top of what the public plan pays?”</p>
<h3>If you wear contact lenses</h3>
<p>An exam for glasses and a fitting for contact lenses are often two fees. The fitting covers the measurement of the eye, a trial pair and a lesson if it is your first time. The exam prices on this page do not say that a fitting is included, so ask. Ask also whether a yearly check is needed to renew the prescription, and how much it costs.</p>
<h2>Adding glasses to the bill</h2>
${h.tSoins(['glasses_single', 'glasses_varifocal', 'contacts_monthly'], 'Glasses and contact lenses in Canada: entry prices at a few chains and shops.')}
<p>These are starting prices for frames with basic lenses. Thin lenses, coatings and designer frames push the number up. In the calculator, one exam, one OCT scan and one pair of simple glasses come to ${bill(h, ['eye_test', 1], ['oct_scan', 1], ['glasses_single', 1])}. The same order at the counter can be twice that if you accept every option, so ask for the price with and without each one.</p>
<p>You do not have to buy where you were tested. Ask the store for an itemized quote, then walk out and think. If glasses have become a burden, compare with the ${h.a('ca-laser-eye-surgery-cost', 'price of laser surgery')}. You will still need exams afterwards.</p>
<h2>How to keep the cost down</h2>
<ol>
<li><strong>Use your benefits.</strong> Many employer plans pay a fixed sum for an exam every two years, apart from the sum for glasses. The federal dental plan does not deal with eyes, as our ${h.a('ca-canadian-dental-care-plan-cost', 'page on that plan')} explains.</li>
<li><strong>Ask for the full price on the phone.</strong> Exam, photo, OCT and contact lens fitting: four numbers, one call.</li>
<li><strong>Keep the glasses receipt.</strong> Prescription glasses and lenses are ${h.src('metc_eligible', 'eligible medical expenses')} for the federal credit.</li>
<li><strong>Check your province each year.</strong> A birthday or a new diagnosis can make you eligible.</li>
</ol>
<p>Sudden loss of sight, flashes of light, or a painful red eye are not for a routine exam. Seek care the same day. For the cost of teeth and eyes together, go to ${h.a('ca-home', 'all Canadian prices')}.</p>`,
});
