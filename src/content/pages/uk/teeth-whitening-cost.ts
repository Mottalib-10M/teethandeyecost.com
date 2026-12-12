import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const S: Soin = 'whitening_home', F: Soin = 'whitening_clinic';
const lignes = (h: Helpers, s: Soin, qui = '') => h.M.LIGNES.filter((l) => l.pays === 'UK' && l.soin === s && l.qui.startsWith(qui));
/** One clinic's published price. */
const de = (h: Helpers, s: Soin, qui: string) => { const l = lignes(h, s, qui)[0]; return `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'UK')}`; };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = lignes(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1])); };
const flou = (h: Helpers) => lignes(h, S).filter((l) => /home or clinic not stated/.test(l.quoi)).length;

export default definePage({
  id: 'uk-teeth-whitening-cost', pays: 'UK', slug: 'teeth-whitening-cost', order: 22, groupe: 'smile',
  postes: [{ soin: 'whitening_home', q: 1 }, { soin: 'hygienist', q: 1 }],
  faits: ['uk-cma-paid-whitening-big4', 'uk-cma-paid-whitening-ind'],
  related: ['uk-composite-bonding-cost', 'uk-veneers-cost', 'uk-invisalign-cost', 'uk-braces-cost'],
  nav: 'Teeth whitening', card: 'Home trays from a dentist or a session in the chair, and what patients really paid.',
  title: 'Teeth Whitening Cost UK 2026: Home Kit or In the Chair',
  description: 'Teeth whitening cost at UK dentists in 2026: home trays against a session in the chair, the prices of named clinics, and what patients have really paid.',
  h1: 'Teeth whitening cost at a UK dentist',
  intro: (h) => `At a UK dentist, teeth whitening usually costs ${h.r(S)} with trays you wear at home, and ${h.r(F)} for a session in the chair.`,
  resume: (h) => `Whitening with trays made by a dentist and worn at home usually costs ${h.r(S)} in the United Kingdom, with a middle price of ${h.m(S)}. A session in the chair usually costs ${h.r(F)}. For the home kit we read ${h.n(S)}; for the chair, only ${h.n(F)}. We also have something rare for dental prices: what people paid. The competition authority worked out the average price paid for the cheapest “in-practice” whitening option. In 2025 it was ${h.o('uk-cma-paid-whitening-big4')} at the four largest dental groups and ${h.o('uk-cma-paid-whitening-ind')} at independent dentists. So a quote near ${h.m(S)} for a home kit is nothing unusual, and a quote of twice that should come with a session in the chair. Whitening is sold as a course and not by the tooth, which makes it one of the easier bills to compare, provided you know which of the two methods you are being offered.`,
  faqs: (h) => [
    { q: 'Is whitening in the chair worth the extra money?', a: `You pay for speed and for someone else doing the work. At the clinics that publish both, the supplement runs from almost nothing to several hundred pounds. Ask the dentist what shade each method should reach on your teeth and how long it should hold. If the answer is the same for both, the home kit does the job for ${h.m(S)} at the middle price.` },
    { q: 'How much is a top-up of whitening gel later on?', a: 'Few price pages say, and we have not gathered enough of them to give you a range. Ask for the price of one syringe or one refill before you buy the first course. It matters, because the trays are yours to keep: if they still fit, a later course may need gel only. Check too whether the clinic will sell you gel without a new visit.' },
    { q: 'Does whitening work on crowns, veneers and fillings?', a: `Ask your dentist about each piece of dental work you have at the front, before you pay. Artificial materials may not change shade with the tooth beside them. If a crown or a filling would then stand out, replacing it is a second bill: a white filling usually costs ${h.r('filling_white')} and a crown ${h.r('crown')}. That can turn a small project into a big one.` },
    { q: 'Do I need to see a hygienist before whitening?', a: `Some dentists will want your teeth and gums checked first, and a clean may remove part of the staining by itself. The calculator above adds one hygienist visit, usually ${h.r('hygienist')}. If you had one recently, take it out. If you have not, start there and look again in daylight: you may decide that you no longer need the rest.` },
    { q: 'What is Enlighten or Boutique whitening?', a: `They are brand names that clinics print on their price lists. Dental Lounge in Cardiff, Walmsley Dental near Manchester and two Leeds practices sell a Boutique kit for home use. Holmes Dental Care lists Enlighten as a session in the surgery plus a home kit, for ${de(h, F, 'Holmes')}. A brand does not tell you the method, so ask what happens at the clinic, what happens at home, and for how many nights.` },
  ],
  body: (h) => `<h2>Teeth whitening cost: home kit and chair, side by side</h2>
${h.tSoins([S, F], 'Teeth whitening at UK dentists')}
<p>Two methods, two bills. With the first, the dentist makes trays that fit your teeth, and you wear them with a gel at home. With the second, the whitening is done during a visit. Here is what the same clinic charges for each, where it publishes both.</p>
${h.table(['Clinic', 'Home trays', 'In the chair'], lignes(h, F).filter((l) => lignes(h, S, l.qui).length).map((l) => [l.qui, de(h, S, l.qui), de(h, F, l.qui)]), 'Home and in-chair whitening at the same clinic', ['l', 'r', 'r'])}
<p>Look at Cranmore in Belfast: the two cost nearly the same. At Glasgow Dental Care the chair costs more than double. Nothing on those pages explains the gap. It may be the lamp, the time, or a home kit thrown in. So the question for your clinic is short: “What do I get in the chair that I do not get at home?”</p>
<h2>What people really paid</h2>
<p>Price lists show what clinics ask. The competition authority went further and used what patients were charged.</p>
${h.table(['Where', 'Average price paid, 2025'], [['Four largest dental groups', h.o('uk-cma-paid-whitening-big4')], ['Independent practices', h.o('uk-cma-paid-whitening-ind')]], 'Cheapest “in-practice” whitening option, average price paid', ['l', 'r'])}
<p>The source is ${h.src('uk-cma-paid-whitening-big4', 'the CMA’s paper on price trends')}, part of its study of private dentistry, whose findings are still provisional. Handle the two figures with care. The authority itself warns that whitening varies a lot from one firm to another, so they may not describe the same service, and it calls its result for independents indicative. They are still useful to you. The average at independents falls inside the usual range we found for home kits on websites. And if a branch of a large group quotes you far more than its average, you can ask what its cheapest option is.</p>
<h2>All the home whitening prices we read</h2>
<details><summary>Home whitening: every clinic, cheapest first</summary>
${h.tCliniques(S, 'Whitening with a dentist’s kit, price per course')}
</details>
<p>There is a weakness in this list and you should know it. ${flou(h)} of the ${lignes(h, S).length} clinics write “teeth whitening” with one price and do not say whether it happens at home or in the chair. We put them here because their prices match those of home kits. If your clinic is equally vague, ask.</p>
<p>The spread is narrow: from ${h.bh(S)}. Compare that with a crown, where the dearest clinic asks almost three times what the cheapest does. Chasing the last bargain across town saves less here than on any big treatment, so a dentist who already knows your teeth has a lot going for them.</p>
<h2>Chair whitening: the few prices there are</h2>
${h.tCliniques(F, 'Whitening in the chair, price per session')}
<p>With so few clinics, one new price could move the range. Use it as a rough guide. Bayswater Dental Clinic in London, the cheapest, sells its session as “up to 4 cycles”. If you need fewer, does the price fall? If you need more, do you pay again? The same question goes for any session sold by time.</p>
<h3>Offers, and how to read them</h3>
<p>Whitening is a favourite for promotions. Morrison Dental Clinic in Belfast, for instance, shows ${dit(h, S, 'Morrison', /offer (\d+)/)} next to its normal ${de(h, S, 'Morrison')}. London City Smiles shows ${dit(h, F, 'London City', /offer (\d+)/)} in the chair in place of ${h.eur(lignes(h, F, 'London City')[0].min)}. Those are real savings against the clinic’s own price. Against other clinics they are less striking: a good many ask that little every day.</p>
<p>Before you take an offer, check that it includes the trays and enough gel for both jaws, that a dentist looks at your teeth first, and that you are not tied to a date that rushes you.</p>
<h2>The lines that can join the bill</h2>
<ul>
<li><strong>The first visit.</strong> If you are new to the practice, you may be asked for a check-up, usually ${h.r('checkup_new')}. That is a good part of the price of a kit.</li>
<li><strong>A clean.</strong> One hygienist visit, unless you have had yours.</li>
<li><strong>Sensitivity products.</strong> Ask whether a gel or toothpaste for sensitive teeth comes with the kit.</li>
<li><strong>New trays.</strong> They are made for your teeth as they are today. After ${h.a('uk-braces-cost', 'braces')}, aligners or a new crown, they may not fit, so whiten at the right moment.</li>
</ul>
<h2>In which order? Whitening first, most of the time</h2>
<p>If you plan other work on your front teeth, speak about colour at the start. ${h.a('uk-composite-bonding-cost', 'Composite bonding')} and ${h.a('uk-veneers-cost', 'veneers')} are made in one shade, and it is easier to match them to teeth that are already white than the reverse.</p>
<p>The order can also save you money. Many people go to a dentist asking for veneers when the colour is what bothers them. A home kit usually costs less than a single porcelain veneer, at ${h.r('veneer_porcelain')}. Try the small bill first. If you are happy with the result, you have saved the large one; if not, you have lost little, and the dentist has the right shade to work from.</p>
<h2>A fair price, in short</h2>
<p>For trays at home, anything between ${h.eur(h.M.resume(S, 'UK')!.q1)} and ${h.eur(h.M.resume(S, 'UK')!.q3)} is common. Below that, make sure the trays are made to fit you and are not a standard shape. Above ${h.eur(h.M.resume(S, 'UK')!.haut)}, you are past the dearest home kit on our list, so expect a chair session too. This page covers dentists only. We did not read prices from beauty salons or online kits, and we make no comparison with them.</p>`,
});
