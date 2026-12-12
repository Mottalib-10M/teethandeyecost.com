import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const list = (h: Helpers) => h.M.cabinets('implant_all_on_4', 'UK');
const of = (h: Helpers, qui: string) => list(h).find((c) => c.qui.startsWith(qui))!;
const note = (h: Helpers, qui: string, re: RegExp) => Number(of(h, qui).lignes[0].quoi.match(re)![1]);
const mid = (h: Helpers, s: Soin) => h.M.resume(s, 'UK')!.milieu;
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'UK')!; return { r: h.M.plage(t.bas, t.haut, 'UK'), m: h.eur(t.milieu) }; };
const vague = (h: Helpers) => list(h).filter((c) => c.lignes.some((l) => /does not say per arch/.test(l.quoi))).length;
export default definePage({
  id: 'uk-all-on-4-cost', pays: 'UK', slug: 'all-on-4-cost', order: 10, groupe: 'teeth',
  nav: 'All-on-4 implants', card: 'A fixed set of teeth on four implants: price per jaw and for the full mouth.',
  postes: [{ soin: 'implant_all_on_4', q: 1 }, { soin: 'extraction_simple', q: 4 }],
  faits: ['uk-gdc-2.3.6', 'uk-gdc-no-cap', 'uk-eng-band3'],
  related: ['uk-dental-implants-cost', 'uk-dentures-cost', 'uk-tooth-extraction-cost'],
  title: 'All on 4 Dental Implants Cost UK 2026: Price per Jaw',
  description: 'All on 4 dental implants cost in the UK in 2026: the price per jaw at each clinic we read, the full mouth total, and what to check before paying a deposit.',
  h1: 'All-on-4 cost in the UK: one jaw, then the full mouth',
  intro: (h) => `All on 4 dental implants usually cost ${h.r('implant_all_on_4')} for one jaw in the UK. Only ${h.M.cliniques(list(h).length)} in our list publish a price, so treat it as a guide.`,
  resume: (h) => `All-on-4 means a full row of fixed teeth held by four implants in one jaw. In the United Kingdom the usual published price is ${h.r('implant_all_on_4')} per jaw, and the middle price is ${h.m('implant_all_on_4')}. The base is small: ${h.n('implant_all_on_4')}. The lowest price we read is ${h.eur(list(h)[0].prix)} and the highest ${h.eur(list(h)[list(h).length - 1].prix)}. Two things explain most surprises. First, a price may be for one jaw when you need two, and ${vague(h)} of these pages do not say which they mean. Second, the teeth you leave with on the day may be temporary, with the final set charged later. If four remaining teeth must come out first, simple extractions usually add ${h.r('extraction_simple', 4)}. A full removable denture for the same jaw usually costs ${h.r('denture_full_arch')}, so this is a choice worth pricing both ways before you pay a deposit.`,
  faqs: (h) => [
    { q: 'How much do full mouth dental implants cost in the UK?', a: `For both jaws on four implants each, doubling the single-jaw price gives ${h.r('implant_all_on_4', 2)}. Some clinics charge less than double: one in Leeds prints ${h.eur(note(h, 'Clarendon', /from (\d+)/))} and up for the full mouth, against ${h.eur(of(h, 'Clarendon').prix)} for its All-on-4 line. Ask for a two-jaw total rather than multiplying yourself.` },
    { q: 'Are the teeth fitted on the same day the final ones?', a: `Not necessarily, and this is the question that moves the bill most. One Cardiff clinic states that its price includes the final set. Others do not say. Ask which teeth you will wear for the first months, when they are replaced, in what material, and if that second set is in the total you have been given.` },
    { q: 'What is the difference between All-on-4 and All-on-6?', a: `The number of implants holding the row of teeth: four or six. We did not find enough published prices to give a range for six, so we show none. If a clinic proposes six, ask what the two extra implants cost and why your jaw needs them. Then ask another clinic the same question with the same scan in hand.` },
    { q: 'Can I pay for All-on-4 in stages?', a: `Ask for the plan to be cut into steps: scan, extractions, surgery, first teeth, final teeth. Each should carry its own amount and date. That tells you what you owe if you stop halfway. If the clinic offers credit, compare the total you would repay with the cash price, not the monthly figure, and check what happens to the loan if treatment is delayed.` },
    { q: 'Why is one All-on-4 quote thousands cheaper than another?', a: `The lists do not describe the same thing. In ours, one price is for a zirconia bridge, one depends on the final material, and one has a temporary offer printed beside it. Others give only a starting figure. Before comparing two amounts, write down for each: how many jaws, which final material, whether extractions and scans are in, and how many years the clinic covers repairs.` },
  ],
  body: (h) => `<h2>All on 4 dental implants cost in the UK, clinic by clinic</h2>
${h.tCliniques('implant_all_on_4', 'All-on-4 prices we could read, cheapest first')}
<p>This is a short list for such a large purchase. We read the price pages of many more dental practices, and most show no All-on-4 price at all. The clinics above are the ones that print a figure, not a picture of the whole market. If yours shows nothing online, ask for its price by email, so that you have it in writing.</p>
<p>Three rows need a comment. The Holmes Dental Care price includes the final set of teeth, so it looks dear beside a starting price that may not. The Glasgow figure is for a zirconia bridge with teeth fitted the same day. London City Smiles also shows a temporary offer of ${h.eur(note(h, 'London City', /offer (\d+)/))}, below the standard price we used. An offer with an end date is a poor reason to decide quickly on work of this size.</p>
<h2>One jaw or two</h2>
${h.tQuantites('implant_all_on_4', [1, 2], 'Usual bill for one jaw and for both')}
<p>“Full mouth” in an advert can mean one complete row or two. Read the small print, then ask in plain terms: is this for my upper teeth, my lower teeth, or both? Among the ${h.num(list(h).length)} clinics above, ${vague(h)} leave that open on their price page.</p>
<p>You may not need the same solution twice. Ask whether one jaw could have fixed teeth and the other a denture. At middle prices that mix costs ${bill(h, ['implant_all_on_4', 1], ['denture_full_arch', 1]).m}, compared with ${h.m('implant_all_on_4', 2)} for both jaws on implants.</p>
<h2>Compared with separate implants and dentures</h2>
${h.table(['For one jaw without teeth', 'Usual price', 'Middle price'], [
    ['Fixed teeth on four implants', h.r('implant_all_on_4'), h.m('implant_all_on_4')],
    ['Six single implants with crowns', h.r('implant_single', 6), h.m('implant_single', 6)],
    ['Four single implants with crowns', h.r('implant_single', 4), h.m('implant_single', 4)],
    ['Full removable denture', h.r('denture_full_arch'), h.m('denture_full_arch')],
  ], 'Private prices. Separate implants replace only as many teeth as you pay for, unless a bridge links them.', ['l', 'r', 'r'])}
<p>At middle prices one All-on-4 jaw costs about as much as ${h.num(mid(h, 'implant_all_on_4') / mid(h, 'implant_single'), 1)} ${h.a('uk-dental-implants-cost', 'single implants with their crowns')}. So if you are missing two or three teeth and the rest are healthy, the fixed row is the dearer road, and it would mean losing sound teeth. If nearly all the teeth in the jaw are gone, replacing each one on its own implant makes no sense on price.</p>
<p>The fixed jaw costs about ${h.num(mid(h, 'implant_all_on_4') / mid(h, 'denture_full_arch'), 0)} times as much as the denture. What you buy with the difference is teeth that do not come out. Only you can put a price on that. If you have never worn a denture, ask your dentist whether trying one first would close any doors. Our page on ${h.a('uk-dentures-cost', 'denture prices')} covers full and partial sets, and the NHS charge of ${h.o('uk-eng-band3')} in England.</p>
<h2>Costs that sit outside the headline</h2>
<h3>Teeth that must come out</h3>
<p>If you still have teeth in the jaw, they are removed first. Clinics may count that per tooth. Four simple extractions usually cost ${h.r('extraction_simple', 4)}; surgical ones cost ${h.r('extraction_surgical')} each (see ${h.a('uk-tooth-extraction-cost', 'extraction prices')}). Ask for a price for the lot, since it happens in one session. The calculator above starts with four; change it to your own number.</p>
<h3>Scan, sedation and bone work</h3>
<p>We found no complete list of these beside the prices above. You need three answers in writing: is the 3D scan included, what does sedation or a general anaesthetic cost, and what would bone grafting add if the scan shows it is needed? On a bill this size a few hundred pounds looks small, which is how such lines slip through.</p>
<h3>Life after the fitting</h3>
<p>Fixed teeth need looking after. Ask what a yearly visit costs when the clinic has to unscrew the bridge to clean it, and what a broken tooth on the bridge costs to repair. Multiply the yearly figure by ten before you compare two offers. A clinic that is cheaper on day one may not be after a decade.</p>
<h2>How to protect yourself before paying</h2>
<p>There is no set limit on private dental fees in the UK (${h.src('uk-gdc-no-cap', 'General Dental Council')}), so the written plan is your main protection. Your dentist must give you one, with a realistic cost, before treatment starts (${h.src('uk-gdc-2.3.6', 'GDC standards')}). For All-on-4 it should also say who does the surgery, who makes the teeth, and who you call if something breaks while the clinic is closed.</p>
<p>Ask for a copy of your scan. With it, a second clinic can price the same jaw without starting again. Give them the plan but hide the amount: you will learn more from an independent figure than from a discount on the first one.</p>
<p>Ask each clinic the same five things, and write the answers side by side: price per jaw, final material, temporary teeth, scan and sedation, years of cover. With so few published prices, that small table of your own will tell you more than any national range.</p>
<p>Then check the deposit. How much is it, what does it pay for, and how much comes back if you change your mind next week? If the answer is “today only”, walk away from the price and keep the scan.</p>`,
});
