import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers, s: Soin) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === s).sort((a, b) => a.min - b.min);
const px = (h: Helpers, s: Soin, qui: string) => { const l = L(h, s).find((x) => x.qui.startsWith(qui))!; return h.M.plage(l.min, l.max, 'CA'); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };
const n = (h: Helpers, s: Soin) => h.num(h.M.resume(s, 'CA')!.n);

export default definePage({
  id: 'ca-tooth-extraction-cost', pays: 'CA', slug: 'tooth-extraction-cost', order: 10, groupe: 'teeth', nav: 'Tooth extraction', card: 'Simple, surgical and wisdom teeth, one or four at a time.',
  postes: [{ soin: 'wisdom_tooth', q: 2 }, { soin: 'xray_small', q: 1 }],
  faits: ['fee_guide_ab', 'fee_guide_on', 'metc_eligible', 'cdcp_copay_1'],
  related: ['ca-dental-implants-cost', 'ca-dentures-cost', 'ca-root-canal-cost', 'ca-home'],
  title: 'Tooth Extraction Cost Canada 2026: Wisdom Teeth Too',
  description: 'Tooth extraction cost in Canada in 2026: a simple pull, a surgical one or a wisdom tooth, the sedation that is billed apart, and what the gap costs later.',
  h1: 'Tooth extraction and wisdom tooth prices in Canada',
  intro: (h) => `A simple extraction usually costs ${h.r('extraction_simple')} in Canada. A wisdom tooth runs from ${h.bh('wisdom_tooth')}, but at only ${n(h, 'wisdom_tooth')} clinics, and none of them says sedation is included.`,
  resume: (h) => `Having a tooth pulled in Canada usually costs ${h.r('extraction_simple')} when it comes out in one piece. We read ${h.n('extraction_simple')}. If the dentist has to cut the gum or the bone, it becomes a surgical extraction, and ${n(h, 'extraction_surgical')} clinics publish a price for that, from ${h.bh('extraction_surgical')}. Wisdom teeth cost more again. The ${n(h, 'wisdom_tooth')} clinics we could read go from ${h.bh('wisdom_tooth')} per tooth, easy and hard cases together. Those two groups are too small to be a national norm. What decides the price is how the tooth sits: standing in the mouth, half covered, or buried in the jaw. You cannot see that yourself, so a firm price comes after an X-ray. Sedation is the other large unknown, because most price pages leave it out. Think about the gap as well. Pulling is the cheapest step, but replacing the tooth afterwards can cost many times more.`,
  faqs: (h) => [
    { q: 'How much does it cost to remove all four wisdom teeth in Canada?', a: `Four at the published price per tooth come to ${h.r('wisdom_tooth', 4)} in our list, before sedation. That rests on ${n(h, 'wisdom_tooth')} clinics, none of them an oral surgeon’s office. Your total depends on how many are buried. Two may come out simply while the other two need surgery, so ask for a price tooth by tooth and not for one round number.` },
    { q: 'Is it cheaper to have a dentist pull a wisdom tooth than an oral surgeon?', a: 'A general dentist can often remove one that has come through. For a buried tooth near a nerve, they will send you to a surgeon, whose fees follow another list. We found no Canadian surgeon who prints a price, so we cannot give the gap. Ask your dentist which of your teeth really need the surgeon. It may be one out of four, and that changes the bill.' },
    { q: 'What does sedation add to the bill for an extraction?', a: 'The wisdom tooth prices in our list do not say that sedation is included. Assume it is not. It is often billed by time, and a deeper sleep needs another trained person in the room. Ask for the price of each option: freezing alone, a pill, gas, or a drip in the arm. Then ask how long yours is expected to last, since a longer visit can cost more than the estimate.' },
    { q: 'Does provincial health care pay for tooth extraction in a hospital?', a: 'We have not checked this province by province, so we will not guess. Some hospital dental surgery may be covered when there is a medical reason to do it there. Ask your dentist to say in writing why a hospital is needed, then call your provincial plan with that note. If you are covered by the federal dental plan, ask the dental office what it pays for the same code.' },
    { q: 'Can the dentist refuse to pull a tooth I want out?', a: 'Yes, if they think it can be saved or that pulling it would harm you. Ask them to price the two options side by side, and say clearly if money is the reason for your choice. A dentist who knows your budget can look for a third way, such as a filling to calm the tooth for now. If you still disagree, take the X-ray to another office.' },
  ],
  body: (h) => `<h2>Tooth extraction cost in Canada: three kinds, three prices</h2>
${h.tSoins(['extraction_simple', 'extraction_surgical', 'wisdom_tooth'], 'Tooth removal in Canada, per tooth. With fewer than five clinics, the range is the whole spread.')}
<p>The word on your estimate matters. “Simple”, or “erupted”, means the tooth stands in the mouth and can be held. “Surgical” means that the dentist opens the gum, and sometimes cuts the tooth in pieces. “Impacted” means it never came through. Ask which word applies to you, and ask to see it on the X-ray.</p>
<h2>What each clinic charges</h2>
${h.tCliniques('extraction_simple', 'Published prices for one simple extraction in Canada.')}
<p>Alberta clinics sit close together near the bottom. That is no accident. Several print the amount from the ${h.src('fee_guide_ab', 'Alberta fee guide')}, so they agree to the cent. Ontario offices are higher, and some print wide ranges. Carlton Dental shows ${px(h, 'extraction_simple', 'Carlton')}, which goes from a loose tooth to a hard one.</p>
${h.tCliniques('wisdom_tooth', 'Published prices for one wisdom tooth in Canada. The range covers easy and difficult teeth.')}
<p>Read the top end of each range, not the bottom. Atlas Dental in Toronto shows ${px(h, 'wisdom_tooth', 'Atlas')}, and Redwater Dental Clinic in Alberta shows ${px(h, 'wisdom_tooth', 'Redwater')} for impacted teeth. If yours is buried, start from the higher number.</p>
<h2>The other lines on the invoice</h2>
<p><strong>The exam and the X-ray.</strong> No one should pull a tooth without an image. A small one is usually ${h.r('xray_small')}, depending on how many pictures are taken. Wisdom teeth generally need the large kind that shows both jaws, so ask for that price.</p>
<p><strong>Sedation.</strong> We found no published Canadian price for it, so have it written on your estimate. If you are nervous, ask about the lighter options first.</p>
<p><strong>Stitches, dressings and a check-up after.</strong> Ask if they are in the fee. A sore socket a few days later often means another visit.</p>
<p><strong>Bone filler.</strong> If you may want an implant later, the dentist might suggest filling the socket now. It is optional, it is an extra, and it is fair to ask for a day to think.</p>
<p>The calculator opens on two wisdom teeth and one small X-ray, for ${bill(h, ['wisdom_tooth', 2], ['xray_small', 1])}. It is a common plan: one side now, the other side once you can chew again.</p>
<h2>One visit or two for wisdom teeth?</h2>
${h.tQuantites('wisdom_tooth', [1, 2, 3, 4], 'Wisdom teeth in Canada at the published price per tooth, without sedation.')}
<p>Doing all four at once means one round of sedation, one recovery and one week of soup. It also means that the whole bill falls in one insurance year. If your plan has a yearly limit, two visits on either side of New Year can bring two limits into play. Set what you gain from insurance against the second sedation, then decide.</p>
<p>Ask a more basic question too: do they all need to come out? A wisdom tooth that has come through straight and can be brushed may be left alone and watched. Ask the dentist what they see on the X-ray that makes each one a problem, and what they would expect to see if you waited a year.</p>
<h2>Pulling is cheap. The gap may not be.</h2>
${h.table(['What you do after the extraction', 'Bill in our Canadian prices'], [['Leave the space', bill(h, ['extraction_simple', 1])], ['Partial denture', bill(h, ['extraction_simple', 1], ['denture_partial', 1])], ['Implant with its crown', bill(h, ['extraction_simple', 1], ['implant_single', 1])]], 'One simple extraction, then three ways to live with it.', ['l', 'r'])}
<p>For a wisdom tooth, the gap costs nothing: nobody replaces it. For any other tooth, settle the next step before the tooth comes out. A ${h.a('ca-dentures-cost', 'partial denture')} is the lower bill. An ${h.a('ca-dental-implants-cost', 'implant')} is the higher one, and it is worth planning before the socket heals.</p>
<p>If the tooth could still be saved, compare. A root canal on a front tooth is usually ${h.r('root_canal_front')}, plus a filling or a crown. It costs more than pulling, and less than pulling and replacing. The full comparison is on the ${h.a('ca-root-canal-cost', 'root canal page')}.</p>
<h2>How to pay less without taking risks</h2>
<ol>
<li><strong>Book before it hurts.</strong> An urgent visit in the evening leaves you no time to compare.</li>
<li><strong>Ask for the code.</strong> In Ontario, some public libraries keep the ${h.src('fee_guide_on', 'printed fee guide')}. With the code, you can check if the office is near it.</li>
<li><strong>Carry your X-ray.</strong> Ask for the file by email, so a second office does not charge you for another.</li>
<li><strong>Use your plan first.</strong> Ask your insurer, or the office if you are on the ${h.src('cdcp_copay_1', 'federal dental plan')}, what it will pay for that exact code.</li>
<li><strong>Keep the receipt.</strong> ${h.src('metc_eligible', 'Dental care')} counts toward the medical expense credit.</li>
</ol>
<p>Some things should not wait for a better price. If your face swells, if you have a fever, or if it is hard to swallow or to open your mouth, go to a dentist or a hospital the same day.</p>`,
});
