import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers, s: Soin) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === s).sort((a, b) => a.min - b.min);
const px = (h: Helpers, s: Soin, qui: string) => { const l = L(h, s).find((x) => x.qui.startsWith(qui))!; return h.M.plage(l.min, l.max, 'CA'); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };

export default definePage({
  id: 'ca-dental-crown-cost', pays: 'CA', slug: 'dental-crown-cost', order: 7, groupe: 'teeth', nav: 'Dental crown', card: 'One crown, the lab fee, and the work underneath.',
  postes: [{ soin: 'crown', q: 1 }, { soin: 'filling_white', q: 1 }],
  faits: ['cdcp_crowns', 'cdcp_implants', 'cdcp_copay_1', 'fee_guide_bc', 'fee_guide_ab', 'metc_eligible'],
  related: ['ca-root-canal-cost', 'ca-tooth-filling-cost', 'ca-dental-implants-cost', 'ca-canadian-dental-care-plan-cost'],
  title: 'Dental Crown Cost Canada 2026: With the Lab Fee Added',
  description: 'Dental crown cost in Canada in 2026: the usual price of one crown, why a “plus lab” quote looks cheaper than it is, and what public and private plans ask for.',
  h1: 'The real cost of a dental crown in Canada',
  intro: (h) => `A dental crown usually costs ${h.r('crown')} in Canada, with a middle price of ${h.m('crown')}. Check that your quote includes the lab fee: many do not.`,
  resume: (h) => `A dental crown usually costs ${h.r('crown')} in Canada. The middle price is ${h.m('crown')}, and the clinics we read run from ${h.bh('crown')}. The sample is small, with ${h.n('crown')}, because we set aside every price that says the laboratory fee comes on top. Those prices are common, above all in Alberta and Saskatchewan. They show the dentist’s part of the work and leave out the part paid to the technician who makes the crown. A quote of that kind can look several hundred dollars cheaper and end up the same. So the first question is about the lab, and the second is about the tooth: does it need a build-up or a root canal first? The federal dental plan can pay toward a crown for adults, but only when it has approved the crown in advance. It never pays for a crown on an implant.`,
  faqs: (h) => [
    { q: 'What does “plus lab” mean on a Canadian crown quote?', a: 'It means the number covers the dentist’s work only. The crown itself is made by a technician, whose invoice is added to yours. In fee guides the letter L next to a code says the same thing. Ask for the lab amount before you agree, since it changes with the material. If the office cannot say, ask for the highest lab bill it has had for that kind of crown.' },
    { q: 'How often will the Canadian Dental Care Plan pay for a crown?', a: `The plan’s ${h.src('cdcp_crowns', 'benefits guide')} sets two limits for people of 18 and over: one crown per tooth in 96 months, and four crowns per person in 120 months. Each one needs approval before the work starts. If your dentist begins without it, you may be left with the bill. Ask the office to show you the approval, and read the amount the plan will pay against the fee you are charged.` },
    { q: 'Is a same-day crown cheaper than a lab crown?', a: `Not in the one Canadian price we can compare. Redwater Dental Clinic in Alberta has one fee for ceramic crowns, ${px(h, 'crown', 'Redwater')}, and it applies to same-day crowns too. There is no outside lab in that case, so there should be no lab fee on top. What you save is a second visit and a temporary crown. If you lose pay when you miss work, count that.` },
    { q: 'What material should I ask for in a crown?', a: 'Ask the dentist to price two, and to say why one suits that tooth. A back tooth needs strength. A front tooth needs the right colour. Few Canadian price pages split the fee by material, so we cannot tell you the gap. Do ask whether the choice changes the lab fee alone, or the dentist’s fee as well. If only the lab part changes, the difference should be modest.' },
    { q: 'My crown fell off. Do I have to pay for a new one?', a: 'Maybe not. Keep it, rinse it and bring it with you. If the crown and the tooth are whole, the dentist may be able to glue it back for a small fee. We found no Canadian price for that visit, so ask on the phone. If decay got in underneath, the old crown will not fit any more, and you will be quoted for a new one plus the repair.' },
  ],
  body: (h) => `<h2>Dental crown cost in Canada: the prices we could read</h2>
${h.tCliniques('crown', 'Published prices for one crown in Canada, with prices marked “plus lab” left out.')}
<p>Five of these are ranges or estimates, which is normal for a crown. The material, the tooth and the lab all move the fee. Park Meadows in Medicine Hat has the widest range, ${px(h, 'crown', 'Park Meadows')}. Atlas Dental in Toronto has a narrow one, ${px(h, 'crown', 'Atlas')}, but its page does not say if the lab is in it.</p>
<p>There is no Quebec, British Columbia or Atlantic clinic in this table. We looked, and found no page with a clear crown price. If you live there, do not treat the range as a local one.</p>
<h2>The lab fee: why two honest quotes do not match</h2>
<p>Picture two offices on one street. The first writes a single figure. The second writes a smaller figure, then “+ lab”. A patient in a hurry picks the second and pays the rest a month later.</p>
<p>We met this on several Canadian price pages, most of them in Alberta and Saskatchewan. Some of those offices print the amount of the ${h.src('fee_guide_ab', 'provincial fee guide')} as their own price, and the Alberta guide does not count the lab. The short guide for ${h.src('fee_guide_bc', 'British Columbia')} marks the same items with an L. Nobody is hiding anything: the note is there. It is just easy to miss.</p>
<p>That is why we do not mix the two kinds of price. If your quote is of the “plus lab” kind, add the lab amount first, then compare the sum with ${h.r('crown')}.</p>
<h2>What can come before the crown</h2>
${h.tSoins(['filling_white', 'root_canal_front', 'root_canal_premolar', 'root_canal_molar', 'extraction_simple', 'crown'], 'Work that is often planned with a crown in Canada, or in place of it.')}
<p><strong>A filling or a build-up.</strong> If a large piece of the tooth has gone, the dentist rebuilds it so that the crown has something to hold. The calculator above pairs one crown with one white filling, for ${bill(h, ['crown', 1], ['filling_white', 1])}. It suits a common visit: one cracked tooth, and a cavity found next to it.</p>
<p><strong>A root canal.</strong> When the nerve is dead or infected, it must be treated first. On a molar, the root canal and the crown come to ${bill(h, ['root_canal_molar', 1], ['crown', 1])}. Our ${h.a('ca-root-canal-cost', 'root canal page')} gives the figures for each tooth.</p>
<p><strong>A temporary crown.</strong> You wear it while the lab works. Ask if it is in the price, and what a visit costs if it comes loose on a weekend.</p>
<h2>Do you need a crown at all?</h2>
<p>A crown is one of the most expensive ways to repair a tooth, so it deserves one honest question: “What happens if I have a large filling instead?” A white filling is usually ${h.r('filling_white')}. On a tooth with a small crack or an old filling that still holds, it may be enough for years. On a molar that has lost two walls, it may break and take the tooth with it.</p>
<p>Ask to see the photo or the X-ray. Ask how much of the tooth is left. Then ask the dentist if they would do it now on their own mouth, or watch it for six months. The ${h.a('ca-tooth-filling-cost', 'filling page')} shows how the price grows with the size of the repair, and at what point a crown starts to make sense.</p>
<p>Be careful with several crowns at once. If a first visit ends with a plan for four or more, and nothing hurts, take the X-rays to another dentist. That second exam costs little next to ${h.r('crown', 4)}, the usual bill for four.</p>
${h.tQuantites('crown', [1, 2, 3, 4, 6], 'Crowns in Canada at the usual price for one.')}
<h2>When the tooth cannot be saved</h2>
<p>If the crack goes down into the root, a crown will not help. The choice is then a gap, a denture or an implant. A single implant with its crown is usually ${h.r('implant_single')}. Watch the word: the crown on an implant is not priced like a crown on a tooth, because it needs a connector. At Redwater Dental Clinic the implant crown costs well above the ordinary one. The ${h.a('ca-dental-implants-cost', 'implant page')} shows which clinics count it in.</p>
<h2>What insurance and public plans want to see</h2>
<p>Most insurers put crowns in their “major” group, with a lower share than for fillings. Send the estimate in first and wait for the written answer. Check three things in it: the share, the yearly limit that is left, and the fee the insurer has used as its base. If that base is lower than your dentist’s fee, the difference is yours.</p>
<p>Under the federal dental plan, approval in advance is a must. Then the ${h.src('cdcp_copay_1', 'co-payment rules')} apply, and you still pay the part of the fee that is above the plan’s own. Even without any plan, a crown counts toward the ${h.src('metc_eligible', 'medical expense credit')}. Both are covered on our ${h.a('ca-canadian-dental-care-plan-cost', 'page on public help')}.</p>
<h2>Compare two crown quotes in two minutes</h2>
<ol>
<li>Write the same tooth number on both.</li>
<li>Write the material, and the lab fee or “included”.</li>
<li>Add the build-up, the temporary crown and the X-rays if they are charged.</li>
<li>Note how long the crown is covered if it breaks.</li>
<li>Compare the two sums, not the two prices.</li>
</ol>`,
});
