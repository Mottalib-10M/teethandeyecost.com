import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** One clinic's published price, « from » kept. */
const de = (h: Helpers, s: Soin, qui: string, i = 0) => { const l = L(h, s, qui)[i]; return h.M.affiche(l.min, l.max, l.des, 'AU'); };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = L(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1].replace(/,/g, ''))); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;
/** « Range 225-1518 » in the note of an official fact. */
const ecart = (h: Helpers, id: 'extras_rebate_615' | 'extras_rebate_417' | 'extras_rebate_881' | 'extras_rebate_114' | 'extras_rebate_012' | 'ada2022_615' | 'ada2022_311' | 'ada2022_711' | 'ada2022_531') => { const m = h.P.officiel[id].note.match(/Range (\d+)-(\d+)/)!; return h.M.plage(Number(m[1]), Number(m[2]), 'AU'); };
/** Payer schedule for Defence Force members, by state, cents included. */
const adf = (h: Helpers, id: 'adf_011' | 'adf_311' | 'adf_322' | 'adf_324' | 'adf_613' | 'adf_711', etat: string) => `${h.P.pays.AU.signe}${(h.P.officiel[id].value as Record<string, number>)[etat].toLocaleString('en-GB', { minimumFractionDigits: 2 })}`;

/** One jaw, both jaws, and the saving, at a clinic that prints a price for two. */
const deux = (h: Helpers, qui: string, re: RegExp) => { const l = L(h, 'denture_full_arch', qui)[0], x = Number(l.quoi.match(re)![1].replace(',', '')), d = l.des ? 'from ' : ''; return [d + h.eur(l.min), d + h.eur(x), x === l.min * 2 ? 'Nothing' : h.eur(l.min * 2 - x)]; };

