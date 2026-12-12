import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === 'braces_metal').sort((a, b) => a.min - b.min);
const px = (h: Helpers, qui: string) => { const l = L(h).find((x) => x.qui.startsWith(qui))!; return h.M.plage(l.min, l.max, 'CA'); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };
const sansType = (h: Helpers) => L(h).filter((l) => /not stated/.test(l.quoi)).length;

export default definePage({
  id: 'ca-braces-cost', pays: 'CA', slug: 'braces-cost', order: 3, groupe: 'smile', nav: 'Braces', card: 'Full orthodontic treatment for teenagers and adults.',
  postes: [{ soin: 'braces_metal', q: 1 }, { soin: 'hygienist', q: 2 }],
  faits: ['cdcp_orthodontics', 'metc_eligible', 'metc_ceiling_2026'],
  related: ['ca-invisalign-cost', 'ca-teeth-cleaning-cost', 'ca-tooth-extraction-cost', 'ca-canadian-dental-care-plan-cost'],
  title: 'Braces Cost Canada 2026: What Orthodontists Charge',
  description: 'Braces cost in Canada in 2026 for teenagers and adults: the usual price of a full course, what retainers and repairs add, and who can help with the bill.',
  h1: 'What braces cost in Canada, for teenagers and adults',
  intro: (h) => `A full course of braces usually costs ${h.r('braces_metal')} in Canada. The middle price is ${h.m('braces_metal')}, and the most expensive practice we read sits at ${h.eur(h.M.resume('braces_metal', 'CA')!.haut)}.`,
  resume: (h) => `A full course of braces usually costs ${h.r('braces_metal')} in Canada, with a middle price of ${h.m('braces_metal')}. We read ${h.n('braces_metal')}. One caution applies to the whole page: ${h.num(sansType(h))} of the ${h.num(L(h).length)} prices are for “braces” or “full treatment”, with no word on whether the brackets are metal, ceramic or something else. Metal is the standard choice, so we file them there, but ask which type your quote is for. Price follows time. A short course on mild crowding sits near the bottom of the range, while a two-year plan on a difficult bite sits near the top. A good quote covers the records, the brackets, every adjustment visit, removal and the first retainers. The federal dental plan does not offer orthodontics for now, so what remains is an employer plan, monthly payments and the medical expense tax credit.`,
  faqs: (h) => [
    { q: 'How much do braces cost per month in Canada?', a: 'It depends on the first payment and on the number of months, so there is no single figure. Take the total on your quote, remove the deposit, then divide by the months in the plan. Do that yourself even if the clinic gives you the monthly amount. If your result is lower than theirs, the difference is interest or a fee, and you are entitled to ask which one.' },
    { q: 'Do adults pay more than teenagers for braces in Canada?', a: `Most practices we read print one range for everyone. Totally Orthodontics in Calgary says so for aligners: same range for teenagers and adults. Adults can still end up with a larger bill, because they may need gum care, a crown or an extraction first. That work is not part of the orthodontic fee. Ask the dentist to list it before you sign with the orthodontist.` },
    { q: 'Is there any public help for a child’s braces in Canada?', a: `Not from the federal plan at the moment: its ${h.src('cdcp_orthodontics', 'coverage page')} says orthodontic services are not available. Provinces run their own programs for some children, and we have not checked those rules, so call your provincial health line. Braces do count as a ${h.src('metc_eligible', 'medical expense')} on the tax return of the family, once the year’s total passes the threshold.` },
    { q: 'Do I need a referral from my dentist to see an orthodontist?', a: 'The practices in our list invite people to book a first visit directly, and some clinics offer it free. Still, see your dentist first if it has been a while. Cavities and sore gums should be dealt with before brackets go on. Bring your recent X-rays with you, so that you are not charged for a new set that shows the same thing.' },
    { q: 'What if we move to another city during the treatment?', a: 'Ask this before you sign. The fee usually pays for the whole course, so if you leave halfway, part of it has not been earned. A clear contract says how the unused part is worked out and who sends your records to the next office. The new orthodontist will set a fee for finishing the case, and it may not match what you get back.' },
  ],
  body: (h) => `<h2>Published braces prices in Canada</h2>
${h.tCliniques('braces_metal', 'Full course of braces, lowest clinic first. Ranges sit at their midpoint.')}
<p>Look at how the list splits. The lower half is mostly “from” prices at general dental offices, plus one or two orthodontic practices. The top four are orthodontists who print a real range with a top end. Walt Orthodontics in Vaughan shows ${px(h, 'Walt')}. Form Ortho Co. in Windsor shows ${px(h, 'Form')}. Paradigm Orthodontics in Halifax shows ${px(h, 'Paradigm')}, the only dental price we could read in Atlantic Canada.</p>
<p>That does not prove that orthodontists cost twice as much. A “from” price is the bottom of a range whose top you cannot see. To compare fairly, ask the low-priced office for the highest fee it charged last year for a case like yours.</p>
<h2>What the fee should include</h2>
${h.table(['Practice', 'Price', 'What its page says'], L(h).filter((l) => l.quoi).map((l) => [l.qui, `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'CA')}`, l.quoi]), 'What Canadian practices write next to their braces price.', ['l', 'r', 'l'])}
<p>Family Braces in Calgary is the clearest of the group. Its price starts at ${px(h, 'Family')} and names records, repairs and retainers. Uptown Orthodontics in Saskatoon counts two sets of retainers in its ${px(h, 'Uptown')}. Beacon Hill in Burlington does something rare: it gives what its patients actually paid, ${px(h, 'Beacon')}, instead of a fee it hopes for.</p>
<p>Use those three as a checklist. If your own quote has no line for records, repairs or retainers, ask whether they are free or forgotten.</p>
<h2>Why two children in one family get different quotes</h2>
<p><strong>Time in braces.</strong> The main cost is the chair time of every adjustment visit. A plan that needs twice the visits cannot cost the same.</p>
<p><strong>Two phases.</strong> Some children start with a small device while baby teeth are still there, then have full braces later. Ask for the price of both phases at once. A first phase can look affordable until the second one is added.</p>
<p><strong>Teeth to remove.</strong> When there is no room, the plan may ask for extractions. Your dentist bills those, at ${h.r('extraction_simple')} for a simple one. The ${h.a('ca-tooth-extraction-cost', 'extraction page')} has the details.</p>
<p><strong>Type of bracket.</strong> Tooth-coloured brackets show less. We found no Canadian practice with its own price for them, so we cannot tell you the extra. Ask for the two totals side by side, and for what happens if a ceramic bracket breaks.</p>
<h2>The costs around the braces</h2>
<p>Teeth with brackets are hard to clean. Plan for regular cleanings during treatment, at ${h.r('hygienist')} a visit in our list. The calculator adds two of them, and the total becomes ${bill(h, ['braces_metal', 1], ['hygienist', 2])}. Your insurer may pay for those visits under basic care even if it pays nothing for the braces, so keep the two on separate invoices. More on that in ${h.a('ca-teeth-cleaning-cost', 'our cleaning guide')}.</p>
<p>Then come the small things: a mouthguard that fits over brackets for hockey, wax, special brushes, and a visit when a wire pokes out on a Friday night. Ask if emergency visits are in the fee. Ask also for the price of a lost retainer, because one will probably end up in a lunch tray.</p>
<h2>Braces or clear aligners?</h2>
${h.tSoins(['braces_metal', 'invisalign_full', 'invisalign_lite'], 'Braces and aligners in Canada, full or short treatment.')}
<p>On price alone, there is no winner. Aligners have a narrower usual range, partly because many clinics sell them as a package. Braces run wider at the top. The real difference is effort. Aligners only work while they are in the mouth, so a teenager who leaves them on the cafeteria table pays for a treatment that does not move. Braces stay on. If you are paying for someone else’s teeth, that is worth thinking about. Our ${h.a('ca-invisalign-cost', 'Invisalign page')} compares the packages.</p>
<h2>How families bring the bill down</h2>
<ol>
<li><strong>Check the lifetime limit.</strong> Orthodontic cover often has one amount for life, per person. If both parents have a plan, ask each insurer how the two work together.</li>
<li><strong>Ask for the cash price.</strong> Some offices lower the total if you pay at the start. Compare it with the sum of the monthly payments.</li>
<li><strong>Choose the tax year.</strong> The credit only counts spending above a threshold, never more than ${h.o('metc_ceiling_2026')} for 2026. A year with braces and glasses may pass it when a year with braces alone does not. The ${h.a('ca-canadian-dental-care-plan-cost', 'tax credit section')} shows how it works.</li>
<li><strong>Get a second plan, not just a second price.</strong> Ask two orthodontists what they would do and how long it would take. If one proposes extractions and the other does not, have each explain why.</li>
</ol>
<p>Last, be wary of a discount that ends tonight. Crowded teeth have been crowded for years. A week to think it over changes nothing, and a practice that is sure of its price will still offer it on Monday.</p>`,
});
