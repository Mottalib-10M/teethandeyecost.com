import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** One clinic's published price, « from » kept. */
const de = (h: Helpers, s: Soin, qui: string, i = 0) => { const l = L(h, s, qui)[i]; return h.M.affiche(l.min, l.max, l.des, 'AU'); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;
/** Payer schedule for Defence Force members, by state, cents included. */
const adf = (h: Helpers, id: 'adf_011' | 'adf_311' | 'adf_322' | 'adf_324' | 'adf_613' | 'adf_711', etat: string) => `${h.P.pays.AU.signe}${(h.P.officiel[id].value as Record<string, number>)[etat].toLocaleString('en-GB', { minimumFractionDigits: 2 })}`;

/** Price printed for four teeth together, against four single ones at the same clinic. */
const quatre = (h: Helpers, qui: string) => { const l = L(h, 'wisdom_tooth', qui)[0], lot = Number(l.quoi.match(/four teeth \$([\d,]+)/)![1].replace(',', '')); return { un: h.eur(l.min), seuls: h.eur(l.min * 4), lot: h.eur(lot), gain: h.eur(l.min * 4 - lot) }; };

export default definePage({
  id: 'au-wisdom-teeth-removal-cost', pays: 'AU', slug: 'wisdom-teeth-removal-cost', order: 8, groupe: 'teeth', nav: 'Wisdom teeth removal', card: 'One wisdom tooth or all four, in the chair or asleep, and the lines the clinic bills apart.',
  postes: [{ soin: 'wisdom_tooth', q: 4 }],
  faits: ['extras_waiting', 'cdbs_exclusions', 'adf_322', 'adf_324'],
  related: ['au-tooth-extraction-cost', 'au-dental-costs-medicare-and-extras', 'au-dental-check-up-and-clean-cost'],
  title: 'Wisdom Teeth Removal Cost Australia 2026: One or Four',
  description: 'Wisdom teeth removal cost in Australia in 2026, for one tooth or all four in the chair, with package prices, sedation, hospital lines and what extras may pay.',
  h1: 'Wisdom teeth removal cost in Australia: one, two or four',
  intro: (h) => `Wisdom teeth removal in Australia usually costs ${h.r('wisdom_tooth')} per tooth in the dentist’s chair. Four at that price come to ${h.r('wisdom_tooth', 4)}, before any sedation.`,
  resume: (h) => `Having one wisdom tooth out at a dentist in Australia usually costs ${h.r('wisdom_tooth')}, with a middle price of ${h.m('wisdom_tooth')} in Australian dollars. We read ${h.n('wisdom_tooth')}. These prices are for a tooth removed in the chair with a local anaesthetic. Being put to sleep is a separate matter: where a page mentions it, it is not in the price. Four teeth at the single price come to ${h.r('wisdom_tooth', 4)}, but a package can be cheaper. Value Dental Centres prints ${quatre(h, 'Value').lot} for four, for its paying members, and Fix Dental in Brisbane ${quatre(h, 'Fix').lot}. What moves your bill is how the tooth lies. One that has come through is quick to take out. One buried in bone or lying on its side may need a surgeon, a theatre and an anaesthetist. Ask for an X-ray and for a price per tooth, because your four are unlikely to be equally hard.`,
  faqs: (h) => [
    { q: 'How much is it to get all four wisdom teeth out in Australia?', a: `In the chair, ${h.r('wisdom_tooth', 4)} if each tooth is charged at the usual single price. Some sell four together for less: ${quatre(h, 'Value').lot} at Value Dental Centres for members, and ${quatre(h, 'Fix').lot} at Fix Dental. Those prices are for work under local anaesthetic unless the clinic tells you otherwise. In a hospital you would add the theatre and the anaesthetist, for which we found no published total.` },
    { q: 'Is wisdom tooth surgery in hospital covered by private health insurance?', a: 'Look at two parts of your policy. Hospital cover deals with the theatre and the bed. Extras cover deals with the dentist’s own item numbers. Call the fund with the item numbers, the name of the hospital and the name of the surgeon. Ask what each person will charge you above the refund. We have not recorded an official rule on this, so rely on the fund’s written reply.' },
    { q: 'Can I get wisdom teeth out while awake?', a: 'Many people do. The prices on this page are mainly for that: the area is numbed, you feel pressure, and you go home the same hour. If the idea frightens you, say so when you book. There are steps between fully awake and fully asleep, and each has its price. Ask the clinic to quote the removal alone, then each option for staying calm, so that you can see what you are paying for.' },
    { q: 'Does it cost less to remove wisdom teeth when you are young?', a: 'No price list we read has an age on it. Dentists may say the roots are easier to deal with early on, which could keep the job simple and the bill low. That is a clinical opinion about your mouth, so ask to see it on the X-ray. If a tooth gives no trouble, ask what would happen if you left it alone and checked it once a year.' },
    { q: 'What does the follow-up cost if the socket gets infected or dry?', a: `Ask before the day. Some clinics see you again for nothing in the first week or two, and others bill a short visit. Write down the number to ring after hours. If you had the work done far from home, find out what your local dentist would charge to look at it. The first days are when you are most likely to need someone.` },
  ],
  body: (h) => `<h2>Wisdom teeth removal cost in Australia, clinic by clinic</h2>
${h.tCliniques('wisdom_tooth', 'One wisdom tooth.')}
<p>A range inside one clinic is often the best clue on the page. Gorgeous Smiles in Melbourne goes from ${de(h, 'wisdom_tooth', 'Gorgeous')}, and Smile Solutions from ${de(h, 'wisdom_tooth', 'Smile Solutions')}. The low end is for a tooth that is already through the gum. The high end is for one that needs cutting. When you see a single figure, ask which kind it is for.</p>
<p>The price at Sydney Smile Centre, the highest on the list, starts where many others stop. It may assume a harder tooth. Compare it with the top of the other ranges and not with their first number.</p>
<h2>Four at once: how much a package saves</h2>
${h.table(['Clinic', 'One tooth', 'Four, one by one', 'Four, package', 'Saving'], [['Value Dental Centres (members)', quatre(h, 'Value')], ['Fix Dental, Brisbane', quatre(h, 'Fix')]].map(([n, x]) => { const q = x as ReturnType<typeof quatre>; return [String(n), q.un, q.seuls, q.lot, q.gain]; }), 'Packages for four wisdom teeth against four single removals.', ['l', 'r', 'r', 'r', 'r'])}
<p>The logic is simple: one visit, one set-up, one recovery. It saves you time off work too. Two warnings come with it. A package assumes four teeth that can be removed in the chair, so ask what happens to the price if one turns out to be buried. And it only helps if all four need to go.</p>
${h.tQuantites('wisdom_tooth', [1, 2, 3, 4], 'Wisdom teeth at the usual single price, with no package.')}
<p>If you are asked to have four out and only one hurts, ask about each of the others by name. A tooth that is healthy, clean and in line may be left alone. You can always come back for it. You cannot put it back.</p>
<h2>Easy, hard, buried: the three jobs</h2>
<h3>It has come through</h3>
<p>The dentist grips it and eases it out. This is close to ${h.a('au-tooth-extraction-cost', 'an ordinary extraction')}, usually ${h.r('extraction_simple')}. Some clinics charge the same for both, and some add a supplement because the tooth is harder to reach.</p>
<h3>It is part of the way through</h3>
<p>The gum is opened, and the tooth may be cut into pieces so that it can come out through a small gap. Expect the upper end of each clinic’s range, plus stitches. Ask if the visit to remove them is free.</p>
<h3>It is under the bone</h3>
<p>This is surgery. Your dentist may refer you to a specialist, and the price in our table no longer applies. A payer’s schedule gives an idea of the step up. For Defence Force members in New South Wales, Bupa pays at most ${adf(h, 'adf_322', 'NSW')} for item 322, a surgical removal, and ${adf(h, 'adf_324', 'NSW')} for item 324, where bone is removed and the tooth is divided (${h.src('adf_324', 'Bupa’s schedule')}). Private fees can be higher. Note which of those numbers is on your own quote, and how many times.</p>
<h2>Sedation, theatre, anaesthetist: ask for three more prices</h2>
<p>This is where a modest quote becomes a serious one. Gorgeous Smiles says its price includes the local anaesthetic. Smile Solutions says that sedation and general anaesthesia are not in its price. The other pages do not say. None gives a full total for being asleep, so we cannot give you a range.</p>
<p>Instead, get each of these in writing:</p>
<ul>
<li>the surgeon’s fee for your teeth, with item numbers;</li>
<li>the anaesthetist’s fee, which often comes from another office;</li>
<li>the hospital or day surgery fee;</li>
<li>the scan, if the flat X-ray is not enough;</li>
<li>medicines and the check after a week.</li>
</ul>
<p>Put the three professionals side by side and ask each one the same question: “What will I pay myself after my refund?” One surprise invoice from an anaesthetist can undo the saving you made on the surgeon.</p>
<h2>What health cover may do</h2>
<p>Surgical extractions may be in the major group of your extras, where waiting periods are generally ${h.src('extras_waiting', '12 months or more')}. Others place them in general dental, with a shorter wait. Only your fund knows, so call before you book.</p>
<p>For teenagers who qualify for the children’s dental scheme, remember one limit: it pays for nothing that is done ${h.src('cdbs_exclusions', 'in a hospital')}. If the surgeon suggests a theatre for a seventeen-year-old, ask if the chair is a safe choice, and what the difference would cost you. Our page on ${h.a('au-dental-costs-medicare-and-extras', 'Medicare and extras')} explains who qualifies.</p>
<h2>Plan the date as carefully as the price</h2>
<p>Removing wisdom teeth is often planned weeks ahead. Use that time. Ask for the X-ray file, send it to a second clinic and have both price the same teeth. The image belongs with your request, so nobody needs to repeat it. One small film costs ${h.r('xray_small')} as a rule, and a full view of both jaws costs more.</p>
<p>Think about the days after. You may eat soft food and miss a shift or two. Two sessions of two teeth mean two recoveries, so a slightly dearer plan that does it all in one go can still come out ahead.</p>
<p>If the gum is swollen now, or you struggle to open your mouth, do not wait for three quotes. See a dentist quickly, have the infection treated, and price the removal afterwards.</p>
<h2>Does your quote make sense?</h2>
<p>For teeth done in the chair, set the number of teeth in the calculator and type your total. Above ${h.eur(R(h, 'wisdom_tooth').q3 * 4)} for four, look for sedation or a surgical number on the paper. If there is none, ask why. Under ${h.eur(R(h, 'wisdom_tooth').q1 * 4)}, you may have a package like the ones above. Check that the ${h.a('au-dental-check-up-and-clean-cost', 'first exam')} and the X-ray are in it.</p>`,
});
