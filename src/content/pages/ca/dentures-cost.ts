import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers, s: Soin) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === s).sort((a, b) => a.min - b.min);
const px = (h: Helpers, s: Soin, qui: string, quoi = '') => { const l = L(h, s).find((x) => x.qui.startsWith(qui) && x.quoi.includes(quoi))!; return h.M.plage(l.min, l.max, 'CA'); };
/** Upper + lower of one Dentures Direct model: low and high of the line are the two jaws. */
const paire = (h: Helpers, quoi: string) => { const l = L(h, 'denture_full_arch').find((x) => x.qui.startsWith('Dentures Direct') && x.quoi.includes(quoi))!; return h.eur(l.min + l.max); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };
const n = (h: Helpers, s: Soin) => h.num(h.M.resume(s, 'CA')!.n);

export default definePage({
  id: 'ca-dentures-cost', pays: 'CA', slug: 'dentures-cost', order: 9, groupe: 'teeth', nav: 'Dentures', card: 'Full and partial dentures, per jaw, and the federal plan’s limits.',
  postes: [{ soin: 'extraction_simple', q: 4 }, { soin: 'denture_full_arch', q: 2 }],
  faits: ['cdcp_denture_complete', 'cdcp_denture_partial_acrylic', 'cdcp_denture_partial_cast', 'cdcp_implants', 'cdcp_income_limit', 'cdcp_grids', 'metc_eligible'],
  related: ['ca-dental-implants-cost', 'ca-tooth-extraction-cost', 'ca-canadian-dental-care-plan-cost', 'ca-home'],
  title: 'Dentures Cost Canada 2026: Full, Partial, Upper, Lower',
  description: 'Dentures cost in Canada in 2026 for a full or partial set: what two denture clinics publish, why upper and lower differ, and how often the federal plan pays.',
  h1: 'Denture prices in Canada: one jaw, both jaws or a few teeth',
  intro: (h) => `A full denture costs ${h.bh('denture_full_arch')} per jaw at the ${n(h, 'denture_full_arch')} Canadian denture clinics we could read. That is too few to call it a national price, so get a local quote.`,
  resume: (h) => `Very few Canadian clinics publish a complete price for dentures. We could read ${n(h, 'denture_full_arch')}, Dentures Direct in Toronto and Alberta Dentures in Calgary, and they charge ${h.bh('denture_full_arch')} for a full denture on one jaw. A partial denture, which fills the gaps between teeth you still have, costs ${h.bh('denture_partial')} at the same clinics, depending on the material. Other offices print a price but add the laboratory on top, or offer care given by students, and we left both out. Remember that prices are per jaw: if you have lost your upper and lower teeth, you need two. Extractions, a temporary set and later refits are often separate. The federal dental plan can pay toward dentures for people under its income limit, with a fixed number of months before it pays again for the same jaw. It does not pay for implants that hold a denture in place.`,
  faqs: (h) => [
    { q: 'Why does a lower denture cost more than an upper one?', a: `Dentures Direct in Toronto shows it clearly: for its standard model the upper jaw is at the low end of ${px(h, 'denture_full_arch', 'Dentures Direct', 'standard')}, and the lower is at the high end. The page does not give the reason. A lower denture has less gum to rest on and moves more, so fitting it can take more work. Ask for both prices apart, even if you only need one now.` },
    { q: 'Should I see a denturist or a dentist for dentures in Canada?', a: 'Both clinics with a full price in our table are denture clinics, which make and fit the plates themselves. A dentist is still needed if teeth have to be pulled or if the gums need care. If you go to a denture clinic first, ask which of those steps it cannot do and who it sends people to. Then add the two bills before you compare with a dental office that does it all.' },
    { q: 'How often does the federal dental plan replace dentures?', a: `The ${h.src('cdcp_denture_complete', 'benefits guide')} allows one complete denture per jaw every ${h.v('cdcp_denture_complete')} months. For partials, it is every ${h.v('cdcp_denture_partial_acrylic')} months in acrylic and every ${h.v('cdcp_denture_partial_cast')} months in cast metal. Temporary and immediate dentures follow other rules. If yours breaks or is lost before that, do not count on the plan for a new one: ask about a repair first.` },
    { q: 'Can I get dentures the same day my teeth are pulled?', a: 'Some clinics prepare a set in advance and fit it right after the extractions, so you never go without teeth. It is called an immediate denture. Your gums then shrink as they heal, so that set will need to be refitted or replaced. Ask for three prices: the first set, the refit, and the final set. We found no Canadian page that shows all three together.' },
    { q: 'What does it cost to look after dentures once I have them?', a: 'Plan for refits, called relines, because the jaw changes shape over the years and the plate starts to move. Add the odd repair and a check of your gums. We do not have enough Canadian prices to give a figure. Ask the clinic what a reline and a broken tooth cost today, and whether the first adjustments are free. Most sore spots show up in the first weeks.' },
  ],
  body: (h) => `<h2>The denture prices we could read</h2>
${h.tCliniques('denture_full_arch', 'Full denture for one jaw in Canada, at clinics that show a complete price.')}
${h.table(['Clinic', 'Type', 'Price', 'What its page says'], (['denture_full_arch', 'denture_partial'] as Soin[]).flatMap((s) => L(h, s).map((l) => [l.qui, s === 'denture_partial' ? 'Partial' : 'Full', h.M.plage(l.min, l.max, 'CA'), l.quoi.replace(/\b\d{3,4}\b/g, (x) => h.eur(Number(x)))])), 'Each denture model with a published price in Canada.', ['l', 'l', 'r', 'l'])}
<p>Two clinics are a starting point, not a market. They are useful because they sell dentures all day and print a firm figure. Use them to test a quote, and expect your own town to differ.</p>
<p>Where a line shows two amounts, the lower one is for the upper jaw and the higher one for the lower jaw. At Dentures Direct, a standard set for both jaws adds up to ${paire(h, 'standard')}, and the precision model to ${paire(h, 'precision')}.</p>
<h2>Full or partial: what you are choosing between</h2>
<p><strong>A full denture</strong> replaces every tooth of one jaw. The upper one holds by suction on the palate. The lower one sits on a narrow ridge, and most complaints are about that one.</p>
<p><strong>A partial denture in acrylic</strong> is the light option. Alberta Dentures in Calgary lists it at ${px(h, 'denture_partial', 'Alberta')} and Dentures Direct at ${px(h, 'denture_partial', 'Dentures Direct', 'acrylic')}, both without clasps. Ask what clasps add, since many mouths need them.</p>
<p><strong>A partial in cast metal</strong> is thinner and stronger. Dentures Direct charges ${px(h, 'denture_partial', 'Dentures Direct', 'cast metal')}. It costs much more than the acrylic one, so ask two things: how long each is likely to last in your mouth, and whether a tooth can be added later if you lose another.</p>
<h2>The bill when teeth still have to come out</h2>
<p>Many people who need full dentures have a few teeth left. A simple extraction is usually ${h.r('extraction_simple')} each. With four teeth to pull and a full denture for both jaws, our Canadian prices give ${bill(h, ['extraction_simple', 4], ['denture_full_arch', 2])}. That is the case already typed in the calculator. Change the number of teeth to match yours.</p>
<p>Ask for a price for the group. Pulling four teeth in one visit takes less time than four visits. If some need surgery, the fee is higher, as the ${h.a('ca-tooth-extraction-cost', 'extraction page')} explains.</p>
<p>Before you agree to lose the last teeth, ask which of them could hold a partial. Two sound teeth in a lower jaw can keep a plate steady. They are worth more to you than their price.</p>
<h2>“Plus lab” and other reasons quotes do not match</h2>
<p>Some dental offices in Alberta and Ontario show a denture fee, then say the lab is extra. The plate, the teeth and the technician’s work are the larger part of a denture, so the final bill can be far from the first number. Ask for the fee with everything in it.</p>
<p>Then look for these items:</p>
<ul>
<li>the impressions and the try-in with wax teeth;</li>
<li>the number of free adjustments after you take the plate home;</li>
<li>the quality of the teeth, since standard and precision models do not look or wear the same;</li>
<li>a spare set, if you cannot go a day without;</li>
<li>a soft lining, if your gums are thin.</li>
</ul>
<p>Teaching clinics in Edmonton and Saskatoon make dentures for lower fees. We keep those out of our range because students do the work under supervision. If you live close by, ask about the wait.</p>
<h2>What the Canadian Dental Care Plan does for dentures</h2>
<p>This is one of the treatments where the plan matters most. You may qualify if your adjusted family net income is below ${h.o('cdcp_income_limit')} and you have no access to dental insurance. The plan pays according to its own fee for each province. We could not open those fee tables, which Sun Life hosts, so we give no amount. The government’s ${h.src('cdcp_grids', 'page for dental offices')} says where they are, and your clinic can look up your case.</p>
<p>Ask the clinic one question: “What will I pay, after the plan, with your fee?” The answer has two parts, your co-payment and any amount above the plan’s fee. A denture clinic that accepts the plan’s fee as full payment can leave you with much less to pay than one that does not. Our page on ${h.a('ca-canadian-dental-care-plan-cost', 'the plan and your share')} shows the sum.</p>
<h2>Is it worth paying for implants to hold it?</h2>
<p>Two or more implants can stop a lower denture from moving. The federal plan ${h.src('cdcp_implants', 'does not pay for implants')}, so that part is yours. A full jaw fixed on implants runs from ${h.bh('implant_all_on_4')} at the four clinics that publish a price. A removable plate clipped on two implants should cost less than that, but we found no clear Canadian price for it.</p>
<p>A sensible order is to try a well-made denture first. If you cannot eat with it after the adjustments, you will know that the implants solve a real problem. See ${h.a('ca-dental-implants-cost', 'the implant prices')} before you decide. Either way, dentures and implants both count as ${h.src('metc_eligible', 'medical expenses')} on your tax return.</p>`,
});
