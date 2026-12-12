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
  id: 'au-invisalign-cost', pays: 'AU', slug: 'invisalign-cost', order: 2, groupe: 'smile', nav: 'Invisalign and braces', card: 'Full and short aligner courses, the few published braces prices, and what extras refund.',
  postes: [{ soin: 'invisalign_full', q: 1 }, { soin: 'hygienist', q: 1 }],
  faits: ['cdbs_exclusions', 'extras_waiting', 'extras_rebate_881'],
  related: ['au-teeth-whitening-cost', 'au-veneers-cost', 'au-dental-costs-medicare-and-extras'],
  title: 'Invisalign Cost Australia 2026, Compared With Braces',
  description: 'Invisalign cost in Australia in 2026 for a full or a short course, next to the few braces prices clinics publish, with retainers and extras refunds explained.',
  h1: 'Invisalign cost in Australia, next to the cost of braces',
  intro: (h) => `A full course of Invisalign usually costs ${h.r('invisalign_full')} in Australia. Short courses start at ${h.eur(R(h, 'invisalign_lite').bas)}. Braces run from ${h.bh('braces_metal')}, but very few clinics print a price.`,
  resume: (h) => `Full Invisalign treatment, or a similar clear aligner, usually costs ${h.r('invisalign_full')} in Australia, with a middle price of ${h.m('invisalign_full')} in Australian dollars. That comes from ${h.n('invisalign_full')}. A short course, for a small problem, runs from ${h.bh('invisalign_lite')} at ${h.M.cliniques(R(h, 'invisalign_lite').n)}. Metal braces run from ${h.bh('braces_metal')}, on ${h.M.cliniques(R(h, 'braces_metal').n)} only, too few to call any of it normal. The aligner brand matters less to the bill than two other things: how much your teeth must move, and what the price holds. Some clinics include scans and retainers, others add them at the end. The dental scheme for children leaves orthodontic work out. Extras policies may refund part of it, after a wait that is generally a year or more. Get the total from first scan to last retainer on one page, then compare that figure and no other.`,
  faqs: (h) => [
    { q: 'How much does Invisalign cost per month in Australia?', a: `Divide the full price by the number of months, then add any fee for the plan. For example, ${h.m('invisalign_full')} spread over 24 months with no interest is ${h.eur(R(h, 'invisalign_full').milieu / 24)} a month. A clinic that shows you only the monthly figure should also give the deposit and the total repaid. Ask what happens to the payments if treatment ends early, or if it takes longer than planned.` },
    { q: 'Are braces covered by Medicare for children in Australia?', a: `The Child Dental Benefits Schedule does not pay for ${h.src('cdbs_exclusions', 'orthodontic work')}. You can still use it for the check-ups, cleans and fillings that a child may need before braces go on, if your family qualifies. That leaves more room in the budget. For the braces, look at your extras policy, and check the waiting period before you book the first orthodontic visit.` },
    { q: 'What will my health fund give back for braces or aligners?', a: `CHOICE compared singles policies and found an average refund of ${h.o('extras_rebate_881')} for a course of braces, with a spread from ${ecart(h, 'extras_rebate_881')} (${h.src('extras_rebate_881', 'CHOICE')}). Yearly limits then apply, and many funds pay over several years. Ask your fund for two numbers: the most it pays for orthodontics in a lifetime, and how much of that it releases each year.` },
    { q: 'Is a dentist cheaper than an orthodontist for Invisalign?', a: `In our list the one price from a specialist orthodontist is the highest, at ${de(h, 'invisalign_full', 'Smile Solutions')}, with retainers included. One price proves nothing about the rest, since most orthodontists do not publish theirs. The fair comparison is to have both look at you. If both say the case is simple, the cheaper plan may do. If the orthodontist sees a bite problem the dentist did not mention, you have learnt why.` },
    { q: 'What do lost or broken aligners cost?', a: 'We found no Australian price for a replacement tray, so it is a question for the first visit. Ask how many replacements are free, what one costs after that, and if you should move on to the next tray or go back to the last one. Ask the same about a final round of extra aligners if your teeth have not finished moving when the planned set runs out.' },
  ],
  body: (h) => `<h2>Invisalign cost in Australia at each clinic</h2>
${h.tCliniques('invisalign_full', 'Full aligner treatment.')}
<p>Not every name here is Invisalign. Fix Dental and Smile More say “aligners” without a brand, and Sydney Smile Centre offers Invisalign or Angel. If the brand matters to you, ask. If it does not, ask anyway, because a price for one brand should not be defended with the reputation of another.</p>
<p>The 70 Pitt Street range covers every kind of case, and the clinic puts its average at ${dit(h, 'invisalign_full', 'The Dentist', /average \$([\d,]+)/)}. So its low figure belongs to easy cases. Other clinics, in Canberra and Sydney, print one range for all their packages from the shortest to the longest. We left those out, since nobody could tell you where a full course sits inside it.</p>
<h2>What the price includes: scans, retainers, the end of treatment</h2>
${h.table(['Clinic', 'Retainers', 'What else its page says'], [
    ['Melbourne Dental Studio', 'One set included', 'Diagnostics included'],
    ['Smile Solutions, Melbourne', 'Included', `${dit(h, 'invisalign_full', 'Smile Solutions', /\$([\d,]+) paid in full/)} if you pay in full`],
    ['Smile More, Gold Coast', `${dit(h, 'invisalign_full', 'Smile More', /retainers \$(\d+)/)} each, extra`, 'Brand not named'],
    ['Sydney Smile Centre', `${dit(h, 'invisalign_full', 'Sydney Smile', /\$(\d+) retainers/)}, extra`, 'Fixed wire also extra'],
    ['70 Pitt Street, Sydney', 'Extra', 'One range for all cases'],
  ], 'Retainers: in or out of the price.', ['l', 'l', 'l'])}
<p>A retainer is the piece you wear afterwards so that the teeth stay put. You will need one, probably for years, and it wears out. If a quote is silent, add the price of two sets before you compare. That can wipe out a difference of several hundred dollars between two clinics.</p>
<p>Paying at once can help too. Smile Solutions takes off ${h.eur(R(h, 'invisalign_full').haut - Number(L(h, 'invisalign_full', 'Smile Solutions')[0].quoi.match(/\$([\d,]+) paid in full/)![1].replace(',', '')))} for it. Ask your clinic if it does the same, but keep in mind that money paid up front is harder to get back if you stop.</p>
<h2>Short courses: smaller job, smaller bill, sometimes</h2>
${h.tCliniques('invisalign_lite', 'Short aligner treatment.')}
<p>The names vary: Lite, Express, Go, light. What counts is the number of aligners. At Smile Solutions, the version with up to 14 costs ${de(h, 'invisalign_lite', 'Smile Solutions')}, and the one with 7 costs ${dit(h, 'invisalign_lite', 'Smile Solutions', /Express \(7 aligners\) \$([\d,]+)/)}. At Seddon Dental in Melbourne, the short course is ${de(h, 'invisalign_lite', 'Seddon')} against ${de(h, 'invisalign_full', 'Seddon')} for the long one, so the saving can be small.</p>
<p>A short course makes sense for one crooked tooth or a little gap. It is a poor buy if you reach the last tray and need a second course. Ask to see the plan on the screen, with the final position of each tooth, and ask who pays if the result stops short of it.</p>
<h2>Braces: what little is published</h2>
${h.tSoins(['braces_metal', 'braces_ceramic', 'invisalign_full', 'invisalign_lite'], 'Braces and aligners side by side, per course.')}
<p>Read the braces lines with care. Paramount Dental in Sydney prints the same floor price, ${de(h, 'braces_metal', 'Paramount')}, for metal and for ceramic. It is so far below the others that you should expect a simple case or a part of the work. Gorgeous Smiles gives ${de(h, 'braces_metal', 'Gorgeous')} for metal and ${de(h, 'braces_ceramic', 'Gorgeous')} for ceramic. Seddon Dental says about ${de(h, 'braces_metal', 'Seddon')} for both jaws.</p>
<p>Take Seddon alone, because it prices both methods. Its braces cost about the same as its full aligner course. At Gorgeous Smiles, too, the two ranges overlap. Nothing we read supports the idea that one is always the bargain. Orthodontists do most of the braces work and rarely show a fee online, so you will have to ask for yours.</p>
<h3>Which one to price first</h3>
<p>Braces are fixed, so nothing gets lost and nobody has to remember to wear them. That suits many teenagers. Aligners come out for meals and for brushing, and they only work when they are in. If you know you will leave them in a drawer, the cheaper plan is the one that gets finished.</p>
<p>Ask for both prices at the same visit. If only one is offered, ask why the other does not fit your teeth.</p>
<h2>What your extras may take off</h2>
<p>Orthodontics is among the major items in most policies, with a waiting period that is generally ${h.src('extras_waiting', '12 months or more')}. If your child will need braces in two years, the date you join matters more than the brand of the fund.</p>
<p>Take the average refund from CHOICE, ${h.o('extras_rebate_881')}, and the middle price of a full aligner course. You would still pay ${h.eur(R(h, 'invisalign_full').milieu - h.v('extras_rebate_881'))}. That is a rough guide only: the average is for braces on singles policies, and your own limit may be lower. Add up the premiums over the waiting period as well. If they pass the refund, the policy is not paying for your teeth. The page on ${h.a('au-dental-costs-medicare-and-extras', 'Medicare and extras')} shows how to do that sum.</p>
<h2>Before and after the aligners</h2>
<p>Teeth are cleaned and checked first, and a cavity is treated first. A scale and clean usually costs ${h.r('hygienist')} when billed alone; the calculator adds one to the course. Later you may want to lighten the colour. Wait until the teeth have stopped moving, and look at ${h.a('au-teeth-whitening-cost', 'whitening prices')} then. One Canberra clinic puts a home kit in its aligner package, so ask if yours does.</p>
<p>Some people are offered ${h.a('au-veneers-cost', 'veneers')} as a faster road to straight-looking teeth. Six porcelain ones usually cost ${h.r('veneer_porcelain', 6)}, and the tooth under each is reshaped for good. Aligners move what you have. If your teeth are healthy and only crooked, get the price of moving them before the price of covering them.</p>
<h2>Is your quote reasonable?</h2>
<p>For a full course, below ${h.eur(R(h, 'invisalign_full').q1)} check for retainers, scans and extra trays. Above ${h.eur(R(h, 'invisalign_full').q3)}, ask what makes your case long. Any honest answer will be about your teeth: crowding, bite, or a tooth that must turn. “That is the Invisalign price” is not an answer, because each clinic sets its own.</p>`,
});