export default definePage({
  id: 'au-dentures-cost', pays: 'AU', slug: 'dentures-cost', order: 10, groupe: 'teeth', nav: 'Dentures', card: 'Full sets and partial dentures in acrylic, flexible or chrome, at denture clinics and dentists.',
  postes: [{ soin: 'denture_full_arch', q: 2 }],
  faits: ['ada2022_711', 'adf_711', 'extras_waiting'],
  related: ['au-all-on-4-cost', 'au-tooth-extraction-cost', 'au-dental-implants-cost'],
  title: 'Dentures Cost Australia 2026: Full and Partial Prices',
  description: 'Dentures cost in Australia in 2026: full dentures for one jaw or both, partial ones in acrylic or chrome, at denture clinics and dentists that publish a price.',
  h1: 'Dentures cost in Australia: full, partial, one jaw or both',
  intro: (h) => `Full dentures in Australia usually cost ${h.r('denture_full_arch')} for one jaw, or ${h.r('denture_full_arch', 2)} for both. A partial denture usually costs ${h.r('denture_partial')}.`,
  resume: (h) => `A full denture for one jaw usually costs ${h.r('denture_full_arch')} in Australia, in Australian dollars, and the middle price is ${h.m('denture_full_arch')}. For upper and lower together, doubling gives ${h.r('denture_full_arch', 2)}, though some clinics take a little off when you order both. A partial denture, for a few missing teeth, usually costs ${h.r('denture_partial')}, and the material explains much of the gap: acrylic is often the cheapest, a chrome frame the dearest. For full dentures we read ${h.n('denture_full_arch')}; for partial ones, ${h.n('denture_partial')}. Some are denture clinics, others are dentists. The lowest full price is ${h.eur(R(h, 'denture_full_arch').bas)} and the highest, from a specialist in Melbourne, is ${h.eur(R(h, 'denture_full_arch').haut)}. Extractions, relines and later repairs are extra. Ask for them now, since your gums change shape after teeth are removed, and a denture that fitted in March may be loose by Christmas.`,
  faqs: (h) => [
    { q: 'Can I go straight to a denture clinic in Australia without seeing a dentist?', a: 'Several denture clinics in our list sell directly to the public and print their prices, so you can ask them for a quote yourself. If you still have teeth, see a dentist as well. Someone has to check the teeth that stay, and do any extraction. Ask the denture clinic if it works with a dentist nearby, and get the two prices together, so that you know the cost of the whole plan.' },
    { q: 'How much are dentures for the top jaw only?', a: `The clinics we read print one price per jaw, upper or lower, usually ${h.r('denture_full_arch')}. An upper denture tends to hold better, because it rests on the palate. Before you order just one, ask how it will bite against your lower teeth. If they are worn or uneven, some work there may be needed for the new denture to sit well, and that should be on the same quote.` },
    { q: 'What is a chrome denture and is it worth more?', a: `It is a partial denture on a thin metal frame, so it can be slimmer than an acrylic one. At Fix Dental in Brisbane, acrylic costs ${dit(h, 'denture_partial', 'Fix', /\$([\d,]+) acrylic/)} and chrome ${dit(h, 'denture_partial', 'Fix', /\$([\d,]+) chrome/)}. Ask two things before you pay the difference: how many years each should last in your mouth, and if a tooth can be added to the frame should you lose another one.` },
    { q: 'Do health funds in Australia pay for dentures?', a: `Extras policies often put dentures with the major dental items, where the wait is generally ${h.src('extras_waiting', '12 months or more')}. Many also limit how often they will pay for a new set. Ask your fund for the refund on item 711 or 712 for a full denture, and on the number shown for a partial one. If you are due for extractions too, ask if both come out of the same yearly limit.` },
    { q: 'How soon after extractions can I get my denture?', a: 'It can be fitted the same day, and that is called an immediate denture. It saves you from going without teeth. The gums then shrink over the next months, so it will need a reline, or even a replacement. Ask for the price of both steps. If you would rather wait for the gums to heal, ask how long, and whether you can manage with what is left until then.' },
  ],
  body: (h) => `<h2>Full dentures cost in Australia, per jaw</h2>
${h.tCliniques('denture_full_arch', 'One full denture, for the upper or lower jaw.')}
<p>Oak Park in Melbourne gives a range for its standard denture and has a premium one at ${dit(h, 'denture_full_arch', 'Oak Park', /premium \$([\d,]+)/)} and up. That is useful to know: “from” prices in this field are nearly always for the standard teeth. Ask to hold both in your hand. If you cannot see or feel the difference, your friends will not either.</p>
<p>Smile Solutions is far above the rest, and its page says why: a prosthodontist does the work. That is a specialist in replacing teeth. It may be worth it if your jaw has shrunk a lot or if two earlier dentures failed. For a first set, get a quote from a denture clinic too.</p>
<h2>Both jaws: is there a discount?</h2>
${h.table(['Clinic', 'One jaw', 'Both jaws', 'Saved on two'], [
    ['Kenmore Denture Clinic, Brisbane', ...deux(h, 'Kenmore', /both \$([\d,]+)/)],
    ['Fix Dental, Brisbane', ...deux(h, 'Fix', /both arches \$([\d,]+)/)],
    ['The Denture Hub, Illawarra', ...deux(h, 'The Denture Hub', /Both arches from \$([\d,]+)/)],
    ['Smile Solutions, Melbourne', ...deux(h, 'Smile Solutions', /both arches \$([\d,]+)/)],
  ], 'Full sets at clinics that print a price for two jaws.', ['l', 'r', 'r', 'r'])}
<p>The saving is small, and at The Denture Hub there is none. So do not order two in the hope of a bargain. If only your upper teeth are gone, price the upper alone and ask what can be done for the lower ones.</p>
<h2>Partial dentures: the material sets the price</h2>
${h.table(['Clinic', 'Acrylic', 'Chrome or metal', 'Flexible'], [
    ['Oak Park, Melbourne', `from ${dit(h, 'denture_partial', 'Oak Park', /Acrylic \$([\d,]+)/)}`, `from ${dit(h, 'denture_partial', 'Oak Park', /chrome \$([\d,]+)/)}`, `from ${dit(h, 'denture_partial', 'Oak Park', /flexible \$([\d,]+)/)}`],
    ['Kenmore, Brisbane', de(h, 'denture_partial', 'Kenmore'), `from ${dit(h, 'denture_partial', 'Kenmore', /chrome from \$([\d,]+)/)}`, 'Not shown'],
    ['The Denture Hub, Illawarra', `from ${dit(h, 'denture_partial', 'The Denture Hub', /acrylic from \$([\d,]+)/)}`, `from ${dit(h, 'denture_partial', 'The Denture Hub', /chrome from \$([\d,]+)/)}`, de(h, 'denture_partial', 'The Denture Hub')],
    ['Fix Dental, Brisbane', dit(h, 'denture_partial', 'Fix', /\$([\d,]+) acrylic/), dit(h, 'denture_partial', 'Fix', /\$([\d,]+) chrome/), 'Not shown'],
    ['Smile More, Gold Coast', 'Not shown', de(h, 'denture_partial', 'Smile More'), 'Not shown'],
    ['Seddon Dental, Melbourne', 'Not shown', `about ${de(h, 'denture_partial', 'Seddon')}`, 'Not shown'],
  ], 'Partial dentures by material.', ['l', 'r', 'r', 'r'])}
<p>Acrylic is light on the wallet and easy to repair. It can feel bulky. Chrome is thinner and stiffer, and costs more at every clinic that prints both. Flexible dentures bend, have no metal hooks, and are cheaper than acrylic at one clinic and dearer at another. The number of teeth counts as well, which is why Oak Park starts so low: that is likely a small one.</p>
<p>If you expect to lose more teeth soon, tell the clinic. A denture that can be added to is a better buy than a perfect one that has to be thrown out in a year.</p>
<h2>Full set against the older surveys</h2>
<p>In the 2022 fee survey quoted by CHOICE, a full upper denture cost ${h.o('ada2022_711')} on average, with a spread of ${ecart(h, 'ada2022_711')} (${h.src('ada2022_711', 'CHOICE')}). Our middle price today is ${h.m('denture_full_arch')}. And the most that Bupa pays for the same item for Defence Force members is ${adf(h, 'adf_711', 'VIC')} in Victoria and ${adf(h, 'adf_711', 'QLD')} in Queensland (${h.src('adf_711', 'schedule to mid-2027')}). Three sources, taken in different ways, land close together. A quote of twice that needs an explanation.</p>
<h2>The costs after the first smile</h2>
<p><strong>Relines.</strong> The inside of the denture is refilled to match your gums. You may need one in the first year, and again later. We found too few prices to print a range, so ask for the fee on the day you order.</p>
<p><strong>Adjustments.</strong> Sore spots are common in the first weeks. Find out how many visits are free. Two or three should be enough for most people.</p>
<p><strong>Repairs.</strong> A dropped denture can crack in a sink. Ask what a repair costs, how long it takes, and if there is a same-day service. Your old set, if you have one, is your best insurance. Keep it.</p>
<p><strong>Replacement.</strong> Nothing lasts forever in a mouth that keeps changing. Ask the clinic how many years it expects from the one you are buying, then divide the price by that number. A dearer set that lasts longer may be the cheaper one per year.</p>
<h2>If teeth must come out first</h2>
<p>Each extraction usually costs ${h.r('extraction_simple')}. Five of them cost ${h.r('extraction_simple', 5)}, which can be as much as the denture itself. Ask for a group price, and read our page on ${h.a('au-tooth-extraction-cost', 'extractions')}. Also ask if a good tooth or two could stay. They can hold a partial denture in place, and nothing grips like your own root.</p>
<h2>Dentures or implants?</h2>
${h.table(['For one jaw without teeth', 'Usual price'], [
    ['Full denture', h.r('denture_full_arch')],
    [h.a('au-all-on-4-cost', 'Fixed teeth on four implants'), h.r('implant_all_on_4')],
  ], 'What the fixed solution costs next to the removable one.', ['l', 'r'])}
<p>At the middle price, the fixed jaw costs ${h.num(R(h, 'implant_all_on_4').milieu / R(h, 'denture_full_arch').milieu)} times the denture. Between the two there is a third path: a denture that clips onto a couple of implants, so that it stops moving. We have no Australian price for it, but ask your clinic, above all for the lower jaw. For one or two gaps, compare the partial denture with a ${h.a('au-dental-implants-cost', 'single implant')}.</p>
<p>Many people who start with a denture stay with it and are content. If you are unsure, it is the choice that leaves the others open, and it costs the least to regret.</p>
<h2>Reading your quote</h2>
<p>Is the price for one jaw or both? Which material? How many fittings before the final one, and how many adjustments after? Write the answers next to the amount. Then use the calculator: two jaws are already in it, so take one out if you need to. Below ${h.eur(R(h, 'denture_full_arch').q1)} a jaw, ask to see the teeth it buys. Above ${h.eur(R(h, 'denture_full_arch').q3)}, ask who is making them.</p>`,
});
