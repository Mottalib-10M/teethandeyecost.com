import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers, s: Soin) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === s).sort((a, b) => a.min - b.min);
const px = (h: Helpers, s: Soin, qui: string) => { const l = L(h, s).find((x) => x.qui.startsWith(qui))!; return h.M.plage(l.min, l.max, 'CA'); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };

export default definePage({
  id: 'ca-teeth-cleaning-cost', pays: 'CA', slug: 'teeth-cleaning-cost', order: 12, groupe: 'teeth', nav: 'Cleaning and exam', card: 'Scaling units, new patient exams and X-rays in one visit.',
  postes: [{ soin: 'checkup_new', q: 1 }, { soin: 'xray_small', q: 1 }, { soin: 'hygienist', q: 1 }],
  faits: ['cdcp_example_scaling', 'cdcp_income_limit', 'metc_eligible', 'fee_guide_bc'],
  related: ['ca-tooth-filling-cost', 'ca-teeth-whitening-cost', 'ca-canadian-dental-care-plan-cost', 'ca-home'],
  title: 'Teeth Cleaning Cost Canada 2026: Exam, X-rays, Scaling',
  description: 'Teeth cleaning cost in Canada in 2026, with the new patient exam and X-rays: how scaling units work, what a first visit adds up to, and how to pay less.',
  h1: 'What a dental cleaning and a first exam cost in Canada',
  intro: (h) => `A cleaning usually costs ${h.r('hygienist')} in Canada. With a new patient exam and a small X-ray, a first visit comes to ${bill(h, ['checkup_new', 1], ['xray_small', 1], ['hygienist', 1])}.`,
  resume: (h) => `A dental cleaning usually costs ${h.r('hygienist')} in Canada, with a middle price of ${h.m('hygienist')}. We read ${h.n('hygienist')}. The exam is a separate fee: for a new patient it is usually ${h.r('checkup_new')}, and X-rays are often a third line. That is why a first visit costs much more than the “cleaning price” in an advert. The main thing to know is the scaling unit. One unit is 15 minutes of scraping tartar, and the clinic bills as many as it uses. Most of the prices we read that give a number count three units for an adult. If you have not been for years, you may need more. Regular patients pay less for the exam too: the ${h.num(h.M.resume('checkup_regular', 'CA')!.n)} clinics that publish a recall exam, all in Alberta, charge about ${h.m('checkup_regular')}. Ask for the number of units, the exam and the X-rays before you book.`,
  faqs: (h) => [
    { q: 'What is a scaling unit, and how many will I be charged for?', a: `A unit is 15 minutes of scaling. Some clinics print the price of a single unit, with polishing on top, which looks far cheaper than a cleaning and is not. Several others show a cleaning made of three. Your number depends on how much tartar there is, so it can change from one visit to the next. Ask the hygienist to tell you when they expect to go past the units on the estimate.` },
    { q: 'How much is a dentist visit in Canada without insurance?', a: `For a first visit with an exam, one small X-ray and a cleaning, plan on ${bill(h, ['checkup_new', 1], ['xray_small', 1], ['hygienist', 1])}. A full set of X-rays costs more than a small one. If that is too much at once, ask to have the exam first and the cleaning another month. You will then know if you need fillings before you spend the rest.` },
    { q: 'Can I refuse X-rays at a new dentist in Canada?', a: 'You can ask why they are needed, and you can bring recent ones. Call your old office and ask for the images by email before the appointment. The new dentist may still want one or two if the old ones are unclear or do not show a sore tooth. What you should avoid is paying for a whole new series only because the file did not arrive in time.' },
    { q: 'Why is my second cleaning of the year cheaper?', a: 'Because the first one often comes with a full exam, and the next one with a short recall exam or none. You may also need fewer scaling units when less time has passed. If your second bill is as high as the first, look at the lines. A “complete exam” charged twice in one year at the same office is worth a polite question at the desk.' },
    { q: 'Do I really need a cleaning every six months?', a: 'There is no single answer. Some people build up tartar fast or have gum trouble, and need to come more often. Others can wait longer. Ask the hygienist what they measured in your gums and what interval they suggest for you. Your insurer may pay for a visit only every so many months, so check that date as well. The right rhythm is about your mouth, not about the plan.' },
  ],
  body: (h) => `<h2>What a first visit adds up to</h2>
${h.tSoins(['checkup_new', 'checkup_regular', 'xray_small', 'hygienist'], 'The parts of a dental visit in Canada, each with its own fee.')}
<p>Adverts talk about one of these lines. The invoice has three. Add the exam, the X-ray and the cleaning before you compare two offices, or the cheaper exam may hide the costlier cleaning. The calculator above is already set to this visit.</p>
<h2>New patient exam: what the price includes</h2>
<details><summary>See ${h.num(h.M.resume('checkup_new', 'CA')!.n)} published new patient exam prices</summary>${h.tCliniques('checkup_new', 'New patient exam in Canada, by clinic. Some prices include X-rays and some do not.')}</details>
${h.table(['Clinic', 'Price', 'What its page says'], L(h, 'checkup_new').filter((l) => /X-ray/.test(l.quoi) && !/extra|not stated/.test(l.quoi)).map((l) => [l.qui, h.M.plage(l.min, l.max, 'CA'), l.quoi]), 'Canadian clinics whose exam price includes X-rays.', ['l', 'r', 'l'])}
<p>The exam alone and the exam with images are two products. Carlton Dental in Toronto shows ${px(h, 'checkup_new', 'Carlton')} with X-rays. Sparkleen Dental, in the same city, shows ${px(h, 'checkup_new', 'Sparkleen')} without them. Until you know how many images Sparkleen would take, you cannot say which is cheaper.</p>
<p>Offers for new patients can be good. Eramosa Dental Arts in Guelph shows ${px(h, 'checkup_new', 'Eramosa')} for an exam and X-rays, and one banner on its site adds the cleaning. Call to check which version is right before you go, and ask what the next visit will cost at the normal price.</p>
<h2>Teeth cleaning cost in Canada, clinic by clinic</h2>
${h.tCliniques('hygienist', 'Published prices for an adult cleaning in Canada, lowest first.')}
<p>A very low figure on a fee page is often one unit of 15 minutes. We leave those out of this table, because a cleaning takes several. Gaetz Dental in Red Deer charges ${px(h, 'hygienist', 'Gaetz')} for three units. Albany Dental in Edmonton charges ${px(h, 'hygienist', 'Albany')} for the same three. Those two can be compared, because the content is the same.</p>
<p>Park Meadows Dental in Medicine Hat sells the exam and the cleaning together, for ${px(h, 'hygienist', 'Park Meadows')}. When a price looks low, check that it covers more than one thing, and when it looks high, check the same.</p>
<h3>Count the units, not the visits</h3>
<p>Tartar is what takes the time. Someone who comes twice a year may need two units, and someone who stayed away for five years may need six, spread over two visits. Ask on the phone: “What do you charge per unit of scaling, and how many do you plan for a first visit?” A good receptionist can answer that without seeing you.</p>
<p>Polishing and fluoride are usually their own lines. You can ask if you need them. If you do not want one, say it before you sit down.</p>
<h2>If the hygienist finds gum trouble</h2>
<p>Then the visit changes. Deeper cleaning takes more units, often with freezing, and may be split by side of the mouth. We found no Canadian clinic with a clear package price for it. Ask for the number of units, the price of each, and what will happen at the follow-up visit. If you are told that you need many units on your first visit, ask to see the gum measurements. They are numbers, and another office can check them.</p>
<h2>Who pays for check-ups</h2>
<p><strong>Work insurance.</strong> This is the part of dental care that plans cover best. Look at how many scaling units a year are paid for, and how many months must pass between two exams. Go a week too early and you may pay the whole fee.</p>
<p><strong>The federal plan.</strong> If your family’s adjusted net income is under ${h.o('cdcp_income_limit')} and you have no dental insurance, look at the Canadian Dental Care Plan. The government even uses scaling in its ${h.src('cdcp_example_scaling', 'worked examples of what patients pay')}. They show the point to watch: the plan pays its own fee, and an office that charges more can send you the difference. Our ${h.a('ca-canadian-dental-care-plan-cost', 'plan page')} does the sum with round numbers.</p>
<p><strong>Students.</strong> Teaching clinics, such as the hygiene clinic at the university in Nanaimo, charge less. We leave them out of our ranges. Ask how long the appointment lasts, since students do the work.</p>
<p><strong>Tax.</strong> ${h.src('metc_eligible', 'Dental care')} counts toward the medical expense credit, so keep the receipts of both visits.</p>
<h2>Make the visit worth its price</h2>
<ol>
<li>Ask for your last X-rays and send them ahead.</li>
<li>Write down what hurts, and when. A sore tooth may need one image, not a series.</li>
<li>At the end, ask for a list of anything found, with the tooth number and how urgent it is.</li>
<li>Ask for the price of each item before you book it. A filling is usually ${h.r('filling_white')}, and the ${h.a('ca-tooth-filling-cost', 'filling page')} explains why size matters.</li>
<li>If someone suggests ${h.a('ca-teeth-whitening-cost', 'whitening')} while you are in the chair, look at your teeth after the cleaning first.</li>
</ol>
<p>In British Columbia, the dentists’ association has a ${h.src('fee_guide_bc', 'short guide for the public')} with suggested fees for exams and scaling. It is worth opening before you choose an office there.</p>`,
});
