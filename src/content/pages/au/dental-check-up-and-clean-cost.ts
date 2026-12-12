import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** One clinic's published price, « from » kept. */
const de = (h: Helpers, s: Soin, qui: string, i = 0) => { const l = L(h, s, qui)[i]; return h.M.affiche(l.min, l.max, l.des, 'AU'); };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = L(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1].replace(/,/g, ''))); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;
/** « Range 225-1518 » in the note of an official fact. */
const ecart = (h: Helpers, id: 'extras_rebate_615' | 'extras_rebate_417' | 'extras_rebate_881' | 'extras_rebate_114' | 'extras_rebate_012' | 'ada2022_615' | 'ada2022_311' | 'ada2022_711' | 'ada2022_531') => { const m = h.P.officiel[id].note.match(/Range (\d+)-(\d+)/)!; return h.M.plage(Number(m[1]), Number(m[2]), 'AU'); };

export default definePage({
  id: 'au-dental-check-up-and-clean-cost', pays: 'AU', slug: 'dental-check-up-and-clean-cost', order: 12, groupe: 'teeth', nav: 'Check-up and clean', card: 'What a first visit includes, when X-rays are extra, and how much a health fund gives back.',
  postes: [{ soin: 'checkup_new', q: 1 }, { soin: 'xray_small', q: 2 }],
  faits: ['ada2022_011', 'ada2022_012', 'ada2022_022', 'ada2022_114', 'ada2022_121', 'extras_rebate_012', 'extras_rebate_114', 'cdbs_88011', 'cdbs_88012', 'cdbs_88111', 'cdbs_88114', 'cdbs_88115', 'cdbs_88121'],
  related: ['au-tooth-filling-cost', 'au-teeth-whitening-cost', 'au-dental-costs-medicare-and-extras', 'au-home'],
  title: 'Dental Check Up Cost Australia 2026: Exam, Clean, X-Ray',
  description: 'Dental check up cost in Australia in 2026: the first visit with a scale and clean, what X-rays and fluoride add, and what health funds and Medicare give back.',
  h1: 'Dental check-up and clean cost in Australia',
  intro: (h) => `A dental check-up with a clean usually costs ${h.r('checkup_new')} for a new patient in Australia. An exam on its own can be far less: Seddon Dental in Melbourne asks ${de(h, 'checkup_new', 'Seddon')}.`,
  resume: (h) => `A first dental check-up in Australia usually costs ${h.r('checkup_new')}, with a middle price of ${h.m('checkup_new')} in Australian dollars. At most of the clinics we read, that is a package: the exam, a scale and clean, and often two small X-rays or a fluoride treatment. Billed alone, a clean usually costs ${h.r('hygienist')} and a small X-ray ${h.r('xray_small')}. So the first thing to ask is what the advertised price contains, since two offers that look alike can differ by an X-ray or two. If you have extras cover, CHOICE found average refunds of ${h.o('extras_rebate_012')} for a regular exam and ${h.o('extras_rebate_114')} for a scale and clean, on singles policies. Children who qualify for the Medicare dental scheme can have both paid from their budget. The visit is a small bill that often leads to a larger one, so leave with a written plan and no pressure to book the same day.`,
  faqs: (h) => [
    { q: 'How much is a dentist visit without insurance in Australia?', a: `For a first visit with a clean, usually ${h.r('checkup_new')}. We read ${h.n('checkup_new')}. If that is too much now, ask for the exam alone, with any X-ray priced apart, and book the clean for later. You can also ask the practice if it has a new patient offer. Smile More on the Gold Coast, for instance, prints one at ${de(h, 'checkup_new', 'Smile More')} with the clean included.` },
    { q: 'Is the new patient special a real saving?', a: `Sometimes. 70 Pitt Street in Sydney shows ${de(h, 'checkup_new', 'The Dentist')} in place of ${dit(h, 'checkup_new', 'The Dentist', /listed at \$(\d+)/)}. That is a large cut on its own price, and it is still above the usual range in our list. Compare the offer with other clinics and not with the crossed-out figure. Then ask what the second visit will cost, because that is the price you will pay from then on.` },
    { q: 'Do I need X-rays at every check-up?', a: `No single rule fits everybody, so ask why they are proposed today and when you had the last ones. If a previous dentist took some recently, have them sent over. They are yours to share. A small X-ray is usually ${h.r('xray_small')}, so two or four of them change the bill. The answer you want is about your teeth, such as an old filling to check, and not “we always do”.` },
    { q: 'What is the difference between items 011, 012 and 114?', a: `In our words: 011 is the first full exam, 012 the regular one for a patient the dentist already knows, and 114 the removal of hard deposits. They are separate numbers, so your health fund refunds each one by itself. If you paid a package price, ask for an invoice that shows the split. Without it, the fund may pay for one item when you were owed for several.` },
    { q: 'How often should I pay for a scale and clean?', a: 'As often as your gums need it, and that varies from one mouth to another. Ask the dentist to tell you what they saw: bleeding, deposits, pockets. Someone with healthy gums may be fine with fewer visits than the reminder messages suggest. Someone with gum disease may need more. Ask what would happen if you came back in nine or twelve months, and let the reply guide you.' },
  ],
  body: (h) => `<h2>Dental check up cost in Australia, with what it includes</h2>
${h.table(['Clinic', 'Price', 'Clean', 'X-rays'], [
    ['Seddon Dental, Melbourne', de(h, 'checkup_new', 'Seddon'), 'No', 'No'],
    ['Smile More, Gold Coast', de(h, 'checkup_new', 'Smile More'), 'Yes', 'Not stated'],
    ['Sydney Smile Centre', de(h, 'checkup_new', 'Sydney Smile'), 'Yes', `No, ${dit(h, 'checkup_new', 'Sydney Smile', /x-rays \$(\d+) each/)} each`],
    ['Fix Dental, Brisbane', de(h, 'checkup_new', 'Fix'), 'Yes', 'Yes'],
    ['Civic Gentle, Canberra', de(h, 'checkup_new', 'Civic'), 'Yes, with fluoride', 'Two'],
    ['Churchill, Adelaide', de(h, 'checkup_new', 'Churchill'), 'Yes', 'Yes'],
    ['Gorgeous Smiles, Melbourne', de(h, 'checkup_new', 'Gorgeous'), 'Yes', 'Yes'],
    ['Hobart Dental & Implant Centre', de(h, 'checkup_new', 'Hobart'), 'Yes, with fluoride', 'Yes'],
    ['70 Pitt Street, Sydney', de(h, 'checkup_new', 'The Dentist'), 'Yes, with fluoride', 'Yes'],
  ], 'First visits for a new patient: the price and its contents.', ['l', 'r', 'l', 'l'])}
<p>Read the second and fourth columns together. Sydney Smile Centre looks cheaper than Fix Dental until you add two X-rays. Then it costs ${h.eur(L(h, 'checkup_new', 'Sydney Smile')[0].min + 2 * L(h, 'xray_small', 'Sydney Smile')[0].min)} against ${de(h, 'checkup_new', 'Fix')}. A package with everything in it is easier to judge, and gives you no surprise at the desk.</p>
<p>Dental Embassy in Canberra is not in this table, as it sells three levels: a short first visit at ${dit(h, 'checkup_new', 'Dental Embassy', /\$(\d+) 30-minute/)}, a check-up and clean at ${dit(h, 'checkup_new', 'Dental Embassy', /\$(\d+) check-up/)}, and a full assessment at ${dit(h, 'checkup_new', 'Dental Embassy', /\$(\d+) full/)}. If your clinic offers levels too, ask what the top one finds that the middle one would miss.</p>
<details><summary>The same prices, with towns</summary>
${h.tCliniques('checkup_new', 'New patient check-up, by clinic.')}
</details>
<h2>Bought separately: exam, clean, X-ray</h2>
${h.tSoins(['checkup_regular', 'hygienist', 'xray_small'], 'The parts of a visit. The regular check-up rests on fewer than five clinics and may include the clean.')}
<p>The regular check-up line is hard to use. Churchill and Gorgeous Smiles include a clean in it. Modern Dentistry in Canberra prints ${de(h, 'checkup_regular', 'Modern')} for a visit with fluoride and two X-rays, and ${dit(h, 'checkup_regular', 'Modern', /\$(\d+) without x-rays/)} without the X-rays. So the second visit is not always cheaper than the first, whatever the new patient offer led you to think.</p>
<p>A clean can also mean two things. One is a polish to take off stains. The other is scaling, to remove what brushing cannot. If your gums are in poor shape, the dentist may want several sessions and a different item number. That is gum treatment, and it needs its own quote.</p>
<h2>How it compares with the 2022 fee survey</h2>
${h.table(['Item', 'In plain words', 'Average fee, 2022'], [
    ['011', 'First full exam', h.o('ada2022_011')],
    ['012', 'Regular exam', h.o('ada2022_012')],
    ['022', 'One small X-ray', h.o('ada2022_022')],
    ['114', 'Scale and clean', h.o('ada2022_114')],
    ['121', 'Fluoride', h.o('ada2022_121')],
  ], 'Average private fees in the dental association’s 2022 survey, as quoted by CHOICE. The wording is ours.', ['l', 'l', 'r'])}
<p>Add up a first exam, two X-rays, a clean and fluoride, and you reach ${h.eur(h.v('ada2022_011') + 2 * h.v('ada2022_022') + h.v('ada2022_114') + h.v('ada2022_121'))} at those averages (${h.src('ada2022_011', 'CHOICE')}). Civic Gentle sells the same contents for ${de(h, 'checkup_new', 'Civic')} today, and the Hobart clinic for ${de(h, 'checkup_new', 'Hobart')}. So a package can be cheaper than its parts, even four years on. The survey is old, and no newer one is public, so use it as a sanity check and not as a rate.</p>
<h2>What comes back to you</h2>
<h3>From your extras</h3>
<p>CHOICE gives the average refund on singles policies (${h.src('extras_rebate_114', 'CHOICE')}): ${h.o('extras_rebate_012')} for item 012, with a spread of ${ecart(h, 'extras_rebate_012')}, and ${h.o('extras_rebate_114')} for item 114, from ${ecart(h, 'extras_rebate_114')}. Together that makes ${h.eur(h.v('extras_rebate_012') + h.v('extras_rebate_114'))}. Set against the middle price of a visit, it leaves ${h.eur(R(h, 'checkup_new').milieu - h.v('extras_rebate_012') - h.v('extras_rebate_114'))} for you. Ask your fund if it pays more at certain dentists, and get that list before you book.</p>
<h3>From Medicare, for children who qualify</h3>
<p>For services up to 31 December 2026, the children’s scheme has these benefits (${h.src('cdbs_88011', 'NSW Health')}).</p>
${h.table(['Service', 'Benefit'], [
    ['First full exam', h.o('cdbs_88011')], ['Regular exam', h.o('cdbs_88012')], ['Removing plaque and stains', h.o('cdbs_88111')], ['Removing hard deposits, first visit', h.o('cdbs_88114')], ['Removing hard deposits, later visit', h.o('cdbs_88115')], ['Fluoride', h.o('cdbs_88121')],
  ], 'What the scheme pays, in our words.', ['l', 'r'])}
<p>If the dentist accepts these amounts in full, you pay nothing. If not, you pay the gap. Ask “Do you bulk bill the child dental scheme?” before the appointment. The rules on age and payments are on our page about ${h.a('au-dental-costs-medicare-and-extras', 'Medicare and extras')}.</p>
<h2>When the check-up turns into a plan</h2>
<p>You came for a clean and leave with a list. That is normal, and you need not decide on the spot. Ask the dentist to show you each problem on the screen, and to rank them. A cavity that has reached the inner layer is urgent. A stain in a groove may only need watching.</p>
<p>A first ${h.a('au-tooth-filling-cost', 'filling')} usually costs ${h.r('filling_white')}. If the list has several, plus a crown, take the paper home and put it in the calculator on ${h.a('au-home', 'our Australian page')}. Ask for a copy of the X-rays as well. With those two things, another dentist can give you a second opinion for the price of an exam.</p>
<p>Be careful with extras sold at the end of a visit, such as a whitening kit or a special rinse. They may be fine. You can also find their price at home and buy later. If colour was on your mind, read about ${h.a('au-teeth-whitening-cost', 'whitening')} after the clean, when you can see your real shade.</p>
<h2>Before you book, ask for four answers</h2>
<ol>
<li>Is the clean included, and is it done on the same day?</li>
<li>How many X-rays are in the price, and what does one more cost?</li>
<li>Will the invoice show item numbers, and can I claim at the desk?</li>
<li>What will the next check-up cost, once I am no longer new?</li>
</ol>
<p>Anything up to ${h.eur(R(h, 'checkup_new').q3)} for the full package is common. Past that, look for a longer appointment or a full set of images in the description. If there is nothing of the kind, you are paying for the address.</p>`,
});
