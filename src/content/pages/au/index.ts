import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** One clinic's published price, « from » kept. */
const de = (h: Helpers, s: Soin, qui: string, i = 0) => { const l = L(h, s, qui)[i]; return h.M.affiche(l.min, l.max, l.des, 'AU'); };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = L(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1].replace(/,/g, ''))); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'AU')!; return h.M.plage(t.bas, t.haut, 'AU'); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;
/** Payer schedule for Defence Force members, by state, cents included. */
const adf = (h: Helpers, id: 'adf_011' | 'adf_311' | 'adf_322' | 'adf_324' | 'adf_613' | 'adf_711', etat: string) => `${h.P.pays.AU.signe}${(h.P.officiel[id].value as Record<string, number>)[etat].toLocaleString('en-GB', { minimumFractionDigits: 2 })}`;

const tous = (h: Helpers) => h.M.LIGNES.filter((l) => l.pays === 'AU');
const qui = (h: Helpers) => new Set(tous(h).map((l) => l.qui)).size;

export default definePage({
  id: 'au-home', pays: 'AU', slug: '', order: 0, groupe: 'paying', nav: 'All Australian prices', card: 'Every dental and eye treatment we priced in Australia, with the state and the item numbers.',
  postes: [{ soin: 'checkup_new', q: 1 }, { soin: 'filling_white', q: 1 }, { soin: 'crown', q: 1 }],
  faits: ['cdbs_cap_2026', 'cdbs_eligibility', 'mbs_10910_benefit', 'mbs_refractive_excluded', 'extras_waiting', 'adf_011', 'ada_schedule_copyright', 'ada_items'],
  related: ['au-dental-implants-cost', 'au-invisalign-cost', 'au-laser-eye-surgery-cost', 'au-dental-costs-medicare-and-extras'],
  title: 'Dentist Cost Australia 2026: Dental and Eye Care Prices',
  description: 'Dentist cost in Australia in 2026, from a check-up and clean to an implant, plus eye tests and laser surgery, using prices that named clinics publish online.',
  h1: 'What a dentist costs in Australia, and what eye care costs',
  intro: (h) => `A new patient visit to a dentist in Australia usually costs ${h.r('checkup_new')}. Add one filling and one crown and the bill is ${bill(h, ['checkup_new', 1], ['filling_white', 1], ['crown', 1])}.`,
  resume: (h) => `Dentists in Australia choose their own fees, and most adults meet them without Medicare. We read ${h.num(tous(h).length)} prices, all in Australian dollars, on the websites of ${h.num(qui(h))} dentists, denture clinics, eye surgeons, optometrists and lens sellers. A first visit, which here tends to include the clean, is usually ${h.r('checkup_new')}. A white filling is usually ${h.r('filling_white')}, a crown ${h.r('crown')}, and one implant with its crown ${h.r('implant_single')}. Laser eye surgery runs from ${h.bh('laser_lasik')} an eye for LASIK, on a short list of clinics. Children aged up to 17 in families that get certain payments have a dental budget of up to ${h.o('cdbs_cap_2026')} over two calendar years. Medicare also refunds part of an eye test. For the rest, you have your extras cover if you pay for one, and your right to compare. Ask for item numbers: they let a second dentist price exactly the same work.`,
  faqs: (h) => [
    { q: 'Why do Australian dentists quote item numbers?', a: `Each step of dental work has a three-digit number, set by the ${h.src('ada_schedule_copyright', 'Australian Dental Association')}. Your health fund uses the number to work out its refund, and another dentist can use it to price the same job. A quote that says “crown” can mean several things. A quote that says 613 or 615 is easier to compare. If yours has no numbers, ask the front desk to add them. They need them for the invoice anyway.` },
    { q: 'Is a dentist in Sydney dearer than one in Brisbane or Hobart?', a: `Our list is too short to rank cities. For a crown, Sydney has clinics on both sides of the middle price of ${h.m('crown')}. The dearest one we read is in Melbourne and the cheapest in Brisbane. The distance between two clinics in one city can be wider than the distance between two cities. So start with three quotes near home before you plan a trip for treatment.` },
    { q: 'Do these prices already take off my health fund rebate?', a: `No. They are what the clinic charges before any refund. To see your share, open “Add what your insurance pays” in the calculator and type what your fund told you. Ask the fund for a figure in dollars for each item number, and ask how much of this year’s limit you have left. A percentage alone can mislead you, since it stops counting once the limit is reached.` },
    { q: 'What is a members price at a dentist?', a: `Some groups sell a yearly membership and print the price that members pay. In our tables that is the case of Value Dental Centres, with a fee of ${dit(h, 'crown', 'Value', /\(\$(\d+) a year/)} a year. Its crown at ${de(h, 'crown', 'Value')} is a real price, but only once you have joined. Add the membership to the first bill, then see if you would use it again next year.` },
    { q: 'Which parts of Australia are missing from your prices?', a: 'We found no readable price in Darwin or anywhere else in the Northern Territory, and almost nothing outside the capitals, apart from the Gold Coast, Noosaville and the Illawarra. If you live far from a city, a local dentist may be the only one within reach. Phone two practices in the nearest large town, give them the same item numbers, and weigh the gap against the travel.' },
  ],
  body: (h) => `<h2>Dentist cost in Australia, treatment by treatment</h2>
${h.tSoins(['checkup_new', 'checkup_regular', 'xray_small', 'hygienist', 'filling_white', 'extraction_simple', 'extraction_surgical', 'wisdom_tooth', 'root_canal_front', 'root_canal_premolar', 'root_canal_molar', 'crown', 'bridge_unit', 'denture_partial', 'denture_full_arch', 'implant_single', 'implant_all_on_4'], 'General dental work in Australia. Under five clinics, the “usual” column shows the whole spread.')}
<p>One line can fool you. The new patient visit and the scale and clean are often the same appointment, sold as a package. Do not add both to your bill unless your dentist bills them apart. Our page on the ${h.a('au-dental-check-up-and-clean-cost', 'check-up and clean')} shows which clinics include what.</p>
<p>The root canal lines rest on very few clinics. Others publish one wide range and do not say for which tooth, so we left them out. Treat those three lines as examples, and get your own price before you sit down for the first appointment.</p>
<h2>The item number is your best tool</h2>
<p>You do not need to learn the list. You need the number of each line on your own plan. These are some that clinics print on their fee pages, with a plain description from us.</p>
${h.table(['Number on the quote', 'In plain words', 'Usual price'], [
    ['011', 'First full exam (often sold with X-rays and a clean)', h.r('checkup_new')],
    ['022', 'One small X-ray inside the mouth', h.r('xray_small')],
    ['114', 'Removing hard deposits from the teeth', h.r('hygienist')],
    ['311', 'Taking out one tooth without surgery', h.r('extraction_simple')],
    ['613 or 615', 'A crown over the whole tooth', h.r('crown')],
    ['688, 661 and 672', 'An implant, its connector and its crown', h.r('implant_single')],
  ], 'Numbers seen on Australian clinic pages. The description is ours, not the official wording.', ['l', 'l', 'r'])}
<p>The last row is the one to remember. An implant tooth is three numbers. If your quote has one of them, you have one part of the tooth.</p>
<h2>Straightening, whitening and veneers</h2>
${h.tSoins(['invisalign_full', 'invisalign_lite', 'braces_metal', 'braces_ceramic', 'veneer_porcelain', 'veneer_composite', 'bonding', 'whitening_home', 'whitening_clinic'], 'Cosmetic and straightening work in Australia. Veneers and bonding are per tooth.')}
<p>Aligners have more published prices than braces, by a long way. That says something about advertising and nothing about which works better for you. Veneers look cheap on this table because the price is for one tooth, and people rarely have one. Six porcelain veneers usually come to ${h.r('veneer_porcelain', 6)}. If colour is the only thing that bothers you, look at the two whitening lines first.</p>
<h2>Eye tests, glasses and eye surgery</h2>
${h.tSoins(['eye_test', 'oct_scan', 'glasses_single', 'glasses_varifocal', 'contacts_monthly', 'laser_lasik', 'laser_surface', 'laser_smile', 'icl', 'lens_replacement'], 'Eye care in Australia. Surgery is for one eye; tests are before any Medicare refund; contact lenses are daily ones, for both eyes.')}
<p>Surgery is quoted for one eye, so double it before you compare. The eye test is the one line here where Medicare gives money back to adults of all ages: ${h.o('mbs_10910_benefit')} for ${h.src('mbs_10910_benefit', 'a first test')}. The optometrists in our list charge more than that, so a gap is left. An OCT scan of the back of the eye is billed on top and brings no refund at the places we read.</p>
<p>For ${h.a('au-laser-eye-surgery-cost', 'laser eye surgery')}, Medicare pays nothing, and that includes the visits before and after (${h.src('mbs_refractive_excluded', 'MBS Online')}). Our glasses prices come from national chains, and the lowest ones depend on buying two pairs. The contact lens figure is for daily lenses from one online shop, so it is a hint and no more.</p>
<h2>Does your state change the price?</h2>
<p>We have too few clinics to answer with their prices. There is another clue. Bupa pays dentists who treat Defence Force members, and it publishes the most it will pay in each state. That is a payer’s limit, not a private fee, and you cannot ask for it at the counter. But it was set for the same work across the country, so the gaps are telling.</p>
${h.table(['State or territory', 'First exam', 'Simple extraction', 'Crown'], ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT'].map((e) => [e, adf(h, 'adf_011', e), adf(h, 'adf_311', e), adf(h, 'adf_613', e)]), 'Most that is paid for Defence Force members, by state, 2026 to 2027. Not a patient price.', ['l', 'r', 'r', 'r'])}
<p>The ACT is at or near the top of every column in this ${h.src('adf_011', 'schedule')}. South Australia and Victoria are lower for an extraction. For a crown the gaps shrink. So your state matters, but less than the dentist you pick.</p>
<h2>Four plans, added up</h2>
${h.table(['Your situation', 'Lines on the bill', 'Usual total'], [
    ['Back at the dentist after a long break', 'First visit, two fillings', bill(h, ['checkup_new', 1], ['filling_white', 2])],
    ['A broken molar that can be saved', 'One crown, two small X-rays', bill(h, ['crown', 1], ['xray_small', 2])],
    ['A tooth out, then replaced', 'Simple extraction, implant with crown', bill(h, ['extraction_simple', 1], ['implant_single', 1])],
    ['All four wisdom teeth', 'Four removals at the one-tooth price', bill(h, ['wisdom_tooth', 4])],
  ], 'Sums of published Australian prices.', ['l', 'l', 'r'])}
<p>The third plan deserves a pause. Taking the tooth out is a small part of it. If you agree to the extraction today, ask the same day what the replacement will cost, or what happens if you leave the gap. The page on ${h.a('au-dental-implants-cost', 'implants')} goes through the parts of that second bill.</p>
<p>In the fourth plan, ask for a price for the lot. Some clinics print one for four teeth together, and it is below four single removals. You will find them on the ${h.a('au-wisdom-teeth-removal-cost', 'wisdom teeth page')}.</p>
<h2>Which bills to compare, and which to leave alone</h2>
<p>Look at how far apart the clinics are. For a crown, the dearest one we read asks ${h.num(R(h, 'crown').haut / R(h, 'crown').bas, 1)} times the cheapest. In dollars that is ${h.eur(R(h, 'crown').haut - R(h, 'crown').bas)}, for one tooth. For an implant with its crown the spread is ${h.eur(R(h, 'implant_single').haut - R(h, 'implant_single').bas)}. An afternoon on the phone can pay for itself there.</p>
<p>For a small filling the whole spread is ${h.eur(R(h, 'filling_white').haut - R(h, 'filling_white').bas)}. A dentist who knows your mouth and picks up the phone when you hurt is worth that. So save your energy for the large lines: crowns, implants, aligners, dentures and eye surgery. These are also the ones that can usually wait two weeks.</p>
<p>Do not let the search run too long, though. A crack or a deep hole gets worse, and the next treatment up the ladder costs more. If the dentist gives you a date, get your second price before it.</p>
<h2>Who may pay part of the bill</h2>
<p><strong>A child’s dental budget.</strong> The ${h.src('cdbs_eligibility', 'Child Dental Benefits Schedule')} is for ages 0 to 17, when an eligible government payment comes in at least once in the year. It pays up to ${h.o('cdbs_cap_2026')} over two calendar years if the first service is in 2026.</p>
<p><strong>Your extras cover.</strong> Policies have waiting periods, usually from two to six months for general dental and twelve or more for major items (${h.src('extras_waiting', 'Commonwealth Ombudsman')}). If you join the week you need a crown, the fund will not help with that crown.</p>
<p><strong>Yourself, but later.</strong> Not all of a plan is urgent. Ask the dentist to put each line under “now”, “this year” or “when you like”. Spreading work over two policy years may open a second yearly limit. The full detail is on our page about ${h.a('au-dental-costs-medicare-and-extras', 'Medicare and extras')}.</p>
<h2>What to know about this list before you lean on it</h2>
<p>We keep only prices that a clinic shows to everyone. Many do not, orthodontists above all, and a phone call may bring you a better price than any in our tables.</p>
<p>Some pages disagree with themselves. 70 Pitt Street in Sydney still shows an older crown price in its booking tool. Gorgeous Smiles in Melbourne gives two different totals for an implant on two pages. Civic Gentle in Canberra and Sydney Dental Veneers have the same wording and several identical fees, so they may belong together; do not count them as two opinions. When your clinic’s website and its quote differ, print the page and ask which one is right.</p>
<p>A price tells you nothing about the care you will get. Use it to spot what is missing from a quote, then choose a dentist who answers your questions without hurry. If two quotes are close, go for the one that lists more: exam, X-rays, the work, the checks after it. You can read how we collect and sort the figures on the ${h.a('method', 'method page')}.</p>`,
});
