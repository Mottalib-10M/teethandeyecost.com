import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** One clinic's published price, « from » kept. */
const de = (h: Helpers, s: Soin, qui: string, i = 0) => { const l = L(h, s, qui)[i]; return h.M.affiche(l.min, l.max, l.des, 'AU'); };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = L(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1].replace(/,/g, ''))); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;

/** Two invented yearly budgets for glasses and lenses, for the break-even example. */
const SPEND = [400, 900];
export default definePage({
  id: 'au-laser-eye-surgery-cost', pays: 'AU', slug: 'laser-eye-surgery-cost', order: 5, groupe: 'eyes', nav: 'Laser eye surgery', card: 'LASIK, SMILE and surface laser for both eyes, plus implantable lenses and lens exchange.',
  postes: [{ soin: 'laser_lasik', q: 2 }],
  faits: ['mbs_refractive_excluded', 'mbs_10910_benefit', 'mbs_10911_benefit'],
  related: ['au-dental-costs-medicare-and-extras', 'au-home', 'au-dental-check-up-and-clean-cost'],
  title: 'Laser Eye Surgery Cost Australia 2026: LASIK, SMILE, ICL',
  description: 'Laser eye surgery cost in Australia in 2026 for one eye and for both: LASIK, SMILE and surface laser, then ICL and lens exchange, at clinics that show a fee.',
  h1: 'Laser eye surgery cost in Australia, for both eyes',
  intro: (h) => `LASIK laser eye surgery in Australia costs ${h.eur(R(h, 'laser_lasik').bas * 2)} to ${h.eur(R(h, 'laser_lasik').haut * 2)} for both eyes. That is every price we could read, from ${h.M.cliniques(R(h, 'laser_lasik').n)} only.`,
  resume: (h) => `Few Australian eye clinics put a fee for laser surgery on their website. We found ${h.M.cliniques(R(h, 'laser_lasik').n)} with a LASIK price, from ${h.bh('laser_lasik')} per eye in Australian dollars, so double that for two. SMILE runs from ${h.bh('laser_smile')} per eye, and surface laser, also called PRK or TransPRK, from ${h.bh('laser_surface')}. Treat these as a spread and not as a norm. If laser does not suit your eyes, two other operations exist. An implantable contact lens, or ICL, costs ${h.bh('icl')} per eye at the clinics we read. Exchanging the natural lens costs ${h.bh('lens_replacement')} at the only one with a price. Medicare does not pay for surgery done to get rid of glasses, and that includes the visits before and after. So the whole bill is yours, unless your private cover says otherwise. Compare clinics on a total for both eyes that includes the assessment, the drops, the follow-up and any second treatment.`,
  faqs: (h) => [
    { q: 'Does Medicare cover LASIK or PRK in Australia?', a: `No. The notes of the Medicare schedule say benefits are ${h.src('mbs_refractive_excluded', 'not available')} for refractive surgery, meaning surgery to correct short sight, long sight or astigmatism. The visits to prepare for it and the ones after are left out too. Private cover follows each fund’s own rules, and we have not read them all. Ask yours for a yes or no in writing, with the amount per eye.` },
    { q: 'What is the difference between SMILE, LASIK and PRK on the bill?', a: `Less than you might think. Vision Eye Institute has one price range for all three. LaserVision SA in Adelaide asks ${de(h, 'laser_lasik', 'LaserVision')} for LASIK and ${de(h, 'laser_smile', 'LaserVision')} for SMILE. At personalEYES, surface laser is the cheapest, at ${de(h, 'laser_surface', 'personalEYES')}. The surgeon should choose on the shape of your eye. If the dearer method is offered, ask what the cheaper one would do worse.` },
    { q: 'Do I still need eye tests after laser surgery?', a: `Yes. The laser changes the front of the eye and nothing else, so the back of the eye still has to be checked. Medicare refunds ${h.o('mbs_10910_benefit')} for a first test, once in three years under 65 and once a year from that age. At the optometrists we read, a test costs ${h.bh('eye_test')} before that refund. Keep the cost in your sums when you compare surgery with glasses.` },
    { q: 'Can I have only one eye treated?', a: `Ask, because it happens when one eye is much weaker than the other. Australian clinics tend to quote per eye, so the arithmetic is simple: one eye by LASIK costs ${h.bh('laser_lasik')} in our list. Check that the assessment and the follow-up are not charged as if you were having two. Ask too how your brain will cope with two eyes that see differently, and for how long.` },
    { q: 'Is it worth travelling interstate for cheaper laser surgery?', a: `The gap between the cheapest and the dearest LASIK price in our list is ${h.eur((R(h, 'laser_lasik').haut - R(h, 'laser_lasik').bas) * 2)} for two eyes. Take off flights and a few nights in a hotel, then a second trip for the checks. Ask the clinic whether an optometrist near you can do the follow-up, and who pays for that. If something feels wrong a week later, you want help close by.` },
  ],
  body: (h) => `<h2>The cost of laser eye surgery in Australia, clinic by clinic</h2>
${h.tCliniques('laser_lasik', 'LASIK, price for one eye.')}
<p>That is the whole list. One more page we opened gives a range for the market and not for the clinic itself, so we set it aside. A clinic that shows a figure is making your life easier, but it is not proof of a better deal.</p>
${h.table(['Clinic', 'SMILE, one eye', 'Surface laser, one eye'], [
    ['Focus Vision, Brisbane', de(h, 'laser_smile', 'Focus'), de(h, 'laser_surface', 'Focus')],
    ['LaserVision SA, Adelaide', de(h, 'laser_smile', 'LaserVision'), 'No price found'],
    ['personalEYES, Sydney and Canberra', de(h, 'laser_smile', 'personalEYES'), de(h, 'laser_surface', 'personalEYES')],
    ['Vision Eye Institute, Sydney and Melbourne', de(h, 'laser_smile', 'Vision'), de(h, 'laser_surface', 'Vision')],
  ], 'The other two laser methods at the same clinics.', ['l', 'r', 'r'])}
<p>Vision Eye Institute has one range for the three methods and says the price depends on the state. Its Sydney page gives about ${dit(h, 'laser_lasik', 'Vision', /about \$([\d,]+)/)}, the top of that range. If you live in Melbourne, do not assume you will pay the Sydney fee, and do not assume the lowest one either. Ask for yours.</p>
<h2>One eye, two eyes</h2>
${h.table(['Operation', 'One eye', 'Two eyes', 'Clinics read'], (['laser_surface', 'laser_lasik', 'laser_smile', 'icl', 'lens_replacement'] as Soin[]).map((s) => [(h.P.soins as Record<Soin, { label: string }>)[s].label, h.bh(s), R(h, s).n > 1 ? `${h.eur(R(h, s).bas * 2)} to ${h.eur(R(h, s).haut * 2)}` : h.eur(R(h, s).bas * 2), h.num(R(h, s).n)]), 'Lowest to highest price, with no “usual” figure because there are too few clinics.', ['l', 'r', 'r', 'r'])}
<p>The calculator starts with two eyes, since most people need both. The doubled figure is the one to carry into a conversation. A reception desk that says “from three thousand” is nearly always talking about one.</p>
<h2>What the fee includes at each clinic</h2>
<p>Here the pages do differ, and it is where a cheaper operation can lose its lead.</p>
<ul>
<li><strong>Focus Vision</strong> includes the assessments, twelve months of aftercare and any second treatment within two years. Eye drops are extra.</li>
<li><strong>personalEYES</strong> includes the first assessment, the follow-up visits and the drops. The LASIK figure is a starting price.</li>
<li><strong>LaserVision SA</strong> says its LASIK price is all-inclusive. For SMILE it adds a five-year promise on second treatments.</li>
<li><strong>Vision Eye Institute</strong>: our notes have no list of inclusions, so ask for one.</li>
</ul>
<p>A second treatment is often called an enhancement. It may be needed if your sight settles a little off target. Two years of cover and five years of cover are not the same product, so put a value on it. Ask each clinic the price of an enhancement the day after the cover ends.</p>
<h3>The visit before the operation</h3>
<p>You will be measured first, and you may be told no. Ask if you pay for that visit, and if the fee comes off the price when you go ahead. If you wear contact lenses, ask how long to leave them out beforehand, because wrong measurements mean a second trip.</p>
<h2>When laser is not for you: ICL and lens exchange</h2>
<p>Laser does not suit every eye. The surgeon may then suggest placing a lens inside the eye, in front of your own. That is the ICL. Focus Vision in Brisbane charges ${de(h, 'icl', 'Focus')} per eye with the anaesthetist included. Insight Eye Clinic in Perth gives ${de(h, 'icl', 'Insight')} as a typical price and says there are no additional fees.</p>
<p>Lens exchange is another operation. Your natural lens is taken out and a clear artificial one goes in. It is mostly proposed later in life, when reading glasses are part of the problem. Focus Vision lists ${de(h, 'lens_replacement', 'Focus')} per eye, again with the anaesthetist. That is a single price from a single clinic, so get two more before you decide.</p>
<p>The technique is close to cataract surgery, and people mix them up. A cataract is a disease of the lens, and the rules on who pays are not the same. If you have been told you have an early cataract, say so before you sign for a private lens exchange, and ask your GP or eye specialist which path applies.</p>
<h3>Compare the two at the same clinic</h3>
<p>At Focus Vision, two ICLs cost ${h.eur(2 * (L(h, 'icl', 'Focus')[0].min - L(h, 'laser_lasik', 'Focus')[0].min))} more than LASIK on both eyes. Part of that pays for the lenses themselves. If you are offered an ICL when another clinic said laser was fine, ask for the measurement that made the difference, and take it back to the first one.</p>
<h2>Set it against your glasses</h2>
<p>Find what you spend in a year on frames, lenses, contacts and solution. Then divide. With LASIK on both eyes at the middle price, ${h.m('laser_lasik', 2)}, someone who spends ${h.eur(SPEND[0])} a year needs about ${h.num(R(h, 'laser_lasik').milieu * 2 / SPEND[0])} years to come out even. At ${h.eur(SPEND[1])} a year it takes about ${h.num(R(h, 'laser_lasik').milieu * 2 / SPEND[1])}. Those two yearly amounts are examples of ours, so use your own receipts.</p>
<p>Low-cost glasses stretch the wait. One national chain shows single vision pairs from ${h.eur(L(h, 'glasses_single', 'Oscar')[0].min)}. If you change frames every three years, surgery will not pay for itself, and that is fine. People have it to swim, to play sport or to see the clock at night. Just do not let anyone sell it to you as a saving.</p>
<h2>Judging the quote in your hand</h2>
<ol>
<li>Is the total for both eyes, with my prescription?</li>
<li>Are the assessment, the drops and all the checks in it?</li>
<li>Until what date is a second treatment free, and what does it cost after that?</li>
<li>Who operates, and will I meet that person before the day?</li>
<li>What do I get back if I cancel?</li>
</ol>
<p>Below ${h.eur(R(h, 'laser_lasik').bas * 2)} for LASIK on two eyes, you are under every price we read: look for a limit on prescriptions or aftercare. Above ${h.eur(R(h, 'laser_lasik').haut * 2)}, you are over all of them, so ask what is special about your case. With so few prices public, two quotes of your own are worth more than our table. If you also have dental work to plan, the ${h.a('au-home', 'Australian page')} adds both to one bill, and our page on ${h.a('au-dental-costs-medicare-and-extras', 'Medicare')} covers the refund for eye tests. The ${h.a('method', 'method page')} says how we read these prices.</p>`,
});
