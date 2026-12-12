import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** One clinic's published price, « from » kept. */
const de = (h: Helpers, s: Soin, qui: string, i = 0) => { const l = L(h, s, qui)[i]; return h.M.affiche(l.min, l.max, l.des, 'AU'); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'AU')!; return h.M.plage(t.bas, t.haut, 'AU'); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;
/** « Range 225-1518 » in the note of an official fact. */
const ecart = (h: Helpers, id: 'extras_rebate_615' | 'extras_rebate_417' | 'extras_rebate_881' | 'extras_rebate_114' | 'extras_rebate_012' | 'ada2022_615' | 'ada2022_311' | 'ada2022_711' | 'ada2022_531') => { const m = h.P.officiel[id].note.match(/Range (\d+)-(\d+)/)!; return h.M.plage(Number(m[1]), Number(m[2]), 'AU'); };

export default definePage({
  id: 'au-tooth-filling-cost', pays: 'AU', slug: 'tooth-filling-cost', order: 13, groupe: 'teeth', nav: 'White filling', card: 'One small filling or several, what surfaces do to the price, and when a crown is proposed.',
  postes: [{ soin: 'filling_white', q: 3 }],
  faits: ['ada2022_521', 'ada2022_531', 'cdbs_88531', 'cdbs_88532', 'cdbs_88161', 'extras_waiting'],
  related: ['au-dental-crown-cost', 'au-root-canal-cost', 'au-dental-check-up-and-clean-cost', 'au-dental-costs-medicare-and-extras'],
  title: 'Tooth Filling Cost Australia 2026: White Filling Prices',
  description: 'Tooth filling cost in Australia in 2026 for a small white filling or several, what extra surfaces do to the price, and what is paid for children who qualify.',
  h1: 'Tooth filling cost in Australia, from one surface up',
  intro: (h) => `A small white tooth filling usually costs ${h.r('filling_white')} in Australia. Larger ones cost more, because most dentists charge by the number of tooth surfaces they rebuild.`,
  resume: (h) => `A white filling in Australia usually costs ${h.r('filling_white')}, with a middle price of ${h.m('filling_white')} in Australian dollars. We read ${h.n('filling_white')}. Those prices are for a small or standard filling. Dentists count the sides of the tooth, called surfaces, and a filling that covers three of them costs more than a filling on one. Several more clinics print a single wide range for every size, from a tiny hole to half a tooth. We kept those out of the figures, because their low end would have flattered the range. Three small fillings usually come to ${h.r('filling_white', 3)}. If a child in your family qualifies for the Medicare dental scheme, it pays ${h.o('cdbs_88531')} towards a one-surface filling on a back tooth. Act early if you can: a small hole is the cheapest dental problem you will ever have, and a deep one can turn into a root canal and a crown.`,
  faqs: (h) => [
    { q: 'How much does it cost to fill a cavity in Australia without insurance?', a: `For a small white filling, usually ${h.r('filling_white')}. You may also pay for the visit where the cavity was found. A new patient check-up with a clean is usually ${h.r('checkup_new')}, so finding and filling one hole comes to ${bill(h, ['checkup_new', 1], ['filling_white', 1])}. Ask if the dentist can do both on the same day, which saves you a second trip and, at some clinics, a second fee.` },
    { q: 'What does 531 or 532 mean on a filling quote?', a: `They are item numbers for a white filling on a back tooth. The last digit is the number of surfaces: one for 531, two for 532. Front teeth have their own set, starting at 521. So if the dentist told you the hole was tiny and the quote says 533, ask them to show you the three sides on the X-ray. It may be right. It is also the easiest thing on the bill to check.` },
    { q: 'Can I get a temporary filling and pay for the real one later?', a: 'Ask the dentist. A temporary one can settle a tooth while you save or wait for your extras to start. It is softer, it wears, and it may let decay back in if you leave it for too long. Get a date by which it must be replaced, and the price of the final filling on the same paper. Otherwise you may pay twice and end up with a bigger hole.' },
    { q: 'Should I have old silver fillings replaced with white ones?', a: `Not because of age alone. If a silver filling is sound, replacing it removes a little more of the tooth and costs you ${h.r('filling_white')} or more each. Ask what is wrong with it: a crack, a gap at the edge, decay beneath. If the answer is only the colour, it is a cosmetic choice. You can do the ones that show and leave the rest until they need work.` },
    { q: 'Why does my new filling hurt, and do I pay to have it fixed?', a: 'Some sensitivity to cold in the first days is common. If the tooth hurts when you bite, the filling may be a little too high, and trimming it takes a minute. Call the clinic and ask if that visit is free. Most dentists would rather see you than lose you. If the pain keeps you awake or grows day by day, go back quickly, since the nerve may be affected.' },
  ],
  body: (h) => `<h2>Tooth filling cost in Australia, by clinic</h2>
${h.tCliniques('filling_white', 'Small or standard white filling.')}
<p>Four words on these pages deserve your attention: “from”, “standard”, “small” and “package”. The first three all tell you that a larger hole will cost more. Melbourne Dental Studio uses the last one, so ask what its package holds besides the filling.</p>
<p>Fix Dental in Brisbane stands apart. It charges ${de(h, 'filling_white', 'Fix')} and says the price stays the same up to five surfaces. For a tiny hole that is an ordinary price. For a big one it is a very good one. It shows that the smartest clinic for your neighbour’s filling may not be the smartest for yours.</p>
<h2>Surfaces: how a small price grows</h2>
<p>Picture the tooth as a box with a top and four sides. Decay between two teeth often eats a side and the top, so that is two surfaces. The dentist removes it, then rebuilds each wall by hand.</p>
<p>Few private clinics print the price for each extra surface. The children’s scheme does, and the step is clear: ${h.o('cdbs_88531')} for one surface on a back tooth, ${h.o('cdbs_88532')} for two (${h.src('cdbs_88531', 'NSW Health')}). The second surface adds ${h.num((h.v('cdbs_88532') / h.v('cdbs_88531') - 1) * 100)}%. Private fees are higher, but you can expect a similar climb. Use it as a test: if your two-surface quote is double the one-surface price, ask why.</p>
${h.table(['Question to ask', 'Why it changes the bill'], [
    ['How many surfaces, and which ones?', 'It decides the item number'],
    ['Is the cavity close to the nerve?', 'A deep one may need a lining, or a root canal later'],
    ['Is it a new hole or under an old filling?', 'Removing the old one takes time, and may reveal more decay'],
    ['What will I pay if it is bigger than it looks?', 'You want the highest figure now, not after'],
  ], 'Four questions before the drill starts.', ['l', 'l'])}
<h2>Three, four, five fillings at once</h2>
${h.tQuantites('filling_white', [1, 2, 3, 5], 'Small white fillings at the usual price.')}
<p>A long list at a first visit is a shock. Start by asking the dentist to sort it. Which holes are through the enamel, and which are marks that could be watched? Then ask for two fillings in the same corner of the mouth to be done together. One injection serves both, and some clinics will lower the price of the second.</p>
<p>If the number seems high and your last dentist saw nothing, get the X-rays and show them to someone else. Dentists do not all draw the line in the same place. A second exam costs less than one filling you did not need, and a tooth that has been drilled cannot go back.</p>
<h2>Were fillings cheaper a few years ago?</h2>
<p>In the dental association’s 2022 survey, quoted by CHOICE, a one-surface white filling cost ${h.o('ada2022_521')} on average on a front tooth and ${h.o('ada2022_531')} on a back one, where fees went from ${ecart(h, 'ada2022_531')} (${h.src('ada2022_531', 'CHOICE')}). Our middle price now is ${h.m('filling_white')}. The rise is there, but it is modest. Some of it comes from the fact that we count “standard” fillings, which may be more than one surface.</p>
<p>So a quote of ${h.eur(R(h, 'filling_white').haut)} or so for a small hole sits at the top of what we read. For two or three surfaces, it would be unremarkable.</p>
<h2>Filling, crown or root canal: where the line runs</h2>
${h.table(['Treatment', 'Usual price', 'Compared with one filling, middle price'], [
    ['White filling', h.r('filling_white'), 'The yardstick'],
    [h.a('au-dental-crown-cost', 'Crown'), h.r('crown'), `${h.num(R(h, 'crown').milieu / R(h, 'filling_white').milieu)} times`],
    [`${h.a('au-root-canal-cost', 'Root canal')}, back tooth *`, h.r('root_canal_molar'), `${h.num(R(h, 'root_canal_molar').milieu / R(h, 'filling_white').milieu)} times`],
  ], 'A star means fewer than five clinics.', ['l', 'r', 'r'])}
<p>With those multiples in view, a second opinion on “you need a crown” makes sense. Ask if a large filling would hold for a few years. The dentist may say yes, with a warning that the tooth could break. That is a fair trade for some budgets. If the tooth has already lost a corner or has a crack, the crown may be the thriftier choice, because a broken tooth costs more to save.</p>
<p>The same logic works in reverse. Putting off a small filling to save ${h.m('filling_white')} can lead to a bill of ${bill(h, ['root_canal_molar', 1], ['crown', 1])}. If cash is short, fix the tooth that is closest to trouble and leave the rest on a dated list.</p>
<h2>Help with the cost</h2>
<p><strong>For children and teenagers.</strong> The scheme also pays ${h.o('cdbs_88161')} per tooth to seal the deep grooves where decay likes to start. It is worth asking about when the adult molars come through. See ${h.a('au-dental-costs-medicare-and-extras', 'who qualifies')}.</p>
<p><strong>With extras.</strong> Fillings are normally general dental, where the waiting period is usually ${h.src('extras_waiting', 'between two and six months')}. That is short enough for a policy to help with a filling that can wait, if the dentist agrees that it can. Ask the fund for the refund on your exact numbers.</p>
<p><strong>By asking.</strong> Tell the clinic your limit. A dentist may offer a simpler material, fewer surfaces today, or a price for paying on the spot. None of that happens if you say nothing.</p>
<h2>The check to make when you pay</h2>
<p>Compare the invoice with the quote, line by line: the tooth, the surfaces, the number of fillings. If a surface has been added, ask what was found. Note the date as well. If that filling falls out within a year, go back with the paper and ask for it to be redone at no charge. Many clinics will agree, but not all have it in writing.</p>
<p>Then look at the calculator again. Below ${h.eur(R(h, 'filling_white').q1)} each, you have paid less than most. Above ${h.eur(R(h, 'filling_white').q3)}, the extra should match a larger filling. And book the ${h.a('au-dental-check-up-and-clean-cost', 'next check-up')}, since it is how the next hole gets found while it is still small.</p>`,
});
