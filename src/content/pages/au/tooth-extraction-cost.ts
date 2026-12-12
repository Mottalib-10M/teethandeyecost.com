import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** One clinic's published price, « from » kept. */
const de = (h: Helpers, s: Soin, qui: string, i = 0) => { const l = L(h, s, qui)[i]; return h.M.affiche(l.min, l.max, l.des, 'AU'); };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = L(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1].replace(/,/g, ''))); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'AU')!; return h.M.plage(t.bas, t.haut, 'AU'); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;
/** « Range 225-1518 » in the note of an official fact. */
const ecart = (h: Helpers, id: 'extras_rebate_615' | 'extras_rebate_417' | 'extras_rebate_881' | 'extras_rebate_114' | 'extras_rebate_012' | 'ada2022_615' | 'ada2022_311' | 'ada2022_711' | 'ada2022_531') => { const m = h.P.officiel[id].note.match(/Range (\d+)-(\d+)/)!; return h.M.plage(Number(m[1]), Number(m[2]), 'AU'); };
/** Payer schedule for Defence Force members, by state, cents included. */
const adf = (h: Helpers, id: 'adf_011' | 'adf_311' | 'adf_322' | 'adf_324' | 'adf_613' | 'adf_711', etat: string) => `${h.P.pays.AU.signe}${(h.P.officiel[id].value as Record<string, number>)[etat].toLocaleString('en-GB', { minimumFractionDigits: 2 })}`;

