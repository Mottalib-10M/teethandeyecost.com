import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'AU')!; return h.M.plage(t.bas, t.haut, 'AU'); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;
/** « Range 225-1518 » in the note of an official fact. */
const ecart = (h: Helpers, id: 'extras_rebate_615' | 'extras_rebate_417' | 'extras_rebate_881' | 'extras_rebate_114' | 'extras_rebate_012' | 'ada2022_615' | 'ada2022_311' | 'ada2022_711' | 'ada2022_531') => { const m = h.P.officiel[id].note.match(/Range (\d+)-(\d+)/)!; return h.M.plage(Number(m[1]), Number(m[2]), 'AU'); };

/** Invented premium for the worked example on extras. */
const PRIME = 30;
/** Invented private fees for the gap example: an exam, a clean and a one-surface filling for a child. */
const FACTURE = { exam: 75, clean: 130, filling: 200 };
const reste = (h: Helpers) => FACTURE.exam + FACTURE.clean + FACTURE.filling - enfant(h);
const enfant = (h: Helpers) => h.v('cdbs_88011') + h.v('cdbs_88114') + h.v('cdbs_88531');
const cents = (h: Helpers, n: number) => `${h.P.pays.AU.signe}${n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export default definePage({
  id: 'au-dental-costs-medicare-and-extras', pays: 'AU', slug: 'dental-costs-medicare-and-extras', order: 14, groupe: 'paying', nav: 'Medicare and extras', card: 'The child dental scheme, Medicare for eye tests, and what extras cover is worth on a bill.',
  postes: [{ soin: 'checkup_new', q: 2 }, { soin: 'filling_white', q: 2 }],
  faits: ['cdbs_cap_2026', 'cdbs_cap_2025', 'cdbs_eligibility', 'cdbs_exclusions', 'cdbs_88011', 'cdbs_88114', 'cdbs_88115', 'cdbs_88121', 'cdbs_88161', 'cdbs_88311', 'cdbs_88415', 'cdbs_88531', 'mbs_10910_fee', 'mbs_10910_benefit', 'mbs_10911_fee', 'mbs_10911_benefit', 'mbs_10918_fee', 'mbs_10918_benefit', 'mbs_refractive_excluded', 'extras_waiting', 'extras_rebate_012', 'extras_rebate_114', 'extras_rebate_417', 'extras_rebate_615', 'extras_rebate_881'],
  related: ['au-dental-check-up-and-clean-cost', 'au-tooth-filling-cost', 'au-dental-crown-cost', 'au-laser-eye-surgery-cost'],
  title: 'Medicare Dental Cover Australia 2026: CDBS and Extras',
  description: 'Medicare dental cover in Australia in 2026: who gets the child dental scheme, what it pays per visit, the eye test refund, and when extras cover is worth it.',
  h1: 'Medicare dental cover in Australia, eye tests and extras',
  intro: (h) => `In Australia, Medicare dental cover is for children: up to ${h.o('cdbs_cap_2026')} over two calendar years if the family qualifies. Adults rely on extras, though Medicare refunds part of an eye test.`,
  resume: (h) => `The Medicare dental program is called the Child Dental Benefits Schedule, or CDBS. It is for ages 0 to 17, and an eligible government payment must come in at least once in the year. A child whose first service is in 2026 has up to ${h.o('cdbs_cap_2026')}, in Australian dollars, to use over two calendar years. If the two years started in 2025, the cap is ${h.o('cdbs_cap_2025')}. It pays for basic care and leaves out braces, cosmetic work and anything done in a hospital. The cap for children who start in 2027 had not been published when we checked on ${h.date(h.P.retrieved_at)}. For eyes, Medicare refunds ${h.o('mbs_10910_benefit')} on a first test, once in three years under 65 and once a year from 65. It pays nothing for laser surgery. Extras cover can refund part of other bills, after a wait and up to a yearly limit. It is worth it only if the refunds you use are larger than the premiums.`,
  faqs: (h) => [
    { q: 'Does Medicare cover dental for adults in Australia?', a: `The scheme described here stops at 17, so an adult cannot use it for a filling or a crown at a private dentist. We have not read the rules of public dental clinics, state by state, so we do not describe them here. Ask your state’s health department if it offers public dental care to adults, who is eligible, how long the wait is, and if there is a charge per visit.` },
    { q: 'How do I check what is left of my child’s dental cap?', a: `Ask Services Australia, which runs the scheme. The dental clinic may be able to check for you before the visit. Do it each time, since the cap covers two calendar years and a child may have been to another dentist. Once it is used up, the rest of the bill is yours. The ${h.src('cdbs_cap_2026', 'official page')} gives the current amount.` },
    { q: 'What happens to unused CDBS money at the end of two years?', a: `The cap belongs to a set of two calendar years in a row. Plan on using it within them, and ask Services Australia about your child’s dates. If the first service was in 2025, the period ends on 31 December 2026, so the care has to happen by then. The last weeks of the year fill up fast. Ring early and ask for the scheme by name.` },
    { q: 'Can I claim both Medicare and extras for an eye test?', a: 'Use Medicare for the consultation itself. Ask your fund what it does for the items that Medicare leaves out, such as a scan, and for glasses or contact lenses, which are often in the optical part of extras. Optical has its own waiting period and its own yearly limit. Have the optometrist put the test, the scan and the glasses on separate lines, so that each one goes to the right place.' },
    { q: 'Is it worth taking out extras just before dental treatment?', a: `Rarely for big work. Waiting periods are generally two to six months for general dental and ${h.src('extras_waiting', '12 months or more')} for major items. Add up the premiums over the wait, then look at what you would get back. For a crown the average refund was ${h.o('extras_rebate_615')} in CHOICE’s comparison. If the tooth cannot wait a year, put the money towards the treatment.` },
  ],
  body: (h) => `<h2>Medicare dental cover in Australia: who gets it and how much</h2>
