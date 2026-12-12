import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const S: Soin = 'glasses_single', V: Soin = 'glasses_varifocal', L: Soin = 'contacts_monthly';
const lignes = (h: Helpers, s: Soin, qui = '') => h.M.LIGNES.filter((l) => l.pays === 'UK' && l.soin === s && l.qui.startsWith(qui));
const px = (h: Helpers, s: Soin, qui: string, i = 0) => h.eur(lignes(h, s, qui)[i].min);
/** Number written in the notes of an optician's price page; fails the build when the note changes. */
const note = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = lignes(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return Number(m[1]); };
/** Published price of a box of three lenses, pence kept. */
const boite = (n: number) => `£${n.toFixed(2)}`;
const an = (h: Helpers, k: 'bas' | 'haut') => h.eur(h.M.resume(L, 'UK')![k] * 12);
const BONS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];

export default definePage({
  id: 'uk-glasses-cost', pays: 'UK', slug: 'glasses-cost', order: 25, groupe: 'eyes',
  postes: [{ soin: 'eye_test', q: 1 }, { soin: 'glasses_single', q: 1 }],
  faits: [...BONS.flatMap((x) => [`uk_eng_voucher_${x}`, `uk_ni_voucher_${x}`]), 'uk_eng_voucher_complex_sv', 'uk_eng_voucher_complex_bi', 'uk_eng_free_sight_test', 'uk_sco_vouchers', 'uk_sco_voucher_eligibility_2026', 'uk_ni_voucher_groups', 'uk_wal_free_sight_test'],
  related: ['uk-eye-test-cost', 'uk-laser-eye-surgery-cost', 'uk-lens-replacement-cost'],
  nav: 'Glasses and contact lenses', card: 'A few opticians’ prices for single vision, varifocals and monthly lenses, and the NHS vouchers.',
  title: 'Glasses Cost UK 2026: Single Vision, Varifocals, Contacts',
  description: 'Glasses cost in the UK in 2026 at the few opticians that print clear prices: single vision, varifocals, contact lenses by the month, and NHS voucher values.',
  h1: 'Glasses cost in the UK, and contact lenses by the month',
  intro: (h) => `Glasses cost ${h.bh(S)} a pair for single vision at the ${h.M.resume(S, 'UK')!.n} UK opticians whose price we could read, and ${h.bh(V)} for varifocals. Few print one.`,
  resume: (h) => `This page rests on few prices, and you should know it from the start. For single vision glasses we could read ${h.n(S)}; for varifocals, ${h.n(V)}; for contact lenses, ${h.n(L)}. So they are examples and not a national norm. A complete pair with single vision lenses starts at ${px(h, S, 'Asda')} at Asda and at ${px(h, S, 'Ace')} at Ace & Tate. Varifocals run from ${h.bh(V)}, but some of those prices are for the lenses without a frame. Monthly contact lenses for both eyes come to about ${h.bh(L)} a month, check-ups not included. Specsavers, Boots and Tesco Opticians block automated reading of their pages, so they are missing here. Use this page to learn how a price is built, to check whether an NHS voucher could pay part of it, and to see whether your quote is for a frame, lenses or both.`,
  faqs: (h) => [
    { q: 'Who can get an NHS voucher for glasses?', a: `In Northern Ireland it may be possible if you are under 19 and in full-time education, if you are an adult on certain benefits, or if you need complex lenses (${h.src('uk_ni_voucher_groups', 'nidirect')}). Each nation has its own list, so check yours. Being 60 gives you a free sight test and not, by itself, a voucher. Ask the optician to confirm before you pick a frame, since the voucher comes after the test.` },
    { q: 'Are varifocals twice the price of ordinary glasses?', a: `It depends on the shop. At Asda they start at ${px(h, V, 'Asda')} against ${px(h, S, 'Asda')} for single vision, so three times as much, though both are low. At Ace & Tate it is ${px(h, V, 'Ace')} against ${px(h, S, 'Ace')}. At IOLLA the cheapest varifocal pair is ${px(h, V, 'IOLLA')} and a single vision pair ${px(h, S, 'IOLLA')}. A separate pair for reading may cost you less than one that does it all.` },
    { q: 'How many boxes of monthly contact lenses do I need in a year?', a: 'Eight, if you wear lenses in both eyes every day. A box of three lasts one eye for three months, so each eye takes four boxes a year. Shops show the price of one box, which looks small. Multiply it by eight, then add the check-ups and the cleaning solution, to see what a year really costs you.' },
    { q: 'Is it safe to judge glasses by the cheapest price?', a: 'Check the prescription first. The lowest prices are for an entry range, and the page may not say up to what strength. Give your prescription and ask for the total with your own lenses. For varifocals, ask also who measures where your eyes sit behind the frame, and whether the shop will remake the lenses if you cannot get used to them.' },
  ],
  body: (h) => `<h2>Single vision glasses cost: ${h.M.resume(S, 'UK')!.n} shops we could read</h2>
${h.tCliniques(S, 'Single vision glasses, price per pair')}
<p>All of these prices cover the frame and the lenses, each with its own extras. IOLLA counts thinner lenses and coatings in its single price. Ace &amp; Tate includes an anti-reflective coating. Asda’s figure is for its entry range. Sightcare, in East Yorkshire, has a range for adults with the frame and scratch-resistant lenses included; outside that range, its page gives lenses alone from around ${h.eur(note(h, S, 'Sightcare', /around (\d+) plus frame/))}, and the frame comes on top.</p>
<p>That last case is the one to watch for. Many quotes are built that way: a frame with a price tag, then lenses, then a list of options. The tag on the shelf is not the price of the glasses.</p>
<h2>Varifocals: is the frame in the price?</h2>
${h.table(['Optician', 'Published price', 'Frame included?'], [
    ['Asda Opticians', `from ${px(h, V, 'Asda')}`, 'Yes, with an anti-reflective coating'],
    ['Vision Express', `${h.M.plage(lignes(h, V, 'Vision Express')[0].min, lignes(h, V, 'Vision Express')[0].max, 'UK')} or more, by lens level`, 'The page does not say'],
    ['IOLLA', `${h.M.plage(lignes(h, V, 'IOLLA')[0].min, lignes(h, V, 'IOLLA')[0].max, 'UK')}, in three levels`, 'Yes, with coatings and fitting'],
    ['Sightcare Opticians', `from ${px(h, V, 'Sightcare')}`, 'No, lenses alone'],
    ['Ace & Tate', `from ${px(h, V, 'Ace')}`, 'Yes'],
  ], 'Varifocal glasses: what each price covers', ['l', 'r', 'l'])}
<p>Shops sell varifocal lenses in levels, with names such as Essential, Premium or Tailored. At IOLLA the top level costs nearly twice the first. Ask what changes for you between two levels, in plain words: how wide is the clear zone for a screen, and how soon will you get used to it? If you cannot tell the difference from the answer, take the lower one, provided the shop will exchange the lenses.</p>
<p>The calculator counts a middle price per optician, so for varifocals it mixes full pairs with lenses alone. Read the table above before you rely on it.</p>
<h2>Contact lenses, month by month</h2>
<p>Only ${h.M.resume(L, 'UK')!.n} opticians gave us a price we could turn into a monthly figure. For the two that sell by the box, we did the sum for both eyes.</p>
${h.table(['Optician and lens', 'Published price', 'Both eyes, per month'], [
    ['David Clulow, Biofinity', `${boite(note(h, L, 'David Clulow', /Biofinity; published ([\d.]+)/))} a box of 3`, h.eur(lignes(h, L, 'David Clulow')[0].min)],
    ['David Clulow, Air Optix Plus HydraGlyde', `${boite(note(h, L, 'David Clulow', /Air Optix Plus HydraGlyde; published ([\d.]+)/))} a box of 3`, h.eur(lignes(h, L, 'David Clulow')[1].min)],
    ['Vision Express, own brand', `${boite(note(h, L, 'Vision Express', /Cherish; published ([\d.]+)/))} a box of 3`, h.eur(lignes(h, L, 'Vision Express')[0].min)],
    ['Vision Express, Air Optix HydraGlyde', `${boite(note(h, L, 'Vision Express', /HydraGlyde; published ([\d.]+)/))} a box of 3`, h.eur(lignes(h, L, 'Vision Express')[1].min)],
    ['Optical Express, by direct debit', `from ${px(h, L, 'Optical Express')} a month`, `from ${px(h, L, 'Optical Express')}`],
  ], 'Monthly contact lenses, rounded to the pound', ['l', 'r', 'r'])}
<p>The Air Optix lines are worth a second look. Two shops list lenses with nearly the same name, and one asks twice as much per box as the other. If your optician has fitted you with a known brand, compare its exact name elsewhere. Own-brand lenses are harder to compare, so ask which brand they are closest to.</p>
<p>Over a year, the prices on our short list come to ${an(h, 'bas')} to ${an(h, 'haut')}. Add the checks: Optical Express charges ${h.eur(note(h, L, 'Optical Express', /appointment (\d+)/))} for a contact lens appointment, apart from its direct debit. If you keep a pair of glasses as well, count both bills.</p>
<h2>NHS optical vouchers: money off if you qualify</h2>
<p>A voucher has a letter that depends on your prescription, not on the price of the frame. The weakest single vision lenses get an A and the weakest bifocals an E.</p>
${h.table(['Voucher', 'England', 'Northern Ireland'], BONS.map((x) => [x, h.o(`uk_eng_voucher_${x}`), h.o(`uk_ni_voucher_${x}`)]), 'Optical voucher values, types A to H', ['l', 'r', 'r'])}
<p>The sources are ${h.src('uk_eng_voucher_A', 'the NHS leaflet on charges and vouchers')} for England and ${h.src('uk_ni_voucher_A', 'the Northern Ireland notice of 2026')}. Scotland uses the same values as England (${h.src('uk_sco_vouchers', 'NHSBSA')}). Wales has its own system, with numbers in place of letters; we leave its amounts out because the sources we read disagree on some of them. The ${h.src('uk_wal_free_sight_test', 'Welsh Government page')} is the place to start.</p>
<p>In England there is a separate voucher for complex lenses: ${h.o('uk_eng_voucher_complex_sv')} for single vision and ${h.o('uk_eng_voucher_complex_bi')} for other types. And a change to know in Scotland: since April 2026, Income Support and income-based Jobseeker’s Allowance no longer give a right to a voucher (${h.src('uk_sco_voucher_eligibility_2026', 'official notice')}).</p>
<p>Set these values beside the prices above. In England a type A voucher, at ${h.o('uk_eng_voucher_A')}, is worth more than Asda’s entry price and about half of IOLLA’s. If you qualify, ask which glasses in the shop the voucher covers completely. If you choose a dearer frame, ask how much you would have to add. Do it before the lenses are ordered: once they are cut to your prescription, the shop has little reason to change the bill.</p>
<h2>Reading your optician’s quote</h2>
<ul>
<li><strong>Split it.</strong> Frame, lenses, thinning, each coating: one line each.</li>
<li><strong>Question each option.</strong> Ace &amp; Tate and IOLLA include coatings in the price of a single vision pair. If one is an extra on your quote, you know that it need not be.</li>
<li><strong>Look at the second pair.</strong> “Two for one” is only a saving if you want two. Ask for the price of one.</li>
<li><strong>Keep your prescription.</strong> With it you can ask for the same lenses elsewhere. The ${h.a('uk-eye-test-cost', 'eye test')} is a separate bill, usually ${h.r('eye_test')} if you pay for it.</li>
</ul>
<h2>When another route makes sense</h2>
<p>If you change glasses rarely, nothing here will beat a plain pair. If you spend the top contact lens figure every year, ${h.a('uk-laser-eye-surgery-cost', 'laser surgery')} at ${h.r('laser_lasik', 2)} for two eyes takes a long time to pay for itself: divide one by the other and see. Cost alone is seldom the reason to choose it.</p>
<p>And if you have a drawer with an old frame that you like, ask for new lenses only. Any shop should be able to tell you its price for that, and the answer also shows you what it is charging for the frame. For any other treatment on your list, see ${h.a('uk-home', 'all the UK prices we read')}.</p>`,
});
