import { definePage, type Helpers } from '../../../lib/guide-types';
const net = (h: Helpers, x: number) => h.eur(x * (1 - h.v('ie_med2_rate') / 100));
const R = (h: Helpers, s: Parameters<Helpers['r']>[0]) => h.M.resume(s, 'IE')!;
const flou = (h: Helpers) => h.M.cliniques(new Set(h.M.LIGNES.filter((x) => x.pays === 'IE' && x.soin === 'invisalign_full' && /tier not specified/i.test(x.quoi)).map((x) => x.qui)).size);
export default definePage({
  id: 'ie-invisalign-cost', pays: 'IE', slug: 'invisalign-cost', order: 2, groupe: 'smile',
  nav: 'Invisalign', card: 'Full and short aligner treatment, retainers, and how the price compares with fixed braces.',
  postes: [{ soin: 'invisalign_full', q: 1 }, { soin: 'whitening_home', q: 1 }],
  faits: ['ie_med2_rate', 'ie_med2_yes', 'ie_medcard_no_ortho', 'ie_dc_not_listed'],
  related: ['ie-braces-cost', 'ie-veneers-cost', 'ie-dental-tax-relief'],
  title: 'Invisalign Cost Ireland 2026: Prices From Named Clinics',
  description: 'Invisalign cost in Ireland in 2026: full and short treatment prices from named clinics, what the number of aligners changes and how much tax relief gives back.',
  h1: 'Invisalign prices in Ireland: full or short treatment',
  intro: (h) => `Full Invisalign treatment usually costs ${h.r('invisalign_full')} in Ireland. The middle price is ${h.m('invisalign_full')}, or ${net(h, R(h, 'invisalign_full').milieu)} after tax relief.`,
  resume: (h) => `Full Invisalign treatment in Ireland usually costs ${h.r('invisalign_full')}, and the middle price is ${h.m('invisalign_full')}. We read ${h.n('invisalign_full')}. Short treatment, for a few teeth that need a small move, runs from ${h.bh('invisalign_lite')}, but only ${R(h, 'invisalign_lite').n} clinics publish a price for it, so do not read that as a national norm. What decides your fee is how many aligners you need and whether one or both jaws are treated. Many adverts do not say which case they describe. Orthodontic work qualifies for income tax relief at ${h.v('ie_med2_rate')}%, which takes the middle price down to ${net(h, R(h, 'invisalign_full').milieu)} if you paid enough tax. Retainers, extra aligners and whitening may be in the price or billed apart. Get those three answers in writing before you compare one clinic with another.`,
  faqs: (h) => [
    { q: 'Is Invisalign dearer than braces in Ireland?', a: `Usually, yes. The middle price is ${h.m('invisalign_full')} for full Invisalign and ${h.m('braces_metal')} for metal braces, a gap of ${h.eur(R(h, 'invisalign_full').milieu - R(h, 'braces_metal').milieu)}. Some clinics charge less for aligners than others do for braces, so the clinic matters as much as the method. Ceramic braces sit between the two, with a middle price of ${h.m('braces_ceramic')}.` },
    { q: 'Can I get Invisalign on one arch only?', a: 'Some clinics sell it. One Limerick practice lists a lower price for a single arch beside its two-arch price for the light version. Straightening one jaw changes how your teeth meet, so it is not always possible. If your quote is for one arch, compare it with other one-arch quotes and not with the full treatment prices on this page.' },
    { q: 'Does an Irish medical card cover Invisalign for adults?', a: `No. Orthodontic treatment for adults is not covered by the medical card (${h.src('ie_medcard_no_ortho', 'Citizens Information')}). Tax relief still applies to what you pay yourself, as long as you paid enough income tax that year. If you pay little or no tax, plan on paying the full amount, and look at metal braces, where the published prices start lower.` },
    { q: 'What if my teeth are not straight when the aligners run out?', a: 'You may need a further set, often called refinement. Ask two things before you start: how many extra sets are in the price, and until what date. A quote with unlimited extra aligners and a higher total can end up cheaper than a low quote that charges for each new scan. Have the answer written on the treatment plan.' },
    { q: 'Is Invisalign Lite worth it for a small gap?', a: `It can be, if a dentist confirms that a short course will do the job. But the published saving is thin: the short version costs ${h.bh('invisalign_lite')}, while one full treatment starts at ${h.eur(R(h, 'invisalign_full').bas)}. Ask for both prices. For a tiny gap between front teeth, composite bonding at ${h.r('bonding')} a tooth may also do.` },
  ],
  body: (h) => `<h2>Why two people pay different prices for the same brand</h2>
<p>Invisalign is a brand of clear aligners. The clinic plans the movement, orders the trays and follows you up, then sets its own fee. The brand is the same everywhere. The amount of work is not.</p>
<p>The clearest price list we read is from a Dublin practice that charges by the number of aligners. Up to 14 aligners is its short treatment. Between 15 and 30 costs more, and above 31 costs the most: ${h.eur(R(h, 'invisalign_full').haut)}, the highest fee in our table. Most people do not know their number before the scan. Ask for it. “How many aligners does my plan have?” is the question that makes two quotes comparable.</p>
<p>Elsewhere the page is less precise: ${flou(h)} give an Invisalign price without saying which level it covers. A low “from” price there may be a light case. It is not a trap in itself, but it tells you little about your own teeth.</p>
<h2>Invisalign cost in Ireland: every full treatment price we read</h2>
${h.tCliniques('invisalign_full', 'Full Invisalign treatment, in order of each clinic’s middle price')}
<p>The same dental group can charge different amounts in different towns. If you live between two branches, ask both. Travel costs something too, and there are several visits, so a saving far from home has to be large to be real.</p>
<h2>Short treatment: a small saving, on few prices</h2>
${h.tCliniques('invisalign_lite', 'Short Invisalign treatment, as published')}
<p>With ${R(h, 'invisalign_lite').n} clinics there is no usual range, only a lowest and a highest price. They overlap with full treatment elsewhere. So if you are offered the short version at the top of this list, get a quote for the full version at another clinic. You might pay about the same and keep the option of more correction.</p>
<h2>What to find on the quote</h2>
<h3>Retainers</h3>
<p>Teeth drift back when nothing holds them. You will need retainers when the aligners stop, and later you will need new ones. Only one clinic in our list states that retainers are in its Invisalign price. For the others, ask for the cost of the first set and of a replacement.</p>
<h3>The visits before and after</h3>
<p>Some clinics give the first consultation free. Others charge for an orthodontic assessment. Ask if the scan is included and what happens to that money if you decide not to go ahead.</p>
<h3>Cleaning and whitening</h3>
<p>A hygienist visit usually costs ${h.r('hygienist')}, and home whitening trays ${h.r('whitening_home')}. Clinics like to add whitening to the end of an aligner plan. If it is “free”, check the total against clinics that do not offer it. If it is charged, the calculator above already adds it: full treatment with whitening usually comes to ${(() => { const t = h.M.total([{ soin: 'invisalign_full', q: 1 }, { soin: 'whitening_home', q: 1 }], 'IE')!; return h.M.plage(t.bas, t.haut, 'IE'); })()}. Remove the line if you do not want it.</p>
<h2>Aligners, braces or bonding</h2>
${h.tSoins(['invisalign_full', 'invisalign_lite', 'braces_metal', 'braces_ceramic', 'bonding'], 'Ways to straighten or disguise uneven teeth in Ireland. Bonding is per tooth.')}
<p>Metal braces are the cheaper way to move teeth a long distance. They stay on, so there is nothing to lose or leave at home. Aligners come out for meals and for brushing, which many adults prefer, but they only work while you wear them. If you know you will leave them in a drawer, you would pay more for a worse result. Our page on ${h.a('ie-braces-cost', 'braces prices')} lists the fixed options.</p>
<p>Bonding and ${h.a('ie-veneers-cost', 'veneers')} do not move anything. They cover. Bonding two front teeth usually costs ${h.r('bonding', 2)}, so it looks like a bargain beside a full course. It can hide a chip or a narrow gap. It cannot fix a bite, and the bonded teeth will need care later on.</p>
<h2>Tax relief, in money</h2>
<p>Orthodontics is on Revenue’s list of treatments that qualify (${h.src('ie_med2_yes', 'Revenue')}). The rate is ${h.v('ie_med2_rate')}%. Here is what that does to the published prices.</p>
${h.table(['Full Invisalign', 'You pay the clinic', 'Tax back', 'Real cost'], ([['Bottom of the usual range', R(h, 'invisalign_full').q1], ['Middle price', R(h, 'invisalign_full').milieu], ['Top of the usual range', R(h, 'invisalign_full').q3]] as Array<[string, number]>).map(([l, x]) => [l, h.eur(x), h.eur(x * h.v('ie_med2_rate') / 100), net(h, x)]), 'Invisalign after tax relief, with no insurance refund', ['l', 'r', 'r', 'r'])}
<p>The dentist signs Form Med 2, you keep it, and you claim online. If your health insurance refunds part of the treatment, relief applies only to the rest. A clinic that quotes a price “after tax relief” is showing you the last column. Compare it with the same column elsewhere, never with a full price. The claim itself is explained under ${h.a('ie-dental-tax-relief', 'Med 2 and PRSI')}.</p>
<h2>How to judge your own quote</h2>
<p>Type it in the calculator without the whitening line. Below ${h.eur(R(h, 'invisalign_full').q1)}, check that it covers both jaws, the retainers and any extra aligners. Above ${h.eur(R(h, 'invisalign_full').q3)}, ask if an orthodontist leads the treatment and how long it should last. A higher fee for a hard case can be fair. A higher fee for a short one needs a reason.</p>
<p>Do not rely on a price notice at reception to warn you. Aligners are not among the fees the Dental Council makes practices display (${h.src('ie_dc_not_listed', 'code of practice')}). Ask for a written plan, with the number of aligners and the total on the same page.</p>`,
});
