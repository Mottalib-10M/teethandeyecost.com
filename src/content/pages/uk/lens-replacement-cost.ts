import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const S: Soin = 'lens_replacement', I: Soin = 'icl';
const lignes = (h: Helpers, s: Soin, qui = '') => h.M.LIGNES.filter((l) => l.pays === 'UK' && l.soin === s && l.qui.startsWith(qui));
/** Number written in the notes of a clinic's price page; fails the build when the note changes. */
const note = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = lignes(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return Number(m[1]); };
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => h.eur(note(h, s, qui, re));
const bas = (h: Helpers, s: Soin, qui: string, i = 0) => h.eur(lignes(h, s, qui)[i].min);
const haut = (h: Helpers, s: Soin, qui: string) => h.eur(lignes(h, s, qui)[0].max);
/** Clinics whose page prices a single-focus lens (low figure) and a multifocal one (high figure). */
const mono = (h: Helpers) => lignes(h, S).filter((l) => /monofocal/i.test(l.quoi) && /multifocal/i.test(l.quoi) && l.max > l.min).sort((a, b) => a.min - b.min);

export default definePage({
  id: 'uk-lens-replacement-cost', pays: 'UK', slug: 'lens-replacement-cost', order: 23, groupe: 'eyes',
  postes: [{ soin: 'lens_replacement', q: 2 }],
  faits: ['uk_rcophth_no_pressure', 'uk_rcophth_cooling_off', 'uk_rcophth_price_ads'],
  related: ['uk-laser-eye-surgery-cost', 'uk-glasses-cost', 'uk-eye-test-cost'],
  nav: 'Lens replacement and ICL', card: 'A new lens or an added one, per eye, with the price of multifocal and toric lenses.',
  title: 'Lens Replacement Surgery Cost UK 2026, and ICL Prices',
  description: 'Lens replacement surgery cost in the UK in 2026 at named clinics: single-focus against multifocal lenses, implantable lenses (ICL), and fees added on top.',
  h1: 'Lens replacement surgery cost in the UK, and ICL',
  intro: (h) => `Lens replacement surgery usually costs ${h.r(S)} per eye in the UK, so ${h.r(S, 2)} for two. An implantable contact lens (ICL) costs ${h.r(I)} per eye.`,
  resume: (h) => `In the United Kingdom, replacing the natural lens of the eye usually costs ${h.r(S)} per eye, and the middle price for two eyes is ${h.m(S, 2)}. An implantable contact lens, known as an ICL, usually costs ${h.r(I)} per eye. We read ${h.n(S)} for the first, and ${h.n(I)} for the second. These are two different operations. Lens replacement takes your own lens out and puts an artificial one in. An ICL is added and your lens stays. The figure on your quote depends above all on the model of lens: at clinics that print both, a multifocal lens adds ${h.eur(Math.min(...mono(h).map((l) => l.max - l.min)))} to ${h.eur(Math.max(...mono(h).map((l) => l.max - l.min)))} per eye to the price of a single-focus one. Cataract surgery treats a disease, and it is not what this page prices. If you have been told you have a cataract, ask about NHS treatment before you pay anyone.`,
  faqs: (h) => [
    { q: 'What is the difference between an ICL and lens replacement?', a: `With an ICL the surgeon adds a lens and leaves yours in place. With lens replacement, your own lens is removed for good. The bills are close: the middle prices are ${h.m(I)} and ${h.m(S)} per eye. Price will therefore not settle the question. Your age, your prescription and the state of your own lens will, and the surgeon should explain why one is proposed and the other is not.` },
    { q: 'Do I have to have both eyes done?', a: `Ask, because some prices assume it. Focus Clinics and Blue Fin Vision publish ICL as a package for two eyes. Moorfields Private prices both ways: ${bas(h, I, 'Moorfields')} for one eye with an ICL and ${dit(h, I, 'Moorfields', /(\d+) for both/)} for the pair, so the second eye is a little cheaper. If only one of your eyes needs treatment, get a price for one eye in writing.` },
    { q: 'Is a toric lens always extra?', a: `It often is. Toric lenses are made for astigmatism. Centre for Sight lists an ICL at ${bas(h, I, 'Centre for Sight')} without that correction and ${haut(h, I, 'Centre for Sight')} with it. Blue Fin Vision warns that a toric lens may cost more and gives no figure. Ask your optician whether your prescription shows astigmatism before the consultation, so that you know which column of the price list is yours.` },
    { q: 'Will I still need glasses after lens replacement?', a: 'Put that question to the surgeon for each lens you are offered, and for three distances: the road, a screen and a book. A single-focus lens is set for one distance, so plan for glasses at the others. If the dearer lens is sold to you as the end of glasses, ask what share of the clinic’s own patients still use a pair, and for what.' },
    { q: 'What if the anaesthetist is not in the price?', a: `Then you have a second bill. Harley Vision lists ${dit(h, S, 'Harley', /anaesthetist (\d+) one eye/)} for one eye and ${dit(h, S, 'Harley', /or (\d+) both/)} for two. Blue Fin Vision says its ICL price leaves the anaesthetist out. Ask whether you will have drops only, or sedation with someone to give it, and who sends the invoice. On a quote for two eyes, this one line can move you out of the usual range.` },
  ],
  body: (h) => `<h2>Lens replacement surgery cost: the lens decides</h2>
<p>A single-focus lens, also called monofocal, gives a clear view at one distance. A multifocal lens aims at several. Here are the clinics that print a price for each.</p>
${h.table(['Clinic', 'Single-focus lens', 'Multifocal lens', 'Difference per eye'], mono(h).map((l) => [l.qui, `${l.des ? 'from ' : ''}${h.eur(l.min)}`, `${l.des ? 'from ' : ''}${h.eur(l.max)}`, h.eur(l.max - l.min)]), 'Lens replacement, price per eye. At Precision Vision, Centre for Sight and Harley Vision the dearer lens is also toric.', ['l', 'r', 'r', 'r'])}
<p>Double that difference if both eyes are to be done. Then ask yourself what you want to buy with it. If you do not mind wearing glasses to read, the cheaper lens may suit you very well. If you hate them, the supplement may be the best-spent part of the bill, as long as the surgeon thinks your eyes will tolerate that lens. Ask that directly: “Who should not have a multifocal lens, and am I one of them?”</p>
<p>Optical Express lists its two kinds apart, from ${bas(h, S, 'Optical Express')} for a single focus and from ${bas(h, S, 'Optical Express', 1)} for a multifocal. Beside the first, its page says that ${note(h, S, 'Optical Express', /says ([\d.]+)%/)}% of the patients assessed in 2017 qualified for that price. Do not plan your budget on it.</p>
<h2>Every lens replacement price we read</h2>
<details><summary>Lens replacement: all clinics, price per eye</summary>
${h.tCliniques(S, 'Lens replacement, price per eye, cheapest first')}
</details>
<p>Some lines need a word of caution. London Vision Clinic has one price line for lens and cataract surgery together. EuroEyes lists its prices under both headings too. Newmedica does not write “per eye” beside its table, so confirm it if you go there. And Moorfields Private, at the top, calls its own figure approximate.</p>
<h2>ICL: the added lens</h2>
<p>If your prescription is too strong for laser, this is the operation you are likely to hear about. Its price per eye sits in a narrow band: the middle half of the clinics are within ${h.eur(h.M.resume(I, 'UK')!.q3 - h.M.resume(I, 'UK')!.q1)} of each other.</p>
<details><summary>Implantable contact lens: all clinics, price per eye</summary>
${h.tCliniques(I, 'ICL, price per eye, cheapest first')}
</details>
<p>The lowest price on the list does not come from a discount chain. It comes from an NHS trust: Leeds Teaching Hospitals, which sells the operation to paying patients at ${bas(h, I, 'Leeds')} an eye, with all follow-up visits and the prescribed medicine included. At London Vision Clinic, the dearest, the price is marked for high prescriptions.</p>
${h.table(['Operation', 'One eye', 'Two eyes', 'Two eyes, middle'], [['Lens replacement', h.r(S), h.r(S, 2), h.m(S, 2)], ['ICL', h.r(I), h.r(I, 2), h.m(I, 2)], ['LASIK laser, to compare', h.r('laser_lasik'), h.r('laser_lasik', 2), h.m('laser_lasik', 2)]], 'Usual prices for one eye and for two', ['l', 'r', 'r', 'r'])}
<p>If laser is possible for you, it costs a good deal less. Ask the clinic to say in writing why it recommends a lens instead. Our page on ${h.a('uk-laser-eye-surgery-cost', 'laser eye surgery')} shows what that alternative would cost.</p>
<h2>The fees around the operation</h2>
<h3>Before: the consultation</h3>
<p>Several clinics charge for this visit. Harley Vision asks ${dit(h, S, 'Harley', /consultation (\d+)/)}, Precision Vision ${dit(h, S, 'Precision', /consultation (\d+)/)}, and Centre for Sight from ${dit(h, S, 'Centre for Sight', /consultation from (\d+)/)}. OCL Vision and Vision Scotland offer it free. If you plan to see two surgeons, which is sensible before such an operation, add both visits to your budget.</p>
<p>Some clinics take the fee off the bill if you go ahead. The professional standard for this kind of surgery is against that habit, as it can push you towards a yes (${h.src('uk_rcophth_no_pressure', 'Royal College of Ophthalmologists')}). Treat the fee as spent, whatever you decide.</p>
<h3>During: lens, theatre, anaesthetist</h3>
<p>Ask for one figure that covers the surgeon, the theatre, the lens by its model name, and the anaesthetist if there is one.</p>
<h3>After: visits, drops, adjustments</h3>
<p>EuroEyes includes a year of aftercare. Optical Express includes three months. Moorfields Private includes one visit after the operation and the medicine you take home. What none of the pages makes plain is the price of a correction if your sight is not where it was meant to be. Would the clinic use laser to fine-tune it, and would you pay? Get a yes or a no.</p>
<h2>Compare two quotes without being misled</h2>
<ul>
<li>Same number of eyes, and the same type of lens, by name.</li>
<li>Toric or not, on both sheets.</li>
<li>Consultation, anaesthetist, medicine and visits added where they are missing.</li>
<li>The date on which the price expires. The college’s standard does not allow time-limited discounts, and an advert with a price should tell you that your own could be very different (${h.src('uk_rcophth_price_ads', 'same document')}).</li>
</ul>
<p>Once the two sheets match, enter each total in the calculator. Below ${h.eur(h.M.resume(S, 'UK')!.q1 * 2)} for two eyes, you are probably looking at a single-focus lens or at an unfinished list. Above ${h.eur(h.M.resume(S, 'UK')!.q3 * 2)}, you should find a multifocal toric lens or a good reason.</p>
<h2>Take your time over this one</h2>
<p>When your own lens has been taken out, it cannot be put back. That makes the cheapest clinic a poor goal, and haste a worse one. The standard recommends at least ${h.v('uk_rcophth_cooling_off')} days between the advice and the operation (${h.src('uk_rcophth_cooling_off', 'standards for refractive surgery')}). Use them to check the least costly option too: a good pair of varifocals, on our page about ${h.a('uk-glasses-cost', 'glasses')}, costs a fraction of one eye and commits you to nothing. Every other price we read, dental work included, is on ${h.a('uk-home', 'the UK page')}.</p>`,
});
