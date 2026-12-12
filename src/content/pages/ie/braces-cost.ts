import { definePage, type Helpers } from '../../../lib/guide-types';
const R = (h: Helpers, s: Parameters<Helpers['r']>[0]) => h.M.resume(s, 'IE')!;
const taux = (h: Helpers) => h.v('ie_med2_rate') / 100;
const net = (h: Helpers, x: number) => h.eur(x * (1 - taux(h)));
const suivi = (h: Helpers, q: number) => { const t = h.M.total([{ soin: 'braces_metal', q: 1 }, { soin: 'hygienist', q }], 'IE')!; return h.M.plage(t.bas, t.haut, 'IE'); };
const large = (h: Helpers) => { const l = h.M.LIGNES.filter((x) => x.pays === 'IE' && x.soin === 'braces_metal' && x.qui === 'Crown Dental'); return h.M.plage(l[0].min, l[0].max, 'IE'); };
export default definePage({
  id: 'ie-braces-cost', pays: 'IE', slug: 'braces-cost', order: 3, groupe: 'smile',
  nav: 'Braces', card: 'Metal and ceramic braces, the visits around them and the monthly cost of a course.',
  postes: [{ soin: 'braces_metal', q: 1 }, { soin: 'hygienist', q: 4 }],
  faits: ['ie_med2_rate', 'ie_med2_yes', 'ie_med2_no', 'ie_medcard_no_ortho', 'ie_tbs_scale_cap', 'ie_tbs_scale', 'ie_med_deadline'],
  related: ['ie-invisalign-cost', 'ie-dental-tax-relief', 'ie-veneers-cost'],
  title: 'Braces Cost Ireland 2026: Metal, Ceramic and Adult Fees',
  description: 'Braces cost in Ireland in 2026: metal and ceramic prices from named clinics, what a long course adds, which visits are billed apart and how to claim tax relief.',
  h1: 'How much braces cost in Ireland, metal or ceramic',
  intro: (h) => `A course of metal braces usually costs ${h.r('braces_metal')} in Ireland. Ceramic braces usually cost ${h.r('braces_ceramic')}, based on only ${R(h, 'braces_ceramic').n} clinics.`,
  resume: (h) => `A course of fixed metal braces in Ireland usually costs ${h.r('braces_metal')}, with a middle price of ${h.m('braces_metal')}. That rests on ${h.n('braces_metal')}. Ceramic brackets, which are harder to see, have a middle price of ${h.m('braces_ceramic')}, from ${h.n('braces_ceramic')}. The price is for the whole course, not per month, and it grows with the length of treatment. One Dublin practice publishes ${large(h)} for courses that last from a year to three years. Check whether the quote covers both jaws, all the adjustment visits and the retainers at the end. Braces qualify for tax relief at ${h.v('ie_med2_rate')}%, so ${h.m('braces_metal')} can come down to ${net(h, R(h, 'braces_metal').milieu)}. The medical card does not pay for orthodontics for adults. Cleaning visits during treatment are a separate cost, and they do not earn tax relief.`,
  faqs: (h) => [
    { q: 'How much are braces for adults in Ireland?', a: `The prices on this page are the ones adults pay privately. Metal braces usually cost ${h.r('braces_metal')}. Some pages say “adult” beside the price, and most do not mention age. The adult medical card does not cover orthodontics (${h.src('ie_medcard_no_ortho', 'Citizens Information')}), so tax relief is the main help for an adult who pays income tax.` },
    { q: 'Are ceramic braces worth the extra money?', a: `You pay for looks. The brackets match the tooth, the wire still shows, and the job is the same. Comparing middle prices, the extra is about ${h.eur(R(h, 'braces_ceramic').milieu - R(h, 'braces_metal').milieu)}. One clinic even starts both types at the same price. Ask for the two figures side by side. If only the top teeth show when you talk, ask about ceramic above and metal below.` },
    { q: 'Can I spread the cost of braces over the treatment?', a: `Many people ask, because a course lasts a long time. Divided over 24 months, the middle price is about ${h.eur(R(h, 'braces_metal').milieu / 24)} a month. Ask the clinic whether it offers staged payments, what deposit it wants, and whether a lender is involved. Then compare the total you would repay with the cash price. If they differ, that gap is the cost of credit.` },
    { q: 'Do I need a referral or a paid assessment first?', a: 'You can ring a clinic and ask. What changes is the fee for that first look. Some Irish clinics publish a charge for an orthodontic consultation, while others say the first one is free. Ask if the charge comes off the total when you go ahead. Two paid opinions can still be good value on a bill this size.' },
    { q: 'What happens to the price if treatment runs over?', a: 'It depends on how the quote is written. A fixed fee covers the result, so extra months cost you nothing. A fee per visit, or a price for a set number of months, can grow. Ask for the words “until completion” on the plan, and ask about charges for broken brackets and missed appointments, since both are common over a long course.' },
  ],
  body: (h) => `<h2>Metal braces: the published fees</h2>
${h.tCliniques('braces_metal', 'Fixed metal braces, full course, in order of each clinic’s middle price')}
<p>Several clinics simply write “fixed braces”. We count those as metal, since that is the standard bracket, but you should ask. The lowest fees also tend to describe the easiest cases. One starting price is for mild crowding with a normal bite and nothing more.</p>
<p>Look at the width of each clinic’s own range. ${large(h)} at a single practice tells you that time drives the bill. A course of a year and a course of three years share the same brackets. What you are buying is the visits. So when you compare two quotes, put the expected length beside each price.</p>
<h2>Ceramic braces: fewer prices, similar work</h2>
${h.tCliniques('braces_ceramic', 'Ceramic or “white” braces, full course')}
<p>Read this table with care. The cheapest entry is a “from” price that says it includes appointments, retainers, a hygienist visit and whitening. One of the dearer ones is for a branded bracket system. A list of ${R(h, 'braces_ceramic').n} clinics cannot tell you what is normal across the country. It can tell you that a quote near ${h.eur(R(h, 'braces_ceramic').haut)} is at the upper end of what we could find.</p>
<h2>The cost around the braces</h2>
<p>The brackets are one line. A long course brings others, and a quote that looks low may have left them out.</p>
<ul>
<li><strong>Cleaning.</strong> Brushing is harder with wires. If you see a hygienist four times during the course, that usually adds ${h.r('hygienist', 4)}. With the braces, the total comes to ${suivi(h, 4)}. This is the bill the calculator starts with.</li>
<li><strong>Extractions.</strong> Some plans make room by removing teeth. A simple extraction usually costs ${h.r('extraction_simple')} each. Ask if your plan needs any, and how many.</li>
<li><strong>Retainers.</strong> They keep the result. Ask what the first pair costs, what a lost one costs, and if a wire behind the teeth is an option.</li>
<li><strong>Repairs.</strong> A bracket will probably come loose at some point. Find out if the repair visit is free.</li>
<li><strong>Fillings.</strong> Decay is treated before the brackets go on. A white filling usually costs ${h.r('filling_white')}.</li>
</ul>
<p>If you have enough PRSI, one clean a year can be much cheaper. The State puts ${h.o('ie_tbs_scale')} towards it, and the dentist may ask you for ${h.o('ie_tbs_scale_cap')} at most (${h.src('ie_tbs_scale_cap', 'fees set by regulation')}). Over a two-year course, that is two of your four visits. Check that your practice takes part before you book.</p>
<h2>Braces or aligners?</h2>
<p>The question is often put as comfort against price. Full Invisalign usually costs ${h.r('invisalign_full')}, against ${h.r('braces_metal')} for metal braces. The two ranges overlap a little. A cheap aligner clinic and an expensive braces clinic can give you the same figure.</p>
<p>So let the case decide first. Ask the dentist or orthodontist which method they would use if both cost the same. If the answer is “either”, price becomes a fair reason to choose, and metal usually wins. If the answer is “braces”, a cheaper aligner plan is no bargain. Our ${h.a('ie-invisalign-cost', 'Invisalign page')} shows what the aligner price depends on.</p>
<h2>What tax relief does to the bill</h2>
${h.table(['Course', 'Middle price', `Tax back at ${h.v('ie_med2_rate')}%`, 'After relief'], (['braces_metal', 'braces_ceramic'] as const).map((s) => [s === 'braces_metal' ? 'Metal braces' : 'Ceramic braces', h.m(s), h.eur(R(h, s).milieu * taux(h)), net(h, R(h, s).milieu)]), 'Relief on a course of braces in Ireland, with no insurer involved', ['l', 'r', 'r', 'r'])}
<p>Relief is a refund of income tax. It cannot be more than the tax you paid. Someone on a low income may get part of it, or none. Orthodontics qualifies; scaling, fillings and simple extractions do not (${h.src('ie_med2_no', 'Revenue')}). So ask the practice to keep the braces on their own line of the invoice, and to sign a Form Med 2 for them.</p>
<p>A course often runs across more than one tax year. Keep each receipt with its date. You have ${h.v('ie_med_deadline')} years to make a claim (${h.src('ie_med_deadline', 'Revenue')}), so a forgotten payment is not lost at once. If you share the cost with someone, or an insurer pays a part, read ${h.a('ie-dental-tax-relief', 'how Med 2 works')} before the first invoice.</p>
<h2>Checking the quote in your hand</h2>
<p>Start with the number of jaws. Most full prices are for both, but a lower one may cover a single arch. Then find the words that fix the price: “until completion”, “retainers included”, “all visits included”. If none of them appears, send a short email and ask. The reply is as useful as the plan.</p>
<p>Next, enter the total in the calculator, after removing anything your clinic includes. A result above the usual range is a reason to ask about difficulty and length, not proof of a bad deal. If the plan is mostly about the look of two or three front teeth, compare it with ${h.a('ie-veneers-cost', 'veneers and bonding')} too. They can be quicker, but they cover teeth where braces move them. Ask the dentist to show you, on a photo or a model, what each option would leave uncorrected.</p>`,
});
