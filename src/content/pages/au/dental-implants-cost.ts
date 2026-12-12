import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = L(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1].replace(/,/g, ''))); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;

export default definePage({
  id: 'au-dental-implants-cost', pays: 'AU', slug: 'dental-implants-cost', order: 1, groupe: 'teeth', nav: 'Dental implants', card: 'One implant with its crown, clinic by clinic, and the scan, graft and sedation around it.',
  postes: [{ soin: 'checkup_new', q: 1 }, { soin: 'implant_single', q: 1 }],
  faits: ['extras_waiting', 'cdbs_exclusions', 'ada_items', 'adf_672'],
  related: ['au-all-on-4-cost', 'au-dentures-cost', 'au-tooth-extraction-cost', 'au-dental-crown-cost'],
  title: 'Dental Implants Cost Australia 2026: Price With Crown',
  description: 'Dental implants cost in Australia in 2026: the price of one implant with its crown at named clinics, what the adverts leave out, and how to compare quotes.',
  h1: 'Dental implants cost in Australia: the whole tooth',
  intro: (h) => `Dental implants in Australia usually cost ${h.r('implant_single')} for one tooth, crown included. The lowest price we read is ${h.eur(R(h, 'implant_single').bas)} and it is for members only.`,
  resume: (h) => `One dental implant with its crown usually costs ${h.r('implant_single')} in Australia, and the middle price is ${h.m('implant_single')}, in Australian dollars. We read ${h.n('implant_single')}, so your final bill can be higher than the figure that caught your eye. An implant tooth has three parts: a screw in the jaw, a connector, and the crown that you see. A cheap advert may be for the screw alone. A scan, a bone graft, sedation and removing the old tooth can each add a line. Perth Prime Dental, for one, prices a graft from ${dit(h, 'implant_single', 'Perth', /graft from \$(\d+)/)}, and Winthrop Village Dental bills the 3D scan at ${dit(h, 'implant_single', 'Winthrop', /scan \$(\d+)/)}. Before you compare two clinics, put both quotes on the same footing: scan, surgery, connector, crown and the visits after. If a tooth can still be saved, price that first, since a root canal and a crown may come to less.`,
  faqs: (h) => [
    { q: 'What does “implant from” mean in an Australian advert?', a: `It is the lowest amount the clinic will charge, for the simplest case. It may also cover the screw and nothing above it. The clinics in our table give a price with the crown, or print enough to add one up. If an advert is far below ${h.eur(R(h, 'implant_single').bas)}, ask one question by email: “Does this include the abutment and the crown?” The abutment is the connector between the two.` },
    { q: 'Will my extras cover pay for a dental implant?', a: `It depends on the policy, so ask the fund and not the clinic. Implants are usually treated as major dental work, and waiting periods for major items are generally ${h.src('extras_waiting', '12 months or more')}. Give the fund the three item numbers on your quote. It may refund the crown and refuse the screw. Ask for the answer in dollars, and for what is left of your yearly limit.` },
    { q: 'Is it cheaper to replace three teeth with two implants?', a: `It can be. Three teeth in a row may be carried by two implants with a bridge between them, which saves one screw and one operation. We found no Australian price for that exact plan, so we cannot print one. What you can do is ask for both versions on the same quote. Three separate implants usually cost ${h.r('implant_single', 3)}, which gives you the figure to beat.` },
    { q: 'How long is the gap between surgery and the final crown?', a: 'Your dentist decides that after the scan, and it can take months, because the bone has to hold the screw first. For your budget it has one useful effect: the bill often comes in two parts. Ask for the date and amount of each. Ask as well what you will wear in the meantime if the tooth shows when you smile, and if that temporary tooth is in the price.' },
    { q: 'What if I move interstate before the implant is finished?', a: `Get the make and size of the implant in writing on the day it is placed. Another dentist needs that to order parts that fit. Then ask what you have paid for and what is still owed. A crown alone usually costs ${h.r('crown')}, but fitting one on somebody else’s implant may be priced differently, so have the new clinic quote before you cancel the old one.` },
  ],
  body: (h) => `<h2>Dental implants cost in Australia, clinic by clinic</h2>
${h.tCliniques('implant_single', 'One implant with its crown.')}
<p>The first line needs a warning. Value Dental Centres prints a price for members, who pay ${dit(h, 'implant_single', 'Value', /\(\$(\d+) a year/)} a year. It includes all three parts. A graft there adds ${dit(h, 'implant_single', 'Value', /grafting \$(\d+)/)} or more.</p>
<p>At the other end, Smile Solutions in Melbourne gives surgery and crown as two separate amounts, and the sum is the highest on the list. A dear total that is spelled out is easier to trust than a cheap one that is not. You at least know what to question.</p>
<h2>Same word, different contents</h2>
${h.table(['Clinic', 'Scan', 'Bone graft'], [
    ['Civic Gentle, Canberra', 'Included', 'Extra'],
    ['Hobart Dental & Implant Centre', 'Extra', 'Not stated'],
    ['Winthrop Village, Perth', `Extra, ${dit(h, 'implant_single', 'Winthrop', /scan \$(\d+)/)}`, 'Extra, and so is sedation'],
    ['Perth Prime', 'Not stated', `Extra, from ${dit(h, 'implant_single', 'Perth', /graft from \$(\d+)/)}`],
    ['Value Dental Centres', 'Not stated', `Extra, from ${dit(h, 'implant_single', 'Value', /grafting \$(\d+)/)}`],
    ['Smile Solutions, Melbourne', 'Not stated', 'Quoted apart'],
  ], 'What clinics say about two common extras. “Not stated” means: ask.', ['l', 'l', 'l'])}
<p>No clinic here promises a graft in the price, and that makes sense. Nobody knows if you need one before seeing the scan. So treat the first quote as provisional until the scan is done, then ask for a new one with a fixed total.</p>
<p>Fix Dental in Brisbane shows something else: ${dit(h, 'implant_single', 'Fix', /\$([\d,]+) back/)} for a back tooth and ${dit(h, 'implant_single', 'Fix', /\$([\d,]+) front/)} for a front one. A front tooth must match its neighbours, and the crown takes more work. If your quote is for a molar, check you are not being charged the front-tooth price.</p>
<h2>How the bill splits into two</h2>
<p>At the clinics that print both halves, this is what the operation and the crown cost.</p>
${h.table(['Clinic', 'Implant part', 'Crown part'], [
    ['Hobart Dental & Implant Centre', dit(h, 'implant_single', 'Hobart', /Implant \$([\d,]+)/), dit(h, 'implant_single', 'Hobart', /crown \$([\d,]+)/)],
    ['Gorgeous Smiles, Melbourne', dit(h, 'implant_single', 'Gorgeous', /abutment \$([\d,]+)/), dit(h, 'implant_single', 'Gorgeous', /crown \$([\d,]+)/)],
    ['Smile Solutions, Melbourne', `from ${dit(h, 'implant_single', 'Smile Solutions', /Surgery \$([\d,]+)/)}`, `from ${dit(h, 'implant_single', 'Smile Solutions', /crown from \$([\d,]+)/)}`],
  ], 'The two halves of an implant tooth.', ['l', 'r', 'r'])}
<p>The crown is more than a third of the bill at each of them. That is the part a low advert tends to drop. It is also the part that arrives months later, when you are no longer comparing anything. If your paper shows a single amount near the middle column, you are probably looking at half a tooth.</p>
<p>Gorgeous Smiles also shows how websites age: another page of the same clinic gives a lower total. Take a copy of the page that shows the price you like, and bring it with you.</p>
<h2>More than one missing tooth</h2>
${h.tQuantites('implant_single', [1, 2, 3, 4, 6], 'Separate implants, each with its own crown.')}
<p>Past four or so in one jaw, separate implants stop making sense on price. A full row of teeth on four implants usually costs ${h.r('implant_all_on_4')} for that jaw. The ${h.a('au-all-on-4-cost', 'All-on-4 page')} explains when the comparison is fair. It means losing the teeth that are left, so it is not a shortcut for someone with three gaps.</p>
<h2>When a cheaper answer does the job</h2>
<p><strong>Keep the tooth.</strong> If it has not come out yet, ask for the price of saving it. A molar root canal runs from ${h.bh('root_canal_molar')} at the few clinics that print one, and a crown on top is usually ${h.r('crown')}. At middle prices the pair comes to ${h.eur(R(h, 'root_canal_molar').milieu + R(h, 'crown').milieu)}, against ${h.m('implant_single')} for the implant, before you pay for ${h.a('au-tooth-extraction-cost', 'the extraction')}.</p>
<p><strong>Use a bridge.</strong> A three-unit bridge fills one gap by leaning on the two teeth beside it. Our few prices give ${h.eur(R(h, 'bridge_unit').bas * 3)} to ${h.eur(R(h, 'bridge_unit').haut * 3)} for three units. If those two teeth need crowns anyway, the bridge is worth pricing. If they are healthy, they would be cut down for it.</p>
<p><strong>Wear a partial denture.</strong> It usually costs ${h.r('denture_partial')} and can replace several teeth at once. It comes out at night. Some people use one for a year while they save for implants. The ${h.a('au-dentures-cost', 'dentures page')} compares the materials.</p>
<h2>Is Australia’s children’s dental scheme any use here?</h2>
<p>For a teenager who lost a front tooth, do not count on it for anything done for looks or in a hospital: the scheme ${h.src('cdbs_exclusions', 'rules those out')}. We have not read a line on implants as such, so ask Services Australia before you plan around it. A dentist may also want to wait until the jaw has finished growing.</p>
<h2>What to settle before you sign</h2>
<ul>
<li>The total with every part, and the highest total if a graft is needed.</li>
<li>Who places the screw and who makes the crown. With two practices, you need two quotes.</li>
<li>The type of sedation, its price, and who gives it.</li>
<li>What the clinic will do, and charge, if the implant does not hold.</li>
<li>The price of the yearly check on the implant.</li>
</ul>
<p>Then type the lines into the calculator. A quote under ${h.eur(R(h, 'implant_single').q1)} for the complete tooth deserves a second look at the contents. Over ${h.eur(R(h, 'implant_single').q3)}, the clinic should be able to point to the reason, such as a graft or a specialist. If it cannot, pay for one more consultation. On a bill like this, that is cheap advice.</p>`,
});
