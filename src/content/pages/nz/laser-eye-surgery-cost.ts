import { definePage, type Helpers } from '../../../lib/guide-types';
type S = Parameters<Helpers['r']>[0];
const R = (h: Helpers, s: S) => h.M.resume(s, 'NZ')!;
const L = (h: Helpers, s: S, qui = '') => h.M.LIGNES.filter((l) => l.pays === 'NZ' && l.soin === s && l.qui.startsWith(qui))[0];
const de = (h: Helpers, s: S, qui: string, q = 1) => { const l = L(h, s, qui); return l ? h.M.affiche(q * l.min, q * l.max, l.des, 'NZ') : 'not shown'; };
const dit = (h: Helpers, s: S, qui: string, re: RegExp) => { const m = L(h, s, qui).quoi.match(re); if (!m) throw new Error(`note not found: ${qui} ${re}`); return m[1]; };
const deux = (h: Helpers, s: S) => h.M.plage(2 * R(h, s).bas, 2 * R(h, s).haut, 'NZ');
const QUI = ['Wellington Eye Centre', 'Auckland Eye', 'Re:Vision'];
const LASER: S[] = ['laser_lasik', 'laser_surface', 'laser_smile'];
/** Years of daily contact lenses that two eyes of LASIK would pay for, at a monthly price. */
const ans = (h: Helpers, mois: number) => h.num(Math.round((2 * R(h, 'laser_lasik').milieu) / (12 * mois)));
export default definePage({
  id: 'nz-laser-eye-surgery-cost', pays: 'NZ', slug: 'laser-eye-surgery-cost', order: 5, groupe: 'eyes',
  nav: 'Laser eye surgery', card: 'LASIK, PRK and SMILE at three clinics, with implantable lenses and lens replacement.',
  postes: [{ soin: 'laser_lasik', q: 2 }],
  faits: ['winz_glasses', 'winz_income_single_18'],
  related: ['nz-home', 'nz-dental-costs-help', 'nz-dental-crown-cost'],
  title: 'Laser Eye Surgery Cost NZ 2026: LASIK, SMILE, PRK, ICL',
  description: 'Laser eye surgery cost in NZ in 2026, per eye and for both: LASIK, PRK and SMILE at three named clinics, ICL, lens replacement and what each price includes.',
  h1: 'Laser eye surgery cost in NZ: three clinics, side by side',
  intro: (h) => `Laser eye surgery in NZ costs ${h.bh('laser_lasik')} per eye, or ${deux(h, 'laser_lasik')} for both, at the only ${R(h, 'laser_lasik').n} clinics we found with a public price.`,
  resume: (h) => `Laser eye surgery in New Zealand costs ${h.bh('laser_lasik')} per eye at the ${R(h, 'laser_lasik').n} clinics whose price we could read: two in Auckland and one in Wellington. For both eyes that makes ${deux(h, 'laser_lasik')}, in New Zealand dollars. Three clinics are not the whole country, so take these as real offers and not as a national average. One useful thing stands out: none of them charges more for one laser method than for another. LASIK, surface laser (PRK) and SMILE have the same price wherever a clinic lists them. That leaves you free to choose by what suits your eyes. Implantable lenses (ICL) cost ${h.eur(R(h, 'icl').bas)} per eye and lens replacement ${h.eur(R(h, 'lens_replacement').bas)}, each at a single clinic. Compare what the price includes: the assessment, the visits afterwards and a second treatment can matter more than the gap between two laser prices.`,
  faqs: (h) => [
    { q: 'How much is laser eye surgery for both eyes in New Zealand?', a: `${deux(h, 'laser_lasik')} at the ${R(h, 'laser_lasik').n} clinics we read. Each of them quotes one eye, so we have doubled the figure. Wellington Eye Centre has the lowest price and calls it fixed. Auckland Eye says “from”. Ask for one total for your two eyes, with the assessment and all the visits after the operation in it.` },
    { q: 'Is SMILE more expensive than LASIK in New Zealand?', a: `Not at the two clinics that list both. Auckland Eye starts at the same price for SMILE Pro, LASIK and PRK, and Wellington Eye Centre has one price for all its laser procedures. If someone tells you that the newer method costs extra, ask what the extra pays for, and whether your eyes would do as well with the other.` },
    { q: 'Do I pay for the assessment if my eyes are not suitable?', a: 'It depends on the clinic. Auckland Eye says its assessments are free. Wellington Eye Centre charges a fee and takes it off the price if you go ahead, so ask whether you lose it if you do not. Ask too if you may keep the measurements, because another clinic or your optometrist may be able to use them.' },
    { q: 'Can I get help from Work and Income for laser surgery?', a: `We found no such help on the pages we read. What it offers is up to ${h.o('winz_glasses')} for an eye test and glasses, for people aged 16 and over with a low income (${h.src('winz_glasses', 'glasses page')}). You pay that money back. You cannot add your own money to buy a dearer pair, so choose a frame within the limit.` },
    { q: 'Is it worth flying to another city for cheaper laser surgery?', a: `The gap between the lowest and the highest price is ${h.eur(2 * (R(h, 'laser_lasik').haut - R(h, 'laser_lasik').bas))} for two eyes. Flights, a hotel and a companion can use that up. You would also need to return for checks, or find someone local to do them. Distance makes sense when a clinic offers a treatment that yours does not, and less sense for the saving alone.` },
  ],
  body: (h) => `<h2>What laser eye surgery costs at NZ clinics</h2>
${h.table(['Clinic', 'LASIK', 'Surface laser (PRK)', 'SMILE'], QUI.map((q) => [`${q}, ${L(h, 'laser_lasik', q).ville}`, ...LASER.map((s) => de(h, s, q))]), 'Price per eye at each clinic', ['l', 'r', 'r', 'r'])}
<p>The columns repeat, and that is the news. Each clinic has one laser price. You are not asked to pay more for a newer name. So the first question is which method fits your cornea, your prescription and your job, and the fee does not push you either way.</p>
${h.tCliniques('laser_lasik', 'LASIK per eye, as the calculator counts it')}
<p>The calculator opens with two eyes. Change it to one if a single eye needs treatment, and ask whether the clinic keeps the same price per eye in that case.</p>
<h2>Three prices that do not include the same things</h2>
${h.table(['Clinic', 'What its page says', 'What to ask'], [
    ['Wellington Eye Centre', 'One fixed price for all laser procedures. Care after the operation is included, and the assessment fee is taken off.', 'How many months of care, and is a second treatment free?'],
    ['Auckland Eye', 'A starting price, the same for three methods. Assessments are free.', 'What would take my price above the starting one?'],
    ['Re:Vision', 'A price described as all-inclusive.', 'Are the drops, the visits and a second treatment in it?'],
  ], 'Reading the small print of each offer', ['l', 'l', 'l'])}
<p>“All-inclusive” is a promise that needs a list. Ask for the list by email. A clinic may mean everything on the day, while you are thinking of everything until your sight is stable.</p>
<p>The second treatment deserves its own question. Some eyes drift back a little, or miss the target by a fraction. Ask how often that happens at this clinic, until when a correction is free, and who decides that you need it.</p>
<h2>ICL and lens replacement</h2>
${h.table(['Treatment', 'Per eye', 'Both eyes', 'Clinic'], (['icl', 'lens_replacement'] as S[]).map((s) => [s === 'icl' ? 'Implantable lens (ICL)' : 'Lens replacement', h.eur(R(h, s).bas), h.eur(2 * R(h, s).bas), L(h, s).qui]), 'Lens surgery: the only published prices we found', ['l', 'r', 'r', 'l'])}
<p>These are one clinic’s prices. Nothing lets us say if they are high or low for New Zealand, so a second quote is essential here.</p>
<p>An ICL is a thin lens placed inside the eye, in front of your own. Clinics tend to suggest it when the prescription is too strong for laser or the cornea too thin. The ${L(h, 'icl').qui} price covers toric lenses, the kind that also corrects astigmatism. Another line on the same page says “from”, so have yours confirmed.</p>
<p>Lens replacement removes your natural lens and puts an artificial one in its place. The price has two parts: ${dit(h, 'lens_replacement', 'Re:Vision', /Surgery (\$[\d,]+)/)} for the surgery and ${dit(h, 'lens_replacement', 'Re:Vision', /premium lens (\$[\d,]+)/)} for a premium lens. Ask which lens you are being quoted for, because a simpler one may cost less. And ask what the premium one would let you do without glasses: read, use a screen, drive at night.</p>
<p>We are talking about surgery chosen to be free of glasses. Treating a cataract is a medical matter with other rules and other payers, and this page does not cover it. If you are over 55 and laser is proposed, ask whether a cataract is already starting. It could change the plan.</p>
<h2>What can move your price</h2>
<ul>
<li><strong>Your prescription.</strong> At a clinic with a fixed price it should not matter. At one that says “from”, it may.</li>
<li><strong>Your age.</strong> Past the mid-forties, reading becomes harder even with perfect distance sight. Ask if the plan deals with this, and how.</li>
<li><strong>Dry eyes.</strong> They may need treatment before and after. Ask who pays for months of drops.</li>
<li><strong>Time off.</strong> Ask how many days away from work and from driving each method means for you. Since they cost the same at each clinic, those days can be the real difference in price.</li>
</ul>
<h2>Against the price of glasses and contact lenses</h2>
<p>Put your own figures here if you can. These come from the shops we were able to read.</p>
${h.table(['If you wear', 'Cost in a year', 'Years to match LASIK on two eyes'], [
    ['Daily contact lenses, cheapest we read', h.eur(12 * R(h, 'contacts_monthly').bas), ans(h, R(h, 'contacts_monthly').bas)],
    ['Daily contact lenses, dearest we read', h.eur(12 * R(h, 'contacts_monthly').haut), ans(h, R(h, 'contacts_monthly').haut)],
  ], `Both at one online shop, shipping left out. LASIK counted at ${h.m('laser_lasik', 2)}, the middle of the ${R(h, 'laser_lasik').n} clinics.`, ['l', 'r', 'r'])}
<p>For someone who buys the dearer lenses and wears them daily, surgery pays for itself in about ${ans(h, R(h, 'contacts_monthly').haut)} years. With the cheaper ones it takes much longer. With glasses alone, the sum hardly works: one chain sells a frame and standard lenses from ${h.eur(R(h, 'glasses_single').bas)}. And you may still need reading glasses one day.</p>
<p>So be honest about the reason. If you swim, play sport or work in the rain, freedom from lenses has a value that no table can show. If you hope to save money, the wait is long.</p>
<h2>Start with an ordinary eye test</h2>
<p>Before any clinic, get an up-to-date prescription. An adult test runs from ${h.bh('eye_test')} at the ${R(h, 'eye_test').n} optometrists we read; ${h.a('nz-home', 'our New Zealand page')} has the list. Ask whether your prescription has been stable for two years, and whether anything in your eyes would rule out surgery. If your optometrist recommends a clinic, you can ask whether they have an arrangement with it.</p>
<p>If the test is already hard to pay for, Work and Income may lend the money for it and for glasses. The income limit for a single adult is ${h.o('winz_income_single_18')} a week before tax (${h.src('winz_income_single_18', 'official limits')}). The other limits are on our page about ${h.a('nz-dental-costs-help', 'help with dental costs')}, since they are the same.</p>
<h2>Before you pay the deposit</h2>
<p>Meet the surgeon, not only the adviser. Ask how many operations like yours they did last year, what share of patients needed a second one, and what the most common complaint is. Take home the total in writing, with the date until which it holds. ${h.a('method', 'How we read prices')} explains why a “from” price counts at its lowest in our tables. Yours may be higher, and you should know by how much before the day.</p>`,
});
