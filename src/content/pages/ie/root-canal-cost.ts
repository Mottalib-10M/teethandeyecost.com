import { definePage, type Helpers } from '../../../lib/guide-types';
type Bill = Parameters<Helpers['M']['total']>[0];
const R = (h: Helpers, s: Parameters<Helpers['r']>[0]) => h.M.resume(s, 'IE')!;
const T = (h: Helpers, x: Bill) => h.M.total(x, 'IE')!;
const de = (h: Helpers, x: Bill) => { const t = T(h, x); return h.M.plage(t.bas, t.haut, 'IE'); };
const apres = (h: Helpers, n: number) => h.eur(n * (1 - h.v('ie_med2_rate') / 100));
const SAUVER: Bill = [{ soin: 'root_canal_molar', q: 1 }, { soin: 'crown', q: 1 }];
const chez = (h: Helpers, qui: string) => { const l = h.M.LIGNES.filter((x) => x.pays === 'IE' && x.soin === 'root_canal_molar' && x.qui.startsWith(qui)); return h.M.plage(Math.min(...l.map((x) => x.min)), Math.max(...l.map((x) => x.max)), 'IE'); };
export default definePage({
  id: 'ie-root-canal-cost', pays: 'IE', slug: 'root-canal-cost', order: 5, groupe: 'teeth',
  nav: 'Root canal', card: 'Root canal fees by tooth, the crown that may follow, and the price of pulling the tooth instead.',
  postes: SAUVER,
  faits: ['ie_med2_rate', 'ie_med2_yes', 'ie_med2_no', 'ie_medcard_dental', 'ie_dc_minmax'],
  related: ['ie-dental-crown-cost', 'ie-dental-implants-cost', 'ie-dental-tax-relief'],
  title: 'Root Canal Cost Ireland 2026: Front Tooth to Molar',
  description: 'Root canal cost in Ireland in 2026 for a front tooth, a premolar or a molar, with specialist fees, the crown that often follows and what tax relief gives back.',
  h1: 'Root canal prices in Ireland, tooth by tooth',
  intro: (h) => `A root canal in Ireland usually costs ${h.r('root_canal_front')} for a front tooth and ${h.r('root_canal_molar')} for a molar. With a crown, a molar usually comes to ${de(h, SAUVER)}.`,
  resume: (h) => `The cost of a root canal in Ireland depends first on the tooth. A front tooth usually costs ${h.r('root_canal_front')}, a premolar ${h.r('root_canal_premolar')} and a molar ${h.r('root_canal_molar')}. The molar figure rests on ${h.n('root_canal_molar')}. Back teeth cost more because they have more canals to clean and fill. The fee seldom includes a crown, and a molar may need one afterwards: the two together usually come to ${de(h, SAUVER)}. Both qualify for income tax relief at ${h.v('ie_med2_rate')}%, which brings the middle total from ${h.eur(T(h, SAUVER).milieu)} down to ${apres(h, T(h, SAUVER).milieu)}. Taking the tooth out costs far less on the day, but putting in an implant later costs more than saving it. A medical card covers root canal treatment on front teeth only, once a year. Specialists charge more than general dentists, and some add a consultation.`,
  faqs: (h) => [
    { q: 'Does the medical card cover a root canal in Ireland?', a: `For a front tooth, yes, with limits: one first-stage root canal a year for card holders aged 16 or over (${h.src('ie_medcard_dental', 'Citizens Information')}). Back teeth are not covered. If a molar is the problem, the card would cover taking it out. Ask the dentist to price the private root canal too, so that you choose with both answers in front of you.` },
    { q: 'How much does a specialist charge for a root canal?', a: `More than a general dentist at the same practice, in every price list that shows both. The highest molar fee we read is ${h.eur(R(h, 'root_canal_molar').haut)}, with an endodontist, plus a separate consultation. For a simple front tooth, a general dentist is the normal choice. For a molar with curved canals or a second attempt, ask who does this work most often.` },
    { q: 'Do I always need a crown after a root canal?', a: `Not always. A front tooth with most of its structure left may only need a filling. A molar takes the force of chewing, so dentists often advise a crown. Ask how much sound tooth remains, and what could happen without one. The answer matters, because a crown adds ${h.r('crown')} to the bill.` },
    { q: 'Can I pay for the root canal now and the crown later?', a: 'Often you can, and it spreads the cost over two bills. Ask how long the temporary filling is meant to last and what the risk is if you wait. Put the date of the crown on the plan before you leave. If the tooth breaks in the meantime, you could lose both the tooth and the money spent on the root.' },
    { q: 'Why was I charged again for the same tooth?', a: 'Check if the first bill was for an emergency visit or a first stage, where the dentist opens the tooth to stop the pain. The full treatment may be billed later, over one or more visits. A repeat treatment of an old root canal is a new job, and usually a harder one. Ask for a list of the stages with a price for each.' },
  ],
  body: (h) => `<h2>Root canal cost in Ireland: the tooth sets the price</h2>
${h.tSoins(['root_canal_front', 'root_canal_premolar', 'root_canal_molar'], 'Root canal treatment in Ireland, by position of the tooth')}
<p>Fee pages name these differently. “Anterior”, “incisor” and “single root” mean a front tooth. “Double root” or “side tooth” points to a premolar. “Three or more roots” is a molar. One Blackrock clinic prints one band for all teeth, so its front-tooth price cannot be read from the page.</p>
<p>Moving from a front tooth to a molar adds ${h.eur(R(h, 'root_canal_molar').milieu - R(h, 'root_canal_front').milieu)} at the middle price. If your quote looks high, check first that you are reading the right line. Ask the dentist for the number of the tooth and write it down.</p>
<details><summary>Open the molar price at each of the ${R(h, 'root_canal_molar').n} clinics</summary>${h.tCliniques('root_canal_molar', 'Molar root canal, in order of each clinic’s middle price')}</details>
<h2>General dentist, microscope or specialist</h2>
<p>This is the second thing that moves the fee. Some practices print two or three prices for the same molar: the general dentist, then an advanced or microscope version, then a specialist. One group’s general dentists charge ${chez(h, 'Truly')} for a molar, depending on the case, and its specialists are listed apart. Our table keeps the general price where a clinic shows both.</p>
<p>So a quote from an endodontist should not be judged against the cheapest clinic. Compare it with the top of the range, then ask two things. Is the consultation charged on top? Does the fee include the filling that closes the tooth? On one Carlow fee page, the X-rays and the routine filling are included. Most pages say nothing.</p>
<p>There is a cheaper route for people with time. The dental school and hospital in Cork lists lower fees when the work is done by a registrar or by a student under supervision. Ask about the wait and about the number of visits. It will not suit a tooth that hurts today.</p>
<h2>Save the tooth or pull it: the two bills</h2>
<p>An extraction seems the cheap answer. It is, if you will live with the gap. Here are the full paths for one molar.</p>
${h.table(['Path', 'Usual total', 'Middle total', 'Middle after tax relief'], [
    ['Root canal only', h.r('root_canal_molar'), h.m('root_canal_molar'), apres(h, R(h, 'root_canal_molar').milieu)],
    ['Root canal and crown', de(h, SAUVER), h.eur(T(h, SAUVER).milieu), apres(h, T(h, SAUVER).milieu)],
    ['Extraction, gap left open', h.r('extraction_simple'), h.m('extraction_simple'), `${h.m('extraction_simple')} (no relief)`],
    ['Extraction, then a partial denture', de(h, [{ soin: 'extraction_simple', q: 1 }, { soin: 'denture_partial', q: 1 }]), h.eur(T(h, [{ soin: 'extraction_simple', q: 1 }, { soin: 'denture_partial', q: 1 }]).milieu), `${h.eur(T(h, [{ soin: 'extraction_simple', q: 1 }, { soin: 'denture_partial', q: 1 }]).milieu)} (no relief)`],
    ['Extraction, then an implant with its crown', de(h, [{ soin: 'extraction_simple', q: 1 }, { soin: 'implant_single', q: 1 }]), h.eur(T(h, [{ soin: 'extraction_simple', q: 1 }, { soin: 'implant_single', q: 1 }]).milieu), h.eur(R(h, 'extraction_simple').milieu + R(h, 'implant_single').milieu * (1 - h.v('ie_med2_rate') / 100))],
  ], 'One painful molar: what each path costs in Ireland', ['l', 'r', 'r', 'r'])}
<p>Two results stand out. Saving a molar with a root canal and a crown costs less than replacing it with an implant, before and after tax. And a partial denture beats both on price, though you have to take it out to clean it. A wisdom tooth is a special case. Nobody needs to replace it, so pulling it is often the sensible bill.</p>
<p>Money is only half of the question. Ask the dentist how likely the root canal is to last on this tooth. If the tooth is cracked below the gum, a low chance of success changes the sum: you could pay for the root canal, the crown and later the ${h.a('ie-dental-implants-cost', 'implant')} as well.</p>
<h2>Lines to look for on the quote</h2>
<ul>
<li><strong>The closing filling.</strong> If it is separate, a white filling usually costs ${h.r('filling_white')}.</li>
<li><strong>A post or a core.</strong> This gives the crown something to grip. We have no price range for it, so ask for the clinic’s own.</li>
<li><strong>X-rays.</strong> A small one usually costs ${h.r('xray_small')}. Several are taken during the treatment, and they may already be in the fee.</li>
<li><strong>The crown.</strong> Some quotes mention it only in conversation. Have it added with a price. Our list of ${h.a('ie-dental-crown-cost', 'crown prices')} shows what each clinic charges.</li>
</ul>
<h2>Read the maximum, not the minimum</h2>
<p>Out of ${R(h, 'root_canal_molar').n} clinics with a molar price, ${R(h, 'root_canal_molar').des} write “from” online. On the notice inside an Irish practice, that is not enough. Root canal is one of the treatments for which the Dental Council wants both a minimum and a maximum on display (${h.src('ie_dc_minmax', 'code of practice')}). We did not establish that websites fall under the same rule.</p>
<p>Use it in a simple way. Ask at reception: “What is the maximum on your notice for a molar?” Then ask the dentist what would push your tooth to that figure. You will know the worst case before anyone starts drilling.</p>
<h2>Tax relief works here</h2>
<p>Revenue lists root canal treatment among the dental work that qualifies (${h.src('ie_med2_yes', 'dental expenses')}). The crown qualifies as well. A simple extraction and a plain filling do not (${h.src('ie_med2_no', 'same page')}). On the middle bill for a molar and its crown, ${h.eur(T(h, SAUVER).milieu * h.v('ie_med2_rate') / 100)} comes back, provided you paid at least that much income tax. Ask for a signed Form Med 2, and see ${h.a('ie-dental-tax-relief', 'how to claim it')}.</p>
<h2>When not to shop around</h2>
<p>Toothache with a swollen face or a fever is not a price question. Ring a dentist today, or an emergency service if you cannot get one. The first visit deals with the pain and the infection. Once that is done, you can ask for the written plan and compare it calmly.</p>`,
});
