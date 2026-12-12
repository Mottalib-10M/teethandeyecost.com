import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const S: Soin = 'invisalign_full';
const lignes = (h: Helpers, s: Soin, qui = '') => h.M.LIGNES.filter((l) => l.pays === 'UK' && l.soin === s && l.qui.startsWith(qui));
/** One clinic's published price. */
const de = (h: Helpers, s: Soin, qui: string) => { const l = lignes(h, s, qui)[0]; return `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'UK')}`; };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = lignes(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1])); };
const avec = (h: Helpers, re: RegExp) => lignes(h, S).filter((l) => re.test(l.quoi)).length;
const deux = (h: Helpers) => lignes(h, S).filter((l) => lignes(h, 'invisalign_lite', l.qui).length);

export default definePage({
  id: 'uk-invisalign-cost', pays: 'UK', slug: 'invisalign-cost', order: 2, groupe: 'smile',
  postes: [{ soin: 'invisalign_full', q: 1 }, { soin: 'whitening_home', q: 1 }],
  faits: ['uk-gdc-2.3.6', 'uk-gdc-no-cap'],
  related: ['uk-braces-cost', 'uk-composite-bonding-cost', 'uk-teeth-whitening-cost', 'uk-veneers-cost'],
  nav: 'Invisalign', card: 'Full and short courses, with the retainers and scans that some clinics bill on top.',
  title: 'Invisalign Cost UK 2026: Full and Short Course Prices',
  description: 'Invisalign cost in the UK in 2026, read from the price pages of named dentists: full and short courses, one jaw or two, retainers, scans and consultations.',
  h1: 'Invisalign cost in the UK: what a full course comes to',
  intro: (h) => `The usual Invisalign cost in the UK is ${h.r(S)} for a full course, and ${h.r('invisalign_lite')} for a short one. Check whether your quote covers retainers.`,
  resume: (h) => `A full course of Invisalign in the United Kingdom usually costs ${h.r(S)}, with a middle price of ${h.m(S)}. That comes from ${h.n(S)}. The whole spread runs from ${h.bh(S)}. A short course, sold for small movements, usually costs ${h.r('invisalign_lite')}. The word on the advert is the same, so the first thing to find on your quote is which of the two you are being sold. The second is what happens after the last aligner. ${avec(h, /includes.*retainer/i)} clinics say their full price includes retainers, while others list them apart, at prices from ${dit(h, S, 'Mulgrew', /retainers (\d+) each/)} each to ${dit(h, S, 'Harley', /retainers (\d+) per jaw/)} per jaw. Two quotes a few hundred pounds apart can therefore cost you the same in the end. Enter your own quote in the calculator above, remove the whitening line if you do not want it, and see where you stand.`,
  faqs: (h) => [
    { q: 'Is Invisalign dearer than metal braces?', a: `On the pages we read, usually a little. The middle price is ${h.m(S)} for full Invisalign and ${h.m('braces_metal')} for metal braces. The two ranges overlap, so a given clinic can be the other way round. Ask for both prices from the same dentist, with the same retainers, and check that both plans aim for the same result. ${h.a('uk-braces-cost', 'Our page on braces')} lists those prices.` },
    { q: 'Can I pay for Invisalign on one jaw only?', a: `Some clinics sell it. Sandown Dental in Belfast lists one arch at ${dit(h, S, 'Sandown', /one arch (\d+)/)} or more, against ${de(h, S, 'Sandown')} for two. So one jaw is far from half the price there. Several other pages never say how many arches their price covers. Ask the dentist whether treating one jaw would leave your bite right, because that is a clinical question and not a price question.` },
    { q: 'How many aligners separate a short course from a full one?', a: 'Clinics rarely print it. Bayswater Dental Clinic in London does: its short price covers 1 to 14 aligners and its full price starts at 21. Other clinics may draw the line elsewhere. Ask how many aligners your plan needs, which package that falls into, and what you would pay if the plan grew past the limit halfway through.' },
    { q: 'Do I pay for the consultation if I say no?', a: `It depends on the clinic, so ask when you book. BST Dental Care in Birmingham lists a consultation at ${dit(h, S, 'BST', /consultation (\d+)/)} and Mulgrew Orthodontics at ${dit(h, S, 'Mulgrew', /consultation (\d+)/)}. Dental Lounge in Cardiff lists scans and the digital plan separately at ${dit(h, S, 'Dental Lounge', /ClinCheck (\d+)/)}. Find out whether that money comes off the bill if you go ahead, and whether you may keep the scan if you do not.` },
    { q: 'Should I accept an Invisalign offer that ends soon?', a: `Take the date as information and not as a reason to hurry. London City Smiles, for example, shows ${dit(h, S, 'London City', /offer (\d+)/)} until the end of January 2027 in place of its normal ${h.eur(lignes(h, S, 'London City')[0].min)}. Compare the offer with the usual range, then check that it includes the same scans, visits and retainers as the normal price. A written plan lets you do that at home.` },
  ],
  body: (h) => `<h2>Invisalign cost at each clinic we read</h2>
<details><summary>Full course: every clinic and its published price</summary>
${h.tCliniques(S, 'Full Invisalign treatment, cheapest first')}
</details>
<p>Read the bottom of that list with care. The lowest figure, at Lodge Causeway in Bristol, is a “from” price and the page does not say which package it buys. The highest, at Cranmore in Belfast, is also a “from” price with no package named. Only ${h.M.resume(S, 'UK')!.n - h.M.resume(S, 'UK')!.des} of the clinics print a price without that word. If your quote is firm and theirs is not, yours may be the better deal even when it looks higher.</p>
<p>London is not a different world here. Its clinics start between ${h.eur(lignes(h, S, 'Orthosmile')[0].min)} and ${h.eur(lignes(h, S, 'London City')[0].min)}, and Cardiff, Dundee and Belfast all have prices in that same band.</p>
<h2>Full or short course: the same name, two prices</h2>
<p>A short course moves teeth a little; a full course is for bigger changes. Clinics use names such as Lite for the short one. The table keeps only the clinics that publish both, so you compare like with like.</p>
${h.table(['Clinic', 'Short course', 'Full course'], deux(h).map((l) => [l.qui, de(h, 'invisalign_lite', l.qui), de(h, S, l.qui)]), 'Short and full Invisalign at the same clinic', ['l', 'r', 'r'])}
<p>The gap changes a lot from one clinic to the next. At The Dental Centre Belfast you pay ${de(h, 'invisalign_lite', 'The Dental Centre')} for the short course and ${de(h, S, 'The Dental Centre')} for the full one. At Orthosmile in London, the two start at ${de(h, 'invisalign_lite', 'Orthosmile').replace('from ', '')} and ${de(h, S, 'Orthosmile').replace('from ', '')}. This matters most when your case is on the border. If a dentist says a short course might do, ask three things: what result it will not reach, what an upgrade costs later, and whether the first payment counts towards it.</p>
<p>Be just as careful in the other direction. A short-course price quoted next to a full plan is not a saving. If one clinic offers you the short version and another the full one, they disagree about your teeth, not about money. Ask each of them why.</p>
<h2>What your Invisalign quote may leave out</h2>
<h3>Retainers</h3>
<p>These hold the teeth where the aligners put them, so you will need them whatever the quote says. Only ${avec(h, /retainer/i)} of the ${lignes(h, S).length} pages mention them next to the price.</p>
${h.table(['Clinic', 'What its price page says about retainers'], [
    ['The Dental Centre Belfast', 'Included: 3 sets, with scans, X-rays and whitening'],
    ['Braceplace Orthodontics', 'Included: removable retainers and 12 months of supervision'],
    ['Orthosmile', 'Included, with X-rays, scan and visits'],
    ['Mulgrew Orthodontics', `${dit(h, S, 'Mulgrew', /retainers (\d+) each/)} each, on top`],
    ['Morrison Dental Clinic', `${dit(h, S, 'Morrison', /retainer (\d+) per arch/)} per arch, on top`],
    ['Barnton Dental', `${dit(h, S, 'Barnton', /separately at (\d+)/)} for Vivera retainers, on top`],
    ['Harley Street Dental Studio', `${dit(h, S, 'Harley', /retainers (\d+) per jaw/)} per jaw, on top`],
  ], 'Retainers: in the price or extra?')}
<p>Ask for the price of a replacement too. You may lose one, and by then you will no longer be comparing clinics.</p>
<h3>Scans, X-rays and the first visit</h3>
<p>The Dental Centre Belfast and Orthosmile put scans and X-rays inside the price. Others charge for the first consultation or for the digital plan. None of these sums is large beside the course itself, but together they can move a quote from the middle of the range to its top.</p>
<h3>Extra aligners</h3>
<p>No price page we read explains what happens if teeth do not follow the plan. Put the question in writing: are more aligners at the end included, how many times, and for how long after the start date?</p>
<h2>When something else costs less</h2>
<p>If your front teeth are only chipped or slightly short, straightening may not be what you need. ${h.a('uk-composite-bonding-cost', 'Composite bonding')} usually costs ${h.r('bonding')} a tooth, so four teeth come to ${h.r('bonding', 4)}. It changes the shape of a tooth and not its position. Metal braces usually cost ${h.r('braces_metal')}. And many people only want whiter teeth once they are straight: a ${h.a('uk-teeth-whitening-cost', 'home whitening kit')} adds ${h.r('whitening_home')}, unless your clinic includes it.</p>
<h2>How to compare two Invisalign quotes</h2>
<ol>
<li>Write the package and the number of arches at the top of each quote.</li>
<li>Add retainers for both jaws, the scan and the consultation wherever they are missing.</li>
<li>Note how many months of visits are covered, and what a visit costs after that.</li>
<li>Only then look at the totals, and enter each one in the calculator.</li>
</ol>
<p>You are entitled to this detail. The dental regulator expects a written treatment plan with a realistic idea of the cost before work starts (${h.src('uk-gdc-2.3.6', 'General Dental Council standards')}). It also says there is ${h.src('uk-gdc-no-cap', 'no set limit on private fees')}, so a high quote breaks no rule. Your protection is the comparison. If a monthly payment plan is offered, ask for the total you will have paid at the end and compare that figure, not the monthly one.</p>
<h2>Is your quote reasonable?</h2>
<p>Below ${h.eur(h.M.resume(S, 'UK')!.q1)} for a full course, look for what is missing: one arch, a short package, or no retainers. Between that and ${h.eur(h.M.resume(S, 'UK')!.q3)}, you are with the middle half of the clinics, and the contents matter more than the last hundred pounds. Above it, ask what you get for the difference. More supervision, an orthodontist in charge or several sets of retainers may be worth it to you. “It is our price” is an answer too, and you can walk away from it. For everything else on your plan, see ${h.a('uk-home', 'all our UK prices')}.</p>`,
});
