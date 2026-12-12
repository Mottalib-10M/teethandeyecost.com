import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers, s: Soin) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === s).sort((a, b) => a.min - b.min);
const px = (h: Helpers, s: Soin, qui: string) => { const l = L(h, s).find((x) => x.qui.startsWith(qui))!; return h.M.plage(l.min, l.max, 'CA'); };
const flou = (h: Helpers) => L(h, 'implant_single').filter((l) => /contents not|does not say/.test(l.quoi)).length;
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };

export default definePage({
  id: 'ca-dental-implants-cost', pays: 'CA', slug: 'dental-implants-cost', order: 1, groupe: 'teeth', nav: 'Dental implants', card: 'One implant with its crown, several teeth, or a full jaw.',
  postes: [{ soin: 'extraction_simple', q: 1 }, { soin: 'implant_single', q: 1 }],
  faits: ['cdcp_implants', 'metc_eligible', 'metc_ceiling_2026'],
  related: ['ca-dentures-cost', 'ca-dental-crown-cost', 'ca-tooth-extraction-cost', 'ca-canadian-dental-care-plan-cost'],
  title: 'Dental Implants Cost Canada 2026: One Tooth to Full Jaw',
  description: 'Dental implants cost in Canada in 2026, for one tooth, several teeth or a full jaw, with the price named clinics publish and what each one says it includes.',
  h1: 'What a dental implant costs in Canada',
  intro: (h) => `One implant with its crown usually costs ${h.r('implant_single')} in Canada, with a middle price of ${h.m('implant_single')}. A full jaw on implants starts at ${px(h, 'implant_all_on_4', 'Skymark').split(' to ')[0]} in our list.`,
  resume: (h) => `A single dental implant with its crown usually costs ${h.r('implant_single')} in Canada. That range comes from ${h.n('implant_single')}. The lowest clinic is at ${h.bh('implant_single').replace(' to ', ' and the highest at ')}. The wide gap has a simple cause: clinics do not all sell the same thing under the word “implant”. An implant tooth has three parts, the screw in the bone, the connector on top, and the crown you see. Some adverts price the first part alone. Of the ${h.num(L(h, 'implant_single').length)} prices we read, ${h.num(flou(h))} do not spell out what is included. A bone graft, a 3D scan, sedation and pulling the old tooth are often charged on top. For a whole jaw of fixed teeth, ${h.num(h.M.resume('implant_all_on_4', 'CA')!.n)} clinics publish a price, and their figures run from ${h.bh('implant_all_on_4')}. The federal dental plan pays for none of this.`,
  faqs: (h) => [
    { q: 'Why do some Canadian adverts show an implant for half the usual price?', a: `Look at what the number covers. One North Vancouver centre shows an implant with its crown from ${px(h, 'implant_single', 'Apple')}, then adds the scan, any extraction and any graft. Other adverts quote the screw alone, and the connector and crown come later on a second invoice. Ask the clinic to write “implant, abutment and crown” on one line with one total. If they cannot, you do not have a full price yet.` },
    { q: 'Does the Canadian Dental Care Plan cover implants?', a: `No. The plan’s ${h.src('cdcp_implants', 'benefits guide')} rules out implants, the procedures linked to them and the crown that sits on one. This holds at every income level, even if you have no co-payment for other care. The plan can help with dentures, with a limit on how often each jaw is replaced, so ask your dentist to price that option beside the implant.` },
    { q: 'Can I claim a dental implant on my Canadian tax return?', a: `Yes, implants are on the Canada Revenue Agency’s list of ${h.src('metc_eligible', 'eligible medical expenses')}. Only the part of your year’s medical spending above a threshold counts. For 2026 that threshold is never more than ${h.o('metc_ceiling_2026')}, and it is lower on a modest income. An implant alone can pass it, so group other dental and eye bills in the same claim and keep the receipts.` },
    { q: 'Is one implant per missing tooth always needed?', a: `Not always. A full jaw is often rebuilt on a few implants that carry one long row of teeth, and that is why a jaw costs far less than a separate implant for each tooth. For two or three gaps side by side, ask whether two implants can hold three teeth. The answer depends on your bone and your bite, so it needs a scan and a dentist’s opinion, not a price list.` },
    { q: 'What should I ask about a failed implant before I sign?', a: 'Ask who pays if the implant does not hold in the first year, and whether that covers the new screw only or the crown as well. Ask if the cover depends on regular cleanings at that clinic. Then ask what you would owe if you stopped after the surgery and had the crown made elsewhere. Get the answers on the treatment plan, since the price pages we read rarely mention them.' },
  ],
  body: (h) => `<h2>Dental implants cost in Canada: what each clinic includes</h2>
${h.table(['Clinic', 'Published price', 'What its page says'], L(h, 'implant_single').map((l) => [l.qui, `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'CA')}`, l.quoi.replace(/\b\d{3,4}\b/g, (x) => h.eur(Number(x)))]), 'Single implants in Canada, lowest starting price first, with our summary of each page.', ['l', 'r', 'l'])}
<p>The third column matters more than the second. A low price that includes the crown may beat a lower one that does not. When the page says nothing about the contents, assume nothing and call.</p>
<p>Two clinics add the parts up in plain sight. Luxor Dental in Red Deer sells the implant and the implant crown as two equal lines, for ${px(h, 'implant_single', 'Luxor')} together. Redwater Dental Clinic lists a lower figure for the implant than for the crown that goes on it, and reaches about ${px(h, 'implant_single', 'Redwater')}. So if your quote covers only “the implant”, you may be looking at less than half of the bill.</p>
<details><summary>See the clinics by town</summary>${h.tCliniques('implant_single', 'Published prices for one implant with its crown, by town.')}</details>
<h2>The extras that move an implant bill</h2>
<p><strong>Bone graft.</strong> If the tooth has been gone for years, the bone may be too thin. Clinics in Maple, Oakville, North Vancouver and Redwater all say a graft is extra. None of them can price yours before a scan.</p>
<p><strong>The scan.</strong> Some offices include the 3D image. Others bill it. It is a small line next to the surgery, but you pay it even if you then say no.</p>
<p><strong>Removing the old tooth.</strong> A simple extraction is usually ${h.r('extraction_simple')}. With one implant, the two together come to ${bill(h, ['extraction_simple', 1], ['implant_single', 1])}. The calculator starts from that case, because many people reach this page with a tooth that cannot be saved. See ${h.a('ca-tooth-extraction-cost', 'extraction prices')} if yours needs surgery to come out.</p>
<p><strong>Sedation.</strong> Local freezing is one thing. Being put to sleep, or close to it, is another line, and often another professional.</p>
<p><strong>A temporary tooth.</strong> The bone needs time to heal before the final crown goes on. If the gap is at the front, ask what you will wear in the meantime and who pays for it.</p>
<h2>Two, three or four missing teeth</h2>
${h.tQuantites('implant_single', [1, 2, 3, 4], 'Single implants with their crowns in Canada, if each tooth is done at the one-tooth price.')}
<p>Most price pages show one tooth only, so this table simply multiplies. A clinic placing several implants in one visit saves time, so ask for a lower price per tooth. Then set the total against a partial denture, which costs ${h.r('denture_partial')} at the two denture clinics that publish a full price. The denture comes out at night and presses on the gum. The implant stays in. That comfort is what the difference pays for, and only you can say if it is worth it.</p>
<h2>A full jaw on implants</h2>
${h.tCliniques('implant_all_on_4', 'Published prices for one full jaw of teeth fixed on implants in Canada.')}
<p>Four clinics are too few to call any figure normal. They do show the traps. Skymark Smile Centre in Mississauga lists three levels, so its first price is for its simplest version. Dentures Direct in Toronto warns that the surgeon may bill the implant surgery separately. Transcend in Vancouver includes the surgery and the teeth, but not every extraction or graft.</p>
<p>Prices are for one jaw. If you need both, double the number before you think about a loan. Ask too whether the teeth fitted on the first day are the final ones or a temporary set, and whether the final set is in the price. A removable ${h.a('ca-dentures-cost', 'full denture')} costs ${h.r('denture_full_arch')} a jaw at the two denture clinics we could read. Some people try that first and add implants later.</p>
<h2>When saving the tooth costs less</h2>
<p>An implant replaces a tooth that is lost. If yours is still there, ask what it would take to keep it. A back-tooth root canal and a crown come to ${bill(h, ['root_canal_molar', 1], ['crown', 1])} in our Canadian prices, which is below most implant quotes once the extraction is added. The root canal figure rests on ${h.num(h.M.resume('root_canal_molar', 'CA')!.n)} clinics only. Still, it gives you a fair question for the dentist: “How long would each option last in my mouth, and what would I pay if it fails?”</p>
<p>If the answer is that the root is cracked, the choice is made for you. If the answer is vague, a second opinion costs the price of ${h.a('ca-teeth-cleaning-cost', 'a new patient exam')} and can save several thousand dollars.</p>
<h2>Before you pay a deposit</h2>
<ul>
<li>Is the crown in the total, and what is it made of?</li>
<li>Who does the surgery, and who makes the crown? If they are two offices, ask for two quotes and add them.</li>
<li>What is the highest total if a graft turns out to be needed?</li>
<li>How is the payment split between the surgery and the crown?</li>
<li>What has your insurer agreed to in writing? Some policies pay for the crown but not for the screw.</li>
</ul>
<p>Put the answers in the calculator as separate lines. If your quote lands above the usual range and the graft explains it, you know what you are paying for. If nothing explains it, show the same plan to a second clinic. The ${h.a('ca-canadian-dental-care-plan-cost', 'federal plan and tax credit page')} helps with the rest of the bill.</p>`,
});
