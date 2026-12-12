import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers, s: Soin) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === s).sort((a, b) => a.min - b.min);
const px = (h: Helpers, s: Soin, qui: string) => { const l = L(h, s).find((x) => x.qui.startsWith(qui))!; return h.M.plage(l.min, l.max, 'CA'); };
const autres = (h: Helpers) => L(h, 'laser_lasik').filter((l) => !l.qui.startsWith('LASIK MD'));
const bas = (h: Helpers) => h.eur(L(h, 'laser_lasik').find((l) => l.qui.startsWith('LASIK MD'))!.min);
const haut = (h: Helpers) => h.eur(L(h, 'laser_lasik').find((l) => l.qui.startsWith('LASIK MD'))!.max);
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };

export default definePage({
  id: 'ca-laser-eye-surgery-cost', pays: 'CA', slug: 'laser-eye-surgery-cost', order: 4, groupe: 'eyes', nav: 'Laser eye surgery', card: 'LASIK, PRK, SMILE and lens surgery, for one eye and for two.',
  postes: [{ soin: 'laser_lasik', q: 2 }],
  faits: ['ab_eye_adults', 'metc_eligible', 'metc_ceiling_2026'],
  related: ['ca-eye-exam-cost', 'ca-canadian-dental-care-plan-cost', 'ca-home'],
  title: 'Laser Eye Surgery Cost Canada 2026: LASIK, PRK, SMILE',
  description: 'Laser eye surgery cost in Canada in 2026 for one eye and both eyes: LASIK, PRK, SMILE and lens implants, with the conditions behind the lowest adverts.',
  h1: 'Laser eye surgery prices in Canada, per eye and for both',
  intro: (h) => `LASIK usually costs ${h.r('laser_lasik')} per eye in Canada, so plan on ${h.r('laser_lasik', 2)} for both. Adverts from ${bas(h)} an eye are for low prescriptions only.`,
  resume: (h) => `LASIK usually costs ${h.r('laser_lasik')} per eye in Canada, or ${h.r('laser_lasik', 2)} for two eyes. Surface laser, called PRK, costs about the same: ${h.r('laser_surface')} per eye. These ranges rest on a small number of clinics, ${h.num(h.M.resume('laser_lasik', 'CA')!.n)} for LASIK and ${h.num(h.M.resume('laser_surface', 'CA')!.n)} for PRK, because few of the centres we looked at print a price at all. The largest chain in our list shows the problem well. It advertises from ${bas(h)} per eye, and its custom treatment goes up to ${haut(h)}. The low figure is for a small prescription and the standard method. SMILE has a published price at ${h.num(h.M.resume('laser_smile', 'CA')!.n)} centres, from ${h.bh('laser_smile')} per eye. Alberta says its public plan does not pay for laser surgery that replaces glasses, but the federal medical expense credit accepts it.`,
  faqs: (h) => [
    { q: 'Why is LASIK advertised at a few hundred dollars an eye in Canada?', a: `That price opens the door. At the national chain in our list, ${bas(h)} is for standard LASIK on a low prescription, and custom LASIK reaches ${haut(h)} per eye. Before you book, read your prescription to the clinic over the phone and ask for the price of each method at that strength. If they only answer “from”, ask what share of patients pay the lowest price.` },
    { q: 'Does provincial health insurance pay for laser eye surgery?', a: `${h.src('ab_eye_adults', 'Alberta’s health plan')} says no: refractive laser surgery is on its list of things it does not cover for adults, next to routine exams, glasses and contact lenses. We have not read an equally clear line for every province, so ask yours. The clinics in our list all quote patients directly, which tells you who usually pays. An employer’s health spending account may help, so check its rules.` },
    { q: 'Is PRK cheaper than LASIK in Canada?', a: `Hardly. PRK is usually ${h.r('laser_surface')} per eye and LASIK ${h.r('laser_lasik')}. Several centres charge one price for both. The choice should come from your eye, not from the bill: the surgeon looks at the thickness and shape of the cornea. PRK generally means a slower return to clear sight, so count the days off work as part of its cost.` },
    { q: 'How many years of glasses pay for laser surgery?', a: `Add up what you spend on your eyes in a year: glasses, lenses, solution, sunglasses. Then divide the price for two eyes by that amount. Someone who buys an inexpensive pair every two years will wait a very long time. Someone in daily contact lenses gets there sooner. Remember that you will still need eye exams, and that most people need reading glasses in middle age, with or without laser.` },
    { q: 'What if my sight changes after the operation?', a: 'Some centres include a second treatment, called an enhancement, and you need to know for how long. BC LASIK in Surrey includes it for life in its package, with visits for the first year. Others do not mention it on the price page. Ask how long the cover lasts, whether you must come back each year to keep it, and what the visit costs if you have moved away.' },
  ],
  body: (h) => `<h2>Laser eye surgery cost in Canada, per eye and by clinic</h2>
${h.tCliniques('laser_lasik', 'Published LASIK prices in Canada for one eye. The chain’s wide range sits at its midpoint.')}
<p>Set the chain aside for a moment. The other centres sit close together: ${h.M.plage(Math.min(...autres(h).map((l) => l.min)), Math.max(...autres(h).map((l) => l.max)), 'CA')} per eye. That is useful: if you are quoted far more than that for ordinary LASIK, the clinic should be able to tell you why. Clinique Bellevue in Montreal gives its price before tax, so add what applies before you compare.</p>
<p>All of these centres are in or near Toronto, Montreal and Vancouver, apart from the national chain. We found no laser price from an independent centre in the Prairies or in Atlantic Canada.</p>
<h2>Each method side by side</h2>
${h.tSoins(['laser_lasik', 'laser_surface', 'laser_smile', 'icl', 'lens_replacement'], 'Canadian prices per eye. Methods with fewer than five clinics show the whole spread.')}
<h3>LASIK and PRK</h3>
<p>LASIK works under a thin flap. PRK works on the surface, with no flap. Herzig Eye Institute in Toronto shows one starting price, ${px(h, 'laser_surface', 'Herzig')}, for both and for SMILE. At Uptown Eye in Scarborough, LASIK and PRK share one price too, and SMILE costs more at ${px(h, 'laser_smile', 'Uptown')}.</p>
<h3>Implantable lenses</h3>
<p>If your prescription is too strong for laser, the surgeon may offer a lens placed inside the eye. That is usually called ICL, and the ${h.num(h.M.resume('icl', 'CA')!.n)} centres that show a price run from ${h.bh('icl')} per eye. Replacing the eye’s own lens runs from ${h.bh('lens_replacement')}. Here the choice of lens changes the bill: Valley Laser Eye Centre in Vancouver charges more for a lens that focuses at several distances than for a single-focus one.</p>
<p>This page does not deal with cataracts. Cataract surgery treats a disease, and your province has its own rules for it.</p>
<h2>What changes the price for your eyes</h2>
<ul>
<li><strong>Your prescription.</strong> Low numbers get the advertised price. Strong short sight and astigmatism often do not.</li>
<li><strong>Your age.</strong> Goldberg Centre in Scarborough charges more from age 40, when reading sight starts to matter: ${px(h, 'laser_lasik', 'Goldberg')} covers both cases.</li>
<li><strong>One eye or two.</strong> Uptown Eye gives a discount per eye when both are treated, until 31 December 2026. Ask every centre for its two-eye total.</li>
<li><strong>Standard or custom.</strong> Custom treatment maps your eye in more detail. Ask what it would change for you, not what it does in general.</li>
</ul>
<h2>What a full price should contain</h2>
<p>BC LASIK in Surrey sells a package at ${px(h, 'laser_lasik', 'BC LASIK')} per eye, with a year of visits and later touch-ups. Use it as a model. Go through your own quote and mark each item as included, extra or missing:</p>
<ol>
<li>the tests before surgery, and whether you pay for them if you turn out not to be a good candidate;</li>
<li>the operation on both eyes;</li>
<li>drops, shields and any pills for the first days;</li>
<li>visits on the next day, in the first week and in the months after;</li>
<li>a second treatment if the result is not what was planned.</li>
</ol>
<p>Some laser centres share the follow-up with your own optometrist. That can be handy if you live far away. It can also mean a second invoice, so ask who pays the optometrist. The price of a standard visit is on our ${h.a('ca-eye-exam-cost', 'eye exam page')}.</p>
<h2>If you travel to another city for surgery</h2>
<p>The gap between the independent centres is modest. A flight, two hotel nights and a person to go with you can eat it up. You also have to be there the day after the operation. Add those costs to the cheaper quote before you call it cheaper. Then ask who looks after you at home if an eye hurts on the tenth day.</p>
<h2>Getting some of the money back</h2>
<p>Laser eye surgery is on the list of ${h.src('metc_eligible', 'eligible medical expenses')} for the federal tax credit. Only spending above a threshold counts, and for 2026 that threshold is at most ${h.o('metc_ceiling_2026')}. Two eyes will usually take you past it: the usual bill is ${bill(h, ['laser_lasik', 2])}. If you also plan dental work, having both in the same twelve months means passing the threshold once. The ${h.a('ca-canadian-dental-care-plan-cost', 'tax credit example')} shows how much of a bill counts at different incomes.</p>
<p>The federal dental plan, despite its size, has nothing to do with eyes. For the rest of your household’s bills, start from the ${h.a('ca-home', 'list of Canadian prices')}.</p>
<h2>When to walk away</h2>
<p>Leave if the price is only good today. Leave if nobody has measured your eyes and you are already being asked for a deposit. And leave if the person selling cannot tell you who will operate. A good centre sometimes says no to a patient. Ask how often that happens, because the answer shows whether the tests are a medical check or a sales step.</p>`,
});
