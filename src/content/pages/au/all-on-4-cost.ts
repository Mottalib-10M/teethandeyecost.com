import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = L(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1].replace(/,/g, ''))); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'AU')!; return h.M.plage(t.bas, t.haut, 'AU'); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;

const A: Soin = 'implant_all_on_4';

export default definePage({
  id: 'au-all-on-4-cost', pays: 'AU', slug: 'all-on-4-cost', order: 11, groupe: 'teeth', nav: 'All-on-4 implants', card: 'A fixed row of teeth on four implants: one jaw, both jaws, acrylic or zirconia.',
  postes: [{ soin: 'implant_all_on_4', q: 1 }, { soin: 'extraction_simple', q: 5 }],
  faits: ['extras_waiting', 'ada_items'],
  related: ['au-dentures-cost', 'au-dental-implants-cost', 'au-tooth-extraction-cost'],
  title: 'All on 4 Dental Implants Cost Australia 2026, per Jaw',
  description: 'All on 4 dental implants cost in Australia in 2026, per jaw and for the full mouth, with the scan, hospital and zirconia upgrades that clinics bill on top.',
  h1: 'All on 4 dental implants cost in Australia, jaw by jaw',
  intro: (h) => `All on 4 dental implants in Australia usually cost ${h.r(A)} for one jaw. For a full mouth, two jaws, count ${h.r(A, 2)}.`,
  resume: (h) => `All-on-4 is a full row of fixed teeth that sits on four implants in one jaw. In Australia the usual published price is ${h.r(A)} per jaw in Australian dollars, and the middle price is ${h.m(A)}. We read ${h.n(A)}, so many of these are opening figures. Two jaws cost about double. The teeth in the basic price are mostly acrylic on a metal bar. A harder ceramic, zirconia, adds thousands: ${dit(h, A, 'Fix', /upgrade \$([\d,]+)/)} at Fix Dental in Brisbane, ${dit(h, A, 'Smile Solutions', /ceramic upgrade \$([\d,]+)/)} at Smile Solutions in Melbourne. The scan, the hospital and the anaesthetist can each be a separate bill. A removable full denture for the same jaw usually costs ${h.r('denture_full_arch')}, so you are paying a great deal for teeth that stay in. Never agree to this after one visit. Ask for a full plan on paper, take your scan with you, and have a second clinic price the same jaw.`,
  faqs: (h) => [
    { q: 'How much does a full mouth of dental implants cost in Australia?', a: `Two jaws on four implants each come to ${h.r(A, 2)} at the usual price. The word “full” is loose in adverts, so ask if it means one row of teeth or two. Another way is to do one jaw with implants and the other with a denture, for ${bill(h, [A, 1], ['denture_full_arch', 1])}. That is a plan many people never hear about unless they ask for it.` },
    { q: 'Is All-on-4 cheaper than replacing teeth one by one?', a: `For a whole jaw, yes. Six single implants with their crowns usually cost ${h.r('implant_single', 6)}, and six would still leave gaps. For two or three missing teeth, no: the fixed row means removing the healthy teeth you have left. If a clinic suggests that, ask which of them could be kept, and get the opinion of a dentist who does not sell the procedure.` },
    { q: 'Do I need a general anaesthetic for All-on-4?', a: 'Ask the surgeon what they propose and why, then ask for the other choices. It changes the bill. Smile Solutions says the hospital and the anaesthetist are not in its price. Most of the other pages are silent. An operation in the chair with sedation should cost less than one in a theatre, but only a quote with both will tell you by how much. Mention any heart or breathing problem at the first call.' },
    { q: 'How long do All-on-4 teeth last before I pay again?', a: 'Think of two things: the implants in the bone and the row of teeth on top. The teeth take the wear. Ask the clinic when it expects to replace an acrylic row, what that costs at today’s price, and what a single broken tooth costs to mend. Ask the same for zirconia. A dearer material may save you a replacement, or it may not, and you deserve numbers from the person selling it.' },
    { q: 'Can I use my extras cover for All-on-4 in Australia?', a: `Perhaps for a small part. Implants count as major work in most policies, with a wait that is generally ${h.src('extras_waiting', '12 months or more')}, and a yearly limit applies after that. Ask the clinic for every item number, then ask the fund what it pays for each. If surgery is in a hospital, put the question to your hospital cover as well. Get both replies before paying a deposit.` },
  ],
  body: (h) => `<h2>All on 4 dental implants cost in Australia: the published prices</h2>
${h.tCliniques(A, 'One jaw of fixed teeth.')}
<p>The lowest price has a key in it. Value Dental Centres sells it to members, who pay ${dit(h, A, 'Value', /\(\$(\d+) a year/)} a year to join, and adds ${dit(h, A, 'Value', /surgical guide \$([\d,]+)/)} for the guide used to place the implants. Even so it stays under the others, and its row is zirconia. With a price so far from the pack, ask more questions, not fewer: who operates, where, and how many visits follow.</p>
<p>Gorgeous Smiles in Melbourne gives a range that runs to more than double its own starting point. That tells you how much the plan can grow. Civic Gentle in Canberra writes “all teeth on implants” without saying how many implants. You cannot compare a price until you know that number.</p>
<h2>What is in the price, and what is billed on the side</h2>
${h.table(['Clinic', 'Teeth in the price', 'Billed on top'], [
    ['Fix Dental, Brisbane', 'Standard', `Zirconia, ${dit(h, A, 'Fix', /upgrade \$([\d,]+)/)}`],
    ['Perth Prime', 'Acrylic', `Zirconia brings the total to ${dit(h, A, 'Perth', /zirconia \$([\d,]+)/)} or more`],
    ['Winthrop Village, Perth', 'Acrylic on titanium', `3D scan, ${dit(h, A, 'Winthrop', /scan \$(\d+)/)}`],
    ['Smile Solutions, Melbourne', 'Acrylic', `CT scan, ${dit(h, A, 'Smile Solutions', /CT scan \$(\d+)/)}; hospital; anaesthetist; ceramic, ${dit(h, A, 'Smile Solutions', /ceramic upgrade \$([\d,]+)/)}`],
    ['Value Dental Centres', 'Zirconia', `Surgical guide, ${dit(h, A, 'Value', /surgical guide \$([\d,]+)/)}`],
    ['Melbourne Dental Studio', 'Bridge, material not stated', 'Consultation is included'],
  ], 'Our notes from each price page.', ['l', 'l', 'l'])}
<p>The scan is pocket change on this bill. The hospital and the anaesthetist are not. If they are missing from your quote, the figure you have is the surgeon’s part only. Ask who will send each invoice, because you may be dealing with three businesses for one operation.</p>
<h2>Acrylic or zirconia</h2>
<p>Acrylic is lighter and can be repaired more easily. It wears and stains sooner. Zirconia is a hard ceramic, closer to the look of enamel, and it costs more to make. If it breaks, it often has to be remade.</p>
<p>The gap between the two is far from uniform, going from ${dit(h, A, 'Smile Solutions', /ceramic upgrade \$([\d,]+)/)} at one clinic to ${dit(h, A, 'Fix', /upgrade \$([\d,]+)/)} at another. That makes it worth bargaining over. Ask if you can start in acrylic and move to zirconia in a few years, and what that would cost. Many people get an acrylic row on the first day in any case, while the bone heals. So ask which row the price covers: the first, or the last.</p>
<h2>Both jaws, or one of each</h2>
${h.table(['Plan', 'Usual total', 'Middle'], [
    ['Both jaws on implants', h.r(A, 2), h.m(A, 2)],
    ['One jaw on implants, one full denture', bill(h, [A, 1], ['denture_full_arch', 1]), h.eur(R(h, A).milieu + R(h, 'denture_full_arch').milieu)],
    ['Two full dentures', h.r('denture_full_arch', 2), h.m('denture_full_arch', 2)],
  ], 'Three ways to restore a mouth without teeth.', ['l', 'r', 'r'])}
<p>An upper denture usually holds by suction on the palate. A lower one has less to hold on to, and it is the one people complain about. That makes the mixed plan sensible for some: implants below, a denture above. Ask your dentist if it would suit your bite. The middle row of the table saves you ${h.eur(R(h, A).milieu - R(h, 'denture_full_arch').milieu)} against the first.</p>
<p>If you have never worn a denture, you could begin there. The page on ${h.a('au-dentures-cost', 'denture prices')} shows what full sets cost. A denture does not close the door on implants, although the bone can shrink with time, so ask how long you can wait.</p>
<h2>The steps before the operation</h2>
<h3>Teeth to remove</h3>
<p>Any teeth left in that jaw come out first. The calculator counts five simple extractions, which usually cost ${h.r('extraction_simple', 5)}. Some clinics put them in the package. Others count each one. If yours are broken or have long roots, the ${h.a('au-tooth-extraction-cost', 'surgical rate')} may apply.</p>
<h3>Bone</h3>
<p>The scan shows if there is enough of it. If not, a graft is possible, and so is a change of plan. Ask for the highest total in the worst case. A clinic that knows its work can give you that figure.</p>
<h3>Your general health</h3>
<p>Smoking and diabetes are asked about for good reason, as they affect healing. Be honest about both. A failed implant costs you time, pain and maybe a second operation. Find out now who would pay for that.</p>
<h2>Paying for it without regrets</h2>
<p>Few people have ${h.m(A)} in a drawer. Clinics know that, and will show you a weekly amount. Ask for the cash price, the total repaid, and every fee on the loan, and put the three on one line. Then check if you could borrow for less elsewhere.</p>
<p>Split the payments by stage if you can: scan, surgery, first teeth, final teeth. Pay for each when it is done. If a clinic closes or you fall out with it, you will have lost one stage and not the lot. Keep the implant brand and sizes on file too, so that another dentist can take over.</p>
<p>Some people look abroad. We have no prices from other countries on this page, and we cannot tell you how it would go. What you should price is the return journey if something breaks, because most local dentists are wary of repairing somebody else’s work.</p>
<h2>A fair comparison in five lines</h2>
<ol>
<li>One jaw or two.</li>
<li>How many implants in each.</li>
<li>What the final teeth are made of, and if they are in the price.</li>
<li>Scan, extractions, sedation or theatre: each one in or out.</li>
<li>How many years of repairs are covered, and the yearly check-up fee.</li>
</ol>
<p>Fill in those lines for two clinics before you look at the totals. Below ${h.eur(R(h, A).q1)} a jaw, something is likely to be outside the price. Above ${h.eur(R(h, A).q3)}, expect a hospital, zirconia or a specialist. If only a few teeth are missing, close this page and read the one on ${h.a('au-dental-implants-cost', 'single implants')}, as it is probably the plan for you.</p>`,
});
