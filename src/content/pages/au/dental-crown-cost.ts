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
/** Payer schedule for Defence Force members, by state, cents included. */
const adf = (h: Helpers, id: 'adf_011' | 'adf_311' | 'adf_322' | 'adf_324' | 'adf_613' | 'adf_711', etat: string) => `${h.P.pays.AU.signe}${(h.P.officiel[id].value as Record<string, number>)[etat].toLocaleString('en-GB', { minimumFractionDigits: 2 })}`;

export default definePage({
  id: 'au-dental-crown-cost', pays: 'AU', slug: 'dental-crown-cost', order: 6, groupe: 'teeth', nav: 'Dental crown', card: 'What clinics charge for a crown, what your extras may refund, and when a filling will do.',
  postes: [{ soin: 'crown', q: 2 }],
  faits: ['ada2022_615', 'extras_rebate_615', 'extras_waiting', 'adf_613', 'ada_items'],
  related: ['au-root-canal-cost', 'au-tooth-filling-cost', 'au-dental-implants-cost', 'au-veneers-cost'],
  title: 'Dental Crown Cost Australia 2026: What Clinics Charge',
  description: 'Dental crown cost in Australia in 2026 at named clinics, for one tooth or several, with the average extras refund, same-day crowns and when a filling is enough.',
  h1: 'Dental crown cost in Australia, with and without extras',
  intro: (h) => `A dental crown usually costs ${h.r('crown')} in Australia, and the middle price is ${h.m('crown')}. Extras policies gave back ${h.o('extras_rebate_615')} on average when CHOICE compared them.`,
  resume: (h) => `A dental crown usually costs ${h.r('crown')} in Australia, in Australian dollars, with a middle price of ${h.m('crown')}. We read ${h.n('crown')}, which makes it one of the better documented prices on this site. The cheapest is ${h.eur(R(h, 'crown').bas)} and the dearest ${h.eur(R(h, 'crown').haut)}. The price is for the crown itself. Work before it, such as a root canal or rebuilding a broken tooth, is a separate line. If you have extras cover, CHOICE found an average refund of ${h.o('extras_rebate_615')} on singles policies, but from one policy to another it went from ${ecart(h, 'extras_rebate_615')}. At the average refund and the middle price, you would still pay ${h.eur(R(h, 'crown').milieu - h.v('extras_rebate_615'))}. Major dental work generally has a waiting period of a year or more, so a policy bought today will not help with a crown you need this month. Ask first if a large filling could hold instead, and for how long.`,
  faqs: (h) => [
    { q: 'What do item numbers 613 and 615 mean on my crown quote?', a: `Both are full crowns that cover the whole tooth. They differ by material, so ask your dentist to say in plain words what yours is made of. The number matters to your health fund: it may refund one more than the other. If the quote shows a third number beside it, that is probably work to rebuild the tooth underneath. Value Dental Centres, for example, adds ${dit(h, 'crown', 'Value', /core build-up \$(\d+)/)} for it.` },
    { q: 'Why is a front crown dearer than a back one at some clinics?', a: `Because it shows. The maker has to match the colour and the light of the teeth beside it, sometimes with a second try. Fix Dental in Brisbane prints ${dit(h, 'crown', 'Fix', /\$([\d,]+) back/)} for a back tooth and ${dit(h, 'crown', 'Fix', /\$([\d,]+) front/)} for a front one. Most other clinics have one price for all teeth. If yours has two, check that a molar is not billed at the front-tooth rate.` },
    { q: 'How long will my health fund make me wait for a crown?', a: `Crowns are usually in the major dental group, where waiting periods are generally ${h.src('extras_waiting', '12 months or more')}. The fund sets the exact length. If you are changing funds, ask the new one to count the months you have already served, and get its reply before you cancel. If the tooth can wait safely, the dentist can give it a strong filling until the date passes.` },
    { q: 'Can I have two crowns made at once to save money?', a: `Ask for it. Two crowns usually cost ${h.r('crown', 2)} at the single price. Doing them in the same visits saves the clinic time, and some will take that off the bill. Check your extras first, though. If the yearly limit covers one crown only, you might be better off with one before the limit resets and one after. Ask the dentist if the second tooth can safely wait.` },
    { q: 'Who pays if a crown comes loose or breaks?', a: 'Get the answer before the crown is made. Ask how many years the clinic stands behind it, and if that depends on yearly check-ups there. A crown that comes off whole can often be cemented back, so keep it and do not bite on it. If the porcelain has chipped or the tooth under it has decayed, you may need a new one, and the first clinic’s promise may not cover decay.' },
  ],
  body: (h) => `<h2>Dental crown cost in Australia: every clinic we read</h2>
<details><summary>See the full list</summary>
${h.tCliniques('crown', 'One crown, by clinic.')}
</details>
<p>Most of the list sits in a narrow band, and that is good news for you: a quote far outside it stands out. Some clinics give a very wide range of their own. Churchill in Adelaide goes from ${de(h, 'crown', 'Churchill')} and Gorgeous Smiles in Melbourne from ${de(h, 'crown', 'Gorgeous')}. With a range like that you have learnt little, so ask which end your tooth is at.</p>
<p>Some prices carry small print. The one at Value Dental Centres is for members. 70 Pitt Street in Sydney shows an older, lower fee in its booking tool than on its price page. Sydney Dental Veneers and Civic Gentle in Canberra print the same fee and seem to share their texts, so count them as one source.</p>
<h2>What your extras leave you to pay</h2>
<p>CHOICE looked at what singles policies refund for a full crown, before yearly limits (${h.src('extras_rebate_615', 'CHOICE')}). Here is what those refunds would do to a crown at the middle price.</p>
${h.table(['Policy', 'Refund on one crown', 'Left for you'], [['Lowest found', 0], ['Average', 1], ['Highest found', 2]].map(([nom, i]) => { const [lo, hi] = h.P.officiel.extras_rebate_615.note.match(/Range (\d+)-(\d+)/)!.slice(1).map(Number), r = [lo, h.v('extras_rebate_615'), hi][Number(i)]; return [nom, h.eur(r), h.eur(R(h, 'crown').milieu - r)]; }), `One crown at ${h.m('crown')}. Your yearly limit can cut the refund further.`, ['l', 'r', 'r'])}
<p>The gap between the poorest policy and the best one is several times wider than our usual range of crown prices. So before you shop around for the crown, read your policy. Look for three things: the refund for item 613 or 615, the yearly limit for major dental, and the number of crowns it accepts in a year.</p>
<p>Some funds pay more at dentists they have a deal with. That can be a good offer. Compare the final amount you pay and not the refund, because a bigger refund on a higher fee may leave you no better off.</p>
<h2>Fees four years ago, and what a big payer allows now</h2>
<p>Two outside figures help to judge whether ${h.m('crown')} is sensible. In the dental association’s 2022 survey, quoted by CHOICE, the average private fee for item 615 was ${h.o('ada2022_615')}, with a spread of ${ecart(h, 'ada2022_615')} (${h.src('ada2022_615', 'CHOICE')}). It is old and second-hand, but it points the same way.</p>
<p>The other comes from Bupa’s schedule for Defence Force members, which runs to mid-2027. The most it pays for item 613 goes from ${adf(h, 'adf_613', 'SA')} in South Australia to ${adf(h, 'adf_613', 'ACT')} in the ACT (${h.src('adf_613', 'Bupa')}). You cannot claim that rate. It does show that a fee close to the upper end of our usual range is not outlandish to a payer that knows the trade.</p>
<h2>Same-day or laboratory crown</h2>
<p>Some practices mill the crown on site while you wait. Others send a mould or a scan to a laboratory, and you wear a temporary for a week or two. Smile Solutions in Melbourne lists its same-day type, under the brand name CEREC, at ${dit(h, 'crown', 'Smile Solutions', /CEREC crown \$([\d,]+)/)} and up. Its standard porcelain crown is ${de(h, 'crown', 'Smile Solutions')}. One clinic is not a rule, yet it tells you the quick way is not always dearer.</p>
<p>Time is money too. One visit instead of two can save a half-day of leave. Against that, a laboratory may match a front tooth better. Ask which teeth the dentist does in one day and which ones they send out.</p>
<h2>Do you need a crown at all?</h2>
<p>A crown is for a tooth that can no longer hold together alone. Between a filling and a crown there is a grey zone, and the prices are far apart.</p>
${h.table(['Option', 'Usual price', 'When to raise it'], [
    ['White filling', h.r('filling_white'), 'Most of the tooth is still there'],
    ['Porcelain veneer', h.r('veneer_porcelain'), 'Front tooth, damage on the visible face'],
    ['Crown', h.r('crown'), 'Large old filling, crack, or after a root canal'],
    ['Extraction', h.r('extraction_simple'), 'The root is split or the tooth cannot be rebuilt'],
  ], 'Four answers to a damaged tooth.', ['l', 'r', 'l'])}
<p>Ask your dentist to show you the tooth on the X-ray or on a photo. If a big ${h.a('au-tooth-filling-cost', 'filling')} would last some years, you can choose it knowingly and save for the crown. If the tooth has had a ${h.a('au-root-canal-cost', 'root canal')}, ask how long you can safely chew on it as it is.</p>
<p>Being told you need four crowns at a first visit is a reason to slow down. Ask which tooth is at risk of breaking this year. Have that one done, and take the X-rays elsewhere for the others. A second opinion costs a fraction of one crown.</p>
<h2>What sits around the crown on the bill</h2>
<ul>
<li><strong>Rebuilding the tooth.</strong> If little is left, the dentist builds a base first. Some clinics fold it into the price, others do not.</li>
<li><strong>The temporary.</strong> Ask if it is included, and what happens if it comes off.</li>
<li><strong>The exam and X-rays.</strong> A new clinic will want its own, usually ${h.r('checkup_new')} for a first visit with a clean.</li>
<li><strong>A crown on an implant.</strong> That is another item number and another job. See the page on ${h.a('au-dental-implants-cost', 'implants')} if the tooth is already gone.</li>
</ul>
<p>Enter your lines in the calculator with the number of crowns. A quote for one crown above ${h.eur(R(h, 'crown').q3)} may come from a specialist or a difficult front tooth. Below ${h.eur(R(h, 'crown').q1)}, ask about the material, the laboratory and the years of cover. Then compare what you would pay after your refund, since that is the only figure that leaves your account.</p>`,
});
