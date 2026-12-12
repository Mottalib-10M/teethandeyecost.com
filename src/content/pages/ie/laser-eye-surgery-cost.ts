import { definePage, type Helpers } from '../../../lib/guide-types';
type S = Parameters<Helpers['r']>[0];
const R = (h: Helpers, s: S) => h.M.resume(s, 'IE')!;
const L = (h: Helpers, s: S, qui = '') => h.M.LIGNES.filter((x) => x.pays === 'IE' && x.soin === s && x.qui.startsWith(qui));
/** Lowest and highest printed lines: with so few providers, the clinic average would be a price nobody charges. */
const lu = (h: Helpers, s: S, q = 1) => { const l = L(h, s); return h.M.plage(q * Math.min(...l.map((x) => x.min)), q * Math.max(...l.map((x) => x.max)), 'IE'); };
const extr = (h: Helpers, s: S, qui: string, q = 1) => { const l = L(h, s, qui); return h.M.plage(q * Math.min(...l.map((x) => x.min)), q * Math.max(...l.map((x) => x.max)), 'IE'); };
const QUI = ['Optical Express', 'Optilase', 'Wellington'];
const garde = (h: Helpers) => 1 - h.v('ie_med2_rate') / 100;
export default definePage({
  id: 'ie-laser-eye-surgery-cost', pays: 'IE', slug: 'laser-eye-surgery-cost', order: 7, groupe: 'eyes',
  nav: 'Laser eye surgery', card: 'LASIK, surface laser, implantable lenses and lens replacement, per eye and for both.',
  postes: [{ soin: 'laser_lasik', q: 2 }],
  faits: ['ie_med2_rate', 'ie_med_laser', 'ie_med_glasses', 'ie_tbs_sight', 'ie_tbs_contacts', 'ie_med_deadline'],
  related: ['ie-dental-tax-relief', 'ie-home', 'ie-dental-implants-cost'],
  title: 'Laser Eye Surgery Cost Ireland 2026: LASIK, ICL, Lens',
  description: 'Laser eye surgery cost in Ireland in 2026, per eye and for both: LASIK, surface laser, ICL and lens replacement prices from the few providers that publish them.',
  h1: 'Laser eye surgery prices in Ireland, per eye and for both',
  intro: (h) => `Only ${R(h, 'laser_lasik').n} providers publish their laser eye surgery cost in Ireland. Per eye, LASIK runs from ${lu(h, 'laser_lasik')}, an implantable lens (ICL) from ${lu(h, 'icl')} and lens replacement from ${lu(h, 'lens_replacement')}.`,
  resume: (h) => `Laser eye surgery in Ireland has few public prices. We found ${R(h, 'laser_lasik').n} providers that print one: two chains and a Dublin clinic. Their LASIK prices run from ${lu(h, 'laser_lasik')} per eye, or ${lu(h, 'laser_lasik', 2)} for both. An implantable contact lens, called ICL, runs from ${lu(h, 'icl')} per eye. Lens replacement runs from ${lu(h, 'lens_replacement')} per eye. With so few sources, these are spreads and not a national norm. The lowest figure is a starting price for a standard treatment whose technique is not named, so few people should plan on it. Laser treatment for poor eyesight qualifies for tax relief at ${h.v('ie_med2_rate')}%. Glasses and contact lenses do not. Ask each clinic for one total that covers both eyes, the scans, the drops, the check-ups and any later correction, because that is where the quotes differ most.`,
  faqs: (h) => [
    { q: 'Is laser eye surgery priced per eye in Ireland?', a: `Yes, on every page we read. Double the figure for both eyes. LASIK for two eyes runs from ${lu(h, 'laser_lasik', 2)} across the published prices. Before you book, ask for the total for both in writing, as the two eyes may have different prescriptions. Ask too if treating only one eye would change the price per eye.` },
    { q: 'Can I claim tax back on laser eye surgery?', a: `Yes. Revenue’s manual on health expenses accepts laser treatment for defective eyesight (${h.src('ie_med_laser', 'Tax and Duty Manual')}). The rate is ${h.v('ie_med2_rate')}%, up to the income tax you paid. You have ${h.v('ie_med_deadline')} years to claim. Keep the clinic’s receipt. If an insurer gave you money back, leave that part out of the claim.` },
    { q: 'How much does SMILE laser surgery cost in Ireland?', a: 'We found no published Irish price for SMILE, so we show none. If a clinic offers it, ask for the fee per eye and compare it with the LASIK price at the same clinic. A price from another country would not help you much: aftercare, travel and the cost of a second treatment would all be different.' },
    { q: 'Why is an ICL so much dearer than laser?', a: `The clinic also pays for the lens, and placing it is an operation inside the eye. Laser reshapes the surface instead. At the same provider, the ICL always costs more than LASIK. It tends to be offered when laser is not suitable, so ask whether you have a real choice before you compare the two prices.` },
    { q: 'Does PRSI or the medical card pay for laser surgery?', a: `We found nothing for it in the Treatment Benefit rules. With enough PRSI you can have a free sight test every second calendar year (${h.src('ie_tbs_sight', 'S.I. No. 24 of 2026')}), and an amount towards glasses or contact lenses. A sight test is not the assessment a laser clinic does, but it gives you an up-to-date prescription to bring along.` },
  ],
  body: (h) => `<h2>Laser eye surgery cost in Ireland, for one eye and for two</h2>
${h.table(['Provider', 'LASIK or standard laser', 'Surface laser', 'ICL', 'Lens replacement'], QUI.map((q) => [L(h, 'laser_lasik', q)[0].qui, ...(['laser_lasik', 'laser_surface', 'icl', 'lens_replacement'] as S[]).map((s) => extr(h, s, q))]), 'Price per eye at each provider, lowest to highest line on its page', ['l', 'r', 'r', 'r', 'r'])}
${h.table(['Provider', 'LASIK or standard laser', 'Surface laser', 'ICL', 'Lens replacement'], QUI.map((q) => [L(h, 'laser_lasik', q)[0].qui, ...(['laser_lasik', 'laser_surface', 'icl', 'lens_replacement'] as S[]).map((s) => extr(h, s, q, 2))]), 'The same prices for both eyes', ['l', 'r', 'r', 'r', 'r'])}
<p>The two chains have branches in several towns and one price list each, so each counts as one source. Their prices are starting prices. The Dublin clinic shows a single fee for every kind of laser. For lenses, its fee depends on whether you are treated in its own rooms or in a hospital.</p>
<p>With so few providers, the calculator at the top shows the whole spread, from the lowest price printed to the highest. Its middle price gives each provider one voice, at the middle of its own range. Use the table to check a quote from one of these names, and the calculator to see where another clinic’s quote falls.</p>
<h2>Why the cheapest price may not be yours</h2>
<p>The lowest laser price, ${h.eur(Math.min(...L(h, 'laser_lasik').map((x) => x.min)))} per eye, is for “standard” laser surgery, and the page does not name the technique. The same provider asks ${h.eur(Math.max(...L(h, 'laser_lasik', 'Optilase').map((x) => x.max)))} for LASIK. Ask which of the two your quote is for.</p>
<p>The other chain is open about its lowest price for surface laser. Its page says that fewer than one in four of the eyes assessed over a four-month period in 2024 qualified for it. The others did not. So treat a low price as a door, and expect the real figure after the scans.</p>
<p>What moves you up the list? A strong prescription, astigmatism and a more detailed map of the eye are the usual reasons. None of them is visible from a website. You need the assessment, and it should not commit you to anything.</p>
<h2>What is inside the price</h2>
${h.tCliniques('laser_lasik', 'LASIK or standard laser, per eye, as the calculator counts it')}
<ul>
<li><strong>The first consultation.</strong> One chain includes it. The Dublin clinic charges for it separately. Ask if the fee is lost when you turn out to be unsuitable.</li>
<li><strong>Aftercare.</strong> One chain includes three months and the drops, then charges for each visit. The other says aftercare is included. Three months go by fast if your eyes stay dry.</li>
<li><strong>A second treatment.</strong> Some eyes need a touch-up. One provider advertises a lifetime guarantee. Read its conditions: they may depend on yearly check-ups that you pay for.</li>
<li><strong>Reading glasses.</strong> Laser for distance does not stop the change that comes with age. If you are over 45, ask what you will still need glasses for.</li>
</ul>
<p>To compare two offers, add the same things to each: consultation, both eyes, drops, one year of visits. A cheaper laser with paid visits can end up level with a dearer one that includes them.</p>
<h2>LASIK, surface laser, ICL or a new lens</h2>
<p>LASIK and surface laser both reshape the front of the eye. Surface laser goes by names such as LASEK, PRK and TE-PRK. Each provider has the same top price for it as for LASIK, so price should not decide between them. Healing time might: ask how many days off work each one means for you.</p>
<p>An ICL adds a lens and keeps your own. Lens replacement takes your own lens out and puts in a new one, for good. The price of replacement depends on the lens chosen: a lens for one distance costs less than one for several. This is planned surgery to be free of glasses. It is not the same as cataract care, which we do not cover.</p>
<p>If you were offered a lens when you came for laser, the bill can more than double. Ask the surgeon, not the sales adviser, to explain why laser will not do. Then ask for the price of doing nothing this year.</p>
<h2>Surgery against glasses and contact lenses</h2>
<p>Suppose you wear monthly contact lenses. The one Irish price list we could read works out at about ${h.m('contacts_monthly')} a month for both eyes, or ${h.m('contacts_monthly', 12)} a year, without solution or check-ups. LASIK on both eyes, at the middle of the ${R(h, 'laser_lasik').n} providers, costs ${h.m('laser_lasik', 2)}. After tax relief, that is ${h.eur(R(h, 'laser_lasik').milieu * 2 * garde(h))}.</p>
<p>At those prices, surgery takes about ${Math.round((R(h, 'laser_lasik').milieu * 2 * garde(h)) / (R(h, 'contacts_monthly').milieu * 12))} years to pay for itself. If you wear only glasses and change them now and then, it may take longer. One online and high-street optician sells glasses with lenses from ${h.m('glasses_single')}. So the money argument is weak for most people. Choose surgery because you want to live without lenses, not because you expect to save.</p>
<h2>Tax relief: yes for laser, no for glasses</h2>
<p>Laser treatment qualifies. Routine sight tests, glasses and contact lenses do not (${h.src('ie_med_glasses', 'same manual')}). On two eyes at the middle price, relief is worth ${h.eur(R(h, 'laser_lasik').milieu * 2 * (1 - garde(h)))}, if you paid at least that much income tax.</p>
<p>The line we read names laser treatment. It does not mention ICL or lens replacement, so ask Revenue or the clinic before you count on relief for those. How to claim, and the limits that apply to every health expense, are on our page about ${h.a('ie-dental-tax-relief', 'Irish tax relief and PRSI')}.</p>
<p>PRSI gives a smaller, steadier help to people who keep their lenses: ${h.o('ie_tbs_contacts')} towards a pair of contact lenses every second calendar year (${h.src('ie_tbs_contacts', 'official amounts')}). For the cost of an ordinary eye test, see ${h.a('ie-home', 'all Irish prices')}. How we treat “from” prices is explained in ${h.a('method', 'the method')}.</p>
<h2>Before you put down a deposit</h2>
<p>Ask for the surgeon’s name and who will see you afterwards. Ask what you lose if you change your mind, and how many days you have. Take the written total home. With so few public prices in Ireland, a second assessment is worth more than any average: it tells you if another clinic would offer the same treatment for your eyes, and at what price.</p>`,
});
