import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
type Id = 'cdcp_copay_1' | 'cdcp_copay_2' | 'cdcp_copay_3';
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };
/** Income limits written inside the official facts (« revenu 70000 a 79999 CAD »). */
const revenus = (h: Helpers, id: Id) => h.P.officiel[id].fact.match(/\d{5}/g)!.map((x) => h.eur(Number(x)));
/** Invented round figures for the worked example: the plan's fee, then the dentist's fee. */
const REGIME = 100, DENTISTE = 130;
const reste = (h: Helpers, id: Id) => REGIME * h.v(id) / 100 + DENTISTE - REGIME;
/** Share of net income in the tax threshold, read in the official fact (« 3 % du revenu net »). */
const taux = (h: Helpers) => Number(h.P.officiel.metc_ceiling_2026.fact.match(/(\d+) %/)![1]);
const seuil = (h: Helpers, revenu: number) => Math.min(revenu * taux(h) / 100, h.v('metc_ceiling_2026'));
const FRAIS = 5000;

export default definePage({
  id: 'ca-canadian-dental-care-plan-cost', pays: 'CA', slug: 'canadian-dental-care-plan-cost', order: 14, groupe: 'paying', nav: 'Dental care plan and tax', card: 'What the federal plan pays, what is left for you, and the tax credit.',
  postes: [{ soin: 'hygienist', q: 1 }, { soin: 'filling_white', q: 1 }, { soin: 'extraction_simple', q: 1 }],
  faits: ['cdcp_income_limit', 'cdcp_copay_1', 'cdcp_copay_2', 'cdcp_copay_3', 'cdcp_example_scaling', 'cdcp_grids', 'cdcp_implants', 'cdcp_orthodontics', 'cdcp_crowns', 'cdcp_fillings', 'cdcp_denture_complete', 'cdcp_denture_partial_acrylic', 'cdcp_denture_partial_cast', 'cdcp_enrolled', 'metc_ceiling_2025', 'metc_ceiling_2026', 'metc_ceiling_2027', 'rmes_max_2026', 'metc_eligible', 'metc_whitening'],
  related: ['ca-dentures-cost', 'ca-tooth-filling-cost', 'ca-dental-crown-cost', 'ca-dental-implants-cost'],
  title: 'CDCP Cost 2026: What the Canadian Dental Care Plan Pays',
  description: 'Canadian Dental Care Plan cost in 2026: who qualifies, the three co-payment levels, why you can owe money at zero per cent, and the tax credit for the rest.',
  h1: 'CDCP cost: what the Canadian Dental Care Plan leaves you to pay',
  intro: (h) => `The CDCP cost to you is a share of the plan’s own fee: ${h.v('cdcp_copay_1')}%, ${h.v('cdcp_copay_2')}% or ${h.v('cdcp_copay_3')}% of the plan’s own fee, depending on family income. Any part of the dentist’s fee above the plan’s fee is yours as well.`,
  resume: (h) => `The Canadian Dental Care Plan pays dental offices for people who have no dental insurance and an adjusted family net income under ${h.o('cdcp_income_limit')}. Your share depends on income: ${h.v('cdcp_copay_1')}% below ${revenus(h, 'cdcp_copay_1')[0]}, ${h.v('cdcp_copay_2')}% in the next band, and ${h.v('cdcp_copay_3')}% in the last one. Those shares apply to the plan’s fee, not to the dentist’s. If your dentist charges more than the plan’s fee, you pay the difference, even with no co-payment. The plan leaves out implants and, for now, orthodontics. Crowns need approval first, and fillings and dentures have a minimum time between two claims. For what is left, the federal medical expense credit may help: it counts your year’s medical spending above a threshold, which is ${taux(h)}% of your net income and never more than ${h.o('metc_ceiling_2026')} for 2026. Government figures show ${h.num(h.v('cdcp_enrolled'))} people enrolled for the 2025 to 2026 period.`,
  faqs: (h) => [
    { q: 'Why did I get a bill if my CDCP co-payment is zero?', a: `Because zero applies to the plan’s fee. If the office charges more for that treatment than the plan allows, the gap is yours. The government explains this on its page of ${h.src('cdcp_example_scaling', 'co-payment examples')}. The bill can also come from something the plan does not cover. Ask the office to split the amount in three: co-payment, difference in fees, and items not covered. Then you can see which part to discuss.` },
    { q: 'Can I have the CDCP and a health spending account at work?', a: `If the account can pay for dental care, it counts as dental insurance, and you would not qualify. The rule is about having access to cover, so turning down a plan at work may not help you. Read the ${h.src('cdcp_income_limit', 'conditions on the official page')} and ask your employer for a letter that says what you have access to. Do it before you apply, not after a claim has been paid.` },
    { q: 'Does every dentist in Canada accept the dental care plan?', a: 'Do not assume it. Ask two questions when you call: “Do you bill the plan directly?” and “Do you charge more than its fee?” The second one decides what you pay. An office can accept the plan and still have higher fees of its own. If the answer is a yes to both, ask for the difference on each item of your treatment, then call one more office near you.' },
    { q: 'Can I claim my CDCP co-payment on my taxes?', a: `${h.src('metc_eligible', 'Dental care')} is an eligible medical expense, so add what you paid yourself to your other medical receipts for the year. Do not count what the plan paid for you. On a low income, the threshold is low too, so a small total can be enough to pass it. Keep the statement that shows both amounts, the plan’s and yours, in case the tax agency asks.` },
    { q: 'Will the plan pay for a crown my dentist says I need?', a: `Only with approval before the work starts, and only for people of 18 and over. The ${h.src('cdcp_crowns', 'benefits guide')} also limits how many crowns each tooth and each person can have over the years. Ask the office to send the request with the X-rays and wait for the reply. If it is refused, ask why, and have the dentist price a large filling as a second option.` },
  ],
  body: (h) => `<h2>CDCP cost by family income: your share</h2>
${h.table(['Adjusted family net income', 'You pay', 'The plan pays'], (['cdcp_copay_1', 'cdcp_copay_2', 'cdcp_copay_3'] as const).map((id) => { const x = revenus(h, id); return [x[1] ? `${x[0]} to ${x[1]}` : `Under ${x[0]}`, `${h.v(id)}%`, `${100 - h.v(id)}%`]; }), 'Co-payment levels of the federal plan. Both shares are of the plan’s own fee.', ['l', 'r', 'r'])}
<p>The bands come from the ${h.src('cdcp_copay_2', 'government’s coverage page')}. The income is that of the family after certain adjustments, not your salary alone. At ${h.o('cdcp_income_limit')} or more, the plan pays nothing.</p>
<p>Income is only one of the tests. You must also be a resident of Canada for tax, have filed your return, and have no access to private dental insurance. If you are just under one of the limits, a small change in family income can move you to another band, so check again every year.</p>
<h2>Why zero per cent does not mean free</h2>
<p>The plan has its own fee for each treatment in each province. Your dentist has another. Here is how the two meet, with invented round numbers: the plan’s fee is ${h.eur(REGIME)}, and the dentist charges ${h.eur(DENTISTE)}.</p>
${h.table(['Your co-payment', 'Share of the plan’s fee', 'Gap between the two fees', 'You pay in total'], (['cdcp_copay_1', 'cdcp_copay_2', 'cdcp_copay_3'] as const).map((id) => [`${h.v(id)}%`, h.eur(REGIME * h.v(id) / 100), h.eur(DENTISTE - REGIME), h.eur(reste(h, id))]), 'An example with invented amounts. They are not fees of the plan or of any dentist.', ['l', 'r', 'r', 'r'])}
<p>The gap is the same at all three income levels. That is the part you can act on, by choosing an office whose fees are close to the plan’s. The co-payment is fixed by your family income, and no office can change it.</p>
<h3>Where the plan’s real fees are</h3>
<p>Each province has its own fee table, called a benefit grid. Sun Life, which runs the claims, hosts them on its ${'<a href="https://www.sunlife.ca/sl/cdcp/en/provider/dental-benefit-grids/" target="_blank" rel="noopener noreferrer">benefit grids page</a>'}. We could not open that page with our tools when we did this work, so we print no amount from it. Open it yourself, or ask the dental office, which uses it every day. The government sets out how the grids work on its ${h.src('cdcp_grids', 'page for dental professionals')}.</p>
<h2>What the plan limits or leaves out</h2>
${h.table(['Treatment', 'The plan’s rule', 'Usual private price'], [
    [h.a('ca-tooth-filling-cost', 'Filling'), `Once per tooth surface every ${h.v('cdcp_fillings')} months`, h.r('filling_white')],
    [h.a('ca-dental-crown-cost', 'Crown'), 'Approval first, 18 and over, with limits per tooth and per person', h.r('crown')],
    [h.a('ca-dentures-cost', 'Full denture'), `Once per jaw every ${h.v('cdcp_denture_complete')} months`, `${h.r('denture_full_arch')} *`],
    ['Partial denture', `Once per jaw every ${h.v('cdcp_denture_partial_acrylic')} months in acrylic, ${h.v('cdcp_denture_partial_cast')} in cast metal`, `${h.r('denture_partial')} *`],
    [h.a('ca-dental-implants-cost', 'Implant and its crown'), h.src('cdcp_implants', 'Not covered'), h.r('implant_single')],
    ['Braces and aligners', h.src('cdcp_orthodontics', 'Not available for now'), h.r('braces_metal')],
  ], 'Rules we read in the official guide, next to clinic prices. A star means fewer than five clinics.', ['l', 'l', 'r'])}
<p>The last column is what clinics charge a patient with no plan. It is not what the plan pays. We have not recorded the rule for every treatment, root canals and extractions among them, so ask the office to check yours before the appointment.</p>
<p>Implants deserve a word of warning. If a tooth is lost, the plan may help with a denture and never with an implant. Raise that before an extraction, while there is still a choice.</p>
<h2>A typical visit, with and without the plan</h2>
<p>One cleaning, one filling and one simple extraction usually come to ${bill(h, ['hygienist', 1], ['filling_white', 1], ['extraction_simple', 1])} at private prices. The calculator opens on that bill. To see your own share, do not type the co-payment as if it applied to the whole invoice. Ask the office for what the plan will pay in dollars, and take that amount off.</p>
<p>When you call, have this list ready:</p>
<ol>
<li>the codes of the treatments on your plan;</li>
<li>the plan’s fee for each one;</li>
<li>the office’s fee for each one;</li>
<li>which of them need approval, and how long the reply takes;</li>
<li>the total you will pay on the day.</li>
</ol>
<p>If the office says it can only tell you afterwards, ask for a written estimate anyway. You should not learn the price once the tooth is out.</p>
<h2>The medical expense tax credit</h2>
<p>This help is open to people with or without the plan. You add up the year’s eligible medical costs, then remove a threshold. The threshold is the lower of two amounts: ${taux(h)}% of your net income, or a ceiling that changes each year. Only what is above it counts.</p>
${h.table(['Net income', 'Threshold for 2026', `Part that counts on a ${h.eur(FRAIS)} bill`], [30000, 60000, 90000, 120000].map((x) => [h.eur(x), h.eur(seuil(h, x)), h.eur(FRAIS - seuil(h, x))]), `How the threshold works for one person with ${h.eur(FRAIS)} of eligible costs. The incomes and the bill are examples.`, ['l', 'r', 'r'])}
<p>The part that counts is not the money you get back. It is the base on which the credit is worked out, and the refund is a fraction of it. The ceiling was ${h.o('metc_ceiling_2025')} for 2025. It is ${h.o('metc_ceiling_2026')} for 2026 and ${h.o('metc_ceiling_2027')} for 2027, as listed in the ${h.src('metc_ceiling_2026', 'tax agency’s yearly amounts')}.</p>
<p>The agency’s ${h.src('metc_eligible', 'list of eligible expenses')} includes dental care, dentures, implants, orthodontic work, laser eye surgery, and glasses or lenses on prescription. ${h.src('metc_whitening', 'Whitening')} is out. So the two things the dental plan refuses, implants and braces, are accepted here.</p>
<p>There is also a refundable supplement, worth up to ${h.src('rmes_max_2026', h.o('rmes_max_2026'))} for 2026. It has conditions of its own. Check them on your return or with a tax clinic, above all if you work and your income is low.</p>
<h2>Which help to use first</h2>
<p>Start with the plan if you qualify, because it lowers the bill on the day. Choose the office by its gap, not by its location alone. Then group what is left. Two large treatments in the same year pass the tax threshold once, when the same two in separate years must each pass it.</p>
<p>Keep an envelope for the year: dental receipts, glasses, prescriptions. Many people lose the credit because the small receipts are gone by spring.</p>
<p>If your income is above the limit, compare before you buy a private policy. Add twelve months of premiums and look at the yearly maximum it pays. For someone who only needs an exam and a cleaning, the sum may not be in your favour.</p>`,
});
