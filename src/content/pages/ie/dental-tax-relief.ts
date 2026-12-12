import { definePage, type Helpers } from '../../../lib/guide-types';
type S = Parameters<Helpers['r']>[0];
type Bill = Parameters<Helpers['M']['total']>[0];
const taux = (h: Helpers) => h.v('ie_med2_rate') / 100;
const M = (h: Helpers, x: Bill) => h.M.total(x, 'IE')!.milieu;
const b1 = (soin: S, q = 1): Bill => [{ soin, q }];
const OUI: Bill = [{ soin: 'crown', q: 2 }];
const NON: Bill = [{ soin: 'filling_white', q: 2 }, { soin: 'hygienist', q: 1 }];
const ligne = (h: Helpers, nom: string, x: Bill) => { const m = M(h, x); return [nom, h.eur(m), h.eur(m * taux(h)), h.eur(m * (1 - taux(h)))]; };
export default definePage({
  id: 'ie-dental-tax-relief', pays: 'IE', slug: 'dental-tax-relief', order: 8, groupe: 'paying',
  nav: 'Tax relief, PRSI and medical card', card: 'What Med 2, PRSI and the medical card each pay for, with the sums worked out.',
  postes: [...OUI, ...NON],
  faits: ['ie_med2_rate', 'ie_med2_yes', 'ie_med2_no', 'ie_med_deadline', 'ie_med_laser', 'ie_med_glasses', 'ie_tbs_exam', 'ie_tbs_exam_fee', 'ie_tbs_scale', 'ie_tbs_scale_cap', 'ie_tbs_perio', 'ie_tbs_sight', 'ie_tbs_glasses_sv', 'ie_tbs_glasses_vari', 'ie_tbs_contacts_medical', 'ie_tbs_prsi_under21', 'ie_tbs_prsi_21_28', 'ie_tbs_prsi_29_65', 'ie_tbs_2027', 'ie_medcard_dental', 'ie_medcard_no_ortho', 'ie_medcard_eye'],
  related: ['ie-dental-crown-cost', 'ie-dental-implants-cost', 'ie-braces-cost', 'ie-laser-eye-surgery-cost'],
  title: 'Dental Tax Relief Ireland 2026: Med 2, PRSI, Medical Card',
  description: 'Dental tax relief in Ireland in 2026: which treatments count for Form Med 2, worked sums on real clinic prices, and what PRSI and the medical card pay first.',
  h1: 'Tax relief, PRSI and medical card: who pays for your teeth in Ireland',
  intro: (h) => `Dental tax relief in Ireland gives you back ${h.v('ie_med2_rate')}% of crowns, root canals, implants, braces and veneers through income tax. Fillings, cleaning and simple extractions do not count, but PRSI may pay for a clean.`,
  resume: (h) => `Three schemes can lower a dental bill in Ireland, and each covers different work. Income tax relief gives back ${h.v('ie_med2_rate')}% of non-routine treatment: crowns, veneers, root canals, gum treatment, implants, orthodontics, bridges and impacted wisdom teeth removed by surgery. Your dentist signs Form Med 2, which you keep as proof. On a crown at the middle price of ${h.m('crown')}, the relief is ${h.eur(M(h, b1('crown')) * taux(h))}. PRSI covers the routine side: a free exam once a calendar year, and ${h.o('ie_tbs_scale')} towards a scale and polish, for which you then pay ${h.o('ie_tbs_scale_cap')} at most. The medical card gives adults an exam, extractions, two fillings and a clean each year, and a root canal on a front tooth. None of the three gives money back on a private filling. You can use PRSI for the exam and tax relief for the crown that follows.`,
  faqs: (h) => [
    { q: 'Is it a Med 1 or a Med 2 that I need?', a: `Med 2, and only for dental work. It is the form your dentist signs to show which non-routine treatment you had. Med 1 was the old claim form for health expenses in general, and Revenue says it is no longer available (${h.src('ie_med_deadline', 'how to claim')}). Today the claim itself is made online, through myAccount or ROS. The Med 2 stays with you in case Revenue asks.` },
    { q: 'How far back can I claim dental expenses in Ireland?', a: `${h.v('ie_med_deadline')} years. Look for old crowns, braces and root canals that you never claimed, then ask the practice for a signed Med 2 for each. A crown at the middle price is worth ${h.eur(M(h, b1('crown')) * taux(h))}, so one forgotten invoice pays for the hour it takes. Do the oldest year first, since that is the one you would lose.` },
    { q: 'Can I get relief if my insurance paid part of the bill?', a: `Only on the part you paid yourself. Say your policy refunds a quarter of a full Invisalign treatment at ${h.m('invisalign_full')}. You are left with ${h.eur(M(h, b1('invisalign_full')) * 0.75)}, and the relief is ${h.v('ie_med2_rate')}% of that, or ${h.eur(M(h, b1('invisalign_full')) * 0.75 * taux(h))}. Claim from the insurer first, so that you know the right figure.` },
    { q: 'My partner has never worked. Can they use my PRSI?', a: `A dependent spouse or partner can qualify on your record (${h.src('ie_tbs_prsi_29_65', 'Treatment Benefit Scheme')}). That opens the free exam and the cheaper clean to them as well. Check before the visit, not after it: if it turns out that your partner does not qualify, the practice can ask for its private price. The contributions needed depend on age, as the table above shows.` },
    { q: 'Are dentures tax deductible in Ireland?', a: `No. Revenue treats dentures as routine care, with fillings, cleaning and extractions (${h.src('ie_med2_no', 'dental expenses')}). A full denture usually costs ${h.r('denture_full_arch')} for one jaw, and nothing comes back. Medical card holders should ask their dentist to apply for approval first. Bridges and implants do qualify, so compare the prices after relief.` },
  ],
  body: (h) => `<h2>Which scheme pays for which treatment</h2>
${h.table(['Treatment', 'Usual private price', 'Tax relief', 'PRSI', 'Medical card (adult)'], [
    ['Exam', h.r('checkup_new'), 'Not listed', 'Free once a year', 'Free once a year'],
    ['Scale and polish', h.r('hygienist'), 'No', `You pay ${h.o('ie_tbs_scale_cap')} at most`, 'Once a year'],
    ['White filling', h.r('filling_white'), 'No', 'Not listed', 'Two fillings a year'],
    ['Simple extraction', h.r('extraction_simple'), 'No', 'Not listed', 'Yes'],
    ['Root canal, front tooth', h.r('root_canal_front'), 'Yes', 'Not listed', 'One a year, first stage'],
    ['Root canal, molar', h.r('root_canal_molar'), 'Yes', 'Not listed', 'No'],
    ['Crown', h.r('crown'), 'Yes', 'Not listed', 'Not listed'],
    ['Implant with its crown', h.r('implant_single'), 'Yes', 'Not listed', 'Not listed'],
    ['Metal braces', h.r('braces_metal'), 'Yes', 'Not listed', 'No'],
    ['Full denture, one jaw', h.r('denture_full_arch'), 'No', 'Not listed', 'With approval'],
  ], 'Who helps with what in Ireland, beside the usual private price', ['l', 'r', 'l', 'l', 'l'])}
<p>Read it by row before your next visit. The routine rows lean on PRSI and the medical card. The expensive rows lean on tax. A filling falls between the two for anyone without a card: you pay it in full.</p>
<h2>Dental tax relief in Ireland on real prices</h2>
<p>The sum is short: take what you paid, remove what an insurer refunded, and multiply by ${h.v('ie_med2_rate')}%. Here it is on the middle prices we read in Ireland.</p>
${h.table(['Treatment', 'You pay', 'Tax back', 'Real cost'], [
    ligne(h, 'One crown', b1('crown')), ligne(h, 'Molar root canal and crown', [{ soin: 'root_canal_molar', q: 1 }, { soin: 'crown', q: 1 }]), ligne(h, 'Bridge of three units', b1('bridge_unit', 3)), ligne(h, 'Implant with its crown', b1('implant_single')), ligne(h, 'Metal braces', b1('braces_metal')), ligne(h, 'Full jaw on implants', b1('implant_all_on_4')),
  ], 'Relief at the middle price, for someone who paid enough income tax', ['l', 'r', 'r', 'r'])}
<h3>A mixed bill, line by line</h3>
<p>Most plans mix both kinds of work. Take two crowns, two white fillings and one clean, as in the calculator above. The middle total is ${h.eur(M(h, [...OUI, ...NON]))}. Only the crowns count, so relief applies to ${h.eur(M(h, OUI))} and not to the ${h.eur(M(h, NON))} of routine work. You get ${h.eur(M(h, OUI) * taux(h))} back. The real cost is ${h.eur(M(h, [...OUI, ...NON]) - M(h, OUI) * taux(h))}.</p>
<p>That is why one round total on an invoice is a problem. Ask for each treatment on its own line. If the clean goes through PRSI, the bill drops again.</p>
<h3>The limit people forget</h3>
<p>Relief is income tax coming back to you. If your income was low and you paid less tax than the relief is worth, you get only what you paid. A student who pays for an implant may receive nothing. Check the tax on your statement for that year before you count on the money, above all if a clinic has shown you an “after tax” price.</p>
<h2>How to claim with Form Med 2</h2>
<ol>
<li>Before treatment, ask which items on the plan qualify. ${h.src('ie_med2_yes', 'Revenue’s list')} names the treatments.</li>
<li>When you pay, ask for an itemised receipt and a signed Med 2.</li>
<li>Wait for any insurance refund and take it off.</li>
<li>Enter the rest online, through myAccount, or through ROS if you file your own return.</li>
<li>Keep the form and the receipts. You do not send them unless Revenue asks.</li>
</ol>
<p>You have ${h.v('ie_med_deadline')} years (${h.src('ie_med_deadline', 'Revenue')}). Extractions need care. A simple one is routine and does not count, while surgery for an impacted wisdom tooth does. If yours was surgical, see that the form says so.</p>
<h2>PRSI: use it every calendar year</h2>
<p>The Treatment Benefit Scheme is for people with enough social insurance. The dentist gets ${h.o('ie_tbs_exam_fee')} from the State for your exam, and you pay nothing for it (${h.src('ie_tbs_exam', 'Department of Social Protection')}). For a scale and polish, the State pays ${h.o('ie_tbs_scale')} and caps your part at ${h.o('ie_tbs_scale_cap')} (${h.src('ie_tbs_scale', 'S.I. No. 23 of 2026')}). A private visit for cleaning usually costs ${h.r('hygienist')}.</p>
<p>If you need gum treatment instead, the State pays ${h.o('ie_tbs_perio')}, and the rest of the price is not capped. You can have one or the other in a year, not both. Ask for the remaining amount first. Gum treatment is also on the tax relief list, so keep that receipt.</p>
${h.table(['Your age', 'Paid contributions since you started work', 'Also needed'], [
    ['Under 21', String(h.v('ie_tbs_prsi_under21')), 'Nothing more'],
    ['21 to 28', String(h.v('ie_tbs_prsi_21_28')), `${h.v('ie_tbs_prsi_21_28')} paid or credited in the governing year, or 26 paid in each of two years`],
    ['29 to 65', String(h.v('ie_tbs_prsi_29_65')), `${h.v('ie_tbs_prsi_21_28')} paid or credited in the governing year, or 26 paid in each of two years`],
  ], 'PRSI record needed for Treatment Benefit', ['l', 'r', 'l'])}
<p>For a claim made in 2026, the governing year is 2024. The exam is counted by calendar year, so book before the end of December if you have not had yours. We found no change to these benefits on the ${h.src('ie_tbs_2027', 'Budget 2027 page')}.</p>
<h2>The medical card: what it does and where it stops</h2>
<p>Card holders aged 16 or over get a free exam, two fillings and a clean each year, and extractions when they are needed. One first-stage root canal a year is covered, on front teeth. Dentures need approval (${h.src('ie_medcard_dental', 'Citizens Information')}). Orthodontics for adults is out (${h.src('ie_medcard_no_ortho', 'same page')}).</p>
<p>The weak point is the back of the mouth. A card holder with a bad molar can have it removed at no charge, or pay ${h.r('root_canal_molar')} privately to keep it. If you are in that position, ask for both prices and read the page on ${h.a('ie-root-canal-cost', 'root canals')}. If you need three fillings, ask whether one can wait until January.</p>
<h2>Eyes follow the same logic</h2>
<p>PRSI gives a free sight test every second calendar year (${h.src('ie_tbs_sight', 'S.I. No. 24 of 2026')}). It also puts ${h.o('ie_tbs_glasses_sv')} towards single vision glasses, or ${h.o('ie_tbs_glasses_vari')} towards bifocals or varifocals. Contact lenses needed on medical grounds can get up to ${h.o('ie_tbs_contacts_medical')}. The medical card covers an eye exam every two years and standard glasses (${h.src('ie_medcard_eye', 'Citizens Information')}).</p>
<p>Tax relief skips all of that. Glasses, contact lenses and routine tests are excluded. ${h.src('ie_med_laser', 'Laser treatment')} for poor sight is accepted, which is worth a lot on a ${h.a('ie-laser-eye-surgery-cost', 'laser eye surgery bill')}.</p>
<h2>The order that costs you least</h2>
<p>Start with the free exam, on the card or on PRSI, and ask for a written plan. Have the clean done under the same scheme. Then split the rest of the plan in two lists: work that earns relief and work that does not. Shop around hardest for the second list, because you pay every euro of it. For the first, compare ${h.a('ie-dental-crown-cost', 'crown')} or ${h.a('ie-dental-implants-cost', 'implant')} prices before tax, since relief takes the same share off every clinic’s fee.</p>`,
});