<p>Two conditions count, according to ${h.src('cdbs_eligibility', 'Services Australia')}. The child is under 18 for at least one day of the calendar year. And an eligible payment is received at least once in that same year. A child who turns 18 in February can still qualify for that year. If you are unsure about your payment, the official page has the list.</p>
${h.table(['First eligible service in', 'Cap per child', 'Can be used until'], [
    ['2025', h.src('cdbs_cap_2025', h.o('cdbs_cap_2025')), '31 December 2026'],
    ['2026', h.src('cdbs_cap_2026', h.o('cdbs_cap_2026')), '31 December 2027'],
    ['2027', 'Not published yet', '31 December 2028'],
  ], 'The cap depends on the year the child starts.', ['l', 'r', 'r'])}
<p>The amount is revised every 1 January, for children who start that year. A child who is halfway through keeps the older cap. Each child has a separate one, so a family with three children who qualify has three budgets.</p>
<h2>What the scheme pays for, item by item</h2>
${h.table(['Service for a child', 'Benefit in 2026', 'Usual private price for anyone'], [
    ['First full exam', h.o('cdbs_88011'), 'Often sold with a clean'],
    ['Removing hard deposits, first visit', h.o('cdbs_88114'), h.r('hygienist')],
    ['Fluoride', h.o('cdbs_88121'), 'Often in a package'],
    ['Sealing the grooves, per tooth', h.o('cdbs_88161'), 'No price read'],
    ['White filling, back tooth, one surface', h.o('cdbs_88531'), h.r('filling_white')],
    ['Taking out a tooth', h.o('cdbs_88311'), h.r('extraction_simple')],
    ['Root canal, first canal, first stage', h.o('cdbs_88415'), 'Sold per tooth'],
  ], 'Benefits valid to 31 December 2026, next to prices that clinics publish.', ['l', 'r', 'r'])}
<p>The benefits come from ${h.src('cdbs_88531', 'NSW Health')}, which warns that they may change after 1 January 2027. The usual private price is what we read on clinic websites, mostly for adults. It is there to show the risk: a private fee can be well above the benefit.</p>
<h3>Bulk billed or not</h3>
<p>If the dentist bulk bills, Medicare’s payment settles the account. If not, you pay the gap. Here is an invented visit, with an exam at ${h.eur(FACTURE.exam)}, a clean at ${h.eur(FACTURE.clean)} and one small filling at ${h.eur(FACTURE.filling)}. The scheme pays ${cents(h, enfant(h))} for the three. You would owe ${cents(h, reste(h))}. At a clinic that bulk bills, you would owe nothing for the same care. So one phone call before booking is worth more than any comparison of fees.</p>
<h3>What is left out</h3>
<p>Braces and other orthodontic work, cosmetic treatment, and any dental service in a hospital (${h.src('cdbs_exclusions', 'official list')}). Parents often learn this late about braces. If your ten-year-old has crowded teeth, look at the page on ${h.a('au-invisalign-cost', 'aligners and braces')} now, and at the waiting period of your extras.</p>
<h2>Eye tests: what Medicare gives back</h2>
${h.table(['Type of test', 'Schedule fee', 'Refund'], [
    ['First test, under 65, once in three years', h.o('mbs_10910_fee'), h.src('mbs_10910_benefit', h.o('mbs_10910_benefit'))],
    ['First test, 65 and over, once a year', h.o('mbs_10911_fee'), h.src('mbs_10911_benefit', h.o('mbs_10911_benefit'))],
    ['Follow-up test', h.o('mbs_10918_fee'), h.src('mbs_10918_benefit', h.o('mbs_10918_benefit'))],
  ], 'Medicare items 10910, 10911 and 10918.', ['l', 'r', 'r'])}
