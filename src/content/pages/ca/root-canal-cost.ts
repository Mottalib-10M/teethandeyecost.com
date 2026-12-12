import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers, s: Soin) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === s).sort((a, b) => a.min - b.min);
const px = (h: Helpers, s: Soin, qui: string) => { const l = L(h, s).find((x) => x.qui.startsWith(qui))!; return h.M.plage(l.min, l.max, 'CA'); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };
const n = (h: Helpers, s: Soin) => h.num(h.M.resume(s, 'CA')!.n);
const ROOTS: Soin[] = ['root_canal_front', 'root_canal_premolar', 'root_canal_molar'];

export default definePage({
  id: 'ca-root-canal-cost', pays: 'CA', slug: 'root-canal-cost', order: 5, groupe: 'teeth', nav: 'Root canal', card: 'Front tooth, premolar or molar, with and without the crown.',
  postes: [{ soin: 'root_canal_molar', q: 1 }, { soin: 'crown', q: 1 }],
  faits: ['fee_guide_ab', 'fee_guide_bc', 'cdcp_crowns', 'cdcp_copay_1', 'metc_eligible'],
  related: ['ca-dental-crown-cost', 'ca-tooth-extraction-cost', 'ca-dental-implants-cost', 'ca-canadian-dental-care-plan-cost'],
  title: 'Root Canal Cost Canada 2026: Front Tooth, Molar, Crown',
  description: 'Root canal cost in Canada in 2026 by tooth: front tooth, premolar or molar, the crown that often follows, and when pulling the tooth really costs less.',
  h1: 'Root canal prices in Canada, by type of tooth',
  intro: (h) => `A front-tooth root canal usually costs ${h.r('root_canal_front')} in Canada. For a molar, the ${n(h, 'root_canal_molar')} clinics we could read charge ${h.bh('root_canal_molar')}, before the crown.`,
  resume: (h) => `In Canada a root canal on a front tooth usually costs ${h.r('root_canal_front')}, from ${h.n('root_canal_front')}. Back teeth cost more because they have more canals to clean. Only ${n(h, 'root_canal_premolar')} clinics publish a price for a premolar, at ${h.bh('root_canal_premolar')}, and ${n(h, 'root_canal_molar')} for a molar, at ${h.bh('root_canal_molar')}. That is too few to speak of a normal Canadian fee, and two of them print the amount of Alberta’s provincial guide. The root canal is often not the end of the bill. A molar usually gets a crown afterwards, and the two together come to ${bill(h, ['root_canal_molar', 1], ['crown', 1])} in our prices. A filling instead of a crown costs far less, but it is not right for every tooth. Ask for both steps on the same quote, with the number of canals, before the work begins.`,
  faqs: (h) => [
    { q: 'Why is a molar root canal so much more than a front tooth?', a: `The dentist cleans each canal one by one. The price pages we read count one canal for a front tooth, two for a premolar and three for a molar, and they charge by that count. A molar is also harder to reach. At Redwater Dental Clinic in Alberta, the step from one canal to three takes the fee from ${px(h, 'root_canal_front', 'Redwater')} to ${px(h, 'root_canal_molar', 'Redwater')}.` },
    { q: 'What if the dentist finds a fourth canal during the root canal?', a: 'Some molars have one. The fee can then go up, because the work is billed by canal. Ask before the start: “If you find an extra canal, what is the new price?” Have the answer written on the estimate. If you have insurance, the extra canal changes the code as well, so the amount your plan agreed to may no longer match the invoice.' },
    { q: 'Will I pay more at an endodontist in Canada?', a: 'Expect it, since that dentist does mostly root canals and takes the cases others send on. We could not find a Canadian specialist who prints a fee, so we have no figure to give you. Ask your dentist why they are sending you, get the specialist’s estimate, and check with your insurer, which may refund only the general dentist’s rate.' },
    { q: 'Does the federal dental plan pay for a root canal?', a: `Check the ${h.src('cdcp_copay_1', 'official coverage page')} or ask the office to confirm before treatment, because we have not recorded the plan’s rule for each type of root canal. We do know its rule for the crown that may follow: the plan must ${h.src('cdcp_crowns', 'approve it in advance')}. So get the answer on the crown before the root canal starts, not after.` },
    { q: 'Can I wait a few months for the crown after a root canal?', a: 'Ask the dentist how long the temporary filling is meant to hold, and what could happen in the meantime. If the tooth breaks below the gum, you may lose both the tooth and the money you spent on it. If the delay is about money or a yearly insurance limit, say so openly. Many offices can plan the crown for January when the risk is low.' },
  ],
  body: (h) => `<h2>Root canal cost in Canada, tooth by tooth</h2>
${h.tSoins(ROOTS, 'Root canal treatment in Canada, without the crown. With fewer than five clinics, the range is the whole spread.')}
<p>Find out which tooth it is before you compare anything. People say “I need a root canal”, and the first answer they get online is for a front tooth. If yours is at the back, that number is far too low.</p>
<h2>What the clinics publish</h2>
${h.tCliniques('root_canal_molar', 'Published prices for a molar root canal in Canada.')}
${h.tCliniques('root_canal_front', 'Published prices for a front-tooth root canal in Canada.')}
<p>You will notice the same amount at several Alberta offices. They use the figure of the ${h.src('fee_guide_ab', 'Alberta dental fee guide')} as their own price. It is a real price, but three clinics with one number count as one opinion. The independent points in the list are Arora Dental in Brantford, with a range for each tooth, and the Simpli offices in Regina and in Alberta, which are lower.</p>
<p>Simpli’s page shows how much place matters even within one group: ${px(h, 'root_canal_front', 'Simpli Dental (Sask')} in Saskatchewan against ${px(h, 'root_canal_front', 'Simpli Dental (Alb')} in Alberta, for the same one canal.</p>
<h2>The second half of the bill: the crown</h2>
<p>Redwater Dental Clinic and Blossom Family Dental both write “crown extra” next to their root canal price. Most offices simply do not mention it. Yet it can cost more than the root canal itself: a crown is usually ${h.r('crown')}.</p>
<p>Does every tooth need one? No. A front tooth with most of its structure left may do well with a white filling, usually ${h.r('filling_white')}. A molar takes the force of chewing and is more likely to need cover. Ask the dentist to show you on the X-ray how much sound tooth is left. Our page on ${h.a('ca-dental-crown-cost', 'crown prices')} explains the lab fee, which some offices add on top.</p>
${h.table(['Plan', 'Bill in our Canadian prices'], [['Front tooth, root canal and white filling', bill(h, ['root_canal_front', 1], ['filling_white', 1])], ['Front tooth, root canal and crown', bill(h, ['root_canal_front', 1], ['crown', 1])], ['Premolar, root canal and crown', bill(h, ['root_canal_premolar', 1], ['crown', 1])], ['Molar, root canal and crown', bill(h, ['root_canal_molar', 1], ['crown', 1])], ['Molar, simple extraction and nothing else', bill(h, ['extraction_simple', 1])], ['Molar, extraction then implant with crown', bill(h, ['extraction_simple', 1], ['implant_single', 1])]], 'Six ways to deal with one bad tooth, added up from published prices.', ['l', 'r'])}
<h2>Save it or pull it?</h2>
<p>The table gives the honest answer on money. Pulling the tooth is by far the smallest bill today. If you then want the gap filled with an implant, it becomes the largest. So the question to settle first is simple: would you leave the gap?</p>
<p>For a wisdom tooth or the last molar, many people do, and their dentist agrees. For a front tooth or a first molar, few are happy with the space. Ask what happens to the teeth beside it if you leave it open. Then look at the ${h.a('ca-tooth-extraction-cost', 'cost of taking it out')} and at ${h.a('ca-dental-implants-cost', 'what an implant adds')}.</p>
<p>One more option deserves a question: having a root canal done again on a tooth that was treated years ago. It takes longer than the first time, and we found no Canadian clinic with its own price for it. Do not assume the figures on this page apply.</p>
<p>Whichever way you lean, ask the dentist for the chance that the tooth still works in five years, in plain words. A tooth with a good outlook deserves the larger bill. With a poor outlook, you may pay for the root canal, then the crown, and then the extraction all the same. That is the outcome to avoid, and it is the reason to ask before the first step and not after the second.</p>
<h2>What to check on the estimate</h2>
<ul>
<li><strong>The number of canals.</strong> It sets the fee. It should be written down.</li>
<li><strong>The exam and X-rays.</strong> If you came in with pain, these are already on your invoice today.</li>
<li><strong>An urgent visit.</strong> Some offices open the tooth to relieve pain and finish on another day. Ask if the first visit is taken off the final fee.</li>
<li><strong>The material that closes the tooth.</strong> Is the filling on top part of the root canal price, or a new line?</li>
<li><strong>The build-up.</strong> When little tooth is left, the dentist rebuilds a core before the crown. It is a separate item in many offices.</li>
</ul>
<p>British Columbia’s dentists also publish a ${h.src('fee_guide_bc', 'short fee guide for patients')}. If you live there, look up the code from your estimate and see how far your clinic is from the suggestion. Nobody has to follow it, but a large gap is a fair thing to ask about.</p>
<h2>If you cannot pay for everything now</h2>
<p>Say so before the treatment, not at the front desk after it. Ask what must be done this week and what can wait. A swelling that spreads to the face or a fever is a reason to be seen the same day, whatever the bill.</p>
<p>Ask also about a teaching clinic if you live near a dental school. We leave those fees out of our ranges because students do the work, but they are lower. For the part your insurer will not pay, remember that ${h.src('metc_eligible', 'dental care counts')} toward the federal medical expense credit. The rules on income and co-payments are on our ${h.a('ca-canadian-dental-care-plan-cost', 'public coverage page')}.</p>`,
});
