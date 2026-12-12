import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const news = (h: Helpers) => h.M.cabinets('checkup_new', 'UK');
const find = (h: Helpers, s: Soin, qui: string) => h.M.cabinets(s, 'UK').find((c) => c.qui === qui);
const withXray = (h: Helpers) => news(h).filter((c) => c.lignes.some((l) => /includes.*X-ray/.test(l.quoi))).length;
const both = (h: Helpers) => news(h).flatMap((c) => { const r = find(h, 'checkup_regular', c.qui), y = find(h, 'hygienist', c.qui); return r && y ? [{ c, r, y }] : []; });
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'UK')!; return { r: h.M.plage(t.bas, t.haut, 'UK'), m: h.eur(t.milieu) }; };
/** Lowest and highest listed price in one area, from the CMA study. */
const area = (h: Helpers, id: 'uk-cma-range-horsham' | 'uk-cma-range-aberdeen' | 'uk-cma-range-ards') => { const [a, b] = h.P.officiel[id].value as number[]; return h.M.plage(a, b, 'UK'); };
export default definePage({
  id: 'uk-dental-check-up-cost', pays: 'UK', slug: 'dental-check-up-cost', order: 14, groupe: 'teeth',
  nav: 'Check-up and hygienist', card: 'First visit, routine check-up, X-rays and a hygienist, private or NHS.',
  postes: [{ soin: 'checkup_new', q: 1 }, { soin: 'xray_small', q: 2 }, { soin: 'hygienist', q: 1 }],
  faits: ['uk-eng-band1', 'uk-wal-new-patient', 'uk-wal-recall', 'uk-wal-free-exam', 'uk-sco-free-exam', 'uk-ni-share', 'uk-cma-range-horsham', 'uk-cma-range-aberdeen', 'uk-cma-range-ards', 'uk-cma-paid-hygiene-big4', 'uk-cma-paid-hygiene-large'],
  related: ['uk-tooth-filling-cost', 'uk-root-canal-cost', 'uk-dental-crown-cost', 'uk-home'],
  title: 'Dental Check Up Cost UK 2026: Dentist and Hygienist',
  description: 'Dental check up cost in the UK in 2026: private fees for new and existing patients, X-rays and hygienist visits, with the NHS charge in all four nations.',
  h1: 'Dental check-up cost in the UK, with X-rays and hygienist',
  intro: (h) => `A private check-up usually costs ${h.r('checkup_new')} for a new patient and ${h.r('checkup_regular')} after that. A hygienist visit adds ${h.r('hygienist')}. The NHS charge in England is ${h.o('uk-eng-band1')}.`,
  resume: (h) => `A private dental check-up in the United Kingdom usually costs ${h.r('checkup_new')} the first time and ${h.r('checkup_regular')} once you are a patient. A hygienist visit, also sold as a scale and polish, usually costs ${h.r('hygienist')}. These ranges come from ${h.M.cliniques(h.M.resume('checkup_new', 'UK')!.n)} for the first visit and ${h.num(h.M.resume('hygienist', 'UK')!.n)} for the hygienist. Small X-rays are the line that moves: they are included at ${withXray(h)} clinics and charged at ${h.r('xray_small')} each at many others. Two people paying the same check-up fee can leave with different bills. On the NHS in England ${h.o('uk-eng-band1')} covers the examination, the X-rays and a scale if the dentist says you need one. NHS examinations are free for everyone in Scotland, and in Wales for people under 25 or aged 60 and over. Ask what is included when you book, not at the desk on the way out.`,
  faqs: (h) => [
    { q: 'Why is the first visit to a private dentist more expensive?', a: `A new patient has no file. The dentist has to record every tooth, take a medical history and often take X-rays. In our list the middle price falls from ${h.m('checkup_new')} for the first visit to ${h.m('checkup_regular')} for the next ones. If you are only passing through a town, ask if a shorter visit for one problem costs less than a full new patient examination.` },
    { q: 'Is a hygienist the same as a scale and polish?', a: `On price lists, often yes: some clinics file “scale and polish” under the hygienist. What varies is the time. We saw visits of 20 minutes and others of 30 minutes at similar prices. Ask who does the cleaning, how long it lasts and whether stain removal is in the fee or is an extra. Then compare the price per minute, not the name.` },
    { q: 'Can I see a hygienist without having a check-up first?', a: `Some practices accept it and others want their dentist to examine you before. Ask when you ring, because it decides whether you pay for one visit or two. A first check-up and a hygienist visit together usually cost ${bill(h, ['checkup_new', 1], ['hygienist', 1]).r}. If you already have a dentist elsewhere, offer to send your latest X-rays.` },
    { q: 'Is the NHS check-up free?', a: `It depends on the nation. In Scotland NHS examinations are free for all patients. In Wales they are free if you are under 25, or 60 or over. In England the charge is ${h.o('uk-eng-band1')} unless you are exempt, and it includes X-rays. In Northern Ireland patients who are not exempt generally pay ${h.v('uk-ni-share')}% of the treatment cost.` },
    { q: 'Are the “new patient offers” worth taking?', a: `They can be, if you would have gone anyway. Some clinics in our list print an offer for new patients below their normal fee, sometimes with an end date. Look at the prices of the next steps before you book: the filling, the hygienist, the crown. A cheap first visit at a dear clinic is saved once and paid back on the first treatment.` },
  ],
  body: (h) => `<h2>Dental check up cost in the UK: four small lines on one bill</h2>
${h.tSoins(['checkup_new', 'checkup_regular', 'xray_small', 'hygienist'], 'Private prices for routine visits in the UK')}
<p>None of these is large. The surprise comes from adding them. A first check-up with two small X-rays and a hygienist visit usually costs ${bill(h, ['checkup_new', 1], ['xray_small', 2], ['hygienist', 1]).r}. If you rang and heard only the check-up price, you may expect to pay half of that.</p>
<p>The range is also narrow. For a first visit, the dearest quarter of clinics starts at ${h.eur(h.M.resume('checkup_new', 'UK')!.q3)} and the cheapest quarter ends at ${h.eur(h.M.resume('checkup_new', 'UK')!.q1)}. A few pounds on the check-up should not choose your dentist. What they charge for treatment will weigh far more.</p>
<h2>Are X-rays in the price or not?</h2>
<p>At ${withXray(h)} of the ${h.num(news(h).length)} clinics with a new patient price, the page says that X-rays are included, sometimes with a limit such as two pictures or “if required”. At a Belfast practice you can choose: ${h.eur(news(h).find((c) => c.qui.startsWith('Morrison'))!.prix)} with two X-rays, ${h.eur(Number(news(h).find((c) => c.qui.startsWith('Morrison'))!.lignes[0].quoi.match(/X-rays, (\d+) without/)![1]))} without. So a fee that looks high may include more.</p>
<p>When you call, ask three short questions. Does the check-up fee include X-rays? How many do you normally take for someone new? What does each extra one cost? If you had some taken recently, ask your old practice to send them. That could save you paying twice for the same picture.</p>
<h2>A full year at a private dentist</h2>
${h.table(['Your year', 'Usual bill', 'Middle'], ([['One routine check-up', [['checkup_regular', 1]]], ['One check-up and one hygienist visit', [['checkup_regular', 1], ['hygienist', 1]]], ['Two check-ups and two hygienist visits', [['checkup_regular', 2], ['hygienist', 2]]], ['First year: new patient visit, one check-up, two hygienist visits', [['checkup_new', 1], ['checkup_regular', 1], ['hygienist', 2]]]] as Array<[string, Array<[Soin, number]>]>).map(([t, s]) => [t, bill(h, ...s).r, bill(h, ...s).m]), 'Routine visits only, with no treatment', ['l', 'r', 'r'])}
<p>The hygienist is the larger half. That makes one question worth asking: how often do I need to come, and why? Your dentist can base the answer on your gums rather than on a fixed calendar. Going from two visits a year to one, if your dentist agrees, saves ${h.r('hygienist')}.</p>
<p>If the practice offers a monthly plan, multiply the monthly payment by twelve and set it against the table above. Then look for what else the plan gives you, such as a discount on treatment. If it costs more than the visits and you rarely need work done, paying as you go is cheaper.</p>
<h2>NHS check-up charges across the UK</h2>
<p><strong>England:</strong> ${h.o('uk-eng-band1')}, the Band 1 charge. It covers the examination, X-rays and scaling when it is clinically needed (${h.src('uk-eng-band1', 'NHS')}). Ask whether a polish for looks alone is part of it. If you are sent to a hygienist, ask whether that visit is on the NHS or private before you book.</p>
<p><strong>Wales:</strong> ${h.o('uk-wal-new-patient')} for a new patient assessment and ${h.o('uk-wal-recall')} for each recall visit, with free examinations for the under 25s and people aged 60 or over (${h.src('uk-wal-free-exam', 'Welsh Government')}). Treatment that follows is charged.</p>
<p><strong>Scotland:</strong> NHS examinations cost nothing, at any age (${h.src('uk-sco-free-exam', 'Scottish Government')}).</p>
<p><strong>Northern Ireland:</strong> patients generally pay ${h.v('uk-ni-share')}% of the cost, unless they are exempt.</p>
<p>Set beside a private first visit and hygienist at ${bill(h, ['checkup_new', 1], ['hygienist', 1]).m} at middle prices, the NHS is far cheaper in England, Wales and Scotland. The obstacle is finding a practice that accepts you. You can stay on a waiting list and see a private dentist once in the meantime. Ask that dentist for your notes and X-rays at the end of the visit.</p>
<h2>How much prices move within one area</h2>
<p>You do not have to travel far to find a different price. The competition authority compared listed prices in several areas (${h.src('uk-cma-range-horsham', 'CMA interim report')}). A routine examination in Horsham went from ${area(h, 'uk-cma-range-horsham')}. A new patient visit in Aberdeen went from ${area(h, 'uk-cma-range-aberdeen')}. A hygiene visit in Ards and North Down went from ${area(h, 'uk-cma-range-ards')}. In each place the dearest asked at least twice as much as the cheapest.</p>
<p>The same study looked at what patients really paid for a hygiene visit: ${h.o('uk-cma-paid-hygiene-big4')} on average at the four largest groups and ${h.o('uk-cma-paid-hygiene-large')} at other large groups in 2025. Our middle price of ${h.m('hygienist')} is in line with that. For this visit, the printed price is close to what you will pay.</p>
<h2>New patient, existing patient and hygienist at one practice</h2>
<p>Choose a dentist on all three prices, as you will pay the last two for years. These practices print them all.</p>
<details><summary>Show the ${h.num(both(h).length)} practices</summary>
${h.table(['Clinic', 'First visit', 'Next check-ups', 'Hygienist'], both(h).map(({ c, r, y }) => [`${c.qui}, ${c.ville}`, h.eur(c.prix), h.eur(r.prix), h.eur(y.prix)]), 'Routine prices at the same practice', ['l', 'r', 'r', 'r'])}
</details>
<h2>If the check-up finds something</h2>
<p>You do not have to agree to treatment in the chair. Ask for the plan on paper with a price for each tooth, go home and compare. A ${h.a('uk-tooth-filling-cost', 'white filling')} usually costs ${h.r('filling_white')}, and ${h.a('uk-dental-crown-cost', 'a crown')} ${h.r('crown')}. If the plan is long and you did not expect it, a second examination costs ${h.m('checkup_new')} at the middle price. That is little beside the bill it may correct. Take the first dentist’s X-rays with you, and say that you want an opinion on the plan, not a full new patient visit.</p>
<p>Compare the two lists tooth by tooth. Where both dentists agree, you can go ahead with more confidence and choose on price. Where only one sees a problem, ask that dentist to show it to you on the X-ray. If a nerve is in question, look up ${h.a('uk-root-canal-cost', 'root canal prices')} too, because that is the line that changes a small bill into a large one.</p>
<h3>First check-up prices, all clinics</h3>
<details><summary>Show the ${h.num(news(h).length)} clinics</summary>
${h.tCliniques('checkup_new', 'New patient check-up, as published')}
</details>`,
});
