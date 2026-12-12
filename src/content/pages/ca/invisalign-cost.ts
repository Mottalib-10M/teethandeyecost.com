import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === 'invisalign_full');
const px = (h: Helpers, qui: string) => { const l = L(h).find((x) => x.qui.startsWith(qui))!; return h.M.plage(l.min, l.max, 'CA'); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };
const sous = (h: Helpers) => h.M.cabinets('invisalign_full', 'CA').filter((c) => c.prix < h.M.resume('invisalign_full', 'CA')!.q1).length;

export default definePage({
  id: 'ca-invisalign-cost', pays: 'CA', slug: 'invisalign-cost', order: 2, groupe: 'smile', nav: 'Invisalign', card: 'Full and short aligner treatment, with what is included.',
  postes: [{ soin: 'invisalign_full', q: 1 }, { soin: 'whitening_clinic', q: 1 }],
  faits: ['cdcp_orthodontics', 'metc_eligible', 'metc_whitening'],
  related: ['ca-braces-cost', 'ca-teeth-whitening-cost', 'ca-veneers-cost', 'ca-canadian-dental-care-plan-cost'],
  title: 'Invisalign Cost Canada 2026: Full and Short Treatment',
  description: 'Invisalign cost in Canada in 2026: the usual price of a full treatment, what short plans leave out, and which named clinics include retainers and follow-up.',
  h1: 'How much Invisalign costs in Canada',
  intro: (h) => `Full Invisalign treatment usually costs ${h.r('invisalign_full')} in Canada. The middle price is ${h.m('invisalign_full')}, from ${h.n('invisalign_full')}.`,
  resume: (h) => `Full Invisalign treatment usually costs ${h.r('invisalign_full')} in Canada, and the middle clinic is at ${h.m('invisalign_full')}. No other dental treatment has as many published prices in our Canadian list, with ${h.n('invisalign_full')}. The price follows the number of aligners, so a small gap and a crowded jaw are not the same purchase. Many clinics print one wide range to cover both. A few sell a fixed price with everything in it, and those are the easiest to compare. Look for four things in any offer: both jaws, extra aligners if the teeth do not follow the plan, the check-up visits, and the retainers you wear afterwards. Retainers decide whether the result lasts, and they are the item that adverts forget most often. The federal dental plan does not pay for orthodontics at present, but the medical expense tax credit accepts it.`,
  faqs: (h) => [
    { q: 'Is Invisalign cheaper than metal braces in Canada?', a: `Not by rule. Full aligner treatment is usually ${h.r('invisalign_full')} in our list, and braces are usually ${h.r('braces_metal')}. The ranges overlap, and the braces range goes higher because it includes orthodontists who take on hard cases. Mar Orthodontics, Atlas Dental and Family Braces each start both at the same price. Ask one clinic to quote both for your teeth: that comparison is worth more than ours.` },
    { q: 'Why do two Invisalign providers quote such different prices for the same teeth?', a: 'They may not plan the same result. One may straighten the front teeth that show, and the other may also correct the way your back teeth meet. The second plan needs more aligners and more visits. Ask each clinic how many aligners are planned, for which jaw, and what your bite will look like at the end. If the answers match, then compare the prices.' },
    { q: 'Can I get Invisalign under the Canadian Dental Care Plan?', a: `No. The government’s ${h.src('cdcp_orthodontics', 'coverage page')} says orthodontic services are not available under the plan for now. That applies to clear aligners and to braces. If you are covered by the plan, you can still use it for the exam, the cleaning and any filling that has to be done before the aligners start. Ask the clinic to bill those on separate lines.` },
    { q: 'Should I have my teeth cleaned or filled before aligners?', a: `Ask for this before the scan. Aligners are made to the exact shape of your teeth, so a new filling or crown placed halfway can mean new aligners. A white filling is usually ${h.r('filling_white')} in Canada. If you know one is due, have it done first and tell the aligner clinic. It is cheaper than finding out in month four that the trays no longer fit.` },
    { q: 'What happens to the price if I lose an aligner tray?', a: 'Most price pages we read do not say. Ask for the cost of one replacement tray and write it on the quote. Ask also whether you would move on to the next tray or wait for a new one, because waiting adds time. If you travel or tend to lose things, this small line can matter more to you than a discount on the headline price.' },
  ],
  body: (h) => `<h2>Invisalign prices at ${h.num(h.M.resume('invisalign_full', 'CA')!.n)} Canadian clinics</h2>
<details><summary>Open the full list of clinics and prices</summary>${h.tCliniques('invisalign_full', 'Published Invisalign or clear aligner prices in Canada, lowest first. A range sits at its midpoint.')}</details>
<p>The list is sorted by the middle of each clinic’s range. That puts a clinic with one firm price next to a clinic with a very wide one, so look at both ends. Maple Dental Centre shows ${px(h, 'Maple')}, which runs from a few teeth to a complete case. Mon Orthodontiste in Laval shows ${px(h, 'Mon Ortho')} and says it depends on how complex the work is. Neither number is wrong. They just cannot tell you your price until someone has looked in your mouth.</p>
<h2>Fixed prices and what they include</h2>
${h.table(['Clinic', 'Town', 'Price', 'What its page says'], L(h).filter((l) => /all included|retainers included|total cost|fixed price|full package/.test(l.quoi)).sort((a, b) => a.min - b.min).map((l) => [l.qui, `${l.ville}, ${l.zone}`, `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'CA')}`, l.quoi.replace(/\b\d{3,4}\b/g, (x) => h.eur(Number(x)))]), 'Canadian clinics whose page speaks of a fixed, total or all-inclusive aligner price.', ['l', 'l', 'r', 'l'])}
<p>These are the offers to hold your own quote against. They name retainers, follow-up or a total. Some are for new patients, and a new patient price may end after the first treatment, so ask if you are already on the clinic’s books.</p>
<p>A fixed price has one risk. If your case is simple, you may pay for trays you do not need. Ask whether the clinic has a shorter plan and why it did not suggest it.</p>
<h2>Short treatment: when one jaw or a few teeth are enough</h2>
<p>We found ${h.num(h.M.resume('invisalign_lite', 'CA')!.n)} clinics with a separate price for a short plan, and both show ${h.r('invisalign_lite')}. Macleod Trail Dental in Calgary calls it a limited package, with follow-up and retainers. Smiles Dentistry in Toronto treats one jaw only at that price, and its two-jaw price starts at ${px(h, 'Smiles Dentistry')}. Two clinics are not enough to call this a normal fee.</p>
<p>There is a clue in the main list as well. ${h.num(sous(h))} clinics sit below the usual range for a full treatment. Some of them say the size of the case is not stated, or that the price is a starting point. A low figure there may well be a short plan under the full name. If your teeth only need a small move, ask for the short plan by name. If they need more, do not let a small price talk you into half a treatment.</p>
<h2>What can be added to the bill later</h2>
<ul>
<li><strong>The 3D scan and records.</strong> Some clinics give them free with the consultation. Others keep the fee if you do not go ahead.</li>
<li><strong>Extra aligners.</strong> Teeth do not always follow the computer plan. Ask how many rounds of extra trays are free, and until when.</li>
<li><strong>Retainers.</strong> Count two, one per jaw. Ask for the price of the next set too, since they wear out.</li>
<li><strong>Missed visits and broken attachments.</strong> The small bumps glued on your teeth can fall off.</li>
<li><strong>Work that is not orthodontic.</strong> Fillings and cleanings stay on their own bill.</li>
</ul>
<p>The calculator starts with one full treatment and one whitening session, because many people plan the two together. That pair usually comes to ${bill(h, ['invisalign_full', 1], ['whitening_clinic', 1])}. Do the whitening last, once the attachments are off, and check first whether the aligner offer already has it: some clinics use it as a gift. Our ${h.a('ca-teeth-whitening-cost', 'whitening page')} gives its price on its own.</p>
<h2>Dentist or orthodontist?</h2>
<p>Both offer aligners in Canada. In our list, general dental offices and orthodontic practices appear side by side, and their prices overlap. Orthodontists such as Totally Orthodontics in Calgary (${px(h, 'Totally')}) or Uptown Orthodontics in Saskatoon (${px(h, 'Uptown')}) print ranges that reach higher, which fits with a wider mix of cases.</p>
<p>So do not choose by title alone. Ask how many cases like yours the person has finished, and what they would do if aligners stopped working halfway. A clinic that also fits ${h.a('ca-braces-cost', 'braces')} can switch you over. One that does not may have to send you away, and you may pay twice.</p>
<h2>Paying for it without a surprise</h2>
<p>Many clinics spread the cost over the months of treatment. Compare the sum of the payments with the cash price, and ask for both in writing. A plan with no interest is only free if the two totals match.</p>
<p>Next, check your insurance. Orthodontic cover is often a separate line from dental cover, with its own lifetime limit, and it may stop at a certain age. Type the share and the limit in the calculator. If your policy pays nothing, the ${h.src('metc_eligible', 'medical expense credit')} accepts orthodontic work, unlike ${h.src('metc_whitening', 'whitening')}. Our page on ${h.a('ca-canadian-dental-care-plan-cost', 'public help and tax')} explains the threshold you have to pass.</p>
<h2>How to judge your own quote</h2>
<p>Below the usual range, look for what is missing: one jaw, no retainers, a limit on the number of trays. Inside it, check that the retainers and the extra aligners are written down. Above it, ask what makes your case hard. A deep bite, teeth to be removed or a long plan are real reasons. A nicer waiting room is not. If what bothers you is the shape of your teeth and not where they sit, look at ${h.a('ca-veneers-cost', 'veneers')} before you spend a year in trays.</p>`,
});
