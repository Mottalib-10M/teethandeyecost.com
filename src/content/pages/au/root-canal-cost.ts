import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** One clinic's published price, « from » kept. */
const de = (h: Helpers, s: Soin, qui: string, i = 0) => { const l = L(h, s, qui)[i]; return h.M.affiche(l.min, l.max, l.des, 'AU'); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;
/** « Range 225-1518 » in the note of an official fact. */
const ecart = (h: Helpers, id: 'extras_rebate_615' | 'extras_rebate_417' | 'extras_rebate_881' | 'extras_rebate_114' | 'extras_rebate_012' | 'ada2022_615' | 'ada2022_311' | 'ada2022_711' | 'ada2022_531') => { const m = h.P.officiel[id].note.match(/Range (\d+)-(\d+)/)!; return h.M.plage(Number(m[1]), Number(m[2]), 'AU'); };

/** Position of the specialist's line (or the dentist's) at Smile Solutions, which prints both. */
const sp = (h: Helpers, s: Soin, specialiste: boolean) => L(h, s, 'Smile Solutions').findIndex((l) => /SPECIALIST/.test(l.quoi) === specialiste);

export default definePage({
  id: 'au-root-canal-cost', pays: 'AU', slug: 'root-canal-cost', order: 3, groupe: 'teeth', nav: 'Root canal', card: 'Front tooth, premolar and molar prices, general dentist or specialist, and the crown after.',
  postes: [{ soin: 'root_canal_molar', q: 1 }, { soin: 'crown', q: 1 }, { soin: 'xray_small', q: 2 }],
  faits: ['cdbs_88415', 'cdbs_88416', 'ada2022_415', 'ada2022_416', 'extras_rebate_417', 'extras_waiting'],
  related: ['au-dental-crown-cost', 'au-tooth-extraction-cost', 'au-tooth-filling-cost', 'au-dental-implants-cost'],
  title: 'Root Canal Cost Australia 2026: Front Tooth or Molar',
  description: 'Root canal cost in Australia in 2026 for a front tooth, a premolar or a molar, with a dentist or a specialist, and the crown you will often need afterwards.',
  h1: 'Root canal cost in Australia, from front tooth to molar',
  intro: (h) => `A root canal in Australia costs ${h.bh('root_canal_front')} for a front tooth and ${h.bh('root_canal_molar')} for a molar. Only ${h.M.cliniques(R(h, 'root_canal_molar').n)} print a price per tooth, so use it as a guide.`,
  resume: (h) => `What you pay for a root canal depends on the tooth and on who does it. At the Australian clinics that give a price for each kind of tooth, a front tooth costs ${h.bh('root_canal_front')}, a premolar ${h.bh('root_canal_premolar')} and a molar ${h.bh('root_canal_molar')}, in Australian dollars. These are whole spreads from ${h.M.cliniques(R(h, 'root_canal_molar').n)} at most, not a national norm. The top figures are for a specialist, called an endodontist. Almost none of these prices includes the filling or crown that closes the tooth for good. A crown is usually ${h.r('crown')}, so a molar can cost close to twice what you were first told. Other dentists publish one broad range and do not name the tooth, which is no help to you. Ask for three figures before you start: the root canal for your tooth, the final restoration, and the fee you would owe if the dentist has to stop and refer you.`,
  faqs: (h) => [
    { q: 'Why is my root canal quoted as several item numbers?', a: `Australian dentists bill the stages. One number is for cleaning and shaping the first canal, another is for each extra canal, and a third for filling them. They are 415, 416 and 417. A molar has more canals than a front tooth, so the second number is repeated and the total climbs. Ask how many canals the dentist expects, and what you would pay if there is one more.` },
    { q: 'Can I stop after the first root canal visit?', a: `You can, and you would normally pay for the stages already done. But a tooth left open or with a temporary filling is not a finished job, and it may get worse. If money is the reason, say so at the first visit. Ask what must be done now to stop the pain, what can wait a few weeks, and how long the temporary filling is meant to last.` },
    { q: 'How much does a health fund pay for a root canal?', a: `For the filling stage alone, item 417, CHOICE found an average refund of ${h.o('extras_rebate_417')} on singles policies, from ${ecart(h, 'extras_rebate_417')} (${h.src('extras_rebate_417', 'CHOICE')}). The other stages have their own refunds. Give your fund all the numbers on your plan, with the quantity of each. Root canals are often in a different group from crowns, so ask about the waiting period for both.` },
    { q: 'Is a root canal free for a child under Medicare?', a: `A child who qualifies for the Child Dental Benefits Schedule has a benefit of ${h.o('cdbs_88415')} for the first canal and ${h.o('cdbs_88416')} for each extra one, for services up to 31 December 2026 (${h.src('cdbs_88415', 'NSW Health')}). It is free to you only if the dentist accepts the benefit as full payment. Ask that question before the visit, and ask how much of the child’s two-year budget is left.` },
    { q: 'What if a root canal has to be done again?', a: 'A second treatment means taking out the old filling first, so it is longer, and it is often sent to a specialist. We found no price for it on the pages we read. Before you agree, ask what chance the tooth has this time, and get the price of removing it as well. If the first treatment is recent, go back to that dentist and ask what they will do about it.' },
  ],
  body: (h) => `<h2>Root canal cost in Australia, by tooth</h2>
${h.tSoins(['root_canal_front', 'root_canal_premolar', 'root_canal_molar'], 'Root canal prices. With so few clinics, the “usual” column is the whole spread.')}
<p>Front teeth cost least because they tend to have one canal. Molars sit at the back, are harder to reach and have more canals. Each one must be found, cleaned and filled. That is why the first thing to ask is not “how much is a root canal?” but “which tooth is it, and how many canals?”</p>
<h3>The price lists we could use</h3>
${h.table(['Clinic', 'Front tooth', 'Molar'], [
    ['Fix Dental, Brisbane', de(h, 'root_canal_front', 'Fix'), de(h, 'root_canal_molar', 'Fix')],
    ['Civic Gentle, Canberra', de(h, 'root_canal_front', 'Civic'), de(h, 'root_canal_molar', 'Civic')],
    ['Gorgeous Smiles, Melbourne', de(h, 'root_canal_front', 'Gorgeous'), de(h, 'root_canal_molar', 'Gorgeous')],
    ['Smile Solutions, Melbourne: dentist', de(h, 'root_canal_front', 'Smile Solutions', sp(h, 'root_canal_front', false)), de(h, 'root_canal_molar', 'Smile Solutions', sp(h, 'root_canal_molar', false))],
    ['Smile Solutions, Melbourne: specialist', de(h, 'root_canal_front', 'Smile Solutions', sp(h, 'root_canal_front', true)), de(h, 'root_canal_molar', 'Smile Solutions', sp(h, 'root_canal_molar', true))],
  ], 'Price per tooth. The crown is not in any of these figures.', ['l', 'r', 'r'])}
<details><summary>Molar root canal: each clinic, lowest to highest</summary>
${h.tCliniques('root_canal_molar', 'Molar root canal, general dentists and specialists together.')}
</details>
<p>Fix Dental says “back” tooth and does not separate premolars from molars. Its page does not mention the crown. The others say plainly that the last restoration is extra.</p>
<h2>Dentist or endodontist: what the gap buys</h2>
<p>Smile Solutions is useful here, because one building has both and prints both. For a molar, the specialist costs ${h.eur(L(h, 'root_canal_molar', 'Smile Solutions')[sp(h, 'root_canal_molar', true)].min - L(h, 'root_canal_molar', 'Smile Solutions')[sp(h, 'root_canal_molar', false)].min)} more than the dentist. For a front tooth the gap is the same. So the supplement is for the person and not for the tooth, which means it weighs more on a small job than on a large one.</p>
<p>Many root canals are done by general dentists. A specialist makes sense when a canal is curved or blocked, when the tooth was treated before, or when your own dentist would rather not do it. If you are referred, ask three things on the phone: the fee for the first visit, the fee for the treatment, and who will place the crown. The specialist usually sends you back to your dentist for that, so it is another bill from another practice.</p>
<h2>The crown: the half that comes later</h2>
<p>A back tooth takes the force of chewing. After a root canal it has lost part of its inside, and dentists often advise a crown to stop it from splitting. Ask if yours needs one, or if a good filling will hold. The difference is large.</p>
${h.table(['To finish the tooth', 'Added to a molar root canal', 'Total at the middle price'], [
    ['White filling', h.m('filling_white'), h.eur(R(h, 'root_canal_molar').milieu + R(h, 'filling_white').milieu)],
    ['Crown', h.m('crown'), h.eur(R(h, 'root_canal_molar').milieu + R(h, 'crown').milieu)],
    ['Crown, two small X-rays', h.eur(R(h, 'crown').milieu + 2 * R(h, 'xray_small').milieu), h.eur(R(h, 'root_canal_molar').milieu + R(h, 'crown').milieu + 2 * R(h, 'xray_small').milieu)],
  ], 'Middle prices added up. A filling on a treated tooth can be larger, and dearer, than a standard one.', ['l', 'r', 'r'])}
<p>The calculator opens on the last line. If your dentist says a crown can wait, ask for how long, and what would happen if the tooth broke before then. A split root cannot be repaired, and you would have paid for the root canal for nothing. Our page on ${h.a('au-dental-crown-cost', 'crown prices')} lists what each clinic charges.</p>
<h2>An older yardstick: the 2022 fee survey</h2>
<p>The dental association used to survey its members’ fees. CHOICE quotes the 2022 edition: on average, ${h.o('ada2022_415')} to prepare the first canal and ${h.o('ada2022_416')} for each extra one (${h.src('ada2022_415', 'CHOICE')}). These figures are four years old and leave out the filling stage. They are useful for one thing: checking the pattern of your quote. If your extra canals cost more than the first, ask why.</p>
<p>You can also count the lines. Say the dentist finds three canals. You should see one “first canal”, two “extra canals”, and the filling stage. X-rays during the work may be listed too, usually ${h.r('xray_small')} each. If the paper says only “root canal therapy” and a total, ask for the detail. You will need it for your health fund, and a second dentist will need it to compare.</p>
<h2>Pull it or keep it?</h2>
<p>Taking the tooth out is the smaller bill by far. A simple extraction is usually ${h.r('extraction_simple')}. The trouble is the space it leaves. If you never fill it, you have saved money, and for a tooth right at the back some people live well with that. Talk it over with your dentist, because the neighbours may move.</p>
<p>If you would want a tooth there again, do the full sum. An implant with its crown is usually ${h.r('implant_single')}. Add the extraction, and it passes the root canal and crown at the middle price. You will find the parts of that bill on the ${h.a('au-dental-implants-cost', 'implant page')}, and the first step on the page about ${h.a('au-tooth-extraction-cost', 'extractions')}.</p>
<p>The answer changes if the tooth is badly cracked or has little left above the gum. Ask the dentist straight out: “If this were your tooth, would you spend the money on it?” Then ask how long they expect it to last. If they cannot say, a second opinion is worth the fee.</p>
<h2>In pain today? Split the decision</h2>
<p>You rarely have to accept the full plan while you are hurting. The first visit can calm the tooth. The rest can be booked after you have read the quote at home. Say that you want relief today and a written plan for the remainder. A swollen face or a fever is different: get seen at once and leave the prices for later.</p>
<h3>What a good quote has on it</h3>
<ul>
<li>The tooth, by its number, and the canals expected.</li>
<li>Each stage, with its item number and price.</li>
<li>The temporary filling, marked as included or not.</li>
<li>The final filling or crown, priced on the same page even if it comes months later.</li>
<li>What you pay if the dentist stops and refers you.</li>
</ul>
<p>If your total for a molar is above ${h.eur(R(h, 'root_canal_molar').haut)} before any crown, it is dearer than the specialist price we read. That may have a cause, such as a second treatment. Ask for it in plain words before you book the next visit.</p>`,
});
