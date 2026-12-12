import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers, s: Soin) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === s).sort((a, b) => a.min - b.min);
const px = (h: Helpers, s: Soin, qui: string) => { const l = L(h, s).find((x) => x.qui.startsWith(qui))!; return h.M.plage(l.min, l.max, 'CA'); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };
const flou = (h: Helpers) => L(h, 'whitening_clinic').filter((l) => /method not stated/.test(l.quoi)).length;

export default definePage({
  id: 'ca-teeth-whitening-cost', pays: 'CA', slug: 'teeth-whitening-cost', order: 8, groupe: 'smile', nav: 'Teeth whitening', card: 'In-chair sessions, home trays and what offers leave out.',
  postes: [{ soin: 'whitening_clinic', q: 1 }, { soin: 'hygienist', q: 1 }],
  faits: ['metc_whitening'],
  related: ['ca-veneers-cost', 'ca-teeth-cleaning-cost', 'ca-invisalign-cost', 'ca-dental-crown-cost'],
  title: 'Teeth Whitening Cost Canada 2026: Dentist Price List',
  description: 'Teeth whitening cost in Canada in 2026: what dentists charge for an in-chair session or home trays, who includes both, and when whitening is money wasted.',
  h1: 'Teeth whitening at a Canadian dentist: what you pay',
  intro: (h) => `Whitening at a dental office usually costs ${h.r('whitening_clinic')} in Canada, with a middle price of ${h.m('whitening_clinic')}. The lowest clinic in our list charges ${h.eur(h.M.resume('whitening_clinic', 'CA')!.bas)}.`,
  resume: (h) => `An in-chair whitening session usually costs ${h.r('whitening_clinic')} in Canada. We read ${h.n('whitening_clinic')}, and they run from ${h.bh('whitening_clinic')}. Custom trays to use at home should be the simpler choice, but just ${h.num(h.M.resume('whitening_home', 'CA')!.n)} dentist in our list gives them a price of their own, at ${h.m('whitening_home')}. Most offices sell the session in the chair, or print one “whitening” price without saying how it is done. The best offers include both: the session, and trays for touch-ups later. Two more things belong in your sum. The first is a cleaning, because gel works badly on tartar. The second is your old dental work, since crowns, veneers and white fillings do not change colour. Whitening is also one of the few dental bills that you cannot use for the federal medical expense credit, so the price you see is the price you pay.`,
  faqs: (h) => [
    { q: 'Is whitening at a Canadian dentist better value than strips from the drugstore?', a: 'We read prices from dental offices, not from stores, so we cannot give you the gap in dollars. What the office adds is an exam first, a tray that fits your teeth, and someone to call if it hurts. If your teeth are healthy and the stain is light, trying strips first is a small risk. If you have crowns or sore gums, or one dark tooth, ask a dentist before you buy anything.' },
    { q: 'Can I deduct teeth whitening from my taxes in Canada?', a: `No. The Canada Revenue Agency names ${h.src('metc_whitening', 'teeth whitening')} among the expenses you cannot claim for the medical expense credit. If you have a cleaning or a filling on the same day, ask for separate lines on the receipt. The rest of the visit may count, and a single total marked “whitening” could make you lose it.` },
    { q: 'How many whitening sessions will I need?', a: 'Many people have one, and some ask for a second when the colour has not moved enough. Ask the office before you pay: “If I am not happy after one session, what does the next one cost?” A clinic that gives you trays to finish at home has a cheaper answer than one that only sells sessions. Dark grey stains are stubborn, so ask what result to expect on teeth like yours.' },
    { q: 'Do hygiene clinics in Canada offer whitening for less?', a: `The lowest price in our table is from one: Shimmering Smiles Dental Hygiene in Brantford, Ontario, at ${px(h, 'whitening_clinic', 'Shimmering')} for an hour. That is a single example, so do not read it as a rule. Ask who checks your teeth before the gel goes on, how strong the gel is, and whether trays are included. Then compare that with a dental office near you.` },
    { q: 'Why do whitening prices at dentists end in 99 and change every month?', a: 'Because whitening is often used to bring in new patients. At least two offices in our list call their price a special or limited offer. That is fine if you were going to do it anyway. Check that the offer does not need a paid exam first, and that the normal price is printed next to it. If not, you cannot tell whether you are saving anything.' },
  ],
  body: (h) => `<h2>Teeth whitening cost in Canada, by dental office</h2>
<details><summary>See all ${h.num(h.M.resume('whitening_clinic', 'CA')!.n)} clinics</summary>${h.tCliniques('whitening_clinic', 'Published whitening prices at dental offices in Canada, lowest first.')}</details>
<p>Notice the crowd just under a round number. Three offices in British Columbia show the same ${px(h, 'whitening_clinic', 'Lincoln')}. It looks like a market price, and it is mostly a marketing one. Above it, the fees spread out with the method and with what you take home.</p>
<p>${h.num(flou(h))} of the prices come from pages that do not say which method they cover. The word “whitening” can mean an hour under a lamp, a pair of trays in a bag, or both. Ask that question first.</p>
<h2>What is in the box</h2>
${h.table(['Clinic', 'Price', 'What its page says'], L(h, 'whitening_clinic').filter((l) => l.quoi && !/method not stated/.test(l.quoi)).map((l) => [l.qui, `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'CA')}`, l.quoi]), 'Canadian offices that describe their whitening offer.', ['l', 'r', 'l'])}
<p>Compare two lines in that table. Sparkleen Dental in Toronto charges ${px(h, 'whitening_clinic', 'Sparkleen')} for a Zoom session with home trays. Hemlock Dental in Vancouver shows ${px(h, 'whitening_clinic', 'Hemlock')} for Zoom as a special offer, with no word about trays. If you want trays, the costlier one may be the better deal. Inspire Dental Studio in Vaughan goes further, with trays and a touch-up kit for ${px(h, 'whitening_clinic', 'Inspire')}.</p>
<h2>Chair or home trays?</h2>
<p><strong>In the chair</strong>, you leave with a result the same day. You pay for an hour or more of staff time. It suits a date on the calendar, such as a wedding.</p>
<p><strong>At home</strong>, the dentist makes trays from a mould of your teeth, and you wear them with gel for a number of days. Atlas Dental in Toronto shows the difference inside one office: ${px(h, 'whitening_home', 'Atlas')} for upper and lower trays with three syringes of gel, against ${px(h, 'whitening_clinic', 'Atlas')} in the chair. The trays are yours, so next year you only buy gel.</p>
<p>With one price for home trays in all of Canada, we cannot give you a range. Ask your own dentist for the cost of the trays and of one extra syringe. Those two numbers tell you what the next five years will cost, and the session price does not.</p>
<h2>Costs that are not in the advert</h2>
<ul>
<li><strong>The exam.</strong> An office that does not know you will want to look first. A new patient exam is usually ${h.r('checkup_new')}.</li>
<li><strong>The cleaning.</strong> It removes the surface stains, and sometimes that is all you need. It is usually ${h.r('hygienist')}, and insurance often pays for it. The calculator adds one, and the two together come to ${bill(h, ['whitening_clinic', 1], ['hygienist', 1])}.</li>
<li><strong>Repairs.</strong> Gel on an open cavity hurts. Have it filled first.</li>
<li><strong>Sensitive teeth.</strong> Some offices charge for a special toothpaste or gel. Ask if it comes with the offer.</li>
</ul>
<p>Here is a plan that saves money. Book the cleaning first and look at your teeth a few days later. If the colour is good enough, stop. You will find prices for that visit on our ${h.a('ca-teeth-cleaning-cost', 'cleaning page')}.</p>
<h2>When whitening will not work</h2>
<p>Gel does nothing to porcelain, resin or metal. If your front teeth have crowns or white fillings, they will stay as they are while the teeth around them get lighter. You may then want to replace them, and a ${h.a('ca-dental-crown-cost', 'new crown')} is usually ${h.r('crown')}. Ask the dentist to point out every old repair that shows when you smile before you start.</p>
<p>One single dark tooth is another matter. It may have a dead nerve, and it needs an X-ray, not a lamp.</p>
<p>If you plan more than whitening, get the order right. Lighten first, let the colour settle, then match any ${h.a('ca-veneers-cost', 'veneers or bonding')} to the new shade. If you are having ${h.a('ca-invisalign-cost', 'aligners')}, wait until the end, and ask if whitening is already part of that package.</p>
<h2>Judge an offer in one minute</h2>
${h.tSoins(['whitening_clinic', 'whitening_home', 'bonding', 'veneer_composite', 'veneer_porcelain'], 'Whitening next to the other ways to improve a smile in Canada. Veneers and bonding are per tooth.')}
<p>Put whitening in its place. It is the only line in that table that treats the whole smile for one price. Everything else is paid by the tooth. So even a costly session is cheap next to two veneers, and it makes sense to try it first.</p>
<p>Then check the offer itself. Which method is it? Are there trays? Is there an exam fee? What does a second try cost? Below ${h.eur(h.M.resume('whitening_clinic', 'CA')!.q1)}, ask what is missing. Above ${h.eur(h.M.resume('whitening_clinic', 'CA')!.q3)}, ask what you take home. If the answer to the second question is “nothing”, keep looking.</p>
<p>One last check is the colour itself. Ask the office to note your shade on a guide before the first session and again two weeks later. Teeth look whiter on the day because they are dry. The second reading is the one you paid for.</p>`,
});
