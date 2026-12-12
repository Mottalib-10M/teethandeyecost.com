import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const S: Soin = 'braces_metal';
const lignes = (h: Helpers, s: Soin, qui = '') => h.M.LIGNES.filter((l) => l.pays === 'UK' && l.soin === s && l.qui.startsWith(qui));
/** One clinic's published price. */
const de = (h: Helpers, s: Soin, qui: string) => { const l = lignes(h, s, qui)[0]; return `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'UK')}`; };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const note = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = lignes(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return Number(m[1]); };
const lesDeux = (h: Helpers) => lignes(h, S).filter((l) => lignes(h, 'braces_ceramic', l.qui).length);
/** Middle price inside or outside London. */
const milieu = (h: Helpers, londres: boolean) => { const c = h.M.cabinets(S, 'UK').filter((x) => (x.ville === 'London') === londres); return { n: c.length, prix: h.eur(h.M.centile(c.map((x) => x.prix), 0.5)) }; };
const lounge = (h: Helpers) => ({ base: lignes(h, S, 'Dental Lounge')[0].min, bilan: note(h, S, 'Dental Lounge', /assessment (\d+)/), contention: note(h, S, 'Dental Lounge', /retainers (\d+) per arch/) });

export default definePage({
  id: 'uk-braces-cost', pays: 'UK', slug: 'braces-cost', order: 6, groupe: 'smile',
  postes: [{ soin: 'braces_metal', q: 1 }, { soin: 'hygienist', q: 2 }],
  faits: ['uk-eng-band3', 'uk-sco-share', 'uk-sco-cap', 'uk-ni-share', 'uk-ni-cap', 'uk-eng-appliance-replacement'],
  related: ['uk-invisalign-cost', 'uk-veneers-cost', 'uk-teeth-whitening-cost'],
  nav: 'Braces', card: 'Metal and tooth-coloured braces, private and NHS, with retainers and assessments.',
  title: 'Braces Cost UK 2026: Metal and Ceramic Prices by Clinic',
  description: 'Braces cost in the UK in 2026: metal and ceramic prices from named private clinics, the NHS charge in each nation, and the retainers a quote can leave out.',
  h1: 'Braces cost in the UK: metal, ceramic and NHS prices',
  intro: (h) => `Private braces cost ${h.r(S)} in the UK as a rule for metal, and ${h.r('braces_ceramic')} for ceramic. On the NHS in England the charge is ${h.o('uk-eng-band3')}.`,
  resume: (h) => `A private course of metal braces in the United Kingdom usually costs ${h.r(S)}. Ceramic braces, whose brackets are clear or tooth-coloured, usually cost ${h.r('braces_ceramic')}. For metal we read ${h.n(S)}, so nearly every figure here is where the bill begins and not where it ends. The full spread is wide: ${h.bh(S)}. Part of it is contents. One clinic’s price covers X-rays, scan, visits and retainers, while another bills the assessment and the retainers on their own lines. NHS orthodontic care in England costs ${h.o('uk-eng-band3')} for the whole course if you are accepted for it and have to pay. In Scotland and Northern Ireland, patients who pay are charged ${h.v('uk-sco-share')}% of the cost, up to ${h.o('uk-sco-cap')}. Settle the NHS question first, because no private saving comes close to it.`,
  faqs: (h) => [
    { q: 'Do adults pay more for braces than teenagers?', a: `Two clinics label their prices as adult prices: Walmsley Dental near Manchester and Braceplace in London, both ${de(h, S, 'Walmsley')} for metal. The others do not mention age, so we cannot show a gap. If you are asking for a teenager, start with the family dentist and the NHS route. If you are asking for yourself, tell the clinic your age before you compare its advert with anything.` },
    { q: 'What do braces cost on the NHS in Scotland and Northern Ireland?', a: `People who are not exempt pay ${h.v('uk-ni-share')}% of the cost of treatment, and the total for one course stops at ${h.o('uk-ni-cap')}. The share is the same in both nations. These rules say what you pay once you are accepted as an NHS patient; they do not say that you will be. Your dentist can tell you whether a referral makes sense.` },
    { q: 'What if I lose or break my NHS retainer?', a: `In England a replacement NHS dental appliance is charged at ${h.o('uk-eng-appliance-replacement')} for one (${h.src('uk-eng-appliance-replacement', 'NHS dental charges')}). Ask the practice whether that applies to your retainer. Privately, the pages we read list a single retainer from ${h.eur(note(h, S, 'Mulgrew', /retainers (\d+) each/))} at Mulgrew Orthodontics. A clinic’s price for one more retainer is worth knowing before you sign.` },
    { q: 'Does the price cover top and bottom teeth?', a: `Often the page does not say. ${lignes(h, S).filter((l) => /arches not stated/.test(l.quoi)).length} of the ${lignes(h, S).length} metal prices we read leave it open. It is the first question to put to a clinic with a very low figure. Ask for the number of arches in writing, then ask what happens to the price if the dentist decides halfway that the other jaw needs treating too.` },
    { q: 'Can I pay for braces each month?', a: 'Ask the clinic, as our price list does not cover payment plans. If you are offered one, get three figures on paper: the deposit, the monthly sum, and the total at the end. Compare that total with the cash price. Find out also what you would owe if you moved house or stopped treatment before the braces came off.' },
  ],
  body: (h) => `<h2>Start with the NHS question</h2>
<p>In England, orthodontics sits in the highest NHS band. The charge is ${h.o('uk-eng-band3')} for a whole course of treatment (${h.src('uk-eng-band3', 'NHS dental charges')}). The middle private price for metal braces is ${h.m(S)}. That difference justifies a conversation with your dentist before you pay for any private consultation. Ask two things: could this case be referred for NHS orthodontics, and how long is the wait here?</p>
<p>If the answer is no, you are in a private market. Fees there are set by each clinic, and the rest of this page is for you.</p>
<h2>Private braces cost, clinic by clinic</h2>
<details><summary>Metal braces: every clinic and its published price</summary>
${h.tCliniques(S, 'Metal braces, one course, cheapest first')}
</details>
<p>The cheapest, Clarendon Dental Spa in Leeds, with prices ${de(h, S, 'Clarendon')}, speaks of “fixed braces” without saying whether one jaw or both are treated. The dearest, Harley Street Dental Studio in London, ${de(h, S, 'Harley')}, includes retainers. Those two prices may not describe the same work at all.</p>
<p>Place matters more for braces than for many treatments. The ${milieu(h, true).n} London clinics have a middle price of ${milieu(h, true).prix}; the ${milieu(h, false).n} clinics elsewhere, ${milieu(h, false).prix}. These are small groups, so read them as a hint. Still, braces need many visits. A cheaper clinic two hours away costs you a journey each time, and that belongs in the sum.</p>
<h2>Metal or ceramic: what the look costs</h2>
<p>Ceramic braces do the same job with brackets that show less. The fairest way to price that choice is to look at clinics that sell both.</p>
${h.table(['Clinic', 'Metal', 'Ceramic'], lesDeux(h).map((l) => [l.qui, de(h, S, l.qui), de(h, 'braces_ceramic', l.qui)]), 'Metal and ceramic braces at the same clinic', ['l', 'r', 'r'])}
<p>Some charge nothing for the difference: at London City Smiles and at Yorkshire Dental Suite, the two prices are identical. Holmes Dental Care in Cardiff even starts a little lower for ceramic. At others you pay several hundred pounds more. So if a clinic quotes a large supplement for clear brackets, you can fairly ask why, and name one that does not.</p>
<p>Want something you can take out to eat? That is a different product: ${h.a('uk-invisalign-cost', 'Invisalign')} usually costs ${h.r('invisalign_full')} for a full course.</p>
<h2>From the advert to the real bill: one example</h2>
<p>Dental Lounge in Cardiff is useful because it prints its extras. Here is what its metal braces come to when you add the lines for two jaws.</p>
${h.table(['Line', 'Price'], [['Metal braces', h.eur(lounge(h).base)], ['Orthodontic assessment', h.eur(lounge(h).bilan)], ['Fixed retainers, two arches', h.eur(lounge(h).contention * 2)], ['Total', `<strong>${h.eur(lounge(h).base + lounge(h).bilan + lounge(h).contention * 2)}</strong>`]], 'Dental Lounge, Cardiff: metal braces with the listed extras', ['l', 'r'])}
<p>The clinic has done nothing wrong: every line is on its page. But a person who compares ${h.eur(lounge(h).base)} with a clinic that includes everything is comparing two different things. Orthosmile in London prints a range, ${de(h, S, 'Orthosmile')}, with X-rays, scan, visits and retainers inside.</p>
<h2>What a braces quote tends to forget</h2>
<h3>Retainers after the braces come off</h3>
<p>Without them, teeth can drift back. Perla Orthodontics in Dundee lists a clear one from ${h.eur(note(h, S, 'Perla', /from (\d+) each/))} each, and Dental Lounge a fixed one at ${h.eur(lounge(h).contention)} per arch. Ask how many are in the price, for which jaws, and who pays for the next set.</p>
<h3>The first assessment</h3>
<p>London City Smiles lists ${h.eur(note(h, S, 'London City', /orthodontist (\d+)/))} for a consultation with the orthodontist. BST Dental Care in Birmingham asks ${h.eur(note(h, S, 'BST', /consultation (\d+)/))}, and Mulgrew ${h.eur(note(h, S, 'Mulgrew', /consultation (\d+)/))}. If you plan to see three clinics, these fees add up, so ask on the phone.</p>
<h3>Cleaning while you wear them</h3>
<p>Brackets make brushing harder. Our calculator starts with two hygienist visits for that reason, at ${h.r('hygienist', 2)} for the pair. Take them out if your course includes them or you already pay through a dental plan.</p>
<h3>Repairs and extra months</h3>
<p>A bracket can come loose, and a course can run over. The price pages hardly speak of either. Get the answer before you start: is an emergency visit for a broken wire free, and does the fee rise if treatment takes longer than planned? Braceplace states 12 months of supervision afterwards, which is the kind of sentence to look for.</p>
<h2>How to judge the figure in front of you</h2>
<p>Put your total in the calculator, then read the result like this.</p>
<ul>
<li><strong>Under ${h.eur(h.M.resume(S, 'UK')!.q1)}.</strong> Check the number of arches, the retainers and the assessment. If all are included, you have found a good price.</li>
<li><strong>In the usual range.</strong> Choose on the contents, the distance and who will treat you.</li>
<li><strong>Over ${h.eur(h.M.resume(S, 'UK')!.q3)}.</strong> Ask whether a specialist is in charge and what makes your case harder. Then show the same plan to a second clinic, and tell it what the first one found. If both call the case difficult, the price has its reason.</li>
</ul>
<p>Braces change the position of teeth. If yours are already straight and the worry is a chip, a gap or the colour, look at ${h.a('uk-veneers-cost', 'veneers')} or ${h.a('uk-teeth-whitening-cost', 'whitening')} first. They are other bills, and some are much smaller. ${h.a('uk-home', 'Our UK page')} sets all of them side by side, with routine dental care.</p>`,
});
