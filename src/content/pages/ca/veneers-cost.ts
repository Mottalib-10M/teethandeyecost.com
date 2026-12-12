import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
const L = (h: Helpers, s: Soin) => h.M.LIGNES.filter((l) => l.pays === 'CA' && l.soin === s).sort((a, b) => a.min - b.min);
const px = (h: Helpers, s: Soin, qui: string) => { const l = L(h, s).find((x) => x.qui.startsWith(qui))!; return h.M.plage(l.min, l.max, 'CA'); };
const bill = (h: Helpers, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), 'CA')!; return h.M.plage(t.bas, t.haut, 'CA'); };

export default definePage({
  id: 'ca-veneers-cost', pays: 'CA', slug: 'veneers-cost', order: 6, groupe: 'smile', nav: 'Veneers and bonding', card: 'Porcelain, composite and bonding, per tooth and per smile.',
  postes: [{ soin: 'whitening_clinic', q: 1 }, { soin: 'veneer_porcelain', q: 4 }],
  faits: ['metc_whitening', 'metc_eligible'],
  related: ['ca-teeth-whitening-cost', 'ca-invisalign-cost', 'ca-dental-crown-cost', 'ca-tooth-filling-cost'],
  title: 'Veneers Cost Canada 2026: Porcelain, Composite, Bonding',
  description: 'Veneers cost in Canada in 2026, per tooth and for a full smile: porcelain against composite and bonding, the lab fee to look for, and what to ask first.',
  h1: 'Veneers in Canada: price per tooth and for a whole smile',
  intro: (h) => `A porcelain veneer usually costs ${h.r('veneer_porcelain')} per tooth in Canada, and a composite one ${h.r('veneer_composite')}. Six porcelain veneers come to ${h.r('veneer_porcelain', 6)}.`,
  resume: (h) => `In Canada a porcelain veneer usually costs ${h.r('veneer_porcelain')} per tooth, with a middle price of ${h.m('veneer_porcelain')}. A composite veneer, shaped from resin, usually costs ${h.r('veneer_composite')}. We read ${h.n('veneer_porcelain')} for porcelain, and ${h.n('veneer_composite')} for composite. Bonding, which repairs part of a tooth instead of covering its whole front, has a published price at just ${h.num(h.M.resume('bonding', 'CA')!.n)} clinics, from ${h.bh('bonding')}. Veneers are sold one tooth at a time, but almost nobody buys one. Count the teeth that show when you smile, often six or eight on top, and multiply. Look at the lab fee too. Porcelain is made outside the clinic, and some offices print the price without that part. We leave those prices out of our ranges, so a quote with the lab fee missing will look cheaper than it is.`,
  faqs: (h) => [
    { q: 'How much does a full set of veneers cost in Canada?', a: `It depends on how many teeth you call a set. Six porcelain veneers usually come to ${h.r('veneer_porcelain', 6)}, eight to ${h.r('veneer_porcelain', 8)} and ten to ${h.r('veneer_porcelain', 10)}. With composite, six usually come to ${h.r('veneer_composite', 6)}. Clinics may lower the price per tooth for a large case, so ask for a total and not just the unit price. Start from the number of teeth people really see.` },
    { q: 'Will my Canadian dental insurance pay for veneers?', a: 'Many plans leave out work done for looks. Some pay part of it when a tooth is broken or worn and the dentist can show why a veneer is the right repair. Ask the clinic to send the plan and a photo to the insurer before the appointment, and wait for the written reply. Do not rely on the words “we work with all insurers”: that tells you about billing, not about cover.' },
    { q: 'Are veneers a medical expense for the Canadian tax credit?', a: `We cannot give a clear yes. The tax agency’s list accepts ${h.src('metc_eligible', 'dental care')} in general and rejects ${h.src('metc_whitening', 'teeth whitening')}, and we found no line that settles veneers. A veneer that repairs a broken tooth and one that only changes a colour may not be seen in the same way. Ask the Canada Revenue Agency or your tax preparer before you count on the money.` },
    { q: 'Do I have to replace veneers later, and who pays then?', a: 'Plan on it. Veneers chip, wear and come loose, and gums move with age. Ask your dentist how long theirs have lasted and what a single replacement costs. Where the tooth was filed down, you cannot go back to nothing: you will need a new veneer or a crown. Put aside the price of one tooth now and then, and you will not be caught short.' },
    { q: 'Is composite bonding the same as a composite veneer?', a: `Not quite. Bonding adds resin to one part of the tooth, for a chip or a gap. A composite veneer covers the whole front. Clinics mix the two words, so ask how much of the tooth is covered. In our list, bonding runs from ${h.bh('bonding')} per tooth, and composite veneers are usually ${h.r('veneer_composite')}. If you only want to fix a corner, bonding may be all you need.` },
  ],
  body: (h) => `<h2>Veneers cost in Canada, per tooth</h2>
${h.tCliniques('veneer_porcelain', 'Published prices for one porcelain veneer in Canada.')}
<p>The top price is the one that says the most. Transcend Specialized Dentistry in Vancouver charges ${px(h, 'veneer_porcelain', 'Transcend')} per tooth, and its page states that the lab, the temporary veneers and the follow-up are included. Atlas Dental in Toronto charges ${px(h, 'veneer_porcelain', 'Atlas')} but does not say whether the lab fee is in it. One phone call could change the order of those two.</p>
<p>Rompré & Martel in Montreal gives an estimate of ${px(h, 'veneer_porcelain', 'Rompre')}, one of the few dental prices we could read in Quebec.</p>
<h2>The lab fee trap</h2>
<p>Your dentist prepares the tooth. A technician makes the porcelain. That makes two bills, and some Canadian offices print only the first one, with a short “plus lab” after it. Several in Alberta and Saskatchewan do. Their number looks like a bargain next to a clinic that shows the full amount.</p>
<p>We removed every price marked that way. Do the same with your quotes. Ask: “Is the lab included, and if not, how much is it per tooth?” On six teeth, the answer is worth more than any discount.</p>
<h2>Porcelain, composite or bonding</h2>
${h.tSoins(['veneer_porcelain', 'veneer_composite', 'bonding', 'crown'], 'Four ways to change how a tooth looks in Canada, per tooth.')}
<p><strong>Porcelain</strong> is made in a lab, so it takes two visits or more. It holds its colour. It also often asks for some of your tooth to be filed away, and that cannot be undone.</p>
<p><strong>Composite</strong> is shaped in the chair. Inspire Dental Studio in Vaughan prices it from ${px(h, 'veneer_composite', 'Inspire')}, against ${px(h, 'veneer_porcelain', 'Inspire')} for porcelain, so you can see the gap inside one clinic. Pearl Dental Group in Toronto shows ${px(h, 'veneer_composite', 'Pearl')} and ${px(h, 'veneer_porcelain', 'Pearl')}. Resin stains and chips sooner, but a repair is easier.</p>
<p><strong>Bonding</strong> is the light version. Only a few Canadian clinics print a price for it, so use the figure as a hint. If your dentist is fixing a hole and not a shape, the right price is that of ${h.a('ca-tooth-filling-cost', 'a white filling')}.</p>
<p><strong>A crown</strong> covers the whole tooth. Its price is close to a porcelain veneer, but it removes much more of the tooth. If someone offers crowns on healthy front teeth for a better smile, get another opinion before you agree. See ${h.a('ca-dental-crown-cost', 'when a crown makes sense')}.</p>
<h2>How many teeth do you need?</h2>
${h.tQuantites('veneer_porcelain', [1, 2, 4, 6, 8, 10], 'Porcelain veneers in Canada at the usual price per tooth.')}
${h.tQuantites('veneer_composite', [2, 4, 6, 8], 'Composite veneers in Canada at the usual price per tooth.')}
<p>Smile in a mirror and count. Some people show six upper teeth, others ten. Lower teeth rarely need the same work. If a clinic suggests ten and you count six, ask to see a mock-up with six first. A mock-up is a trial in soft material, and it lets you judge before anything is filed.</p>
<p>One veneer alone is a different job. Matching a single front tooth to its neighbour is hard, so the dentist may ask you to visit the lab for the colour. Ask if that visit is included.</p>
<h2>Whiten first, then decide</h2>
<p>Veneers do not change colour with whitening gel. If you want lighter teeth, do it before the colour of the porcelain is chosen. In-chair whitening is usually ${h.r('whitening_clinic')} in Canada. The calculator starts with one session and four veneers, and the total is ${bill(h, ['whitening_clinic', 1], ['veneer_porcelain', 4])}.</p>
<p>Some people stop there. Once the colour is right, the small flaws bother them less, and they need two bonded corners instead of eight veneers. Try the ${h.a('ca-teeth-whitening-cost', 'cheaper step')} and wait a few weeks before you sign for the expensive one.</p>
<h2>When straightening is the better buy</h2>
<p>If your teeth are healthy but crooked, veneers hide the problem by filing teeth until they look straight. Moving them keeps the enamel. Full aligner treatment is usually ${h.r('invisalign_full')}, which is less than ${h.r('veneer_porcelain', 6)} for six porcelain veneers, and you keep your own teeth. It takes months, and you wear retainers afterwards. The ${h.a('ca-invisalign-cost', 'Invisalign page')} shows what is in the price.</p>
<h2>Six questions for the first visit</h2>
<ol>
<li>How much tooth will you remove, and can I see it on a drawing?</li>
<li>Is the lab fee in the price per tooth?</li>
<li>What will I wear between the two visits, and is it charged?</li>
<li>Can I approve the colour and shape before they are glued?</li>
<li>If one breaks in the first two years, what do I pay?</li>
<li>Do I need a night guard, and how much is it?</li>
</ol>
<p>Bring the answers to a second clinic. Cosmetic work is never urgent, so you have all the time you need to compare.</p>`,
});
