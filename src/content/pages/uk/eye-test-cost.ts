import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const S: Soin = 'eye_test', O: Soin = 'oct_scan';
const lignes = (h: Helpers, s: Soin, qui = '') => h.M.LIGNES.filter((l) => l.pays === 'UK' && l.soin === s && l.qui.startsWith(qui));
const px = (h: Helpers, s: Soin, qui: string) => h.eur(lignes(h, s, qui)[0].min);
/** An amount written in the notes of an optician's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = lignes(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1])); };
/** Whole visits that include the scan: from the eye test list, or from the OCT list when the page sells a fuller test. */
const avecScan = (h: Helpers) => [...lignes(h, S).filter((l) => /OCT (scan|imaging)? ?(always )?included/.test(l.quoi)), ...lignes(h, O).filter((l) => /^Whole/.test(l.quoi))].sort((a, b) => a.min - b.min);
const sansScan = (h: Helpers, qui: string) => { const l = lignes(h, S, qui)[0]; return l && /no OCT/.test(l.quoi) ? h.eur(l.min) : '–'; };

export default definePage({
  id: 'uk-eye-test-cost', pays: 'UK', slug: 'eye-test-cost', order: 24, groupe: 'eyes',
  postes: [{ soin: 'eye_test', q: 2 }],
  faits: ['uk_eng_free_sight_test', 'uk_eng_private_eye_test', 'uk_sco_free_sight_test', 'uk_wal_free_sight_test', 'uk_ni_free_sight_test_60'],
  related: ['uk-glasses-cost', 'uk-laser-eye-surgery-cost', 'uk-lens-replacement-cost'],
  nav: 'Eye test and OCT scan', card: 'Private test prices, the OCT supplement, and who is tested free in each nation.',
  title: 'Eye Test Cost UK 2026: Opticians, OCT Scans, Free Tests',
  description: 'Eye test cost in the UK in 2026: what named opticians charge, the price with an OCT scan, and who gets a free NHS test in England, Scotland and the others.',
  h1: 'Eye test cost in the UK, with or without an OCT scan',
  intro: (h) => `A private eye test usually costs ${h.r(S)} in the UK. In Scotland the NHS test is free for everyone; in the other nations it is free for some groups.`,
  resume: (h) => `A private eye test in the United Kingdom usually costs ${h.r(S)}, with a middle price of ${h.m(S)}. That rests on ${h.n(S)}; one of them is a private hospital and stands well apart at ${px(h, S, 'Moorfields')}. Before you pay, check whether you have to. NHS sight tests carry no charge in Scotland. In England, Wales and Northern Ireland they are free for certain people, such as those aged 60 or over. If you do pay, the main choice is whether to have an OCT scan, a picture of the layers at the back of the eye. Some opticians include it in the basic price, others sell a fuller test, and a few add it to a free NHS test for a small sum. A visit with the scan costs ${h.eur(avecScan(h)[0].min)} to ${h.eur(avecScan(h).at(-1)!.min)} at the high-street names we read. Two large chains, Specsavers and Boots, do not let us read their pages, so look up their price yourself and set it beside these.`,
  faqs: (h) => [
    { q: 'Can I get a free eye test at 60?', a: `Yes, an NHS sight test is free from that age in England (${h.src('uk_eng_free_sight_test', 'NHS')}) and in Northern Ireland (${h.src('uk_ni_free_sight_test_60', 'nidirect')}); in Scotland nobody is charged for one. Say that you want the NHS test when you book, and bring proof of age. The free test does not by itself give you money towards glasses, and the optician may offer extra scans that you pay for. You can say no to those.` },
    { q: 'Do I have to buy glasses where I had my eye test?', a: `No purchase is part of the test price on the pages we read. Some shops try to win you with it: Ace & Tate gives back its ${px(h, S, 'Ace')} test as a gift code or makes it free when you buy glasses. That is only a saving if you wanted their glasses. Ask for a copy of your prescription before you leave, then compare frames and lenses elsewhere in your own time.` },
    { q: 'Is the OCT scan worth paying for?', a: 'Ask the optometrist what they would look for in your case: your age, your family history and your last results all matter more than an advert. If you have an eye condition already, ask whether the hospital takes such pictures, so that you do not pay twice. If the answer is simply “for peace of mind”, the choice is yours and no one should press you.' },
    { q: 'Why does a private hospital charge so much more for a test?', a: `It is another service. Moorfields Private charges ${px(h, S, 'Moorfields')} or more for a hospital consultation that includes a full eye test, and ${px(h, O, 'Moorfields')} for an OCT scan on top. If nothing worries you and nobody has referred you, start on the high street. If the optometrist finds something, ask about an NHS referral first.` },
    { q: 'Is there a cheaper eye test for people under 30?', a: `One optician on our list has one. Brignall, in Chippenham, charges ${dit(h, S, 'Brignall', /(\d+) under 30s/)} under 30 in place of ${px(h, S, 'Brignall')}, with the 3D scan included in both cases. We saw no such reduction on the other pages. If you are 16 to 18 and in full-time education in England, do not pay at all: the NHS test is free for you, so ask for that one when you book.` },
  ],
  body: (h) => `<h2>First, do you have to pay? Four nations, four rules</h2>
${h.table(['Nation', 'Who has a free NHS sight test'], [
    ['Scotland', `Everyone: there is no charge (${h.src('uk_sco_free_sight_test', 'NHSBSA')})`],
    ['England', `Under 16; 16 to 18 in full-time education; 60 or over; people with diabetes or glaucoma; 40 or over with a close relative who has glaucoma; registered blind or partially sighted; people on certain benefits or with an HC2 certificate; people entitled to a complex lens voucher (${h.src('uk_eng_free_sight_test', 'NHS')})`],
    ['Wales', `Listed groups, and the list is longer than England’s: it adds people with sight in one eye only, a hearing impairment, retinitis pigmentosa or a risk of eye disease, and care leavers (${h.src('uk_wal_free_sight_test', 'Welsh Government')})`],
    ['Northern Ireland', `People aged 60 or over, and war pensioners who need the test because of their disability (${h.src('uk_ni_free_sight_test_60', 'nidirect')}); ask about the other groups when you book`],
  ], 'Free NHS sight tests in the United Kingdom')}
<p>The glaucoma line is the one people miss. If your mother, father, brother or sister has it and you are 40 or over, you qualify in England even if your own eyes are fine. Tell the optician, because nobody can guess it.</p>
<p>If you are in none of these groups in England, each optician sets its own price: there is no national tariff (${h.src('uk_eng_private_eye_test', 'NHS')}). That is where the next table helps.</p>
<h2>What a private eye test costs, shop by shop</h2>
${h.tCliniques(S, 'Private eye test, price per visit, cheapest first')}
<p>Asda, Ace &amp; Tate and Optical Express are within a pound of each other at the bottom. Opticare and Brignall ask more than twice as much. Before you call that expensive, read what the visit contains. Brignall, in Chippenham, always includes a 3D scan. Vision Express, near the bottom of the list, does too. Opticare’s ${px(h, S, 'Opticare')} does not.</p>
<p>Length is another clue. Cubitts announces 40 minutes for its routine test and an hour for the one with the scan. If a cheap test leaves you with questions, the time you were given may be the reason.</p>
<h2>Eye test cost with an OCT scan</h2>
<p>You cannot simply look for “the price of an OCT scan”. Some opticians sell a full visit that contains it, and others a supplement. Our price list holds both, from ${h.bh(O)}, so a single average would mean nothing. Here they are, sorted out.</p>
<h3>If you pay for everything</h3>
${h.table(['Optician', 'Test without scan', 'Test with the scan'], avecScan(h).map((l) => [l.qui, sansScan(h, l.qui), h.eur(l.min)]), 'Private eye test with OCT. A dash means that we found no price without the scan.', ['l', 'r', 'r'])}
<p>At Opticare, Cubitts and Optical Express the scan adds ${h.eur(lignes(h, O, 'Cubitts')[0].min - lignes(h, S, 'Cubitts')[0].min)}. At Leightons it adds ${h.eur(lignes(h, O, 'Leightons')[0].min - lignes(h, S, 'Leightons')[0].min)}. Yet Vision Express sells the whole visit with a scan for less than several of its rivals charge without one. So compare full visits, never supplements, and ask for the total before you sit down.</p>
<h3>If your NHS test is free</h3>
<p>You can keep the free test and add only the scan. The supplement differs a great deal.</p>
${h.table(['Optician', 'Added to a free NHS test'], [
    ['Vision Express', `from ${px(h, O, 'Vision Express')}`],
    ['Optical Express', dit(h, O, 'Optical Express', /upgrade from NHS test (\d+)/)],
    ['PB Opticians, Cardiff', `${px(h, O, 'PB Opticians')}, or ${dit(h, O, 'PB Opticians', /; (\d+) with means-tested/)} with means-tested benefits`],
    ['Bayfields', dit(h, O, 'Bayfields', /OCT upgrade (\d+)/)],
    ['Brignall, Chippenham', dit(h, S, 'Brignall', /(\d+) on top of an NHS test/)],
    ['Opticare', dit(h, O, 'Opticare', /; (\d+) for people entitled/)],
  ], 'Price of the fuller test for people entitled to an NHS one', ['l', 'r'])}
<p>David Clulow says its test, scan included, is free for people entitled to an NHS test. Its private price is ${px(h, S, 'David Clulow')}, or ${dit(h, S, 'David Clulow', /(\d+) at Harrods/)} at its Harrods branch: the same chain, the same test, another address.</p>
<h2>A family or a couple: do the sum first</h2>
<p>The calculator above starts with two tests, which usually come to ${h.r(S, 2)}. Take out anyone who qualifies for a free one. Two working adults with a child under 16 in England pay for two tests and not three. A couple over 60 pays for none. In Scotland, put the calculator away unless you want a private extra.</p>
<h2>What the test leads to, and what that costs</h2>
<p>The test is the small bill. What follows is often larger: new lenses, a second pair, a coating. Our page on ${h.a('uk-glasses-cost', 'glasses and contact lenses')} gives the prices and explains the NHS vouchers. If you wear contact lenses, ask whether their fitting and checks are charged apart from the eye test. Optical Express lists a contact lens appointment at ${dit(h, 'contacts_monthly', 'Optical Express', /appointment (\d+)/)}.</p>
<p>If you are thinking about ${h.a('uk-laser-eye-surgery-cost', 'laser surgery')}, do not pay for a high-street test just for that. Many laser clinics measure your eyes free of charge, with their own machines, and would do so again anyway. The same goes for ${h.a('uk-lens-replacement-cost', 'lens surgery')}, though there the first visit is more often paid.</p>
<p>Put the price of the test in its place as well. The gap between the cheapest and the dearest high-street test with a scan is ${h.eur(avecScan(h).at(-1)!.min - avecScan(h)[0].min)}. A single option on a pair of glasses can cost you as much. So choose the optician who explains things well and whose glasses you can afford, and treat the test fee as the smaller part of the decision.</p>
<h2>Five questions to ask when you book</h2>
<ol>
<li>Is this an NHS test or a private one, and do I qualify for the free one?</li>
<li>Does the price include the OCT scan? If not, what would the total be with it?</li>
<li>How long is the appointment?</li>
<li>Will I be given my prescription to take away?</li>
<li>If something is found, who refers me, and is there a fee?</li>
</ol>
<p>And one case where you should not shop around at all. Sudden loss of sight, new flashes of light or a painful red eye need care today, from an urgent eye service or a hospital, and not a cheaper appointment next week.</p>`,
});
