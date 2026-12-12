import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** One clinic's published price, « from » kept. */
const de = (h: Helpers, s: Soin, qui: string, i = 0) => { const l = L(h, s, qui)[i]; return h.M.affiche(l.min, l.max, l.des, 'AU'); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'AU')!; return h.M.plage(t.bas, t.haut, 'AU'); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;

export default definePage({
  id: 'au-teeth-whitening-cost', pays: 'AU', slug: 'teeth-whitening-cost', order: 7, groupe: 'smile', nav: 'Teeth whitening', card: 'Trays for home or one session in the chair: both prices at the same clinics.',
  postes: [{ soin: 'whitening_home', q: 1 }, { soin: 'checkup_new', q: 1 }],
  faits: ['cdbs_exclusions', 'ada_items'],
  related: ['au-veneers-cost', 'au-dental-check-up-and-clean-cost', 'au-invisalign-cost'],
  title: 'Teeth Whitening Cost Australia 2026: Home or In-Chair',
  description: 'Teeth whitening cost at dentists in Australia in 2026: custom trays for home against one session in the chair, at the same clinics, and what to pay for first.',
  h1: 'Teeth whitening cost at dentists in Australia',
  intro: (h) => `Teeth whitening at a dentist in Australia usually costs ${h.r('whitening_home')} with trays for home, or ${h.r('whitening_clinic')} for a session in the chair.`,
  resume: (h) => `Dentists in Australia sell whitening in two ways. With the first, you take home trays and a gel: that usually costs ${h.r('whitening_home')}, and the middle price is ${h.m('whitening_home')}. With the second, the gel is applied at the clinic in one sitting: that usually costs ${h.r('whitening_clinic')}, with a middle price of ${h.m('whitening_clinic')}. All amounts are in Australian dollars. Behind the home price are ${h.n('whitening_home')}. Behind the chair price are ${h.n('whitening_clinic')}. The gap between the two methods is ${h.eur(R(h, 'whitening_clinic').milieu - R(h, 'whitening_home').milieu)} at the middle prices. What it buys is mostly speed. If you have not seen a dentist for a while, add a check-up, because a cavity or sore gums should be dealt with first. And if you have crowns or veneers at the front, ask about them before you pay: gel does not change their colour.`,
  faqs: (h) => [
    { q: 'Is Zoom whitening worth it compared with trays?', a: `Zoom is a brand of whitening. Civic Gentle in Canberra (${de(h, 'whitening_clinic', 'Civic')}) and Smile Solutions in Melbourne (${de(h, 'whitening_clinic', 'Smile Solutions')}) both use it. So the name alone does not set the price. Trays cost less, and you keep them, which makes a later top-up cheap. Pay for the chair if you have a date to meet, such as a wedding, or if you know you will not wear trays every night.` },
    { q: 'How many shades whiter will my teeth get?', a: 'No price page can tell you that, and be careful with one that does. Teeth start from different colours, and yellow tends to lift more easily than grey. Ask the dentist to note your shade on the first day with a shade guide, and to say what they expect for you. Then ask what happens if you fall short: more gel for free, a second session at half price, or nothing.' },
    { q: 'Do private health extras refund teeth whitening in Australia?', a: `Check the policy, since many treat whitening as cosmetic. If it is in there, you will need the item numbers. One Canberra clinic shows 926 and 119 for its home gel and tray. Send those two numbers to the fund and ask for the refund in dollars. The public scheme for children is clear on this point: it leaves out ${h.src('cdbs_exclusions', 'cosmetic work')}.` },
    { q: 'Can I use a pharmacy kit instead of going to the dentist?', a: `We did not collect prices from pharmacies or online shops, so we cannot compare the two on cost. The difference you can check for yourself is the fit. Trays made on a mould of your teeth keep the gel where it belongs, and a dentist has looked at your mouth first. If you buy a kit elsewhere, have a check-up beforehand and stop if your gums hurt.` },
    { q: 'How often will I have to pay for whitening again?', a: 'It depends on your teeth and on what you drink. Coffee, tea, red wine and tobacco bring the colour back. With trays, the later cost is a syringe of gel, as long as your teeth have not moved and the trays still fit. With the chair alone, it may be a whole new session. Ask for both figures now, because the cheaper method over five years is not always the cheaper one today.' },
  ],
  body: (h) => `<h2>Teeth whitening cost in Australia: two methods, one clinic at a time</h2>
<p>The fairest comparison is inside one practice, where the rent and the dentist are the same. These clinics publish both.</p>
${h.table(['Clinic', 'Trays at home', 'In the chair', 'Extra for the chair'], L(h, 'whitening_clinic').filter((c) => h.M.LIGNES.some((l) => l.pays === 'AU' && l.soin === 'whitening_home' && l.qui === c.qui)).map((c) => { const t = L(h, 'whitening_home', c.qui)[0]; return [c.qui, h.M.affiche(t.min, t.max, t.des, 'AU'), h.M.affiche(c.min, c.max, c.des, 'AU'), h.eur(c.min - t.min)]; }), 'Where the same clinic prints both prices.', ['l', 'r', 'r', 'r'])}
<p>The last column goes from under a hundred dollars to several hundred. At Smile Solutions the supplement is small, so the chair is tempting. At Perth Prime the chair costs more than twice the kit. No page explains the gap. Ask yours: “Does the session include trays to take home?” A yes would explain a lot.</p>
<h2>Trays at home: every price we read</h2>
${h.tCliniques('whitening_home', 'Home whitening from a dentist, cheapest first.')}
<p>“Kit” and “trays” are not the same promise. Some clinics write custom trays, meaning made on a mould of your teeth. Others write kit and leave it there. If it is a ready-made tray with a tube of gel, you should pay less, and you should know before you pay.</p>
<p>Ask three things about a home kit. How many syringes are in it? How many nights does the dentist expect you to need? What does one more syringe cost? Two kits at the same price may hold very different amounts of gel.</p>
<h2>In the chair: every price we read</h2>
${h.tCliniques('whitening_clinic', 'One whitening session at the clinic, cheapest first.')}
<p>The session can hold one round of gel or several. The clinic decides when to stop, sometimes because your teeth hurt. So ask what you pay if it ends early. Ask too about the look on the day: teeth are often at their whitest when you leave the chair and settle back a little over the next days.</p>
<p>The figure for 70 Pitt Street in Sydney was an offer on the day we read it, both for the chair and for the trays. Offers come and go on this treatment more than on any other. If you see one, check the normal price of two other clinics before you feel lucky. An offer that lands at ${h.m('whitening_clinic')} is simply the middle of our list.</p>
<h2>What can push the bill up</h2>
<h3>A check-up you did not plan</h3>
<p>If the practice does not know you, it will want to look at your teeth first. A new patient visit usually costs ${h.r('checkup_new')} and tends to include a clean. The calculator opens with a home kit and that visit together, at ${bill(h, ['whitening_home', 1], ['checkup_new', 1])}. Remove the visit if you have had one lately. Do not skip it to save money if you have pain, bleeding gums or a hole in a tooth, because gel on an open cavity hurts.</p>
<h3>Old fillings and crowns at the front</h3>
<p>A white filling keeps its shade while the tooth around it gets lighter. One may not show. Three across the front will. Replacing a filling usually costs ${h.r('filling_white')}, and a crown ${h.r('crown')}. Have the dentist point out every filling you cannot see, then decide if you still want to go ahead.</p>
<h3>Sensitive teeth</h3>
<p>Teeth can ache during the treatment. Ask if a desensitising gel comes with the kit, and whether you can pause for a few days. With trays you are in charge of the pace. That is one more reason to choose them if cold water already makes you wince.</p>
<h2>Whitening as a test before bigger plans</h2>
<p>People who ask for new teeth often want a new colour. A home kit at ${h.m('whitening_home')} costs a quarter of one porcelain veneer, or thereabouts, and it removes nothing from your teeth. If you still want the shape changed afterwards, look at ${h.a('au-veneers-cost', 'veneers and bonding')} with your new shade as the reference.</p>
<p>The order matters with aligners as well. Trays made today will not fit teeth that have moved. Finish the ${h.a('au-invisalign-cost', 'straightening')} first, then have the whitening trays made. Some clinics include a kit at the end of an aligner course, so ask before you buy one.</p>
<p>A good ${h.a('au-dental-check-up-and-clean-cost', 'scale and clean')} removes stains that sit on the surface. If yours come from tea or tobacco, have that done and look again in daylight a week later. You may find you are happy, and the whitening money stays in your account.</p>
<h2>A quick way to judge your quote</h2>
${h.table(['Your quote', 'Trays at home', 'In the chair'], [
    ['Low, check what is missing', `Under ${h.eur(R(h, 'whitening_home').q1)}`, `Under ${h.eur(R(h, 'whitening_clinic').q1)}`],
    ['Common', h.r('whitening_home'), h.r('whitening_clinic')],
    ['High, ask what is added', `Over ${h.eur(R(h, 'whitening_home').q3)}`, `Over ${h.eur(R(h, 'whitening_clinic').q3)}`],
  ], 'Our reading of the published prices.', ['l', 'r', 'r'])}
<p>A high quote may be fine if it covers both methods. A low one may be fine if you only need gel for trays you already own. Whitening is one of the few dental bills with no deadline. If the price feels pushed, leave, and come back when you want to.</p>
<p>One last check concerns who does the work. Ask if a dentist examines you before the gel goes on, and who you would call that evening if a tooth throbs. A clinic that has a clear answer has thought about more than the price.</p>`,
});