<p>The refund is fixed. The fee is not, since an optometrist may charge more than the schedule. The ${h.M.cliniques(R(h, 'eye_test').n)} we read ask ${h.bh('eye_test')}. Take the refund off, and you pay about ${h.eur(R(h, 'eye_test').bas - h.v('mbs_10910_benefit'))} yourself. One of them, in Brisbane, says it bulk bills children. Ask yours if it bulk bills, and for whom.</p>
<p>The scan of the back of the eye, called OCT, is the line to watch. It costs ${h.bh('oct_scan')} at those same places and brings no Medicare refund. You can say no, or ask what the optometrist hopes to see. If there is diabetes or glaucoma in your family, mention it before deciding.</p>
<p>Surgery to replace glasses is out completely. The schedule says benefits are not available for it, nor for the visits around it (${h.src('mbs_refractive_excluded', 'MBS Online')}). Our page on ${h.a('au-laser-eye-surgery-cost', 'laser eye surgery')} shows what is then left to pay.</p>
<h2>Extras cover: what it is worth on real bills</h2>
<p>CHOICE compared what singles policies pay for common items (${h.src('extras_rebate_012', 'CHOICE')}). We have set its averages beside the middle prices we read.</p>
${h.table(['Item', 'Average refund', 'Lowest to highest', 'Middle clinic price'], [
    ['Regular exam (012)', h.o('extras_rebate_012'), ecart(h, 'extras_rebate_012'), 'Sold with a clean'],
    ['Scale and clean (114)', h.o('extras_rebate_114'), ecart(h, 'extras_rebate_114'), h.m('hygienist')],
    ['Filling a root canal (417)', h.o('extras_rebate_417'), ecart(h, 'extras_rebate_417'), 'Part of a larger bill'],
    ['Full crown (615)', h.o('extras_rebate_615'), ecart(h, 'extras_rebate_615'), h.m('crown')],
    ['Braces (881)', h.o('extras_rebate_881'), ecart(h, 'extras_rebate_881'), `${h.m('braces_metal')} *`],
  ], 'Refunds before the yearly limit. A star means fewer than five clinics.', ['l', 'r', 'r', 'r'])}
<p>The third column tells you more than the second. Two people with “extras” can get very different sums for the same crown. The name of the policy will not tell you which one you are. The item list will.</p>
<h3>Do the sum for yourself</h3>
<p>Say a policy costs ${h.eur(PRIME)} a month, an amount we made up. That is ${h.eur(PRIME * 12)} a year. Two regular exams and two cleans would bring back ${h.eur(2 * (h.v('extras_rebate_012') + h.v('extras_rebate_114')))} at the average refund. You would be ${h.eur(PRIME * 12 - 2 * (h.v('extras_rebate_012') + h.v('extras_rebate_114')))} short, unless you also need glasses, physio or a filling. In a year with a crown, you would be ahead. Put in your real premium and your real habits.</p>
<p>The official advice on waiting periods comes from the ${h.src('extras_waiting', 'Commonwealth Ombudsman')}. Each insurer sets its own, within general habits: a few months for general dental and optical, a year or more for major items. We looked for an official figure on yearly limits and found none, so read yours in the policy summary.</p>
<h2>Getting more from what you already have</h2>
<ul>
<li><strong>Watch the calendar.</strong> Ask your fund when the limit resets. A plan with two ${h.a('au-dental-crown-cost', 'crowns')} may fit better on both sides of that date.</li>
<li><strong>Ask for a refund quote.</strong> Send the item numbers and get the amounts in writing. The dental desk can often do it on the spot with your card.</li>
<li><strong>Use the check-ups.</strong> If your policy pays in full for a ${h.a('au-dental-check-up-and-clean-cost', 'check-up and clean')} at certain dentists, go. You have paid for it already.</li>
<li><strong>Do not let a limit choose your treatment.</strong> A crown that you do not need is not a bargain because the fund pays part of it.</li>
</ul>
<h2>Put the help into the calculator</h2>
<p>It opens on two first visits and two ${h.a('au-tooth-filling-cost', 'fillings')}, a common bill for a family with two children. At private prices that is ${bill(h, ['checkup_new', 2], ['filling_white', 2])}. If both children qualify and the dentist bulk bills, it could fall to nothing, and each would have part of the budget left.</p>
<p>For an adult, open “Add what your insurance pays” and type the share your fund refunds and what is left of your limit. The result is the figure to compare between dentists. Come back in January for the 2027 cap: we will add it once Services Australia has published it.</p>`,
});
