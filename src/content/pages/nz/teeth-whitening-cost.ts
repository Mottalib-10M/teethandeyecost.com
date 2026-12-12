import { definePage, type Helpers } from '../../../lib/guide-types';
type S = Parameters<Helpers['r']>[0];
type Bill = Parameters<Helpers['M']['total']>[0];
const R = (h: Helpers, s: S) => h.M.resume(s, 'NZ')!;
const tous = (h: Helpers, s: S) => h.M.LIGNES.filter((l) => l.pays === 'NZ' && l.soin === s);
const L = (h: Helpers, s: S, qui: string) => tous(h, s).filter((l) => l.qui.startsWith(qui))[0];
const de = (h: Helpers, s: S, qui: string) => { const l = L(h, s, qui); return l ? h.M.affiche(l.min, l.max, l.des, 'NZ') : 'not shown'; };
const dit = (h: Helpers, s: S, qui: string, re: RegExp) => { const m = L(h, s, qui).quoi.match(re); if (!m) throw new Error(`note not found: ${qui} ${re}`); return m[1]; };
const bill = (h: Helpers, x: Bill) => { const t = h.M.total(x, 'NZ')!; return h.M.plage(t.bas, t.haut, 'NZ'); };
const fois = (h: Helpers, s: S, q: number) => h.M.plage(q * R(h, s).bas, q * R(h, s).haut, 'NZ');
export default definePage({
  id: 'nz-teeth-whitening-cost', pays: 'NZ', slug: 'teeth-whitening-cost', order: 4, groupe: 'smile',
  nav: 'Whitening and veneers', card: 'Home trays, whitening in the chair, and porcelain or composite veneers per tooth.',
  postes: [{ soin: 'whitening_home', q: 1 }, { soin: 'hygienist', q: 1 }],
  faits: ['nzda_wh_home', 'winz_dental_scope'],
  related: ['nz-dental-crown-cost', 'nz-tooth-filling-and-root-canal-cost', 'nz-home'],
  title: 'Teeth Whitening Cost NZ 2026, With Veneer Prices Too',
  description: 'Teeth whitening cost in NZ in 2026: home trays and in-chair prices at named dentists, then porcelain and composite veneers per tooth, for 2, 4 or 6 teeth.',
  h1: 'Teeth whitening cost in NZ, and what veneers add',
  intro: (h) => `Teeth whitening in NZ usually costs ${h.r('whitening_home')} with home trays from a dentist. In the chair, ${R(h, 'whitening_clinic').n} clinics ask ${h.bh('whitening_clinic')}. One porcelain veneer costs ${h.bh('veneer_porcelain')}.`,
  resume: (h) => `Whitening with trays you wear at home usually costs ${h.r('whitening_home')} at a New Zealand dentist. Prices here are in New Zealand dollars. The middle price is ${h.m('whitening_home')}, from ${h.n('whitening_home')}. Whitening in the chair is faster and has fewer public prices: ${R(h, 'whitening_clinic').n} clinics ask between ${h.eur(R(h, 'whitening_clinic').bas)} and ${h.eur(R(h, 'whitening_clinic').haut)}. Both are sold as a course for all the teeth that show. Veneers are sold by the tooth. One in composite runs from ${h.bh('veneer_composite')}, and one in porcelain from ${h.bh('veneer_porcelain')}, at ${R(h, 'veneer_porcelain').n} clinics each. Six porcelain veneers would therefore cost ${fois(h, 'veneer_porcelain', 6)}. If colour is what bothers you, price the whitening first. If it is the shape, a chip or a space, whitening will not help, and you need a price per tooth with the number of teeth written next to it.`,
  faqs: (h) => [
    { q: 'Why do some New Zealand dentists charge the same for both kinds of whitening?', a: `The Dentist NZ in Auckland asks ${h.eur(L(h, 'whitening_home', 'The Dentist').min)} for custom trays and the same for a Zoom session. At Chew Dental the chair costs about twice the home kit. Each practice decides how to share out materials and chair time. When the two prices match, choose by result: ask which one the dentist would pick for your kind of stain, and why.` },
    { q: 'How much do six veneers cost in New Zealand?', a: `In porcelain, ${fois(h, 'veneer_porcelain', 6)} at the ${R(h, 'veneer_porcelain').n} clinics we read. In composite, ${fois(h, 'veneer_composite', 6)}. We saw no printed discount for a set. Before you agree to six, ask to see a trial with four, or with two and some whitening. The teeth further back show less when you smile.` },
    { q: 'Does a cheap whitening kit from a dentist mean poor quality?', a: 'Not by itself. A low price can mean less gel, standard trays in place of made-to-measure ones, or a practice that uses whitening to meet new patients. Ask what is in the box: how many syringes, whether the trays are moulded on your teeth, and if someone checks the result. With those three answers, you can compare two kits fairly.' },
    { q: 'Is there any public help with whitening or veneers?', a: `No. Work and Income helps with essential dental treatment only, and says that cosmetic work is left out (${h.src('winz_dental_scope', 'information for dentists')}). If a front tooth is broken or painful, that is another matter. Ask the dentist to describe the repair it needs, and keep any cosmetic extra on a separate line of the quote.` },
    { q: 'How long before a wedding should I whiten my teeth?', a: 'Ask your dentist for a calendar as well as a price. Home trays need a run of days or weeks, sensitive teeth may force you to pause, and the shade can settle after you stop. If you plan veneers or new front fillings as well, start much earlier, since these are matched to the new colour. A chair session booked the day before leaves no room for a surprise.' },
  ],
  body: (h) => `<h2>Teeth whitening cost at NZ dentists</h2>
${h.tCliniques('whitening_home', 'Whitening with home trays, price per course')}
<p>The dearest kit costs about three times the cheapest. Part of that may be quantity. Tam Dental Group gives custom trays and eight syringes of gel. Synergy Dental gives custom trays and four. If you need only a light change, half the gel may be plenty, and the bigger box is wasted. Ask how many nights your case should take.</p>
<p>The national dentists’ association puts its middle fee for home whitening at ${h.o('nzda_wh_home')} for 2025 (${h.src('nzda_wh_home', 'fee tables')}). The websites we read have a middle of ${h.m('whitening_home')}. So anything up to about ${h.eur(R(h, 'whitening_home').milieu)} is ordinary. Above ${h.eur(R(h, 'whitening_home').q3)}, the kit should come with something more, such as extra gel or a session at the practice.</p>
<h2>At home or in the chair</h2>
${h.table(['Clinic', 'Home trays', 'In the chair'], tous(h, 'whitening_clinic').map((l) => [l.qui, de(h, 'whitening_home', l.qui), de(h, 'whitening_clinic', l.qui)]), 'Both prices at the clinics that publish them', ['l', 'r', 'r'])}
<p>Read the Remarkables Dental line closely. Its chair session includes take-home trays, so you are buying both methods for ${h.eur(L(h, 'whitening_clinic', 'Remarkables').min - L(h, 'whitening_home', 'Remarkables').min)} more than the trays alone. At Tam Dental Group the step is ${h.eur(L(h, 'whitening_clinic', 'Tam').min - L(h, 'whitening_home', 'Tam').min)}. A small step like that is easy to accept if you are in a hurry. Elsewhere, ask what you gain besides time.</p>
<p>Trays have a second life. If they still fit next year, you may need new gel and nothing else. Ask for the price of a single syringe before you choose a kit. We found no refill price on the pages we read.</p>
<h2>What to add to the price on the poster</h2>
<p>The calculator opens on a home kit and one hygienist visit, usually ${bill(h, [{ soin: 'whitening_home', q: 1 }, { soin: 'hygienist', q: 1 }])} together. There are two reasons for the second line. Stains that sit on the surface come off with a clean, and gel works on teeth, not on tartar. If you had a clean this season, take the line out.</p>
<p>A new patient may also have to pay for a check-up, usually ${h.r('checkup_new')}. It has its use. A hole or a cracked filling can make whitening painful, and a dentist would want to treat it first. If you already have a regular dentist, start there, even if the kit costs a little more.</p>
<p>Then look at your front teeth in a mirror. Any filling, crown or veneer there will keep its present colour. Replacing one white filling usually costs ${h.r('filling_white')}. One ${h.a('nz-dental-crown-cost', 'crown')} usually costs ${h.r('crown')}, more than most people set out to spend on whitening.</p>
<h2>What veneers cost in NZ</h2>
${h.table(['Clinic', 'Composite', 'Porcelain'], ['Chew Dental', 'Marina Dentists', 'The Wellington Dental Practice', 'Wellington Dentists', 'Tam Dental Group'].map((q) => [q, de(h, 'veneer_composite', q), de(h, 'veneer_porcelain', q)]), 'One veneer, at each clinic that shows a price', ['l', 'r', 'r'])}
<p>With ${R(h, 'veneer_porcelain').n} clinics for each material, this is a set of examples and not a going rate. Still, the pattern holds wherever one clinic prints both: porcelain costs far more than composite. Marina Dentists shows its porcelain price as reduced from ${dit(h, 'veneer_porcelain', 'Marina', /shows (\$[\d,]+)/)}. Wellington Dentists charges ${dit(h, 'veneer_composite', 'Wellington Dentists', /Consultation (\$\d+)/)} for the consultation on top, which counts if you want only one tooth done.</p>
${h.table(['Number of teeth', 'Composite', 'Porcelain'], [1, 2, 4, 6].map((q) => [String(q), fois(h, 'veneer_composite', q), fois(h, 'veneer_porcelain', q)]), 'From one veneer to six, lowest to highest clinic', ['l', 'r', 'r'])}
<h3>Composite or porcelain?</h3>
<p>Composite is the material of white fillings. The dentist shapes it on your tooth, often in one visit, and can repair a chip. Porcelain is made outside the mouth and bonded on. It usually means preparing the tooth, and that cannot be taken back. Ask how long each should last for you, and what one replacement will cost. A cheaper veneer that you redo twice is not cheaper.</p>
<p>We found no New Zealand price for edge bonding, where a little composite is added to one corner. If you have a small chip, name that option yourself. It may be billed as a filling, not as a veneer, and the gap between the two is wide.</p>
<h2>Colour, shape or position: pick the right bill</h2>
<p><strong>The colour bothers you.</strong> Whiten first, and wait. If you like the result, you can stop there.</p>
<p><strong>One dark tooth.</strong> The nerve may have died. Whitening trays will not fix the cause, and the tooth may need ${h.a('nz-tooth-filling-and-root-canal-cost', 'a root canal')}. Have it looked at before you buy anything.</p>
<p><strong>The teeth are crooked.</strong> Veneers can hide it by cutting sound teeth, while aligners move them. A short aligner course costs ${h.bh('invisalign_lite')} at the ${R(h, 'invisalign_lite').n} clinics we read. Four porcelain veneers cost ${fois(h, 'veneer_porcelain', 4)}. The prices overlap, so let the health of the teeth decide. You will find the aligner figures on ${h.a('nz-home', 'our New Zealand price list')}.</p>
<p><strong>Edges are worn or chipped.</strong> Ask why before you pay for new ones. If you grind your teeth at night, veneers can break the same way, and a guard may come first.</p>
<h2>Questions for the consultation</h2>
<ol>
<li>Which shade do you expect on my teeth, and may I see photos of a similar case?</li>
<li>What does the price include: trays, gel, the check afterwards?</li>
<li>What will you do if one tooth stays darker, and would I pay again?</li>
<li>For veneers, how much of the tooth will you remove, and on how many teeth?</li>
<li>Who pays if a veneer comes off in the first year?</li>
</ol>
<p>None of this is urgent. A clinic that offers a price “for today only” is selling a date. Take the quote home, sleep on it, and look at the teeth you have in ordinary daylight. For work that you want and do not need, the price you can pay without a loan is the right limit.</p>`,
});
