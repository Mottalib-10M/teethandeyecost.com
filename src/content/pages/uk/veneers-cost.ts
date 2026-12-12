import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const S: Soin = 'veneer_porcelain', C: Soin = 'veneer_composite';
const lignes = (h: Helpers, s: Soin, qui = '') => h.M.LIGNES.filter((l) => l.pays === 'UK' && l.soin === s && l.qui.startsWith(qui));
/** One clinic's published price. */
const de = (h: Helpers, s: Soin, qui: string) => { const l = lignes(h, s, qui)[0]; return `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'UK')}`; };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = lignes(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1])); };
const londres = (h: Helpers, oui: boolean) => h.eur(h.M.centile(h.M.cabinets(S, 'UK').filter((x) => (x.ville === 'London') === oui).map((x) => x.prix), 0.5));

export default definePage({
  id: 'uk-veneers-cost', pays: 'UK', slug: 'veneers-cost', order: 20, groupe: 'smile',
  postes: [{ soin: 'veneer_porcelain', q: 6 }, { soin: 'checkup_new', q: 1 }],
  faits: ['uk-wal-crown-bridge', 'uk-gdc-2.4.2'],
  related: ['uk-composite-bonding-cost', 'uk-teeth-whitening-cost', 'uk-invisalign-cost'],
  nav: 'Veneers', card: 'Porcelain and composite, per tooth and for two to ten teeth.',
  title: 'Veneers Cost UK 2026: Porcelain and Composite, per Tooth',
  description: 'Veneers cost in the UK in 2026, per tooth and for a full set: porcelain against composite at named clinics, set discounts, and what a low price leaves out.',
  h1: 'Veneers cost in the UK: one tooth, six teeth or ten',
  intro: (h) => `Porcelain veneers cost ${h.r(S)} a tooth in the UK as a rule; composite, ${h.r(C)}. Six porcelain veneers usually come to ${h.r(S, 6)}.`,
  resume: (h) => `In the United Kingdom one porcelain veneer usually costs ${h.r(S)}, and one composite veneer ${h.r(C)}. The middle prices are ${h.m(S)} and ${h.m(C)}. For porcelain we read ${h.n(S)}; for composite, ${h.n(C)}. Nobody smiles with one tooth, so the figure that counts is the price times the number of teeth. Four porcelain veneers usually come to ${h.r(S, 4)}, and eight to ${h.r(S, 8)}. Composite for the same eight teeth is ${h.r(C, 8)}. Before you compare clinics, settle the number of teeth and the material, because each can double a bill, while moving from a middling clinic to a cheap one saves far less. The calculator above starts with six porcelain veneers and a first check-up; change it to match your own plan.`,
  faqs: (h) => [
    { q: 'Are veneers cheaper when you have several?', a: `At a few clinics. Crystal Dental Care in Glasgow lists ${de(h, S, 'Crystal')} for one and ${dit(h, S, 'Crystal', /(\d+) each when several/)} each when several are placed. The Row Dental in Edinburgh asks ${dit(h, S, 'The Row', /single front tooth (\d+)/)} for a single front tooth, and ${de(h, S, 'The Row')} each for more. Most pages show one price only, so ask for a set price in writing. It costs you a sentence.` },
    { q: 'Why can one front veneer cost more than one of a set?', a: 'The Row Dental in Edinburgh is the only clinic we read that prints such a difference, and it does not give the reason. Your dentist can tell you if the same applies to you. Ask how they will match the colour of the tooth next door, whether a trial is part of the price, and what happens if you are unhappy with the shade.' },
    { q: 'What is an Emax veneer, and is it dearer?', a: `Emax is a brand name that clinics give for one of their ceramics. Where a page prices it apart, it costs more: ${dit(h, S, 'City Dental', /Emax from (\d+)/)} against ${h.eur(lignes(h, S, 'City Dental')[0].min)} at City Dental Care in Edinburgh, and ${dit(h, S, 'Dental Lounge', /Emax (\d+)/)} against ${de(h, S, 'Dental Lounge')} at Dental Lounge in Cardiff. Other clinics quote Emax as their only price, so ask which material your figure buys.` },
    { q: 'Does the NHS pay for veneers?', a: `In Wales veneers appear in an NHS care package with crowns, inlays and bridges. The patient charge is ${h.o('uk-wal-crown-bridge')} plus the laboratory bill (${h.src('uk-wal-crown-bridge', 'Welsh Government charges')}). The dentist decides whether the work is needed for your dental health. We have no official line on veneers for the other three nations, so ask an NHS practice there rather than trusting a forum.` },
    { q: 'Do I need a veneer on every tooth that shows?', a: `No rule says so, and the count is yours to question. Ask to see the plan with fewer teeth and with a mix, such as veneers on the worst two and ${h.a('uk-teeth-whitening-cost', 'whitening')} for the rest. At the middle price each porcelain veneer you leave out saves ${h.m(S)}. Ask also what each tooth gains from the treatment, one by one.` },
  ],
  body: (h) => `<h2>Porcelain veneers cost: the bill grows with every tooth</h2>
${h.tQuantites(S, [1, 2, 4, 6, 8, 10], 'Porcelain veneers: usual bill by number of teeth')}
${h.tQuantites(C, [1, 2, 4, 6, 8, 10], 'Composite veneers: usual bill by number of teeth')}
<p>These sums simply multiply the price of one tooth. A clinic with a set price may come in lower. Work out your own price per tooth before anything else: divide the quote by the number of veneers, then look for that figure in the clinic list below. A quote for a “smile makeover” with no tooth count cannot be compared with anything, so ask for the count.</p>
<h2>Porcelain or composite at the same clinic</h2>
<p>The two ranges at the top of this page come from different groups of dentists. This table removes that problem, because each line is one clinic.</p>
${h.table(['Clinic', 'Composite, per tooth', 'Porcelain, per tooth'], lignes(h, C).filter((l) => lignes(h, S, l.qui).length).map((l) => [l.qui, de(h, C, l.qui), de(h, S, l.qui)]), 'Composite and porcelain veneers at the same clinic', ['l', 'r', 'r'])}
<p>Porcelain is dearer on every line, sometimes by a little and sometimes by more than double. A porcelain veneer is made outside your mouth and then fitted, so there is a maker to pay as well as a dentist. Dental Lounge in Cardiff says its price includes that laboratory fee. Few others mention it. If your quote is silent, ask whether the laboratory is included.</p>
<p>Price today is only half the sum. Ask each dentist how long they expect their own work to last, whether a chip can be repaired in place, and what a replacement would cost. Our price pages do not answer that, and we will not guess. But if one dentist expects to redo the composite once while the porcelain is still there, the cheaper choice may cost the same in the long run.</p>
<h2>Every porcelain price we read</h2>
<details><summary>Porcelain veneers: all clinics, cheapest first</summary>
${h.tCliniques(S, 'Porcelain veneer, price per tooth')}
</details>
<p>Four things explain much of the spread.</p>
<ul>
<li><strong>The city.</strong> The middle price is ${londres(h, true)} among the London clinics and ${londres(h, false)} everywhere else.</li>
<li><strong>The material.</strong> On ${lignes(h, S).filter((l) => /material not stated/.test(l.quoi)).length} of the pages the dentist does not name it. Such a price may belong to composite.</li>
<li><strong>The small print.</strong> Harley Street Dental Studio’s ${de(h, S, 'Harley')} applies to four teeth or more. One tooth may be another price.</li>
<li><strong>The word “from”.</strong> Most of these prices carry it. The figure is real for somebody, and may not be for you.</li>
</ul>
<h2>What to look for on a veneer quote</h2>
<h3>Work before the veneers</h3>
<p>A decayed tooth or sore gums will need attention first, and that is a separate bill. A check-up for a new patient usually costs ${h.r('checkup_new')} and a hygienist visit ${h.r('hygienist')}. If you want a lighter shade, talk about whitening before the veneers are ordered, since the dentist has to pick a colour for them.</p>
<h3>Trials and temporaries</h3>
<p>Ask whether you can see the planned shape before you commit, and whether temporary veneers are needed while you wait. Both may be free or may be extra. None of the pages we read gives a price for them, so this is a common blank.</p>
<h3>Tooth reduction</h3>
<p>Ask how much of the natural tooth will be removed for each option. It is a medical choice with a money side: if the tooth is cut, you will need some kind of cover on it for good, and will have to pay for the next one too.</p>
<h3>Who pays if one fails</h3>
<p>Get the guarantee on paper, with its length and its exceptions. Grinding your teeth at night is worth mentioning now, not after a break.</p>
<h2>When a smaller bill does the job</h2>
<p>If the trouble is a chipped edge or a small gap, ${h.a('uk-composite-bonding-cost', 'composite bonding')} usually costs ${h.r('bonding')} a tooth. The line between bonding and a composite veneer is thin: The Row Dental charges ${de(h, C, 'The Row')} for either. If the trouble is the colour alone, a whitening kit at ${h.r('whitening_home')} treats more than one tooth for less than the price of one porcelain veneer at most clinics.</p>
<p>If the trouble is crooked teeth, veneers can hide it but do not move anything. A full course of ${h.a('uk-invisalign-cost', 'Invisalign')} usually costs ${h.r('invisalign_full')}. Set that beside six porcelain veneers at ${h.r(S, 6)} and the choice may look different.</p>
<h2>Before you sign</h2>
<p>Ask for a plan that names each tooth, the material, the laboratory, the number of visits and the total. Dentists are expected to give clear price information in their leaflets and on their websites (${h.src('uk-gdc-2.4.2', 'General Dental Council standards')}), so nobody should be surprised by the request. Then sleep on it. Veneers are planned work, and nothing is lost if you decide next week. Use the time to show the plan to a second dentist, with the tooth numbers on it and the first total covered. If the second plan has fewer teeth, ask the first dentist to explain the others. That one conversation can change the bill more than any discount.</p>`,
});
