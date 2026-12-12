import { definePage, type Helpers } from '../../../lib/guide-types';
const net = (h: Helpers, x: number) => h.eur(x * (1 - h.v('ie_med2_rate') / 100));
const mil = (h: Helpers, ...s: Array<[Parameters<Helpers['r']>[0], number]>) => h.M.total(s.map(([soin, q]) => ({ soin, q })), 'IE')!;
const chez = (h: Helpers, qui: string) => { const l = h.M.LIGNES.filter((x) => x.pays === 'IE' && x.soin === 'implant_single' && x.qui.startsWith(qui)); return h.M.plage(Math.min(...l.map((x) => x.min)), Math.max(...l.map((x) => x.max)), 'IE'); };
const note = (h: Helpers, re: RegExp) => h.M.cliniques(new Set(h.M.LIGNES.filter((x) => x.pays === 'IE' && x.soin === 'implant_single' && re.test(x.quoi)).map((x) => x.qui)).size);
export default definePage({
  id: 'ie-dental-implants-cost', pays: 'IE', slug: 'dental-implants-cost', order: 1, groupe: 'teeth',
  nav: 'Dental implants', card: 'One implant with its crown, a full jaw, and the bridge or denture you could choose instead.',
  postes: [{ soin: 'extraction_surgical', q: 1 }, { soin: 'implant_single', q: 1 }],
  faits: ['ie_med2_rate', 'ie_med2_yes', 'ie_med2_no', 'ie_dc_not_listed', 'ie_medcard_dental'],
  related: ['ie-dental-crown-cost', 'ie-root-canal-cost', 'ie-dental-tax-relief'],
  title: 'Dental Implants Cost Ireland 2026: Clinic Prices Listed',
  description: 'Dental implants cost in Ireland in 2026: what clinics charge for one implant with its crown or a full jaw, which extras they bill apart and what tax gives back.',
  h1: 'What a dental implant costs in Ireland, crown included',
  intro: (h) => `One implant with its crown usually costs ${h.r('implant_single')} in Ireland, with a middle price of ${h.m('implant_single')}. Scans and bone grafts are often charged on top.`,
  resume: (h) => `A single dental implant in Ireland, with the crown on top, usually costs ${h.r('implant_single')}. The middle price is ${h.m('implant_single')}. These figures come from ${h.n('implant_single')}, all read on clinic websites. A full jaw on four or more implants usually costs ${h.r('implant_all_on_4')}, from ${h.n('implant_all_on_4')}. Clinics that publish the surgery and the crown as two separate fees are left out, because adding them up for you would be guesswork. The advertised price rarely covers everything: a 3D scan, the surgeon’s consultation, a bone graft and sedation can each have their own line. Implants qualify for income tax relief at ${h.v('ie_med2_rate')}%, so the middle price falls to ${net(h, h.M.resume('implant_single', 'IE')!.milieu)} if you paid enough tax. A medical card does not list implants among its dental treatments. Before you compare two clinics, check that both quotes end with a finished tooth, not a metal screw.`,
  faqs: (h) => [
    { q: 'Why do some Irish clinics advertise a much cheaper implant?', a: `The price may stop at the surgery. An implant is a screw in the bone, a connecting piece and a crown, and each can be sold alone. It may also be the entry level: one group with several branches publishes ${chez(h, 'Truly')} for the complete tooth, depending on the level you pick. Ask which level the advert describes, and ask for the price of the finished tooth in writing.` },
    { q: 'Is a bridge cheaper than an implant in Ireland?', a: `Not by much. A bridge that replaces one tooth usually needs three units: the gap and a support on each side. That comes to ${h.r('bridge_unit', 3)}, against ${h.r('implant_single')} for an implant with its crown. The real difference is in your mouth, because the teeth next to the gap are prepared to carry the bridge. If those teeth already need crowns, the bridge can make more sense.` },
    { q: 'Does the medical card pay for dental implants?', a: `Implants are not among the treatments listed for adult card holders. The list covers an exam, extractions, some fillings, a yearly clean and one front-tooth root canal, and dentures need approval first (${h.src('ie_medcard_dental', 'Citizens Information')}). If you have a card and a missing tooth, ask your dentist about applying for a denture before you price an implant privately.` },
    { q: 'How much would two or three implants cost?', a: `Multiplying the usual price gives ${h.r('implant_single', 2)} for two and ${h.r('implant_single', 3)} for three. Use that as a starting point. The scan and the consultation are done once, so they should not be charged per tooth. Three missing teeth in a row may also need only two implants with a bridge between them. Ask the clinic to price both plans.` },
    { q: 'Should I pay for the whole implant before surgery?', a: 'Ask for stages instead. The work falls into natural steps: assessment, surgery, then the crown once the bone has healed. A payment at each step keeps the rest of your money in your hands if the plan changes. Have the clinic write down what you would owe if the implant does not hold, and who pays for the second attempt.' },
  ],
  body: (h) => `<h2>Dental implants cost in Ireland, clinic by clinic</h2>
<p>Every price below is for a finished tooth: implant, connecting piece and crown. The list is short, and ${h.M.resume('implant_single', 'IE')!.des} of the clinics write “from”. Use it to place your quote, not to prove that a clinic is wrong.</p>
${h.tCliniques('implant_single', 'Implant with its crown, per tooth, in order of each clinic’s middle price')}
<p>The order depends on the middle of each clinic’s own range. That matters for the first row: its lowest level is far below every other price here, and its highest level is close to the rest. If you were quoted the low end of such a range, find out what changes between levels. It may be the brand of implant, the kind of crown or the person who operates.</p>
<h2>Lines that are missing from the headline price</h2>
<p>We noted what each fee page says beside its implant price. These are the gaps to look for in your own quote.</p>
<ul>
<li><strong>The scan.</strong> ${note(h, /CT|scan/)} put a 3D scan or the scan-based assessment on its own line. One scan should serve the whole plan.</li>
<li><strong>The bone graft.</strong> ${note(h, /graft/)} say it costs extra. Nobody can promise you will not need one before seeing the scan, so ask for the graft price now, as an “if needed” line.</li>
<li><strong>The consultation.</strong> Some clinics charge for the meeting with the surgeon, others offer the first visit free. Ask whether the fee is taken off the bill if you go ahead.</li>
<li><strong>The visible tooth.</strong> A crown for a front tooth can cost more than one for the back. One clinic’s standard price covers back teeth only, with a dearer version where the tooth shows.</li>
<li><strong>The old tooth.</strong> If a root is still there, it has to come out. A surgical extraction usually costs ${h.r('extraction_surgical')}, a simple one ${h.r('extraction_simple')}.</li>
</ul>
<p>The calculator above starts with a surgical extraction and one implant. Together they usually come to ${h.M.plage(mil(h, ['extraction_surgical', 1], ['implant_single', 1]).bas, mil(h, ['extraction_surgical', 1], ['implant_single', 1]).haut, 'IE')}, before any scan or graft. Change the first line if your tooth is already gone.</p>
<h2>A whole jaw: when one price replaces many</h2>
<p>Replacing every tooth one by one would make no sense: six single implants alone would come to ${h.r('implant_single', 6)}. Clinics offer a full arch instead, where a bridge sits on four or more implants. It is sold per jaw. Two pages we read did not repeat “per arch” beside the amount, so ask that question first.</p>
${h.tCliniques('implant_all_on_4', 'Full arch on implants, as published')}
<p>The gap between clinics is wide because the teeth differ. Some prices are for acrylic teeth, others for zirconia or porcelain, and the number of implants changes too. Ask whether the first set is temporary and whether the final set is in the price. With only ${h.M.resume('implant_all_on_4', 'IE')!.n} clinics, one more fee page could move this range.</p>
<h2>Bridge, denture or implant for one gap</h2>
${h.table(['Way to fill one gap', 'Usual price', 'Tax relief?'], [['Implant with its crown', h.r('implant_single'), 'Yes'], ['Bridge of three units', h.r('bridge_unit', 3), 'Yes'], ['Partial denture', h.r('denture_partial'), 'No']], 'Three ways to replace a single missing tooth in Ireland', ['l', 'r', 'l'])}
<p>A partial denture is the cheap way to close a gap, and one denture can replace several teeth for one fee. The low prices are for acrylic; metal-based ones cost more. You take it out to clean it, and some people never get used to that. If money is tight today, a denture can fill the space while you save, but tell the dentist that an implant is the long-term plan.</p>
<p>If your tooth is damaged but still there, stop before you price any of these. A back-tooth root canal with a crown usually costs ${h.M.plage(mil(h, ['root_canal_molar', 1], ['crown', 1]).bas, mil(h, ['root_canal_molar', 1], ['crown', 1]).haut, 'IE')}. That is well under the cost of removing the tooth and putting in an implant. Our page on ${h.a('ie-root-canal-cost', 'root canal prices')} covers that choice. Ask your dentist plainly: can this tooth be saved, and for how long?</p>
<h2>The price after tax relief</h2>
<p>Revenue allows relief on implants at the standard rate of ${h.v('ie_med2_rate')}% (${h.src('ie_med2_yes', 'Revenue, dental expenses')}). On the middle price, ${h.m('implant_single')} becomes ${net(h, h.M.resume('implant_single', 'IE')!.milieu)}. On a full jaw at the middle price, ${h.m('implant_all_on_4')} becomes ${net(h, h.M.resume('implant_all_on_4', 'IE')!.milieu)}. You pay the clinic in full first, and the money comes back as income tax you already paid. If you paid little tax that year, you get back less.</p>
<p>Two lines on an implant plan may not count: taking the old tooth out, and a temporary denture. Anything a health insurer refunds is also taken out of the sum. Have the dentist sign Form Med 2 and keep it. The steps are on our page about ${h.a('ie-dental-tax-relief', 'dental tax relief')}.</p>
<h2>Four questions before you sign</h2>
<ol>
<li>Does this total end with the crown fitted, and what is the crown made of?</li>
<li>What is the highest the bill can reach if I need a graft?</li>
<li>Who places the implant, who makes the crown, and who do I call if something fails?</li>
<li>What will check-ups and repairs cost after the first year?</li>
</ol>
<p>You may have to ask for these figures. The Dental Council’s rules on displaying private fees list the treatments a practice must show, and implants are not on that list (${h.src('ie_dc_not_listed', 'code of practice')}). So a missing implant price on a fee notice breaks nothing, but it does leave you without a reference. A second written quote for the same plan is the best one you can get. If you only need the visible part replaced on an implant you already have, look at ${h.a('ie-dental-crown-cost', 'crown prices')} and ask whether an implant crown costs more.</p>`,
});
