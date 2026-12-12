import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const S: Soin = 'bonding', C: Soin = 'veneer_composite';
const lignes = (h: Helpers, s: Soin, qui = '') => h.M.LIGNES.filter((l) => l.pays === 'UK' && l.soin === s && l.qui.startsWith(qui));
/** One clinic's published price. */
const de = (h: Helpers, s: Soin, qui: string) => { const l = lignes(h, s, qui)[0]; return `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'UK')}`; };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = lignes(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1])); };
const bords = (h: Helpers) => lignes(h, S).filter((l) => /^edge bonding/.test(l.quoi));

export default definePage({
  id: 'uk-composite-bonding-cost', pays: 'UK', slug: 'composite-bonding-cost', order: 21, groupe: 'smile',
  postes: [{ soin: 'bonding', q: 4 }, { soin: 'whitening_home', q: 1 }],
  faits: ['uk-cma-from-composite-bonding', 'uk-cma-price-rise', 'uk-cqc-reg19'],
  related: ['uk-veneers-cost', 'uk-teeth-whitening-cost', 'uk-invisalign-cost'],
  nav: 'Composite bonding', card: 'Edge bonding or the whole front of the tooth, per tooth and for a set.',
  title: 'Composite Bonding Cost UK 2026: Price per Tooth and Set',
  description: 'Composite bonding cost in the UK in 2026: the price per tooth at named dentists, edge bonding against full coverage, and the bill for two, four or eight teeth.',
  h1: 'Composite bonding cost in the UK, tooth by tooth',
  intro: (h) => `Composite bonding costs ${h.r(S)} a tooth at most UK clinics we read. Four teeth usually come to ${h.r(S, 4)}; a very low price may buy the edge only.`,
  resume: (h) => `Composite bonding in the United Kingdom usually costs ${h.r(S)} per tooth, with a middle price of ${h.m(S)}. This rests on ${h.n(S)}. The lowest and highest figures, ${h.bh(S)}, do not describe the same job: the first is for part of one tooth. That is the trap with this treatment. “Bonding” can mean a small repair to the edge, or a layer over the whole front of the tooth, and clinics use one word for both. The figure on an advert may be for edge work. If you want the whole front covered, look at composite veneers as well, which usually cost ${h.r(C)} a tooth and may be exactly the same thing under another name. So ask how much of each tooth is covered, multiply by the number of teeth, and compare only then. Four teeth and a home whitening kit, the example in the calculator, usually come to ${(() => { const t = h.M.total([{ soin: S, q: 4 }, { soin: 'whitening_home', q: 1 }], 'UK')!; return h.M.plage(t.bas, t.haut, 'UK'); })()}.`,
  faqs: (h) => [
    { q: 'Is edge bonding cheaper than full bonding?', a: `At City Dental Care in Edinburgh, yes, by half: edge bonding starts at ${h.eur(lignes(h, S, 'City Dental')[0].min)} and full composite bonding at ${dit(h, S, 'City Dental', /full composite bonding from (\d+)/)}. Walmsley Dental near Manchester has a smaller gap: ${de(h, S, 'Walmsley')} for an edge and ${de(h, C, 'Walmsley')} for the tooth. Other clinics print one price and do not say which it is. Ask before you book.` },
    { q: 'Should I whiten my teeth before or after bonding?', a: `Raise it at the first visit, before any bonding is done, because the dentist has to choose a shade of composite. If you whiten later, the repaired part may no longer match its neighbours. Ask for both prices together. A ${h.a('uk-teeth-whitening-cost', 'home whitening kit')} usually costs ${h.r('whitening_home')}, and some clinics may agree a price for the two.` },
    { q: 'Do I pay for a consultation before bonding?', a: `Some clinics charge one. Holmes Dental Care in Cardiff lists an assessment at ${dit(h, S, 'Holmes', /assessment (\d+)/)} apart from the bonding itself. For a new patient elsewhere, a first check-up usually costs ${h.r('checkup_new')}. Ask whether that sum is taken off the bill if you go ahead, and whether the visit gives you a written price for each tooth.` },
    { q: 'Can I have just one tooth bonded?', a: `Yes, the price is per tooth on nearly every page we read, so one tooth costs ${h.r(S)} as a rule. A tiny repair can be less: Crystal Dental Care in Glasgow starts at ${h.eur(lignes(h, S, 'Crystal')[0].min)} for part of a tooth. If the tooth is decayed or broken and not simply chipped, the dentist may call it a filling, which usually costs ${h.r('filling_white')}.` },
  ],
  body: (h) => `<h2>Composite bonding cost by number of teeth</h2>
${h.tQuantites(S, [1, 2, 4, 6, 8, 10], 'Composite bonding: usual bill by number of teeth')}
<p>Count the teeth you would like to change, not the teeth that show. A chipped corner is one tooth. A gap in the middle is usually two, one on each side. Making that list yourself, in front of a mirror, gives you a figure to hold against the quote.</p>
<p>${lignes(h, S).filter((l) => /does not say per tooth/.test(l.quoi)).length} clinics show a price without writing “per tooth” beside it. We read it as one tooth, because it fits with the others. If yours does the same, get the unit in writing: a misunderstanding there multiplies the bill.</p>
<h2>Edge, part or whole front: read this first</h2>
<p>Bonding means shaping a tooth-coloured paste on the tooth. How much of it goes on decides the time in the chair, and so the price. ${bords(h).length} clinics say openly that their price is for the edge.</p>
${h.table(['Clinic', 'Town', 'Edge bonding, per tooth'], bords(h).map((l) => [l.qui, l.ville, de(h, S, l.qui)]), 'Clinics whose bonding price is for the edge of the tooth', ['l', 'l', 'r'])}
<p>Note that edge prices are not always low. The Dental Centre Belfast asks more for an edge than several clinics ask for “bonding” with no further detail. That tells you how little the word alone is worth.</p>
<p>At the other end, some clinics make no distinction between bonding and a composite veneer. The Row Dental in Edinburgh has one price for the two, ${de(h, C, 'The Row')}. If you are quoted for “bonding” on one page and “composite veneers” on another, ask both how much of the front surface is covered. You may be looking at one treatment with two names.</p>
<h2>Every bonding price we read</h2>
<details><summary>Composite bonding: all clinics, cheapest first</summary>
${h.tCliniques(S, 'Composite bonding, price per tooth')}
</details>
<p>The figure in this list is, most of the time, the lowest the clinic charges. We are not alone in seeing it. The competition authority looked at dental websites across the country and found that ${h.v('uk-cma-from-composite-bonding')}% of bonding prices were shown only as a minimum (${h.src('uk-cma-from-composite-bonding', 'CMA review of dentistry websites')}). Among clinics here that print a firm price, look at The Dental Centre Belfast, Oakfield Dental in Bristol and Yorkshire Dental Suite in Leeds: all are in the upper part of the list. A firm ${de(h, S, 'Oakfield')} can end up cheaper than a “from” price that grows.</p>
<p>Prices also move. The same study estimated that common treatments at large dental groups rose by about ${h.v('uk-cma-price-rise')}% a year between 2023 and 2025 (${h.src('uk-cma-price-rise', 'CMA announcement')}). A quote from last year is out of date, so ask how long yours stays valid.</p>
<h2>Bonding against its three rivals</h2>
${h.tSoins(['bonding', 'veneer_composite', 'veneer_porcelain', 'whitening_home', 'invisalign_lite'], 'What else the same money could buy')}
<h3>Against porcelain veneers</h3>
<p>A ${h.a('uk-veneers-cost', 'porcelain veneer')} usually costs ${h.r('veneer_porcelain')}, so six of them come to ${h.r('veneer_porcelain', 6)}, when bonding on six teeth is ${h.r(S, 6)}. Ask the dentist what that extra buys in your case: how the surface ages, how stains are dealt with, and how much tooth has to be removed. If the answer is vague, start with the cheaper option.</p>
<h3>Against straightening</h3>
<p>Bonding can hide a small gap by making teeth wider. It cannot turn a tooth. For slight crowding, a short course of ${h.a('uk-invisalign-cost', 'Invisalign')} usually costs ${h.r('invisalign_lite')}. Compare that with bonding on eight teeth, ${h.r(S, 8)}, and the two bills overlap.</p>
<h3>Against doing nothing yet</h3>
<p>Bonding that is only for looks can wait. If you are unsure, ask for one tooth to be done, live with it for a few months, then decide on the rest. Some dentists may prefer to do a set at once for an even colour, so listen to the reason they give.</p>
<h2>What the quote should say, and often does not</h2>
<ul>
<li><strong>Which teeth,</strong> by number or on a drawing, and how much of each is covered.</li>
<li><strong>Polishing.</strong> Is a later visit to smooth and polish the composite free? After how long does it become a paid visit?</li>
<li><strong>Chips.</strong> If a corner breaks in the first year, who pays? And what is the price of one repair after that?</li>
<li><strong>Old work.</strong> If there is already composite on the tooth, is taking it off included?</li>
<li><strong>A night guard.</strong> If the dentist thinks you need one to protect the work, it belongs on the same page as the bonding.</li>
</ul>
<p>In England the care regulator asks providers for a written statement of fees, or a written estimate when a fixed price is not possible, before the service as far as they reasonably can (${h.src('uk-cqc-reg19', 'CQC Regulation 19')}). You can quote that politely if a clinic only gives you a figure over the phone.</p>
<h2>So, is your quote fair?</h2>
<p>Divide the total by the number of teeth. At ${h.eur(h.M.resume(S, 'UK')!.q1)} or less per tooth, check that you are not buying the edge alone. Around ${h.m(S)}, you are in the middle of the clinics we read. Above ${h.eur(h.M.resume(S, 'UK')!.q3)}, you should be getting full coverage of the front of the tooth, or a reason that satisfies you. The dearest price, ${de(h, S, 'Harley')} at Harley Street Dental Studio in London, is for front teeth.</p>
<p>And look at pictures of the dentist’s own patients, some time after the work and not on the day. The price list cannot show you that. Other treatments you may have on the same plan are in ${h.a('uk-home', 'the full UK list')}.</p>`,
});