export default definePage({
  id: 'au-tooth-extraction-cost', pays: 'AU', slug: 'tooth-extraction-cost', order: 9, groupe: 'teeth', nav: 'Tooth extraction', card: 'Simple and surgical prices, the exam that goes with them, and the price of the gap.',
  postes: [{ soin: 'extraction_simple', q: 1 }, { soin: 'xray_small', q: 1 }],
  faits: ['ada2022_311', 'cdbs_88311', 'cdbs_88314', 'adf_311', 'adf_324'],
  related: ['au-wisdom-teeth-removal-cost', 'au-root-canal-cost', 'au-dental-implants-cost', 'au-dentures-cost'],
  title: 'Tooth Extraction Cost Australia 2026: Simple or Surgical',
  description: 'Tooth extraction cost in Australia in 2026, simple or surgical, with the exam and X-ray billed on top, child benefits, and what it costs to fill the gap later.',
  h1: 'Tooth extraction cost in Australia, and the gap it leaves',
  intro: (h) => `A simple tooth extraction usually costs ${h.r('extraction_simple')} in Australia. If it needs surgery, we read prices of ${h.bh('extraction_surgical')}, from ${h.M.cliniques(R(h, 'extraction_surgical').n)} only.`,
  resume: (h) => `Having a tooth pulled in Australia usually costs ${h.r('extraction_simple')} when it comes out in one piece, with a middle price of ${h.m('extraction_simple')} in Australian dollars. We read ${h.n('extraction_simple')}. A surgical extraction, where the gum is opened or the tooth is cut, costs more: ${h.bh('extraction_surgical')} at the ${h.M.cliniques(R(h, 'extraction_surgical').n)} that print one. The small print matters as much as the price. The exam may be extra, and so may the X-ray. And several pages give one range for easy and hard teeth together, so the low end may not be for you. An older survey gives some perspective: in 2022 the average private fee for a simple extraction was ${h.o('ada2022_311')}. Before you agree, ask what it would cost to save the tooth, and what it would cost to replace it. The extraction is nearly always the cheapest line of the three, and the one you cannot undo.`,
  faqs: (h) => [
    { q: 'How much is an emergency tooth extraction in Australia?', a: `We did not find enough clear prices for urgent visits to give a range. Expect the exam, an X-ray and the extraction as three lines. The extraction and one small X-ray usually come to ${bill(h, ['extraction_simple', 1], ['xray_small', 1])}. Call several practices early in the morning and ask for the total to have one tooth out today. Some clinics add a fee for evenings and weekends, so ask about that as well.` },
    { q: 'Will the dentist know beforehand if it is surgical?', a: 'Often, from the X-ray, but not always. A crown can snap off during a simple extraction, and the root then has to be dug out. So ask for two prices before you sit down: the simple one, and what you would pay if it turns surgical. Ask also who decides, and whether the dentist will tell you before going on. You are allowed to know that while you can still nod.' },
    { q: 'Can a child’s baby tooth be removed under the dental benefits schedule?', a: `If your child qualifies, the scheme has a benefit of ${h.o('cdbs_88311')} for removing a tooth, and ${h.o('cdbs_88314')} when the tooth must be divided, for services up to 31 December 2026 (${h.src('cdbs_88311', 'NSW Health')}). Baby teeth are often easier to remove, and some dentists charge less than for an adult. Ask if the clinic bills the scheme directly, so that you have nothing to pay on the day.` },
    { q: 'Is it cheaper to have several teeth out together?', a: `Ask for it in the quote. Three simple extractions usually cost ${h.r('extraction_simple', 3)} at the one-tooth price, and that is the ceiling you should negotiate from. The numbing, the instruments and the visit are shared. Some dentists have a lower price from the second tooth on. If you are having teeth out for a denture, ask the clinic to price the whole job as one plan.` },
    { q: 'What should I pay for a tooth that is already loose?', a: 'Ask for the lowest simple rate, since the work is short. The visit has a cost even when the tooth takes two minutes, so do not expect it to be free. The better question is why an adult tooth is loose. Gum disease may be behind it, and the neighbours could be next. Have the gums checked during the same visit and ask what treatment would cost before you lose a second one.' },
  ],
  body: (h) => `<h2>Tooth extraction cost in Australia at each clinic</h2>
${h.tCliniques('extraction_simple', 'Simple extraction.')}
<p>Watch the wide ranges. 70 Pitt Street in Sydney and Smile More on the Gold Coast do not separate simple from surgical, so their top figures are for hard teeth. Sydney Smile Centre has one starting price for both. Fix Dental in Brisbane has a low flat price, but says wisdom teeth are not in it. For those, see ${h.a('au-wisdom-teeth-removal-cost', 'the wisdom teeth page')}.</p>
<p>Gorgeous Smiles in Melbourne charges the examination apart, at ${dit(h, 'extraction_simple', 'Gorgeous', /Examination \$(\d+)/)}. It is one of the few to say so. At the others, ask. If the exam is extra, a clinic with a low price for the extraction can end up in the middle of the list.</p>
<h2>Simple or surgical: which one is yours?</h2>
${h.table(['', 'Simple', 'Surgical'], [
    ['What happens', 'The tooth is loosened and lifted out', 'The gum is opened, or the tooth is cut, or both'],
    ['Number on the quote', '311', '322 or 324'],
    ['Price in our list', h.bh('extraction_simple'), h.bh('extraction_surgical')],
    ['Clinics read', h.num(R(h, 'extraction_simple').n), h.num(R(h, 'extraction_surgical').n)],
  ], 'The two kinds of extraction. The description is ours.', ['l', 'l', 'l'])}
<p>Only Fix Dental and Gorgeous Smiles print a surgical price on its own line: ${de(h, 'extraction_surgical', 'Fix')} and ${de(h, 'extraction_surgical', 'Gorgeous')}. Do not build a budget on so few. What they do show is that surgery adds at least ${h.eur(L(h, 'extraction_surgical', 'Gorgeous')[0].min - L(h, 'extraction_simple', 'Gorgeous')[0].min)} at the same address.</p>
<p>The item number is what you can check. If the dentist told you it was straightforward and the invoice says 324, ask what changed. There may be a good reason: a curved root, or a crown that broke. You should have been told during the visit, not at the desk.</p>
<h2>Is the fee normal? Two outside checks</h2>
<p>CHOICE quotes the dental association’s 2022 fee survey: ${h.o('ada2022_311')} on average for item 311, with a spread of ${ecart(h, 'ada2022_311')} (${h.src('ada2022_311', 'CHOICE')}). The survey is four years old, and it counts dentists who never put a price online. Our middle price is ${h.num((R(h, 'extraction_simple').milieu / h.v('ada2022_311') - 1) * 100)}% above it. Part of that is time. Part may be that our clinics are mostly in large cities.</p>
<p>The other check is what Bupa pays at most for the same item when it treats Defence Force members. In Queensland that is ${adf(h, 'adf_311', 'QLD')}, and in the ACT ${adf(h, 'adf_311', 'ACT')} (${h.src('adf_311', 'schedule to mid-2027')}). It is a large buyer’s price, so a private patient should expect to pay more. If your quote is double, ask whether it is really a simple one.</p>
<h2>The price of the empty space</h2>
<p>Once the tooth is out, you have a choice to make, and it has a price too.</p>
${h.table(['What you do next', 'Extraction included', 'What to know'], [
    ['Leave the gap', h.r('extraction_simple'), 'Ask if the next teeth may tilt'],
    ['Partial denture', bill(h, ['extraction_simple', 1], ['denture_partial', 1]), 'You take it out at night'],
    ['Implant with its crown', bill(h, ['extraction_simple', 1], ['implant_single', 1]), 'Fixed, and done over months'],
  ], 'One tooth out, then three ways to go on.', ['l', 'r', 'l'])}
<p>Leaving the gap is a real option for a back tooth that nobody sees. Ask your dentist to say what they would expect in five years if you did. If you think you will want an ${h.a('au-dental-implants-cost', 'implant')} one day, say so before the extraction. The dentist may suggest protecting the bone at once, and that is one more line to price.</p>
<p>If several teeth are going, look at ${h.a('au-dentures-cost', 'dentures')} as one plan with the extractions in it. A denture can be ready on the day, so that you do not leave with an empty mouth.</p>
<h2>Could the tooth be kept?</h2>
<p>A painful tooth is not always a lost one. The usual alternative is a ${h.a('au-root-canal-cost', 'root canal')}. For a front tooth, the clinics we read ask ${h.bh('root_canal_front')}; a molar costs more, and a crown may follow. That is several times the price of an extraction, so it is tempting to pull. Do the sum to the end: extraction plus replacement is often dearer than saving the tooth.</p>
<p>There are cases where pulling is the sound choice. The root may be split. The tooth may have too little left to hold a crown. Or you may not have the money, and that is a reason as good as any other. Tell the dentist. Between a cheap answer and a dear one, there is sometimes a filling that buys you a year.</p>
<h2>On the day</h2>
<ul>
<li>Ask for the total: exam, X-ray, extraction and the check afterwards.</li>
<li>Give a list of your medicines, above all blood thinners. It can change the plan.</li>
<li>Ask for the item numbers before you pay, and claim on your extras on the spot if you can.</li>
<li>Find out who to call that night if the bleeding does not stop.</li>
</ul>
<p>Fever, swelling that spreads, or trouble swallowing needs care straight away, at a hospital if no dentist can see you. For everything else you have time to ring two clinics. Enter the number of teeth in the calculator, add X-rays, and compare your quote with ${h.r('extraction_simple')} for each tooth. A figure above that is easier to accept once someone has told you why.</p>`,
});
