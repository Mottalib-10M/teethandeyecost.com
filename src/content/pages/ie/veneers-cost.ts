import { definePage, type Helpers } from '../../../lib/guide-types';
type S = Parameters<Helpers['r']>[0];
const R = (h: Helpers, s: S) => h.M.resume(s, 'IE')!;
const part = (h: Helpers) => h.v('ie_med2_rate') / 100;
const memes = (h: Helpers) => { const l = (s: S) => h.M.LIGNES.find((x) => x.pays === 'IE' && x.soin === s && x.qui === 'Smiles Dental Ballsbridge')!; const a = l('veneer_composite'), b = l('veneer_porcelain'); if (a.min !== b.min) throw new Error('ie veneers: the two prices are no longer equal'); return h.eur(a.min); };
export default definePage({
  id: 'ie-veneers-cost', pays: 'IE', slug: 'veneers-cost', order: 6, groupe: 'smile',
  nav: 'Veneers and bonding', card: 'Porcelain and composite veneers or bonding, per tooth and for a whole smile.',
  postes: [{ soin: 'veneer_porcelain', q: 6 }],
  faits: ['ie_med2_rate', 'ie_med2_yes', 'ie_dc_not_listed'],
  related: ['ie-invisalign-cost', 'ie-dental-crown-cost', 'ie-braces-cost', 'ie-dental-tax-relief'],
  title: 'Veneers Cost Ireland 2026: Porcelain and Composite',
  description: 'Veneers cost in Ireland in 2026 per tooth and for a full smile: porcelain, composite and bonding prices from named clinics, and what tax relief takes off.',
  h1: 'Veneer prices in Ireland, for one tooth or a full smile',
  intro: (h) => `One porcelain veneer usually costs ${h.r('veneer_porcelain')} in Ireland, and one composite veneer ${h.r('veneer_composite')}. Six porcelain veneers usually come to ${h.r('veneer_porcelain', 6)}.`,
  resume: (h) => `Veneers in Ireland are priced by the tooth. A porcelain veneer usually costs ${h.r('veneer_porcelain')}, with a middle price of ${h.m('veneer_porcelain')}, from ${h.n('veneer_porcelain')}. A composite veneer has a middle price of ${h.m('veneer_composite')}, and simple bonding on an edge or a corner ${h.m('bonding')}. The number of teeth is what makes the bill grow: at the middle price, six porcelain veneers cost ${h.m('veneer_porcelain', 6)} and eight cost ${h.m('veneer_porcelain', 8)}. Veneers are named among the treatments that earn tax relief at ${h.v('ie_med2_rate')}%, so six can come down to ${h.eur(R(h, 'veneer_porcelain').milieu * 6 * (1 - part(h)))}. Bonding is not named there, so ask before you count on it. Most published prices carry the word “from”. Before you agree to a number of teeth, ask the dentist to price the smallest plan that would fix what bothers you.`,
  faqs: (h) => [
    { q: 'How much is a full set of veneers in Ireland?', a: `A “set” has no fixed size. Four porcelain veneers usually cost ${h.r('veneer_porcelain', 4)}, eight ${h.r('veneer_porcelain', 8)}, and ten ${h.r('veneer_porcelain', 10)}. In composite, eight usually cost ${h.r('veneer_composite', 8)}. Smile in a mirror and count the upper teeth you can see. That number, not a package name, should decide how many you price.` },
    { q: 'Can I have just one veneer?', a: 'Yes, and it can be the hardest one to make, because it must match the teeth beside it in colour and shine. Ask if the lab or the dentist makes a trial, and what happens if you do not like the shade. Also ask about bonding for that tooth. On a single chipped corner it costs much less, and it takes away little or no tooth.' },
    { q: 'Are composite veneers the same thing as bonding?', a: `They use the same kind of material. Bonding repairs a part, such as an edge or a gap. A composite veneer covers the whole front of the tooth. The middle prices are ${h.m('bonding')} and ${h.m('veneer_composite')}. Clinics mix the two words, and one Limerick practice gives them a single price, so ask how much of the tooth will be covered.` },
    { q: 'Do I get tax back on veneers in Ireland?', a: `Veneers are on Revenue’s list of dental treatments that qualify (${h.src('ie_med2_yes', 'Revenue')}). The dentist signs a Form Med 2 for the work. On one porcelain veneer at the middle price, the relief is ${h.eur(R(h, 'veneer_porcelain').milieu * part(h))}. The list does not name bonding. Ask your dentist whether the work will be entered on the form, and get the answer before you pay.` },
    { q: 'What will it cost to replace veneers later?', a: 'Plan for it, since no veneer lasts for life. A porcelain one is made again from scratch, at the price of that day. Composite can often be polished or patched, for less. Ask the clinic what it charges to repair one, how long its guarantee runs, and if breakage from grinding your teeth is left out. Then multiply by the number of teeth.' },
  ],
  body: (h) => `<h2>Three treatments that share one name</h2>
${h.tSoins(['veneer_porcelain', 'veneer_composite', 'bonding'], 'Price per tooth in Ireland')}
<p>Porcelain veneers are thin shells made outside the mouth and glued on. Composite is shaped by the dentist on the tooth itself. Bonding is the same material, used on a smaller area. An advert that says “veneers from” can mean any of the three, so ask for the material before you look at the price.</p>
<p>The composite range is wide for a reason that has little to do with your teeth. Most branches of one group charge about twice what other clinics ask. At one of its Dublin branches, the starting price is the same for composite and for porcelain: ${memes(h)}. If a clinic offers you composite at that level, ask why porcelain is not on the table, or get a second quote.</p>
<h2>Multiply before you fall for the price</h2>
${h.tQuantites('veneer_porcelain', [1, 2, 4, 6, 8, 10], 'Porcelain veneers: usual bill by number of teeth')}
${h.tQuantites('veneer_composite', [1, 2, 4, 6, 8, 10], 'Composite veneers: usual bill by number of teeth')}
<p>These tables multiply the price of one tooth. They add no check-up, trial or repair. We noted no published discount for a set, but a lab makes several shells in one batch, so there is room to ask. “What is the price per tooth if I do six?” is a normal question.</p>
<p>The choice between four, six and eight is worth more than any discount. Two extra porcelain veneers add ${h.m('veneer_porcelain', 2)} at the middle price. Ask for the reason behind each tooth on the plan. “To match the others” may be valid, though whitening the natural teeth first could do the same for ${h.r('whitening_home')}. Colour matters here: porcelain will not lighten later, so settle the shade of your own teeth before the veneers are made.</p>
<h2>Veneers cost in Ireland: porcelain prices at each clinic</h2>
<details><summary>Open the list of ${R(h, 'veneer_porcelain').n} clinics</summary>${h.tCliniques('veneer_porcelain', 'One porcelain veneer, cheapest clinic first')}</details>
<p>Several pages just say “veneer”. We count those as porcelain. If your clinic is one of them, confirm the material. Hand-layered, no-prep or minimal-prep versions can cost more than the price in the table, even at the cheapest practices.</p>
<h2>What a smile quote leaves out</h2>
<ul>
<li><strong>The design stage.</strong> Photos, a wax model or a trial smile can be charged. Ask to see the trial before any tooth is touched.</li>
<li><strong>Temporaries.</strong> You may wear temporary covers while the shells are being made. Are they included?</li>
<li><strong>Repairs underneath.</strong> Decay comes first. A white filling usually costs ${h.r('filling_white')}.</li>
<li><strong>A night guard.</strong> If you grind your teeth, the dentist may want you to wear one. Get its price now.</li>
<li><strong>The teeth that do not match.</strong> If one tooth needs a full ${h.a('ie-dental-crown-cost', 'crown')}, that usually costs ${h.r('crown')}, close to a veneer.</li>
</ul>
<h2>Could you pay less and be happier?</h2>
<h3>Your teeth are crooked</h3>
<p>Veneers can hide a small twist. To hide a big one, the dentist has to remove more healthy tooth. Compare the cost of moving the teeth instead: full Invisalign usually costs ${h.r('invisalign_full')} and metal braces ${h.r('braces_metal')}. Six porcelain veneers usually cost ${h.r('veneer_porcelain', 6)}. Straightening takes longer and keeps your own teeth whole. See the ${h.a('ie-invisalign-cost', 'Invisalign prices')} before you decide.</p>
<h3>Your teeth are dark</h3>
<p>If shape and position are fine, whitening is the first thing to try. Home trays from a dentist usually cost ${h.r('whitening_home')}, for the whole mouth. Compare that with ${h.m('veneer_composite')}, the middle price of a single composite veneer.</p>
<h3>One edge is chipped</h3>
<p>Bonding usually costs ${h.r('bonding')} for a tooth. You can still choose a veneer later. Ask the dentist to do the chip first, live with it for a month, and then decide if the other teeth really bother you. The reverse is not true once a tooth has been cut to receive porcelain.</p>
<h2>Tax relief and the written plan</h2>
${h.table(['Porcelain veneers', 'Middle price', 'Tax back', 'After relief'], [2, 4, 6, 8].map((q) => { const x = R(h, 'veneer_porcelain').milieu * q; return [String(q), h.eur(x), h.eur(x * part(h)), h.eur(x * (1 - part(h)))]; }), 'What relief is worth on porcelain veneers, if you paid enough income tax', ['l', 'r', 'r', 'r'])}
<p>Run the sum on your own number of teeth, not on the clinic’s package. Going from eight porcelain veneers to six saves ${h.eur(2 * R(h, 'veneer_porcelain').milieu * (1 - part(h)))} after relief at the middle price, and two of your teeth stay as they are.</p>
<p>The refund comes from the tax you paid, so it shrinks if you paid little. Do not let a clinic’s “after tax” figure replace the real price on the plan. You owe the full amount on the day. The form and the claim are described in ${h.a('ie-dental-tax-relief', 'our tax relief page')}.</p>
<p>You will not find every veneer price at reception. Veneers are not on the Dental Council’s list of fees that a practice must display (${h.src('ie_dc_not_listed', 'code of practice')}). So make your own notice: ask for a page with the number of teeth, the material, the price per tooth, the extras and the total. Sleep on it. A cosmetic treatment can wait a week, and any offer that ends tonight is a sales method, not a dental reason.</p>`,
});
