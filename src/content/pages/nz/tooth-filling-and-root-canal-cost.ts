import { definePage, type Helpers } from '../../../lib/guide-types';
type S = Parameters<Helpers['r']>[0];
type Bill = Parameters<Helpers['M']['total']>[0];
const R = (h: Helpers, s: S) => h.M.resume(s, 'NZ')!;
const L = (h: Helpers, s: S, qui: string) => h.M.LIGNES.filter((l) => l.pays === 'NZ' && l.soin === s && l.qui.startsWith(qui))[0];
const de = (h: Helpers, s: S, qui: string) => { const l = L(h, s, qui); return l ? h.M.affiche(l.min, l.max, l.des, 'NZ') : 'not shown'; };
const dit = (h: Helpers, s: S, qui: string, re: RegExp) => { const m = L(h, s, qui).quoi.match(re); if (!m) throw new Error(`note not found: ${qui} ${re}`); return m[1]; };
const tot = (h: Helpers, x: Bill) => { const t = h.M.total(x, 'NZ')!; return { r: h.M.plage(t.bas, t.haut, 'NZ'), m: h.eur(t.milieu) }; };
const RACINES: S[] = ['root_canal_front', 'root_canal_premolar', 'root_canal_molar'];
const MOLAIRE: Bill = [{ soin: 'root_canal_molar', q: 1 }, { soin: 'filling_white', q: 1 }, { soin: 'crown', q: 1 }];
export default definePage({
  id: 'nz-tooth-filling-and-root-canal-cost', pays: 'NZ', slug: 'tooth-filling-and-root-canal-cost', order: 3, groupe: 'teeth',
  nav: 'Fillings and root canals', card: 'White filling prices, root canals by tooth, and the final filling that may be billed apart.',
  postes: MOLAIRE,
  faits: ['nzda_rct3', 'winz_dental_max', 'winz_dental_scope'],
  related: ['nz-dental-crown-cost', 'nz-tooth-extraction-cost', 'nz-dental-costs-help', 'nz-home'],
  title: 'Root Canal and Filling Cost NZ 2026: Front Tooth to Molar',
  description: 'Root canal and filling cost in NZ in 2026: white filling prices by clinic, root canals for front teeth and molars, and whether the final filling is included.',
  h1: 'Root canal and filling cost in NZ, tooth by tooth',
  intro: (h) => `In NZ a white filling usually costs ${h.r('filling_white')}. Root canal prices by tooth come from only ${R(h, 'root_canal_molar').n} clinics: ${h.bh('root_canal_front')} for a front tooth, ${h.bh('root_canal_molar')} for a molar.`,
  resume: (h) => `A white filling in New Zealand usually costs ${h.r('filling_white')}, in New Zealand dollars, with a middle price of ${h.m('filling_white')}. If decay has reached the nerve, the bill changes scale. A root canal runs from ${h.bh('root_canal_front')} for a front tooth and from ${h.bh('root_canal_molar')} for a molar. Only ${R(h, 'root_canal_molar').n} of the practices we read say which tooth their price is for, so treat those figures as examples and not as a national norm. Check one thing on every root canal quote: is the filling that closes the tooth included? One clinic includes it and another charges it apart. A back tooth may then need a crown, usually ${h.r('crown')}. The whole rescue of a molar can therefore cost about twice the price of the root canal. Ask for the total before the first appointment, while an extraction or a simple filling is still open to discussion.`,
  faqs: (h) => [
    { q: 'Does the price of a root canal in New Zealand include the filling?', a: `Not always. Chew Dental in Dunedin includes X-rays and the final filling in its molar price. Team Dental leaves the filling out. The dentists’ association also counts root canals without it in its survey. On a back tooth the filling can be a large one, so ask for it as a figure, even if the dentist is unsure of the size.` },
    { q: 'How much is a small filling compared with a large one?', a: `The fee pages seldom set the two side by side. The prices we use are for one white filling, and ${R(h, 'filling_white').des} of the ${R(h, 'filling_white').n} say “from”, which may point to the small size. Synergy Dental lists preventive fillings from ${dit(h, 'filling_white', 'Synergy', /from (\$[\d,]+)/)} and ordinary ones from ${h.eur(L(h, 'filling_white', 'Synergy').min)}. For yours, ask how many sides of the tooth are involved.` },
    { q: 'Will Work and Income pay for a root canal on a molar?', a: `Only in exceptional circumstances. Its rules accept root canals on other teeth, along with fillings and extractions (${h.src('winz_dental_scope', 'information for dentists')}). If your bad tooth is a molar, ask the dentist whether your health gives a reason to apply anyway. If it does not, the help may go to the extraction instead, which is worth knowing before you choose.` },
    { q: 'Can a temporary filling keep me going until payday?', a: 'It may, if your dentist agrees. The question is what the temporary filling protects and for how long. Get a date by which the real work must be done, and the price of both. If the tooth hurts at night or when you bite, a temporary filling may calm it without solving anything, so do not let the date slip.' },
    { q: 'Do I pay for each appointment of a root canal?', a: `The prices on our list are per tooth, whatever the number of visits. A molar may need more than one. Some practices also ask for a payment at each visit, so ask how the total is split and what you would owe if the dentist stops because the tooth cannot be saved. Get the answer before the tooth is opened.` },
  ],
  body: (h) => `<h2>What a filling costs, clinic by clinic</h2>
${h.tCliniques('filling_white', 'One white filling, cheapest first')}
<p>Most of these are the entry price. Team Dental says that its figure is for a small filling. Tam Dental Group stands far above the rest with a fixed price for a filling on one surface. We left out three practices that print a single wide range for fillings of every size, because their middle would describe no filling at all.</p>
<p>To compare your quote, find out the size. Dentists count surfaces: the top, the sides, the front and the back of a tooth. A hole on the chewing surface is one. If it spreads to the side that touches the next tooth, that makes two, and the price goes up. “How many surfaces?” is the only technical question you need to ask.</p>
${h.tQuantites('filling_white', [1, 2, 3, 4], 'Usual bill for several white fillings')}
<p>Having several done together can spare you a second visit and a second injection. It does not bring a printed discount. If you must spread the cost, ask which tooth is the most urgent and start with that one. A small hole that you leave can become the root canal described below.</p>
<h2>Root canal cost in NZ: front tooth, premolar, molar</h2>
${h.table(['Clinic', 'Front tooth', 'Premolar', 'Molar'], ['Team Dental', 'Chew Dental', 'Synergy Dental'].map((q) => [q, ...RACINES.map((s) => de(h, s, q))]), 'Root canal prices at the practices that name the tooth', ['l', 'r', 'r', 'r'])}
<p>The reason for the steps is simple. A front tooth generally has one canal to clean. A molar has three or four, further back in the mouth, and takes longer. Synergy Dental says its molar price is for three or four roots.</p>
<p>Six other practices publish a root canal range without saying which tooth it is for. We did not mix them in. If yours is one of them, ask for the price of your tooth, by its position, and not for “a root canal”.</p>
<p>For a wider view, the dentists’ association asked its members. The middle fee in 2025 was ${h.o('nzda_rct3')} for a tooth with three canals, with the final filling not counted (${h.src('nzda_rct3', 'fee tables')}). That sits under the middle of our ${R(h, 'root_canal_molar').n} clinics, at ${h.m('root_canal_molar')}. A quote between the two is nothing to worry about.</p>
<h2>Follow the molar to the end of the bill</h2>
<p>Suppose a molar hurts and your dentist wants to save it. The calculator at the top opens on that plan: the root canal, a filling and a crown.</p>
${h.table(['What is done', 'Total', 'At middle prices'], ([
    ['Root canal alone', MOLAIRE.slice(0, 1)],
    ['Root canal and filling', MOLAIRE.slice(0, 2)],
    ['Root canal, filling and crown', MOLAIRE],
    ['Extraction, space left empty', [{ soin: 'extraction_simple', q: 1 }]],
    ['Extraction, then an implant with its crown', [{ soin: 'extraction_simple', q: 1 }, { soin: 'implant_single', q: 1 }]],
  ] as Array<[string, Bill]>).map(([t, b]) => [t, tot(h, b).r, tot(h, b).m]), 'Saving or losing a molar. Implant and root canal prices come from fewer than five clinics.', ['l', 'r', 'r'])}
<p>Three lessons come out of it. The root canal is about half of the rescue, so never compare clinics on that line alone. Saving the tooth costs less than replacing it with an implant. And leaving a space is by far the cheapest, provided you can live with it.</p>
<p>If your clinic includes the final filling, remove that line from the calculator. If the tooth already has a good crown, the dentist may be able to work through it. Ask, because you might then need a filling in the crown and nothing else.</p>
<h3>Does the tooth need a crown afterwards?</h3>
<p>A front tooth that is mostly whole can often do with a filling. A back tooth takes the force of chewing, and dentists often advise a cap. Ask your dentist to show you how much tooth is left. If a crown is planned, read ${h.a('nz-dental-crown-cost', 'what a crown costs in New Zealand')} and ask how long you can wait for it, since spreading the two bills can make the plan possible.</p>
<h2>Filling, root canal or extraction?</h2>
<p>You are paying for a judgement as well as for the work. These questions help you to hear it clearly.</p>
<ol>
<li><strong>“Has the decay reached the nerve, or could it only be close?”</strong> If it is only close, a deep filling may be tried first. Ask what you would pay if it fails and the root canal follows.</li>
<li><strong>“What are the chances that this tooth is still there in five years?”</strong> A poor answer turns the whole sum upside down. Then look at ${h.a('nz-tooth-extraction-cost', 'the price of an extraction')} and of the gap it leaves.</li>
<li><strong>“Would you do this one yourself, or send me to a specialist?”</strong> We found no public specialist fee in New Zealand. If you are referred, get that price before you leave, and ask who places the filling afterwards.</li>
<li><strong>“What if you open it and it cannot be saved?”</strong> Settle the fee for that case too. It is hard to discuss with a numb mouth.</li>
</ol>
<p>A second opinion is easy for this treatment: the X-ray says most of it. Ask for a copy and take it to another practice. You may pay for an exam, usually ${h.r('checkup_new')}, against a decision worth ${tot(h, MOLAIRE).r}.</p>
<h2>Help towards the cost</h2>
<p>Work and Income can give people on a low income up to ${h.o('winz_dental_max')} in any 52 weeks for essential dental work (${h.src('winz_dental_max', 'conditions')}). At middle prices that covers ${h.num(Math.floor(h.v('winz_dental_max') / R(h, 'filling_white').milieu))} white fillings. A front-tooth root canal costs more than the grant at every clinic in our table, so ask what can be done about the rest. You will find the limits and the steps on ${h.a('nz-dental-costs-help', 'the page about paying for dental care')}.</p>
<p>Do not let money decide in silence. If the plan is out of reach, say so and ask for the next best one. A dentist can usually remove the pain at a lower price and leave the rest for later. Fever, swelling or trouble opening your mouth are different: ring a dentist that day.</p>`,
});
