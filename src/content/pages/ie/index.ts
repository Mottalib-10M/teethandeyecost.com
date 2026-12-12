import { definePage, type Helpers } from '../../../lib/guide-types';
type S = Parameters<Helpers['r']>[0];
type Bill = Parameters<Helpers['M']['total']>[0];
const R = (h: Helpers, s: S) => h.M.resume(s, 'IE')!;
const T = (h: Helpers, x: Bill) => h.M.total(x, 'IE')!;
const de = (h: Helpers, x: Bill) => { const t = T(h, x); return h.M.plage(t.bas, t.haut, 'IE'); };
const net = (h: Helpers, n: number) => h.eur(n * (1 - h.v('ie_med2_rate') / 100));
const lignes = (h: Helpers) => h.M.LIGNES.filter((l) => l.pays === 'IE');
const enseignes = (h: Helpers) => new Set(lignes(h).map((l) => l.qui)).size;
const des = (h: Helpers) => Math.round((100 * lignes(h).filter((l) => l.des).length) / lignes(h).length);
const ORDINAIRE: Bill = [{ soin: 'checkup_new', q: 1 }, { soin: 'hygienist', q: 1 }, { soin: 'filling_white', q: 2 }];
const lasik = (h: Helpers) => { const l = lignes(h).filter((x) => x.soin === 'laser_lasik'); return h.M.plage(Math.min(...l.map((x) => x.min)), Math.max(...l.map((x) => x.max)), 'IE'); };
export default definePage({
  id: 'ie-home', pays: 'IE', slug: '', order: 0, groupe: 'teeth',
  nav: 'All Irish prices', card: 'Every dental and eye price we read in Ireland, with the help you can get.',
  postes: ORDINAIRE,
  faits: ['ie_med2_rate', 'ie_med2_yes', 'ie_med2_no', 'ie_tbs_exam', 'ie_tbs_scale_cap', 'ie_tbs_sight', 'ie_tbs_glasses_sv', 'ie_medcard_dental', 'ie_medcard_eye', 'ie_dc_display', 'ie_dc_minmax', 'ie_dc_not_listed'],
  related: ['ie-dental-tax-relief', 'ie-dental-implants-cost', 'ie-dental-crown-cost', 'ie-invisalign-cost'],
  title: 'Private Dentist Prices Ireland 2026, Plus Eye Costs',
  description: 'Private dentist prices in Ireland in 2026: check-ups, fillings, extractions, dentures, crowns and eye surgery from named clinics, with PRSI and tax relief.',
  h1: 'Dentist and eye clinic prices in Ireland: check your bill',
  intro: (h) => `Private dentist prices in Ireland usually run to ${h.r('checkup_new')} for a check-up, ${h.r('filling_white')} for a white filling and ${h.r('crown')} for a crown. Add your own treatments to see the usual total.`,
  resume: (h) => `Private dentists in Ireland set their own fees, so the same filling can cost far more at one practice than at the next. We read ${lignes(h).length} prices on the websites of ${enseignes(h)} dentists, laser clinics and opticians. A first check-up usually costs ${h.r('checkup_new')}, a hygienist visit ${h.r('hygienist')}, a white filling ${h.r('filling_white')} and a simple extraction ${h.r('extraction_simple')}. A new patient who needs the check-up, a clean and two fillings usually pays ${de(h, ORDINAIRE)}. Bigger work starts with a crown at ${h.r('crown')} and goes up to an implant with its crown at ${h.r('implant_single')}. Help comes from three places: PRSI for the exam and a clean, the medical card for basic care, and tax relief at ${h.v('ie_med2_rate')}% for crowns, root canals, implants and braces. Eye surgery prices are rare, with ${R(h, 'laser_lasik').n} providers showing a fee for LASIK.`,
  faqs: (h) => [
    { q: 'How much is a dental check-up in Ireland?', a: `A first visit usually costs ${h.r('checkup_new')}, and the middle price is ${h.m('checkup_new')}. Practices that already know you may charge a little less or include X-rays. With enough PRSI, the exam is free once a calendar year (${h.src('ie_tbs_exam', 'Treatment Benefit Scheme')}). Say that you want to use PRSI when you book, since not every dentist takes part.` },
    { q: 'How much does it cost to have a tooth pulled in Ireland?', a: `A simple extraction usually costs ${h.r('extraction_simple')}, and a surgical one ${h.r('extraction_surgical')}. A wisdom tooth usually costs ${h.r('wisdom_tooth')}. The dentist may only know which kind it is once the X-ray is done, so ask for both prices before you sit down. If you leave a gap at the front or side, ask what filling it would cost later.` },
    { q: 'How much are dentures in Ireland?', a: `A full denture for one jaw usually costs ${h.r('denture_full_arch')}, and a partial denture ${h.r('denture_partial')}. Some pages do not say if the full price covers one jaw or two, so ask. Metal-based partials cost more than acrylic. Dentures earn no tax relief. Medical card holders can have them after approval, so apply before you pay.` },
    { q: 'Why does a filling cost more than the advert said?', a: `Size. Many Irish fee pages give one price for a small filling and another for a large one, and the advert shows the small one. Published fees run from ${h.bh('filling_white')} when we take the middle of each clinic’s range. Ask the dentist how many surfaces of the tooth are involved and which line of the price list applies.` },
    { q: 'How much is an eye test in Ireland?', a: `We found only ${R(h, 'eye_test').n} prices. High-street tests sit at ${h.m('eye_test')} or less. The highest price, ${h.eur(R(h, 'eye_test').haut)}, is a full examination in an eye clinic, which is a different service. With PRSI, a sight test is free every second calendar year, and the optician may not add a charge for it (${h.src('ie_tbs_sight', 'S.I. No. 24 of 2026')}).` },
    { q: 'Do dentists in Dublin cost more than elsewhere?', a: 'Our list cannot prove it. Dublin has both cheap and expensive clinics, and some of the highest prices we read are in Galway and Navan. Groups also charge different amounts in different towns. So the practice matters more than the county. Compare two or three fee lists near you before you plan a trip across the country.' },
  ],
  body: (h) => `<h2>Private dentist prices in Ireland for everyday care</h2>
${h.tSoins(['checkup_new', 'checkup_regular', 'xray_small', 'hygienist', 'filling_white', 'extraction_simple', 'extraction_surgical', 'wisdom_tooth'], 'Routine work at private dentists in Ireland')}
<p>The ranges for routine care are narrow. Half of the clinics charge between ${h.eur(R(h, 'filling_white').q1)} and ${h.eur(R(h, 'filling_white').q3)} for a white filling. If yours asks for more, the filling is probably large, or the practice is one of the dearer ones. Ask which.</p>
<p>Small lines still add up. A first visit with a clean and two fillings usually costs ${de(h, ORDINAIRE)}. With PRSI, the exam is free and the clean costs you ${h.o('ie_tbs_scale_cap')} at most, so the same visit comes to about ${h.eur(T(h, [{ soin: 'filling_white', q: 2 }]).milieu + h.v('ie_tbs_scale_cap'))} at the middle price. That is a good reason to check your PRSI record before you sit in the chair.</p>
<h3>Extractions: ask for two prices</h3>
<p>The word “extraction” hides two jobs. A simple one takes the tooth out whole. A surgical one means opening the gum or dividing the tooth, and it usually costs ${h.r('extraction_surgical')}. The dentist can move from one to the other during the visit. Agree beforehand on what you would pay if that happens. For a wisdom tooth, also ask whether it is an upper or a lower one, because one clinic we read charges more for the lower jaw.</p>
<h3>Check-ups and fillings at each clinic</h3>
<details><summary>First check-up: ${R(h, 'checkup_new').n} clinics</summary>${h.tCliniques('checkup_new', 'Check-up for a new patient, cheapest first')}</details>
<details><summary>White filling: ${R(h, 'filling_white').n} clinics</summary>${h.tCliniques('filling_white', 'One white filling, cheapest first')}</details>
<p>The cheapest check-up is not always the cheapest first visit. Some practices include X-rays and others bill each one. At ${h.m('xray_small')} for a small X-ray, two of them can cancel the difference.</p>
<h2>Saving or replacing teeth</h2>
${h.tSoins(['root_canal_front', 'root_canal_premolar', 'root_canal_molar', 'crown', 'bridge_unit', 'denture_partial', 'denture_full_arch', 'implant_single', 'implant_all_on_4'], 'Larger treatments in Ireland. Crowns and bridges are per tooth or unit, dentures and full arches per jaw.')}
<p>Watch the unit. A bridge is priced by the unit, and one missing tooth usually needs three, which comes to ${h.r('bridge_unit', 3)}. A denture price may be for one jaw. A root canal price stops at the root: the ${h.a('ie-dental-crown-cost', 'crown')} that may go on top is a second bill.</p>
<h3>Dentures: one jaw or two?</h3>
<p>For both jaws, double the figure: two full dentures usually come to ${h.r('denture_full_arch', 2)}. Some Irish pages do not say which of the two their price means, and one sells the pair as a single item. Then ask about the material. Acrylic is the basic version. A metal-based partial is thinner and costs more, and one clinic’s list has only that kind, which is why its price stands far above the others. Ask too about adjustments in the first weeks, and about relining later, when the gum has changed shape.</p>
<p>If a back tooth is in trouble, the first question is whether to keep it. A ${h.a('ie-root-canal-cost', 'molar root canal')} with a crown usually costs ${de(h, [{ soin: 'root_canal_molar', q: 1 }, { soin: 'crown', q: 1 }])}. An ${h.a('ie-dental-implants-cost', 'implant')} in its place usually costs ${h.r('implant_single')}, plus the extraction. A partial denture usually costs ${h.r('denture_partial')}. Put the three in front of your dentist and ask which one they would choose for this tooth.</p>
<h2>Straighter, whiter or reshaped teeth</h2>
${h.tSoins(['invisalign_full', 'braces_metal', 'braces_ceramic', 'veneer_porcelain', 'veneer_composite', 'bonding', 'whitening_home', 'whitening_clinic'], 'Cosmetic and straightening work in Ireland. Veneers and bonding are per tooth.')}
<p>This table is where people misread prices. A veneer looks cheaper than braces until you multiply it. Six porcelain ${h.a('ie-veneers-cost', 'veneers')} usually come to ${h.r('veneer_porcelain', 6)}, more than a course of metal braces at ${h.r('braces_metal')}.</p>
<p>Whitening in the chair usually costs ${h.r('whitening_clinic')}, against ${h.r('whitening_home')} for trays you use at home. The chair is quicker. Some of those prices include home trays or top-ups as well, so read what you get. If you only want whiter teeth, ask for the home price first.</p>
<h2>Eyes: few prices, and some that do not compare</h2>
${h.table(['Treatment', 'Lowest to highest provider', 'Providers read'], (['laser_lasik', 'laser_surface', 'icl', 'lens_replacement', 'eye_test'] as S[]).map((s) => [(h.P.soins as Record<S, { label: string }>)[s].label, h.bh(s), String(R(h, s).n)]), 'Eye treatment in Ireland: per eye for surgery, per visit for a test', ['l', 'r', 'r'])}
<p>None of these rows has enough providers for a usual range. Each provider counts once, at the middle of its own prices, so the cheapest offer can be lower than the table shows. The LASIK prices as printed run from ${lasik(h)} per eye. The page on ${h.a('ie-laser-eye-surgery-cost', 'laser eye surgery')} gives each provider’s figures and what they include.</p>
<p>For glasses, we could read one optician only, which is not a market price. What we can give you is the help: PRSI pays ${h.o('ie_tbs_glasses_sv')} towards single vision glasses every second calendar year. With a medical card, an eye exam is free every two years, and standard glasses are free too (${h.src('ie_medcard_eye', 'Citizens Information')}).</p>
<h2>Which help applies to you</h2>
<p><strong>You work and pay PRSI.</strong> Take the free exam and the cheap clean every year. They go to people with enough contributions, and a dependent partner can qualify on your record.</p>
<p><strong>You have a medical card.</strong> It covers an exam, two fillings, a clean and extractions each year, and a root canal on a front tooth only (${h.src('ie_medcard_dental', 'Citizens Information')}). Look for a dentist who accepts it before you pay privately.</p>
<p><strong>You pay income tax.</strong> Keep a Form Med 2 for every crown, bridge, root canal, implant, veneer or orthodontic course (${h.src('ie_med2_yes', 'Revenue')}). At ${h.v('ie_med2_rate')}%, an implant at the middle price goes from ${h.m('implant_single')} to ${net(h, R(h, 'implant_single').milieu)}. Fillings, cleaning, simple extractions and dentures earn nothing.</p>
<p>The three can be combined on one plan. Our page on ${h.a('ie-dental-tax-relief', 'tax relief, PRSI and the medical card')} shows who pays for each treatment, with the sums.</p>
<h2>Ask for the notice with two prices</h2>
<p>Irish dentists have a duty that few patients know about. They must show their private fees on a notice that you can see before the consultation (${h.src('ie_dc_display', 'Dental Council code')}). For fillings, extractions, root canals, crowns, dentures and gum treatment, the notice must give a minimum and a maximum. Implants, braces, aligners and veneers are not on the list.</p>
<p>So for a filling, read the maximum. For an implant, ask for a written quote, because there may be nothing on the wall. Online, ${des(h)}% of the Irish prices we read say “from”. The code is about the notice in the practice, and we did not establish that it covers websites.</p>
<h2>How to use these prices on a quote</h2>
<ol>
<li>Copy each line of your plan into the calculator, with the number of teeth or visits.</li>
<li>Type the total you were given. If it falls in the usual range, spend your time on the contents instead of the price.</li>
<li>If it is above, find the line that causes it and ask about that line alone.</li>
<li>If it is below, look for what is missing: X-rays, the crown, the second jaw, the follow-up.</li>
</ol>
<p>Our list has limits. We found the clinics by searching, and whole counties are missing. Several branches belong to one dental group. Some services, such as eye tests, have a handful of prices at most. Use the ranges to spot an odd line, then let a second written quote settle it.</p>`,
});
