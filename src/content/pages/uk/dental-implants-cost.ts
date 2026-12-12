import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const lines = (h: Helpers) => h.M.cabinets('implant_single', 'UK');
const note = (h: Helpers, qui: string, re: RegExp) => h.eur(Number(lines(h).find((c) => c.qui.startsWith(qui))!.lignes[0].quoi.match(re)![1]));
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'UK')!; return h.M.plage(t.bas, t.haut, 'UK'); };
const mid = (h: Helpers, s: Soin, q = 1) => h.M.resume(s, 'UK')!.milieu * q;
const unclear = (h: Helpers) => lines(h).filter((c) => c.lignes.some((l) => /does not say whether crown/.test(l.quoi))).length;
/** Clinics that price the implant and its crown on two lines: both amounts are read from the survey note. */
const split = (h: Helpers) => lines(h).flatMap((c) => { const m = c.lignes[0].quoi.match(/our sum of two.*?(\d+) \+ \D*(\d+)/); return m ? [{ c, a: Number(m[1]), b: Number(m[2]) }] : []; });
export default definePage({
  id: 'uk-dental-implants-cost', pays: 'UK', slug: 'dental-implants-cost', order: 1, groupe: 'teeth',
  nav: 'Dental implants', card: 'One implant with its crown, what the advert leaves out, and the bill for several teeth.',
  postes: [{ soin: 'checkup_new', q: 1 }, { soin: 'extraction_simple', q: 1 }, { soin: 'implant_single', q: 1 }],
  faits: ['uk-gdc-2.3.6', 'uk-eng-band3'],
  related: ['uk-all-on-4-cost', 'uk-dental-bridge-cost', 'uk-dentures-cost', 'uk-tooth-extraction-cost'],
  title: 'Dental Implants Cost UK 2026: Clinic Prices Compared',
  description: 'Dental implants cost in the UK in 2026: see what named clinics charge for one tooth with its crown, which extras they add, and the total for several teeth.',
  h1: 'How much dental implants cost in the UK, crown included',
  intro: (h) => `One dental implant with its crown usually costs ${h.r('implant_single')} in the UK. The middle price is ${h.m('implant_single')}. Scans, a bone graft and taking out the old tooth are often extra.`,
  resume: (h) => `A single dental implant with its crown usually costs ${h.r('implant_single')} at a private clinic in the United Kingdom, with a middle price of ${h.m('implant_single')}. That comes from ${h.n('implant_single')}, read on ${h.date(h.P.retrieved_at)}. The full spread is ${h.bh('implant_single')}. The word “implant” is the trap: some clinics price the part that goes in the jaw alone and put the crown on another line, and ${unclear(h)} of the pages we read do not say whether the crown is in the price. Planning scans and bone grafts are often charged on top. If a tooth has to come out first, the usual bill for a first visit, a simple extraction and one implant is ${bill(h, ['checkup_new', 1], ['extraction_simple', 1], ['implant_single', 1])}. A three-unit bridge over the same gap usually costs ${h.r('bridge_unit', 3)}, so ask your dentist to price both.`,
  faqs: (h) => [
    { q: 'Does the price of a dental implant include the crown?', a: `Not always. All the prices in our table are meant to cover the implant and its crown, but ${unclear(h)} clinic pages do not state it, and ${split(h).length} list two separate amounts that we added together. Ask for one sentence in writing: “This total includes the implant, the part that joins it to the crown, and the final crown.” If any of the three is missing, the quote is not finished.` },
    { q: 'How much do two or three dental implants cost?', a: `Two usually cost ${h.r('implant_single', 2)} and three ${h.r('implant_single', 3)}, if you pay the single price each time. You may not need one implant per missing tooth: ask whether a bridge carried by two implants could fill a longer gap, and have that plan priced next to the first. The scan and the planning visit should appear once on the bill, not once per tooth.` },
    { q: 'What is the cheapest price for an implant in the UK?', a: `The lowest price we read is ${h.eur(lines(h)[0].prix)}, crown included, and it is a “from” price with the scan and planning charged separately. The next lowest figure is ${h.eur(Math.min(...lines(h).slice(1).flatMap((c) => c.lignes.map((l) => l.min))))}. So a quote well under the usual range is possible but rare in our list. Check that it covers the crown and all the visits before you compare it with a dearer one.` },
    { q: 'Is a bone graft always added to the implant price?', a: `No, only when the dentist finds that your jaw needs it, usually after a scan. One Glasgow clinic prints ${note(h, 'Skye', /graft ([\d.]+)/)} for it, and others say only that it is extra. Ask two things before the scan: what would a graft cost here, and would I still owe anything if I stop after hearing the result?` },
    { q: 'Can I get a dental implant on the NHS?', a: `None of the public charges we recorded for England, Wales, Scotland or Northern Ireland names an implant. The top charge in England covers crowns, dentures and bridges, and costs ${h.o('uk-eng-band3')} for the whole course. If money is the obstacle, ask an NHS practice which of those could fill your gap, and ask them directly about implants in your case.` },
  ],
  body: (h) => `<h2>What the price of one implant is made of</h2>
<p>You are buying two things: a fixture placed in the jaw, and a tooth fixed on top of it. Most clinics show a single total. Others show two lines, and a reader who stops at the first line thinks the treatment costs half of what it does. These are the clinics where we had to add the two.</p>
${h.table(['Clinic', 'Implant', 'Crown on top', 'Both'], split(h).map(({ c, a, b }) => [`${c.qui}, ${c.ville}`, h.eur(a), h.eur(b), h.eur(a + b)]), 'Clinics that print the implant and its crown separately. Some of these are “from” prices.', ['l', 'r', 'r', 'r'])}
<p>Look at the crown column. The tooth on top can cost as much as the surgery, or more. It also differs from an ordinary crown on a natural tooth, which usually costs ${h.r('crown')}. If your quote shows a low implant price and no crown, add the second line before you feel relieved.</p>
<h2>The extras that arrive after the first visit</h2>
<p>An implant quote often grows between the advert and the written plan. The clinics themselves name three reasons: the planning scan, the bone graft and the consultation. Here is what some of them print.</p>
${h.table(['Extra', 'Clinic', 'Printed price'], [
    ['3D scan (CBCT) with planning', 'City Dental Care, Edinburgh', note(h, 'City Dental', /planning (\d+)/)],
    ['3D scan (CBCT)', 'Crystal Dental Care, Glasgow', note(h, 'Crystal', /CBCT (\d+)/)],
    ['3D scan (CBCT)', 'Edinburgh Dental, Edinburgh', note(h, 'Edinburgh Dental', /CBCT (\d+)/)],
    ['3D scan for planning', 'Walmsley Dental, Manchester', note(h, 'Walmsley', /listed at (\d+)/)],
    ['Bone graft', 'Skye Dental Group, Glasgow', note(h, 'Skye', /graft ([\d.]+)/)],
    ['Implant consultation', 'The Dental Centre Belfast', note(h, 'The Dental Centre', /consultation (\d+)/)],
    ['Consultation', 'BST Dental Care, Birmingham', note(h, 'BST', /consultation (\d+)/)],
    ['Consultation', 'Harborne Dental Practice, Birmingham', note(h, 'Harborne', /consultation (\d+)/)],
  ], 'Extras printed next to an implant price. They are not in the totals on this page.', ['l', 'l', 'r'])}
<p>A scan is a small line beside the implant, but that graft price would add ${h.num(100 * Number(lines(h).find((c) => c.qui.startsWith('Skye'))!.lignes[0].quoi.match(/graft ([\d.]+)/)![1]) / mid(h, 'implant_single'))}% to the middle price. Two more items belong on your list of questions because they are easy to forget: a temporary tooth while you wait, and the check-ups in the first year.</p>
<p>The old tooth is another line. If it is still there, add a simple extraction at ${h.r('extraction_simple')}, or a surgical one at ${h.r('extraction_surgical')}. Our page on ${h.a('uk-tooth-extraction-cost', 'what it costs to have a tooth out')} explains which one you are likely to be quoted.</p>
<h2>The bill for two, four or six teeth</h2>
${h.tQuantites('implant_single', [1, 2, 3, 4, 6], 'Usual bill when every missing tooth gets its own implant and crown')}
<p>This table is a ceiling more than a forecast. It assumes one implant per tooth. With several teeth missing side by side, a dentist may propose fewer implants than teeth. When a whole jaw is concerned, clinics sell a fixed set of teeth on four implants, with a middle price of ${h.m('implant_all_on_4')} per jaw. That is about the price of ${h.num(mid(h, 'implant_all_on_4') / mid(h, 'implant_single'), 1)} single implants. If your plan has five or more in the same jaw, read ${h.a('uk-all-on-4-cost', 'the All-on-4 prices')} and ask for that option to be costed too.</p>
<h2>Implant, bridge or partial denture for one gap</h2>
${h.table(['To replace one missing tooth', 'Usual price', 'Middle price'], [
    ['Implant with its crown', h.r('implant_single'), h.m('implant_single')],
    ['Bridge of three units', h.r('bridge_unit', 3), h.m('bridge_unit', 3)],
    ['Partial denture', h.r('denture_partial'), h.m('denture_partial')],
  ], 'Three ways to fill the same gap, private prices', ['l', 'r', 'r'])}
<p>At middle prices the bridge costs ${h.eur(mid(h, 'implant_single') - mid(h, 'bridge_unit', 3))} less than the implant, and the denture ${h.eur(mid(h, 'implant_single') - mid(h, 'denture_partial'))} less. Price is not the only point. A conventional bridge is held by the teeth on each side of the gap, so ask what would be done to them. If those two already need crowns, the bridge does two jobs with one bill. If they are sound, ask your dentist whether leaving them alone is worth the difference. The ${h.a('uk-dental-bridge-cost', 'bridge page')} shows how the units are counted, and ${h.a('uk-dentures-cost', 'the denture page')} covers the removable option.</p>
<h2>Why two clinics quote so differently</h2>
<p>From the lowest clinic to the highest, the price is multiplied by ${h.num(h.M.resume('implant_single', 'UK')!.haut / h.M.resume('implant_single', 'UK')!.bas, 1)}. Yet half of the clinics sit within a few hundred pounds of each other. The outliers have visible reasons. The lowest price leaves the scan out. At the top, one entry is a specialist clinic and another prints a wide range for a single tooth, so the case decides. One London practice shows two totals, depending on the type of implant.</p>
<p>Town matters less than you might think. Edinburgh has both the lowest and the highest price in our list, and London has prices on both sides of the middle. Looking for a cheaper city is therefore a weak plan: look for a second clinic near you first, since the visits add up and you may need to go back if something comes loose.</p>
<p>That gives you three useful questions for a quote above ${h.eur(h.M.resume('implant_single', 'UK')!.q3)}. Who does the surgery, a general dentist or a specialist? Which type of implant is it, and could another dentist look after it if you moved? What is included here that a cheaper clinic bills later? A clear answer may justify the gap. No answer is a reason to get a second plan.</p>
<h2>Before you pay a deposit</h2>
<p>Dentists in the UK must give you a written plan with a realistic idea of the cost before treatment starts (${h.src('uk-gdc-2.3.6', 'General Dental Council standards')}). For an implant, ask that the plan be split by stage: scan, extraction, surgery, crown. You then know what you would owe if you stopped after the scan. Ask also who pays if the implant fails in the first year, and whether the crown is covered as well as the fixture. Then type the total into the calculator at the top, with the extraction and the first visit, and see on which side of the usual range it falls.</p>
<h2>Every implant price we read</h2>
<details><summary>Show the ${h.num(lines(h).length)} clinics, cheapest first</summary>
${h.tCliniques('implant_single', 'One implant with its crown, as each clinic publishes it')}
</details>`,
});
