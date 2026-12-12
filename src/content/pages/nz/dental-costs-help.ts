import { definePage, type Helpers } from '../../../lib/guide-types';
type S = Parameters<Helpers['r']>[0];
type Bill = Parameters<Helpers['M']['total']>[0];
const R = (h: Helpers, s: S) => h.M.resume(s, 'NZ')!;
const milieu = (h: Helpers, x: Bill) => h.M.total(x, 'NZ')!.milieu;
const bill = (h: Helpers, x: Bill) => { const t = h.M.total(x, 'NZ')!; return h.M.plage(t.bas, t.haut, 'NZ'); };
const aide = (h: Helpers, x: Bill) => Math.min(h.v('winz_dental_max'), milieu(h, x));
const SOINS: Bill = [{ soin: 'extraction_simple', q: 1 }, { soin: 'filling_white', q: 2 }];
const CAS: Array<[string, Bill]> = [
  ['One simple extraction', [{ soin: 'extraction_simple', q: 1 }]],
  ['Two white fillings', [{ soin: 'filling_white', q: 2 }]],
  ['One simple extraction and two fillings', SOINS],
  ['One surgical extraction and two fillings', [{ soin: 'extraction_surgical', q: 1 }, { soin: 'filling_white', q: 2 }]],
  ['Front-tooth root canal and a filling *', [{ soin: 'root_canal_front', q: 1 }, { soin: 'filling_white', q: 1 }]],
];
export default definePage({
  id: 'nz-dental-costs-help', pays: 'NZ', slug: 'dental-costs-help', order: 6, groupe: 'paying',
  nav: 'Help with dental costs', card: 'The Work and Income grant: who qualifies, what it pays for and how far it goes.',
  postes: SOINS,
  faits: ['winz_dental_max', 'winz_dental_scope', 'winz_income_single_16_17', 'winz_income_single_18', 'winz_income_couple', 'winz_income_sole_1', 'winz_income_sole_2', 'winz_assets_single', 'winz_assets_couple', 'winz_glasses', 'free_dental_u18', 'nzda_exam_xray'],
  related: ['nz-tooth-extraction-cost', 'nz-tooth-filling-and-root-canal-cost', 'nz-dental-crown-cost', 'nz-home'],
  title: 'Help With Dental Costs NZ 2026: Work and Income Grant',
  description: 'Help with dental costs in NZ in 2026: who can get the Work and Income dental grant, the income limits, what it covers, and how much treatment it really buys.',
  h1: 'Help with dental costs in NZ: what Work and Income pays',
  intro: (h) => `Help with dental costs in NZ goes up to ${h.o('winz_dental_max')} in any 52 weeks, from Work and Income, for essential treatment. You usually do not pay it back, and you need not be on a benefit.`,
  resume: (h) => `Work and Income can pay up to ${h.o('winz_dental_max')} in any 52 weeks towards immediate and essential dental treatment. All amounts here are in New Zealand dollars. You normally do not pay the money back, and people who work can get it too. A single adult must earn less than ${h.o('winz_income_single_18')} a week before tax, and a couple less than ${h.o('winz_income_couple')}. There is also a low limit on savings: ${h.o('winz_assets_single')} for a single person. Fillings, simple and surgical extractions and the treatment of infections fit the rules. Routine check-ups, cleaning and whitening do not, crowns are not on the list, and a molar root canal is accepted only in exceptional cases. At the prices dentists publish, the full amount covers about ${h.num(Math.floor(h.v('winz_dental_max') / R(h, 'extraction_simple').milieu))} simple extractions or ${h.num(Math.floor(h.v('winz_dental_max') / R(h, 'filling_white').milieu))} white fillings. Children and teenagers have another route: basic dental care is free until they turn 18.`,
  faqs: (h) => [
    { q: 'Can I get a dental grant if I have a job?', a: `Yes, if your income and savings are under the limits. Work and Income says you do not have to be on a benefit (${h.src('winz_dental_max', 'dental treatment')}). It looks at what you earn before tax, and at your partner’s income if you have one. Many part-time workers and some full-time ones are under the line, so check before you decide that it is not for you.` },
    { q: 'Do I have to pay the Work and Income dental money back?', a: `Not for essential treatment within the ${h.o('winz_dental_max')} limit. If you need more than that, Work and Income may still help, but you might have to repay part of it. Help with dentures is separate and is repaid. So is the help for glasses. Ask for the answer in plain words before you accept: “Is any of this a loan?”` },
    { q: 'How often can I apply for help with my teeth?', a: `As often as you need, as long as the total stays within ${h.o('winz_dental_max')} over any 52 weeks. It is not a calendar year. If you used ${h.eur(h.v('winz_dental_max') * 0.3)} in March, you still have ${h.eur(h.v('winz_dental_max') * 0.7)} until the following March, when the first part becomes available again. Keep a note of the date and amount of each payment.` },
    { q: 'Does the grant pay for a check-up or a clean?', a: 'Not for a routine one. An exam and X-rays can be included when they lead to essential treatment, and a clean when it is needed to treat a gum infection. If you are in pain, say so when you book, and ask the practice how it will describe the visit on the form. If nothing turns out to need treatment, you may have to pay for that appointment.' },
    { q: 'What if an accident broke my tooth?', a: 'Tell the dentist that it was an accident before any work starts, and ask about ACC. Work and Income says that ACC may be able to cover dental injuries from accidents and sport. We could not open ACC’s own rules, so we give no amount. Ask the practice to check your claim and to tell you what would be left for you to pay.' },
    { q: 'Is dental care free for a student who is 18?', a: `The free basic care stops on the 18th birthday (${h.src('free_dental_u18', 'KidsHealth')}). After that a student is an adult patient and can apply to Work and Income under the same limits as anyone else. If you are 17 now, book a check-up before your birthday and have any hole treated while it costs nothing.` },
  ],
  body: (h) => `<h2>Who can get help with dental costs in NZ</h2>
<p>You must be 16 or over, a New Zealand citizen or permanent resident, and have a need that cannot wait. Then two limits apply: one on income and one on what you own.</p>
${h.table(['Your situation', 'Weekly income before tax, below', 'About, over a year'], (['winz_income_single_16_17', 'winz_income_single_18', 'winz_income_couple', 'winz_income_sole_1', 'winz_income_sole_2'] as const).map((id, i) => [['Single, 16 or 17', 'Single, 18 or over', 'Couple', 'Sole parent, one child', 'Sole parent, two or more children'][i], h.o(id), h.eur(52 * h.v(id))]), 'Income limits on the Work and Income page. The last column is our own sum, 52 times the weekly figure.', ['l', 'r', 'r'])}
<p>The second limit is easy to overlook. Savings must be under ${h.o('winz_assets_single')} for a single person and ${h.o('winz_assets_couple')} for a couple or a sole parent. The home you live in and your car do not count; money in the bank does (${h.src('winz_assets_single', 'asset limits')}).</p>
<p>These figures were on the official page on ${h.date(h.P.retrieved_at)}. Limits like these are revised from time to time, so look again on the day you apply. If you are a few dollars over, ring anyway and describe your situation. Only Work and Income can tell you no.</p>
<h2>What the grant pays for, and what it refuses</h2>
${h.table(['Treatment', 'Work and Income', 'Price at dentists'], [
    [h.a('nz-tooth-extraction-cost', 'Extraction'), 'Yes, unless it is for braces', h.r('extraction_simple')],
    [h.a('nz-tooth-filling-and-root-canal-cost', 'Filling'), 'Yes, to repair a tooth', h.r('filling_white')],
    ['Root canal, front tooth', 'Yes', `${h.bh('root_canal_front')} *`],
    ['Root canal, molar', 'Only in exceptional circumstances', `${h.bh('root_canal_molar')} *`],
    ['Treating an infection', 'Yes', 'Not on our list'],
    ['Routine check-up', 'No', h.r('checkup_new')],
    ['Routine clean', 'No', h.r('hygienist')],
    [h.a('nz-dental-crown-cost', 'Crown'), 'Not on the list; cast ones are excluded', h.r('crown')],
    ['Denture', 'Separate help, which you repay', `${h.bh('denture_full_arch')} *`],
  ], 'The rules next to the usual prices. A star means fewer than five clinics, lowest to highest.', ['l', 'l', 'r'])}
<p>The rules come from the page written for ${h.src('winz_dental_scope', 'dentists and health agencies')}. The word that decides is “essential”. The problem must be one that gets worse if you leave it, or that harms your health. A filling done for looks is out.</p>
<p>The molar rule is the hard one. Back teeth are the ones that fail most expensively, and there the help leans towards an extraction. If you want to keep the tooth, ask the dentist whether your health could justify an exception. If not, ask if a deep filling has a fair chance.</p>
<h2>How far the money goes</h2>
${h.table(['Treatment', 'Middle price', 'Help, at most', 'Left over'], CAS.map(([t, x]) => [t, h.eur(milieu(h, x)), h.eur(aide(h, x)), h.eur(milieu(h, x) - aide(h, x))]), 'Essential treatments at the middle of published prices, if you have used none of the help in the last 52 weeks. A star means fewer than five clinics.', ['l', 'r', 'r', 'r'])}
<p>The calculator at the top opens on the third line: one tooth out and two fillings. The usual total is ${bill(h, SOINS)}. At a practice in the cheaper half it fits inside the limit. At a dearer one it does not, so the choice of dentist decides if you pay anything.</p>
<p>When the plan is larger than the grant, talk to Work and Income before you start. It may still help with the extra, and may ask you to repay some of that part. You could also split the work. Treat the urgent teeth now and the others once the 52 weeks have passed, if the dentist agrees that they can wait.</p>
<h3>Where a fixed amount buys more</h3>
${h.tCliniques('extraction_simple', 'The five lowest prices we read for a simple extraction', 5)}
<p>With a capped grant, a lower fee is worth more than usual, because what you save stays available for the next tooth. A “from” price can rise, though. Ask the practice for the likely figure and check that it takes Work and Income payments, since only dentists registered as suppliers can be paid this way.</p>
<h2>How to apply, step by step</h2>
<ol>
<li><strong>Choose a registered dentist.</strong> Ask on the phone: “Are you a registered supplier with Work and Income?”</li>
<li><strong>Have the exam.</strong> The dentist fills in a Dental Treatment Information form with the work needed and its price.</li>
<li><strong>Send the form.</strong> Use MyMSD if you are already a client. If you are not, phone or go to a service centre.</li>
<li><strong>Wait for the yes.</strong> The money goes onto a payment card, which you use at the practice. You have seven working days to spend it, and you can ask for more time.</li>
</ol>
<p>The steps are described on ${h.src('winz_dental_max', 'the page for patients')}. Do not have the work done first and hope for a refund: we saw nothing there that promises one. The risk is in step two. If the exam leads to no essential treatment, the visit may be yours to pay. Dentists asked by their association reported a middle fee of ${h.o('nzda_exam_xray')} for a check-up with small X-rays (${h.src('nzda_exam_xray', '2025 survey')}).</p>
<h2>Other doors to knock on</h2>
<p><strong>Under 18.</strong> Basic care costs nothing. One orthodontic practice points out that braces are not part of it, so ask before you assume.</p>
<p><strong>Community Services Card.</strong> Work and Income says that card holders may be able to have dental treatment at their local hospital. Ask your doctor or dentist, who can tell you how it works in your area.</p>
<p><strong>Glasses.</strong> Teeth are not the only bill. Up to ${h.o('winz_glasses')} can be lent for an eye test and a pair of glasses, under the same income and savings limits. You repay it, and you cannot top it up to buy a dearer frame (${h.src('winz_glasses', 'glasses')}). One chain starts at ${h.eur(R(h, 'glasses_single').bas)} with standard lenses, so the sum is workable.</p>
<h2>If you are just above the limits</h2>
<p>Use the price gaps. For a first check-up alone, the clinics we read go from ${h.bh('checkup_new')}, and some new patient offers include X-rays. The ${h.a('nz-home', 'full New Zealand list')} shows them by name.</p>
<p>Then tell the dentist your budget at the start of the visit. Ask for the plan in order of urgency, with a price on each step. Ask which teeth can wait, and for how long. A dentist who knows that you have ${h.eur(h.v('winz_dental_max') / 2)} this month can propose something. One who does not know cannot.</p>
<p>Be careful with credit. If a practice or a lender offers to spread the cost, ask for the total to be paid, the fees for a late payment and what happens if the treatment changes. Compare it with waiting two months for the teeth that can wait. Pain with fever or swelling cannot: ring a dentist or a doctor the same day, and deal with the bill afterwards.</p>`,
});
