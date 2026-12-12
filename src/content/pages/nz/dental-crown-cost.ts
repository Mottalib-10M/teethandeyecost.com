import { definePage, type Helpers } from '../../../lib/guide-types';
type S = Parameters<Helpers['r']>[0];
type Bill = Parameters<Helpers['M']['total']>[0];
const R = (h: Helpers, s: S) => h.M.resume(s, 'NZ')!;
const L = (h: Helpers, s: S, qui: string) => h.M.LIGNES.filter((l) => l.pays === 'NZ' && l.soin === s && l.qui.startsWith(qui))[0];
const de = (h: Helpers, qui: string) => { const l = L(h, 'crown', qui); return h.M.affiche(l.min, l.max, l.des, 'NZ'); };
/** An amount written in a clinic's notes; fails the build when the note changes. */
const dit = (h: Helpers, qui: string, re: RegExp) => { const m = L(h, 'crown', qui).quoi.match(re); if (!m) throw new Error(`note not found: ${qui} ${re}`); return m[1]; };
const bill = (h: Helpers, x: Bill) => { const t = h.M.total(x, 'NZ')!; return h.M.plage(t.bas, t.haut, 'NZ'); };
export default definePage({
  id: 'nz-dental-crown-cost', pays: 'NZ', slug: 'dental-crown-cost', order: 1, groupe: 'teeth',
  nav: 'Crowns', card: 'Crown prices at named clinics, what the material changes and what the quote may leave out.',
  postes: [{ soin: 'checkup_new', q: 1 }, { soin: 'crown', q: 1 }],
  faits: ['nzda_crown', 'winz_dental_max', 'winz_dental_scope'],
  related: ['nz-tooth-filling-and-root-canal-cost', 'nz-tooth-extraction-cost', 'nz-teeth-whitening-cost', 'nz-dental-costs-help'],
  title: 'Dental Crown Cost NZ 2026: Porcelain, Zirconia and Gold',
  description: 'Dental crown cost in NZ in 2026: the price at each clinic that publishes one, what porcelain, zirconia or gold changes, and the items billed on top of a crown.',
  h1: 'Dental crown cost in NZ: the price of capping a tooth',
  intro: (h) => `A dental crown in NZ usually costs ${h.r('crown')}. Clinics agree more on this price than on most: the middle is ${h.m('crown')} and the highest ${h.eur(R(h, 'crown').haut)}.`,
  resume: (h) => `A dental crown in New Zealand usually costs ${h.r('crown')}, in New Zealand dollars, with a middle price of ${h.m('crown')}. That comes from ${h.n('crown')}. The lowest price printed is ${h.eur(R(h, 'crown').bas)} and the highest ${h.eur(R(h, 'crown').haut)}. The national dentists’ association found nearly the same thing by asking its members: a middle fee of ${h.o('nzda_crown')} for a ceramic crown in 2025. Porcelain, zirconia and gold often cost the same at one practice, so the material matters less than you might expect. The surprises come from elsewhere. A tooth that needs a crown may first need a root canal, or a rebuild to give the crown something to grip. Neither is in the crown price. Ask for one written total that takes your tooth from today to the finished crown, and ask which of its lines might still change once the dentist starts work.`,
  faqs: (h) => [
    { q: 'Is a gold crown more expensive than porcelain in New Zealand?', a: `At some practices. Chew Dental in Dunedin asks ${h.eur(L(h, 'crown', 'Chew').min)} for porcelain and ${dit(h, 'Chew', /gold (\$[\d,]+)/)} for gold. Tam Dental Group in Auckland and Remarkables Dental in Queenstown each print one price that covers both. If gold is offered for a back tooth, ask whether the fee is fixed or follows the price of the metal.` },
    { q: 'Can I get a cheaper crown made in one visit?', a: `Possibly. Tam Dental Group lists a one-visit composite crown at ${dit(h, 'Tam', /one-visit composite crown (\$[\d,]+)/)}, against ${h.eur(L(h, 'crown', 'Tam').min)} for its porcelain, zirconia or gold ones. Composite is the filling material, so ask how many years the dentist expects from it. Aspiring Dental in Wanaka makes porcelain crowns in the clinic, and its price is among the lowest we read.` },
    { q: 'Will Work and Income pay for my crown?', a: `Do not count on it. The grant is for immediate and essential work, and the treatments we saw named are extractions, fillings, infections and some root canals (${h.src('winz_dental_scope', 'information for dentists')}). Crowns are not among them, and cast restorations are ruled out. Ask your dentist what could be done for the same tooth within those rules, such as a large filling for now.` },
    { q: 'Do I pay for the crown before it is ready?', a: 'Practices differ, and the fee pages we read say little about it. Ask when you get the quote: how much on the day the tooth is prepared, how much at the fitting, and what you owe if you stop in between. It also pays to ask who covers a remake if the colour or the bite is wrong on the day.' },
    { q: 'Is it safe to wait six months for a crown?', a: 'Only your dentist can answer for your tooth. Put the question in a useful way: “What could happen to this tooth if I wait until winter, and would the treatment then cost more?” If the risk is a split that ends in an extraction, waiting is the expensive choice. If the tooth is stable, you have time to save and compare.' },
  ],
  body: (h) => `<h2>What a dental crown costs at each NZ clinic</h2>
${h.tCliniques('crown', 'One crown, in order of each clinic’s middle price')}
<p>Look at how tight the list is. The two ends of the usual range are only ${h.eur(Math.round(R(h, 'crown').q3) - Math.round(R(h, 'crown').q1))} apart. The survey of the ${h.src('nzda_crown', 'New Zealand Dental Association')} points the same way, with a middle fee of ${h.o('nzda_crown')} for a ceramic crown in 2025. Two separate counts, one of websites and one of members, land close together.</p>
<p>So you have a good yardstick. A quote of ${h.m('crown')} needs no defence. Well above the usual range, ask what is different about your tooth or about the person doing the work. Well below it, find out what the crown is made of and what has been left for later.</p>
<h2>Porcelain, zirconia or gold: how much does it change?</h2>
<p>Less than the brochures suggest. Here are the practices that say something about the material.</p>
${h.table(['Clinic', 'What the price covers', 'Price'], [
    ['Aspiring Dental, Wanaka', 'Porcelain, made in the clinic', de(h, 'Aspiring')],
    ['Chew Dental, Dunedin', 'Porcelain', de(h, 'Chew')],
    ['Chew Dental, Dunedin', 'Gold', dit(h, 'Chew', /gold (\$[\d,]+)/)],
    ['Smart Dental Care, Dunedin', 'Ceramic', de(h, 'Smart')],
    ['Marina Dentists, Auckland', 'Metal with a ceramic face', `from ${dit(h, 'Marina', /Metal-ceramic from (\$[\d,]*\d)/)}`],
    ['Marina Dentists, Auckland', 'All ceramic', dit(h, 'Marina', /all-ceramic (\$[\d,]+)/)],
    ['Remarkables Dental, Queenstown', 'Porcelain or gold', de(h, 'Remarkables')],
    ['Tam Dental Group, Auckland', 'Composite, in one visit', dit(h, 'Tam', /one-visit composite crown (\$[\d,]+)/)],
    ['Tam Dental Group, Auckland', 'Porcelain, zirconia or gold', de(h, 'Tam')],
  ], 'Crown prices by material, where the fee page gives it', ['l', 'l', 'r'])}
<p>Inside one practice, the step between two materials is at most a few hundred dollars, except for the composite crown, which is another kind of product. Between two practices, the same porcelain can differ by more than that. Choose the material for the tooth: ask how it will wear against the one opposite, how much of the tooth must be cut away, and how it will look if the gum moves.</p>
<p>For a molar that nobody sees, say so. “If looks did not matter, which crown would you put on this tooth, and at what price?” is a fair question, and it often shortens the discussion.</p>
<h2>What a crown quote may leave out</h2>
<p>The list price covers a crown on a tooth that is ready for one. Yours may not be. Go through these points with the quote in your hand.</p>
<ul>
<li><strong>The first visit.</strong> New patients pay a check-up first, usually ${h.r('checkup_new')}. With one crown, that makes ${bill(h, [{ soin: 'checkup_new', q: 1 }, { soin: 'crown', q: 1 }])}, the bill the calculator starts from.</li>
<li><strong>The rebuild.</strong> When much of the tooth has gone, the dentist builds it up before shaping it. Some practices call this a core. We found too few prices to give you a range, so get yours in writing.</li>
<li><strong>The nerve.</strong> If it is dead or infected, a root canal comes first. On a molar, the ${R(h, 'root_canal_molar').n} practices that publish a price ask ${h.bh('root_canal_molar')}. Our page on ${h.a('nz-tooth-filling-and-root-canal-cost', 'root canals and fillings')} shows what that price includes.</li>
<li><strong>The temporary crown.</strong> When the crown is made outside the practice, you wear a temporary one in the meantime. Ask if it is included, and who pays if it comes loose on a weekend.</li>
</ul>
<h2>Several crowns, or a bridge</h2>
${h.tQuantites('crown', [1, 2, 3, 4], 'Usual bill for crowns in New Zealand')}
<p>No practice on our list prints a lower price for the second crown. That does not stop you from asking. Two neighbouring teeth prepared in the same appointment take less time than two separate bookings, and a dentist may agree to share that saving with you.</p>
<p>If one tooth is missing and the two beside it need crowns anyway, ask about a bridge. It is billed per unit, and three units come to ${h.M.plage(3 * R(h, 'bridge_unit').bas, 3 * R(h, 'bridge_unit').haut, 'NZ')} at the only ${R(h, 'bridge_unit').n} clinics we could read. With two sound neighbours the sum is different: you would be cutting healthy teeth to fill a space, so ask to hear the case for an implant as well. The figures for both are on ${h.a('nz-home', 'the New Zealand price list')}.</p>
<h2>When a filling will do, and when nothing will</h2>
<p>A white filling usually costs ${h.r('filling_white')}. One crown costs as much as ${h.num(Math.floor(R(h, 'crown').milieu / R(h, 'filling_white').milieu))} of them at middle prices. That is why the choice between the two deserves two minutes of talk. Ask the dentist to show you the crack or the missing wall on the photo. Ask what share of similar teeth break when they are only filled. If the answer is vague, a large filling now and a review at your next check-up may be a sensible plan.</p>
<p>At the other end, some teeth are too far gone. A crown on a root that will not last is money lost, and you pay for the ${h.a('nz-tooth-extraction-cost', 'extraction')} afterwards as well. A simple one usually costs ${h.r('extraction_simple')}. If your dentist hesitates, ask them to put a number on it: “Would you expect five years from this tooth?”</p>
<p>And if the tooth is healthy and you dislike its shape or colour, a crown is the wrong tool. A porcelain veneer covers the front only, and it is not cheaper: ${h.bh('veneer_porcelain')} at ${R(h, 'veneer_porcelain').n} practices. ${h.a('nz-teeth-whitening-cost', 'Whitening')} costs far less, so try that first if colour is the whole problem.</p>
<h2>If you cannot pay for it this year</h2>
<p>Tell the dentist early. A plan can often be cut into steps: stop the decay and the pain now, then crown the tooth later. Work and Income may help with the first step, up to ${h.o('winz_dental_max')} in 52 weeks for people on a low income (${h.src('winz_dental_max', 'who can get it')}). The crown itself would stay with you.</p>
<p>If the practice offers instalments, ask for the total you will have paid at the end, fees and interest included. Put that total next to the price of a clinic where you could pay in full. A crown at ${h.eur(R(h, 'crown').q1)} paid at once can beat a nearer one spread over two years.</p>`,
});
