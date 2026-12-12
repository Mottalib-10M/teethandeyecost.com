import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers, s: Soin) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === s).sort((a, b) => a.min - b.min);
const px = (h: Helpers, s: Soin, qui: string, quoi = '') => { const l = L(h, s).find((x) => x.qui.startsWith(qui) && x.quoi.includes(quoi))!; return h.M.plage(l.min, l.max, 'CA'); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };

export default definePage({
  id: 'ca-tooth-filling-cost', pays: 'CA', slug: 'tooth-filling-cost', order: 11, groupe: 'teeth', nav: 'Tooth filling', card: 'White fillings by size and by tooth, one or several.',
  postes: [{ soin: 'filling_white', q: 3 }, { soin: 'xray_small', q: 1 }],
  faits: ['cdcp_fillings', 'cdcp_copay_1', 'fee_guide_ab', 'fee_guide_bc', 'metc_eligible'],
  related: ['ca-teeth-cleaning-cost', 'ca-dental-crown-cost', 'ca-root-canal-cost', 'ca-canadian-dental-care-plan-cost'],
  title: 'Tooth Filling Cost Canada 2026: Price by Size and Tooth',
  description: 'Tooth filling cost in Canada in 2026: the usual price of a white filling, how the number of surfaces changes it, and the point where a crown makes more sense.',
  h1: 'What a tooth filling costs in Canada',
  intro: (h) => `A white filling usually costs ${h.r('filling_white')} in Canada, with a middle price of ${h.m('filling_white')}. The size of the cavity moves the price more than the choice of clinic.`,
  resume: (h) => `A white filling usually costs ${h.r('filling_white')} in Canada. The middle price is ${h.m('filling_white')}, from ${h.n('filling_white')}. Dentists count by surface: a tooth has several sides, and a filling that covers three of them costs more than a filling on one. The low prices you see online are for one side of a front tooth. At the top of the list, Toronto offices reach ${px(h, 'filling_white', 'Carlton').split(' to ')[1]} for a large repair. So ask how many surfaces your filling has before you compare it with anything. Several fillings on one plan add up quickly, and three usually come to ${h.r('filling_white', 3)}. The federal dental plan can help to pay for fillings, with a limit of one per tooth surface every ${h.v('cdcp_fillings')} months. If a tooth needs a very large filling, ask for the price of a crown as well, because the better buy may change.`,
  faqs: (h) => [
    { q: 'What is a “surface” on a Canadian filling estimate?', a: 'It is one side of the tooth. A back tooth has a top, a front, a back, a cheek side and a tongue side. Decay between two teeth often touches two of them, so a hole that looks small can be billed as two surfaces. The estimate should show the tooth number and letters for the sides. Ask the dentist to point to them on the X-ray, and the price will make sense.' },
    { q: 'How often does the Canadian Dental Care Plan pay for a filling?', a: `The plan pays once for each surface of a tooth in ${h.v('cdcp_fillings')} months, according to its ${h.src('cdcp_fillings', 'benefits guide')}. A filling on another side of the same tooth is counted apart. If one falls out early, ask the dental office whether it will redo it for free before anyone sends a second claim. You may still owe a co-payment, and any part of the fee above the plan’s own.` },
    { q: 'Do Canadian dentists still offer silver fillings, and are they cheaper?', a: 'The Canadian price pages we read show white fillings, so we have no figure for silver ones. Some insurance plans pay only the silver price for a back tooth and leave you the difference. Look for the words “alternate benefit” in your booklet, or ask your insurer. If that clause applies, ask the dentist how much of the bill will be yours before the tooth is frozen.' },
    { q: 'Why did my filling cost more than the estimate?', a: 'The usual reason is that the decay went further than the X-ray showed. One surface became two, and the code changed. A fair office tells you while you are still in the chair, before it goes on. For the next one, ask for two figures in advance: the planned price, and the price if the cavity turns out to be one size larger. That way you have already agreed to the surprise.' },
    { q: 'Can a small cavity be left without a filling?', a: 'Sometimes the dentist will watch an early spot instead of drilling it. Ask whether the decay has gone through the hard outer layer, and what they would expect to see in six months. If two dentists disagree, ask each one to show the spot on the same X-ray. Waiting is free only when the cavity stays small: a root canal costs several times more than a filling.' },
  ],
  body: (h) => `<h2>Tooth filling cost in Canada, dentist by dentist</h2>
${h.tCliniques('filling_white', 'Published prices for one white filling in Canada. Ranges go from a small filling to a large one.')}
<p>Two groups stand out. The Alberta offices that show one low figure are giving you the smallest filling there is. The offices with a range, such as Atlas Dental in Toronto at ${px(h, 'filling_white', 'Atlas')}, are showing you the whole menu. The second group is not always more expensive. It is more complete.</p>
<p>You will also see the same amount at three Alberta clinics. It comes from the ${h.src('fee_guide_ab', 'provincial fee guide')}. One of them, Macleod Trail Dental in Calgary, prints the span by tooth and size: ${px(h, 'filling_white', 'Macleod')}. That single line shows how far the size can move the bill inside one office, with the same dentist and the same chair.</p>
<h2>Front tooth, back tooth, small or large</h2>
${h.table(['Clinic', 'Filling', 'Price'], L(h, 'filling_white').filter((l) => /tooth|molar|incisor|surface|size/.test(l.quoi)).map((l) => [l.qui, l.quoi, `${l.des ? 'from ' : ''}${h.M.plage(l.min, l.max, 'CA')}`]), 'Canadian clinics that say which filling their price is for.', ['l', 'l', 'r'])}
<p>Arora Dental in Brantford gives the clearest picture. A filling on a front tooth is ${px(h, 'filling_white', 'Arora', 'incisor')}, and on a molar ${px(h, 'filling_white', 'Arora', 'molar')}. A molar is wider, harder to keep dry and takes the weight of every bite.</p>
<p>Redwater Dental Clinic charges ${px(h, 'filling_white', 'Redwater', 'front tooth')} for one side of a front tooth and ${px(h, 'filling_white', 'Redwater', 'molar')} for one side of a molar. With one surface, then, the place in the mouth changes little. With three, it adds up.</p>
<h2>Several fillings on one plan</h2>
${h.tQuantites('filling_white', [1, 2, 3, 4, 6], 'White fillings in Canada at the usual price for one.')}
<p>The calculator starts with three fillings and one X-ray, for ${bill(h, ['filling_white', 3], ['xray_small', 1])}. If the three are side by side, ask to have them done in one visit. The dentist freezes one area once, and some offices take less for the second and third.</p>
<p>A long list at a first visit deserves a pause. If nothing hurts and the last dentist saw nothing, ask which fillings are urgent, which are old ones to replace, and which are spots to watch. Start with the urgent ones. Then take the X-rays to someone else for the rest. The fee for another exam is usually ${h.r('checkup_new')}, and it can remove two or three lines from the plan.</p>
<h2>Filling, crown or root canal?</h2>
${h.tSoins(['filling_white', 'crown', 'root_canal_front', 'root_canal_molar'], 'Repairs to one tooth in Canada, from the smallest to the largest.')}
<p>A filling needs walls around it. When the hole has taken most of the tooth, a large filling may hold for a while and then crack. Ask the dentist how many years they would give it. Say they answer five for the filling and fifteen for the crown: divide each price by those years, and you have a fair comparison. Our ${h.a('ca-dental-crown-cost', 'crown page')} explains the lab fee to add.</p>
<p>If the decay has reached the nerve, a filling will not settle it. You will be quoted for a ${h.a('ca-root-canal-cost', 'root canal')}, then for something on top. So a cavity that is small today is the cheapest one you will ever have. That is an argument for treating it, and no reason to accept a filling you do not understand.</p>
<h2>What the price should include</h2>
<ul>
<li>The freezing. It should not be a separate line. Ask if it is.</li>
<li>The shaping and the polish, so that your bite feels normal.</li>
<li>A short visit if the filling feels too high a few days later.</li>
<li>A new filling if this one falls out within a set time. Ask how long.</li>
</ul>
<p>The X-ray is often extra. A small one is usually ${h.r('xray_small')}, according to the number of pictures. If you had some taken at ${h.a('ca-teeth-cleaning-cost', 'your cleaning visit')} this year, ask the office to use those.</p>
<h2>Who pays part of it</h2>
<p>Fillings are in the basic care group of most employer plans, so the share paid back is often better than for crowns. Check the yearly limit: three fillings can use a good part of it. If some can wait safely, ask the dentist which, and split the work between December and January.</p>
<p>If you have no plan and a modest income, look at the federal one. It sets its own fee for each filling, and your ${h.src('cdcp_copay_1', 'co-payment')} depends on family income. Ask the office whether it accepts that fee as full payment. The ${h.a('ca-canadian-dental-care-plan-cost', 'guide to the plan')} shows what is left for you in each case.</p>
<p>Without any cover, you still have two moves. In British Columbia, look up your code in the ${h.src('fee_guide_bc', 'short guide for patients')} and ask your clinic about any gap. Everywhere, keep the receipt: ${h.src('metc_eligible', 'dental care')} is a medical expense for the federal tax credit.</p>`,
});
