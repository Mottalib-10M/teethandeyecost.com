import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const S: Soin = 'laser_lasik';
const lignes = (h: Helpers, s: Soin, qui = '') => h.M.LIGNES.filter((l) => l.pays === 'UK' && l.soin === s && l.qui.startsWith(qui));
/** Number written in the notes of a clinic's price page; fails the build when the note changes. */
const note = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = lignes(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return Number(m[1]); };
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => h.eur(note(h, s, qui, re));
/** One clinic's price on one line, « from » kept. */
const de = (h: Helpers, s: Soin, qui: string, i = 0) => { const l = lignes(h, s, qui)[i]; return `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'UK')}`; };
/** Link to the clinic page that carries the figure. */
const lien = (h: Helpers, s: Soin, qui: string, texte: string) => `<a href="${(h.P.sources as Record<string, { url: string }>)[lignes(h, s, qui)[0].src].url}" target="_blank" rel="nofollow noopener noreferrer">${texte}</a>`;

export default definePage({
  id: 'uk-laser-eye-surgery-cost', pays: 'UK', slug: 'laser-eye-surgery-cost', order: 4, groupe: 'eyes',
  postes: [{ soin: 'laser_lasik', q: 2 }],
  faits: ['uk_rcophth_price_ads', 'uk_rcophth_cooling_off', 'uk_rcophth_no_pressure', 'uk_ni_laser_not_hs'],
  related: ['uk-lens-replacement-cost', 'uk-eye-test-cost', 'uk-glasses-cost'],
  nav: 'Laser eye surgery', card: 'LASIK, LASEK and SMILE for one eye and for two, with the aftercare each clinic includes.',
  title: 'Laser Eye Surgery Cost UK 2026: LASIK, LASEK and SMILE',
  description: 'Laser eye surgery cost in the UK in 2026 for one eye and for two: LASIK, LASEK and SMILE at named clinics, with consultations, aftercare and second treatments.',
  h1: 'Laser eye surgery cost in the UK, for one eye and for two',
  intro: (h) => `Laser eye surgery for both eyes usually costs ${h.r(S, 2)} in the UK with LASIK. The adverts show one eye, at ${h.r(S)} as a rule, and sometimes far less.`,
  resume: (h) => `LASIK laser eye surgery in the United Kingdom usually costs ${h.r(S)} per eye, so ${h.r(S, 2)} for two. SMILE usually costs ${h.r('laser_smile')} per eye, and surface laser, known as LASEK or PRK, ${h.r('laser_surface')}. The LASIK figure rests on ${h.n(S)}. You will also see laser advertised for a few hundred pounds. Optical Express shows LASEK from ${h.eur(lignes(h, 'laser_surface', 'Optical Express')[0].min)} an eye, and its own page says that only ${note(h, 'laser_surface', 'Optical Express', /only ([\d.]+)%/)}% of the eyes it assessed over four months of 2024 qualified for it. So the number on the poster is true, but probably not for you. What you can do is ask three things of every clinic: the price for both of your eyes with your prescription, how many months of aftercare that includes, and who pays if an eye needs a second treatment.`,
  faqs: (h) => [
    { q: 'Can I get laser eye surgery on the NHS?', a: `In Northern Ireland the official advice is that laser surgery for short sight, long sight or astigmatism is generally not available through the Health Service (${h.src('uk_ni_laser_not_hs', 'nidirect')}). We have no such official line for the other nations, so ask your optometrist. Note that some NHS hospitals sell it: Leeds Teaching Hospitals runs a service that patients pay for, at ${de(h, S, 'Leeds')} an eye.` },
    { q: 'Is SMILE dearer than LASIK?', a: `At the middle price, yes: ${h.m('laser_smile')} against ${h.m(S)} an eye. It is not so everywhere. Leeds Teaching Hospitals has one price for LASIK, LASEK and SMILE, and London Vision Clinic one price band for all three. At Optegra the gap is wide, with SMILE at ${de(h, 'laser_smile', 'Optegra')} and LASIK at ${de(h, S, 'Optegra')}. Ask why the surgeon suggests one over the other for your eyes.` },
    { q: 'Will I lose my deposit if I change my mind?', a: `The professional standard for this surgery says a deposit should be fully refundable within a reasonable time (${h.src('uk_rcophth_no_pressure', 'Royal College of Ophthalmologists')}). It is a standard and not a law, so read the contract. Deposits on the pages we read go from ${dit(h, S, 'Optimax', /deposit (\d+)/)} an eye at Optimax to ${dit(h, S, 'Centre for Sight', /deposit from (\d+)/)} or more at Centre for Sight, where it includes the consultation.` },
    { q: 'How long should I wait between the consultation and surgery?', a: `The same professional standard recommends at least ${h.v('uk_rcophth_cooling_off')} days between the recommendation and the operation, and never surgery on the same day (${h.src('uk_rcophth_cooling_off', 'section 5.11')}). Use that week. Read the consent form at home, ask for the price of a second treatment, and get another clinic’s opinion if anything was rushed. A clinic that offers you tomorrow morning is not doing you a favour.` },
    { q: 'What does a second laser treatment cost?', a: `Clinics call it an enhancement. Leeds Teaching Hospitals lists it at ${dit(h, S, 'Leeds', /enhancement (\d+)/)} per eye. Precision Vision London includes it in the price if it is needed in the first year. Many pages say nothing. Since nobody can promise you that one treatment will be enough, get the price and the time limit in writing before you pay a deposit.` },
  ],
  body: (h) => `<h2>The cost of laser eye surgery, by method</h2>
${h.tSoins([S, 'laser_surface', 'laser_smile', 'icl', 'lens_replacement'], 'Price per eye, laser and lens surgery')}
<p>Clinics sell surface laser under several names: LASEK, PRK or TransPRK. SMILE is a brand, and Vision Scotland uses a close relative called SmartSight. Which one suits you is for the surgeon to say after measuring your eyes, so do not pick a method for its price alone. If a clinic says laser does not suit you, the two last lines are the likely alternatives, and ${h.a('uk-lens-replacement-cost', 'our page on lens surgery')} covers them.</p>
${h.table(['Method', 'One eye, usual', 'Two eyes, usual', 'Two eyes, middle'], (['laser_lasik', 'laser_surface', 'laser_smile'] as Soin[]).map((s) => [(h.P.soins as Record<Soin, { label: string }>)[s].label, h.r(s), h.r(s, 2), h.m(s, 2)]), 'From one eye to two', ['l', 'r', 'r', 'r'])}
<h2>Why you may not get the advertised price</h2>
<p>Two names on our list show surface laser for a few hundred pounds an eye. ${lien(h, 'laser_surface', 'Optical Express', 'Optical Express')} starts at ${h.eur(lignes(h, 'laser_surface', 'Optical Express')[0].min)} and Vision Scotland at ${h.eur(lignes(h, 'laser_surface', 'Vision Scotland')[0].min)}. Optical Express also lists a more advanced LASEK, ${de(h, 'laser_surface', 'Optical Express', 1)}, close to three times as much. In the chain’s own count, fewer than one eye in four could have the lower price.</p>
<p>The Royal College of Ophthalmologists discourages advertising on price. It says that an advert with a price must give the conditions, and tell patients that theirs could be very different (${h.src('uk_rcophth_price_ads', 'standards for refractive surgery')}). So look for the asterisk. If you cannot find it, ask: “Which prescriptions is this price for, and is mine one of them?”</p>
<h2>LASIK prices at each clinic</h2>
<details><summary>LASIK: every clinic, price per eye</summary>
${h.tCliniques(S, 'LASIK, price per eye, cheapest first')}
</details>
<p>Three clinics in this list sell both eyes as one package: Focus Clinics, Blue Fin Vision and Moorfields Private. We halved their price to line them up with the rest. If you only need one eye done, ask, because half the package may not be on offer. AccuVision works the other way: its offer of ${h.eur(lignes(h, S, 'AccuVision')[0].min)} an eye, instead of ${dit(h, S, 'AccuVision', /usual (\d+)/)}, holds only if both eyes are treated.</p>
<p>Two clinics, Moorfields Private and Centre for Sight, print a price for “laser eye surgery” without naming the method. They are in the LASIK list for want of a better place.</p>
<h2>What is inside the price, and what is not</h2>
<h3>The consultation</h3>
<p>Many clinics make the first meeting free: Optimax, Optegra and Vision Scotland are among them. Others split it in two, a free check of whether laser could suit you and then a paid medical visit. Claris Vision asks ${dit(h, S, 'Claris', /consultation (\d+)/)} for the second. Moorfields Private adds ${dit(h, S, 'Moorfields', /consultation (\d+) extra/)} for the first visit. A fee is not a bad sign. It can even make it easier to say no afterwards.</p>
<h3>Aftercare</h3>
${h.table(['Clinic', 'Aftercare in the price, as its page puts it'], [
    ['Leeds Teaching Hospitals', 'All follow-up visits and prescribed medicine'],
    ['Optimax', 'All aftercare until you are discharged'],
    ['Precision Vision London', '12 months, with a second treatment in the first year'],
    ['EuroEyes London', 'One year'],
    ['Moorfields Private', '3 months, with drops'],
    ['Optical Express', `3 months, then ${dit(h, 'laser_surface', 'Optical Express', /then (\d+) \(optometrist\)/)} or ${dit(h, 'laser_surface', 'Optical Express', /or (\d+) \(surgeon\)/)} a visit`],
  ], 'How long does the price look after you?')}
<p>Ask how many visits the clinic expects after the third month. If each one is paid, they eat into the saving that made you choose it.</p>
<h3>Discounts</h3>
<p>Dated offers are common in this trade, and the professional standard is against them: it rules out discounts with a time limit, and refunds of the consultation fee for going ahead. If a price falls because you hesitated, it may fall again. Compare the clinic’s normal price with the usual range before you look at the reduction.</p>
<h2>Laser against a lifetime of glasses</h2>
<p>You can work this out for yourself. Add up what you spent on glasses, lenses and solutions over the past three years, and divide by three. Then divide the laser bill for two eyes, ${h.m(S, 2)} at the middle price, by that yearly sum. The answer is the number of years before you break even. Our page on ${h.a('uk-glasses-cost', 'glasses and contact lenses')} has prices if you threw the receipts away.</p>
<p>Be honest in that sum. Ask the surgeon whether you may still need glasses for reading or driving, now or in later life. And count ${h.a('uk-eye-test-cost', 'eye tests')} on both sides, since you will go on having them.</p>
<h2>Judging your own quote</h2>
<ol>
<li>Bring everything to the same basis: two eyes, consultation included.</li>
<li>Add a second treatment if it is not covered. The clinic must be able to tell you its price.</li>
<li>Enter the total in the calculator. Below ${h.eur(h.M.resume(S, 'UK')!.q1 * 2)} for LASIK on two eyes, look for a limit on aftercare or on prescriptions. Above ${h.eur(h.M.resume(S, 'UK')!.q3 * 2)}, ask what is different about your eyes or about the surgeon.</li>
<li>Ask for the name of the surgeon who will operate, and meet that person before the day.</li>
</ol>
<p>An operation on healthy eyes can always wait. If two clinics disagree about the method, a third opinion costs little next to the bill, and far less than a regret.</p>
<p>Ask each clinic for the same four lines on paper: the method, the price for both eyes, the end date of the aftercare and the price of a second treatment. Clinics rarely set these out side by side for you, and a missing line is the one to worry about. If you also have dental work to plan this year, ${h.a('uk-home', 'our UK page')} lets you put both on one bill.</p>`,
});
