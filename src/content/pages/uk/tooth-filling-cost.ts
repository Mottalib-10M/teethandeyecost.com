import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const list = (h: Helpers) => h.M.cabinets('filling_white', 'UK');
/** Clinics that print a lowest and a highest price: the spread shows what the size of the filling does. */
const sized = (h: Helpers) => list(h).flatMap((c) => { const a = Math.min(...c.lignes.map((l) => l.min)), m = c.lignes.map((l) => l.quoi).join(' ').match(/from \d+ to (\d+)/), b = m ? Number(m[1]) : Math.max(...c.lignes.map((l) => l.max)); return b > a ? [{ c, a, b }] : []; });
const mid = (h: Helpers, s: Soin) => h.M.resume(s, 'UK')!.milieu;
type Area = 'uk-cma-range-preston' | 'uk-cma-range-causeway' | 'uk-cma-range-caerphilly' | 'uk-cma-range-perth';
const area = (h: Helpers, id: Area) => { const [a, b] = h.P.officiel[id].value as number[]; return [h.eur(a), h.eur(b)]; };
const below = (h: Helpers, i: 0 | 1) => h.eur(Math.abs((h.P.officiel['uk-cma-regional-gap'].value as number[])[i]));
export default definePage({
  id: 'uk-tooth-filling-cost', pays: 'UK', slug: 'tooth-filling-cost', order: 15, groupe: 'teeth',
  nav: 'Fillings', card: 'One filling or several, what the size changes, and the NHS charge.',
  postes: [{ soin: 'filling_white', q: 3 }, { soin: 'checkup_regular', q: 1 }],
  faits: ['uk-eng-band2', 'uk-wal-simple-restorative', 'uk-wal-extensive-restorative', 'uk-sco-share', 'uk-sco-cap', 'uk-cma-paid-filling-ind', 'uk-cma-paid-filling-big4', 'uk-cma-from-composite-filling', 'uk-cma-range-preston', 'uk-cma-range-causeway', 'uk-cma-range-caerphilly', 'uk-cma-range-perth', 'uk-cma-regional-gap'],
  related: ['uk-dental-check-up-cost', 'uk-dental-crown-cost', 'uk-root-canal-cost'],
  title: 'Filling Cost UK 2026: White Filling Prices by Clinic',
  description: 'Filling cost in the UK in 2026: what private dentists charge for a white filling, what patients really paid, and why one NHS charge covers several teeth.',
  h1: 'Tooth filling cost in the UK: one tooth or several',
  intro: (h) => `A private white filling usually costs ${h.r('filling_white')} per tooth in the UK, with a middle price of ${h.m('filling_white')}. On the NHS in England, ${h.o('uk-eng-band2')} covers every filling in the course.`,
  resume: (h) => `A white filling at a private dentist in the United Kingdom usually costs ${h.r('filling_white')}, and the middle price is ${h.m('filling_white')}. The figures come from ${h.n('filling_white')}, so the final price can be higher than the printed one for a large cavity. What patients really paid supports this level: the competition authority measured an average of ${h.o('uk-cma-paid-filling-ind')} at independent practices and ${h.o('uk-cma-paid-filling-big4')} at the four largest groups in 2025. Private fillings are charged one by one, so three usually cost ${h.r('filling_white', 3)}. The NHS in England charges ${h.o('uk-eng-band2')} for the course, with no extra for the second or third tooth. In Wales ${h.o('uk-wal-simple-restorative')} covers fillings and extractions on up to four teeth. The more teeth on your plan, the more it is worth looking for an NHS place.`,
  faqs: (h) => [
    { q: 'How much do three fillings cost at a private dentist?', a: `Usually ${h.r('filling_white', 3)}, at three times the single price. The middle is ${h.m('filling_white', 3)}. Ask if two fillings next to each other, done in one visit, cost less than two separate visits. Ask too which of the three is urgent. Spacing them over the year does not lower the total, but it gives you time to get a second opinion on the others.` },
    { q: 'Does one NHS charge cover more than one filling?', a: `Yes in England: ${h.o('uk-eng-band2')} is for the whole course of treatment, so one filling or four cost you the same. In Wales the simple package goes up to four teeth, and the next one, at ${h.o('uk-wal-extensive-restorative')}, covers five to eight. Scotland works by share: you pay ${h.v('uk-sco-share')}% of the cost, so there each filling adds to the bill.` },
    { q: 'Why does my dentist charge by surface?', a: `A tooth has several faces, and a cavity can touch one or more of them. Some price lists start with “one surface” and go up from there. That is why a “from” price is the price of a small filling. Ask how many surfaces yours has, and look for that line on the list. If the dentist only knows once the work starts, ask for the highest price.` },
    { q: 'Is a silver filling cheaper than a white one?', a: `The middle price in our list is for white fillings only, so we cannot give you a national gap. Official figures show listed silver fillings from ${area(h, 'uk-cma-range-caerphilly')[0]} in Caerphilly and ${area(h, 'uk-cma-range-perth')[0]} in Perth and Kinross. Ask your dentist whether they still offer silver, and what each would cost on this tooth. For a back tooth the colour may not matter to you.` },
    { q: 'What do I pay if the filling falls out?', a: `Ask before you pay for the first one. A practice can decide to redo a recent filling at no charge, or treat it as new work. Find out how many months they allow and whether you must come for check-ups in between. If it happens, keep the date of the original visit to hand: it is what the conversation will turn on.` },
  ],
  body: (h) => `<h2>The bill grows with each tooth</h2>
${h.tQuantites('filling_white', [1, 2, 3, 4, 6], 'Usual private bill for white fillings')}
<p>One filling is a small expense. A check-up that finds four is another matter. At that point, stop and ask for the list in writing with the tooth, the size and the reason for each. Some dentists fill early marks and others prefer to watch them. Ask of each one: is this a hole now, or something you are keeping an eye on?</p>
<p>If you have not seen this dentist before, a first check-up elsewhere usually costs ${h.r('checkup_new')}. That is less than one filling at most clinics. It is worth it when the list is long, when nothing hurts, or when your last dentist saw no problem a few months ago.</p>
<h2>Size is what the “from” price hides</h2>
<p>Most price lists give only the starting figure. A few show both ends, and they tell you how far the price can climb in the same chair.</p>
${h.table(['Clinic', 'Smallest', 'Largest', 'Times'], sized(h).map(({ c, a, b }) => [`${c.qui}, ${c.ville}`, h.eur(a), h.eur(b), h.num(b / a, 1)]), 'Clinics that print a low and a high price for a white filling', ['l', 'r', 'r', 'r'])}
<p>At some of these the large filling costs about twice the small one. So when a receptionist says “from”, ask where it ends. The competition authority found that ${h.v('uk-cma-from-composite-filling')}% of listed white filling prices gave only the minimum (${h.src('uk-cma-from-composite-filling', 'CMA interim report')}).</p>
<p>Front and back teeth can differ too, though less than you might think. A Glasgow group prints two starting prices only a couple of pounds apart.</p>
<h2>Listed price and price paid</h2>
<p>For fillings there is a rare check on the adverts: what patients really handed over. The authority collected payments for 2025.</p>
${h.table(['White filling', 'Amount'], [
    ['Average paid, independent practices', h.o('uk-cma-paid-filling-ind')],
    ['Average paid, four largest groups', h.o('uk-cma-paid-filling-big4')],
    ['Middle price in our list', h.m('filling_white')],
  ], 'What people paid in 2025, beside the prices we read since', ['l', 'r'])}
<p>The three are close. The authority treats the figure for independents as indicative, so do not lean on it to the last pound. Still, if you are quoted ${h.eur(2 * mid(h, 'filling_white'))} for one ordinary filling, you are at double the middle price and should ask what makes it special.</p>
<h2>Where you live changes the price</h2>
${h.table(['Area', 'Filling', 'Lowest listed', 'Highest listed'], [
    ['Preston, England', 'White', ...area(h, 'uk-cma-range-preston')],
    ['Causeway Coast and Glens, Northern Ireland', 'White', ...area(h, 'uk-cma-range-causeway')],
    ['Caerphilly, Wales', 'Silver', ...area(h, 'uk-cma-range-caerphilly')],
    ['Perth and Kinross, Scotland', 'Silver', ...area(h, 'uk-cma-range-perth')],
  ], 'Lowest and highest starting price within one area, from the CMA study', ['l', 'l', 'r', 'r'])}
<p>Within one area the dearest practice asks more than twice the cheapest. Between regions, the study put the middle listed price in Scotland ${below(h, 0)} under that of the South West, the dearest English region, and Northern Ireland ${below(h, 1)} under it (${h.src('uk-cma-regional-gap', 'CMA report, regional prices')}). It warns against reading too much into that. The practical lesson is local: three phone calls in your own town can change the bill more than a train ticket.</p>
<h2>Private or NHS for fillings?</h2>
<p>For a single small filling in England, compare the NHS charge of ${h.o('uk-eng-band2')} (${h.src('uk-eng-band2', 'NHS dental charges')}) with the lowest private price we read, ${h.eur(Math.min(...list(h).flatMap((c) => c.lignes.map((l) => l.min))))}. On that tooth alone the private filling can cost less. But the NHS figure includes the examination and X-rays, when a private check-up usually adds ${h.r('checkup_regular')}. From two fillings on, the public charge wins clearly.</p>
<p>In Wales the packages follow the number of teeth: ${h.o('uk-wal-simple-restorative')} up to four, ${h.o('uk-wal-extensive-restorative')} from five to eight (${h.src('uk-wal-simple-restorative', 'Welsh Government')}). In Scotland you pay ${h.v('uk-sco-share')}% of the cost, up to ${h.o('uk-sco-cap')} for the course. Ask an NHS dentist which material the charge covers on a back tooth. If you want white and it is offered privately, get that price before you say yes.</p>
<h2>When a filling is no longer the cheap answer</h2>
<p>A very large filling can approach the price of other work. The dearest filling we read is ${h.eur(h.M.resume('filling_white', 'UK')!.haut)}, while the cheapest quarter of crowns starts under ${h.eur(h.M.resume('crown', 'UK')!.q1)}. If your quote for a filling is above ${h.eur(h.M.resume('filling_white', 'UK')!.q3)}, ask the dentist whether the tooth would be better served by ${h.a('uk-dental-crown-cost', 'a crown')}, and how long each would last.</p>
<p>The reverse also happens. You may be told you need a crown when a filling would do for some years. Ask for the reason, and for the price of both. And if the tooth aches by itself, the trouble may be deeper than the cavity. Ask whether ${h.a('uk-root-canal-cost', 'a root canal')} is likely before paying for a filling that would have to be reopened.</p>
<h2>Small things to settle before the drill</h2>
<ul>
<li>Is the check-up that found the cavity charged as well? Our page on ${h.a('uk-dental-check-up-cost', 'check-up prices')} shows what is usual.</li>
<li>Is the injection included? Ask even if it seems obvious, and get a yes.</li>
<li>If the old filling has to come out first, does that change the price?</li>
<li>If the cavity proves larger than expected, will you be told the new price before the dentist goes on?</li>
</ul>
<p>The last one matters most. With your mouth open you cannot bargain, so agree on a ceiling while you can still speak. A sentence is enough: “Please stop and tell me if it goes above this amount.” Have it noted in your file.</p>
<p>Keep the receipt, with the tooth and the material on it. If the same tooth needs work again, you can show what was done and when, and the next dentist does not have to guess.</p>
<h3>White filling prices at every clinic we read</h3>
<details><summary>Show the ${h.num(list(h).length)} clinics</summary>
${h.tCliniques('filling_white', 'One white filling, by clinic')}
</details>`,
});
