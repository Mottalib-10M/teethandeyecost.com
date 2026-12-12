import { definePage, type Helpers } from '../../../lib/guide-types';
import type { Soin } from '../../../lib/engine/index';
/** Australian lines for one treatment, one clinic if named. */
const L = (h: Helpers, s: Soin, qui = '') => { const x = h.M.LIGNES.filter((l) => l.pays === 'AU' && l.soin === s && l.qui.startsWith(qui)); if (!x.length) throw new Error(`no line: ${s} ${qui}`); return x; };
/** One clinic's published price, « from » kept. */
const de = (h: Helpers, s: Soin, qui: string, i = 0) => { const l = L(h, s, qui)[i]; return h.M.affiche(l.min, l.max, l.des, 'AU'); };
/** An amount written in the notes of a clinic's price page; fails the build when the note changes. */
const dit = (h: Helpers, s: Soin, qui: string, re: RegExp) => { const m = L(h, s, qui).map((l) => l.quoi.match(re)).find(Boolean); if (!m) throw new Error(`note not found: ${qui} ${re}`); return h.eur(Number(m[1].replace(/,/g, ''))); };
const R = (h: Helpers, s: Soin) => h.M.resume(s, 'AU')!;

/** Six veneers at one clinic's one-tooth price. */
const R6 = (h: Helpers, s: Soin, qui: string) => L(h, s, qui)[0].min * SIX;
const SIX = 6;
export default definePage({
  id: 'au-veneers-cost', pays: 'AU', slug: 'veneers-cost', order: 4, groupe: 'smile', nav: 'Veneers and bonding', card: 'Porcelain and composite prices per tooth, sets of four to ten, and bonding.',
  postes: [{ soin: 'veneer_porcelain', q: 6 }],
  faits: ['cdbs_exclusions', 'ada_items'],
  related: ['au-teeth-whitening-cost', 'au-invisalign-cost', 'au-dental-crown-cost'],
  title: 'Veneers Cost Australia 2026: Porcelain or Composite',
  description: 'Veneers cost in Australia in 2026, per tooth and for a set of four to ten: porcelain, composite and bonding prices from named clinics, with what sets can save.',
  h1: 'Veneers cost in Australia, per tooth and per set',
  intro: (h) => `Porcelain veneers usually cost ${h.r('veneer_porcelain')} per tooth in Australia, and composite ones ${h.r('veneer_composite')}. A set of six in porcelain comes to ${h.r('veneer_porcelain', SIX)}.`,
  resume: (h) => `Veneers are priced by the tooth, and almost nobody buys one. In Australia a porcelain veneer usually costs ${h.r('veneer_porcelain')} and a composite veneer ${h.r('veneer_composite')}, in Australian dollars. The porcelain figure rests on ${h.n('veneer_porcelain')}. The composite one rests on ${h.n('veneer_composite')}. For six teeth that gives ${h.r('veneer_porcelain', SIX)} in porcelain or ${h.r('veneer_composite', SIX)} in composite. Some clinics sell a set for less per tooth, so ask for the set price before you multiply. Porcelain is made in a laboratory and needs two visits or more. Composite is built up on the tooth by the dentist, often in one. Either way you are signing up for repairs or replacement one day, at prices nobody can give you now. Before you choose, price two smaller things: whitening, if the colour is the problem, and bonding, if the trouble is one chipped edge.`,
  faqs: (h) => [
    { q: 'How much do ten veneers cost in Australia?', a: `Ten porcelain veneers usually come to ${h.r('veneer_porcelain', 10)}, and ten in composite to ${h.r('veneer_composite', 10)}, if each is charged at the one-tooth price. Ask if you need ten. Dentists often count the teeth that show when you smile, and that number differs from one face to another. A photo of your widest smile and a hand mirror will tell you more than a package with a fixed number.` },
    { q: 'Do composite veneers turn out dearer in the long run?', a: `They can, if they have to be redone more often. Put your own numbers in. At middle prices a porcelain veneer costs ${h.num(R(h, 'veneer_porcelain').milieu / R(h, 'veneer_composite').milieu, 1)} times a composite one. Ask each dentist how long they expect theirs to last on your teeth, and what a repair costs. If porcelain is expected to last more than that many times longer, it wins on money.` },
    { q: 'Can I get veneers through Medicare or extras in Australia?', a: `The children’s dental scheme excludes ${h.src('cdbs_exclusions', 'cosmetic work')}. Extras policies are all different: some refund a veneer when a tooth is damaged and refuse it when the aim is looks. Ask your dentist for the item number and the reason they would write down, then ask the fund in writing. Do not sign for a set on the strength of a “yes” given over the phone.` },
    { q: 'What is the cheapest veneer price you found?', a: `For porcelain, ${h.eur(R(h, 'veneer_porcelain').bas)} a tooth at Fix Dental in Brisbane, and it only exists as a package of six. For composite, ${de(h, 'veneer_composite', 'Smile More')} at Smile More on the Gold Coast. A low price is not a fault in itself. Ask to see photos of finished cases by the dentist who would treat you, and ask who makes the porcelain.` },
    { q: 'Will I have temporary veneers, and do I pay for them?', a: 'With porcelain there is a wait while the laboratory works, and your teeth have already been trimmed. Gorgeous Smiles in Melbourne says that temporary veneers, fittings and a review at six months are in its price. The other pages we read do not mention them. Ask what you will wear, for how many days, and who fixes a temporary that falls off on a weekend.' },
  ],
  body: (h) => `<h2>Porcelain veneers cost in Australia, by clinic</h2>
${h.tCliniques('veneer_porcelain', 'One porcelain veneer, cheapest first.')}
<p>Three lines have a catch. Fix Dental sells porcelain by the six, and we divided. Value Dental Centres gives a price for members, who pay ${dit(h, 'veneer_porcelain', 'Value', /\(\$(\d+) a year/)} a year. Smile Solutions, the dearest, quotes a specialist in crowns and veneers, called a prosthodontist.</p>
<p>Two more lines are exact twins. Civic Gentle in Canberra and Sydney Dental Veneers print the same figure and the same sentences on their websites. They may be linked. If you plan to get two quotes, make sure the second one comes from somebody else.</p>
<h2>Composite: less money, different work</h2>
${h.tCliniques('veneer_composite', 'One composite veneer.')}
<p>With composite, the dentist is the maker. There is no laboratory fee, so you pay for time and for a steady hand. That is why the clinic matters more than the material: two people with the same paste will not give you the same teeth. Ask to see work that is a few years old, not photos taken on the day.</p>
<p>Composite has another advantage that no price list shows. It can often be added with little or no drilling, and a chip can be mended in the chair. Porcelain holds its colour better but cannot be patched as easily. If you are unsure about the shape you want, composite lets you find out for less.</p>
<h2>The price of a set</h2>
${h.table(['Teeth', 'Porcelain, usual', 'Composite, usual', 'Gap at the middle price'], [2, 4, 6, 8, 10].map((n) => [h.num(n), h.r('veneer_porcelain', n), h.r('veneer_composite', n), h.eur(n * (R(h, 'veneer_porcelain').milieu - R(h, 'veneer_composite').milieu))]), 'Sets at the one-tooth price, before any package.', ['l', 'r', 'r', 'r'])}
<p>Packages change the sum. Here are the two we could check against a price for a single tooth.</p>
<ul>
<li>Fix Dental sells six composite veneers for ${dit(h, 'veneer_composite', 'Fix', /\$([\d,]+) for six/)}. One costs ${de(h, 'veneer_composite', 'Fix')}, so six at that price would be ${h.eur(R6(h, 'veneer_composite', 'Fix'))}. The set saves about a third.</li>
<li>Smile More sells six porcelain veneers for ${dit(h, 'veneer_porcelain', 'Smile More', /Six for \$([\d,]+)/)}. One costs ${de(h, 'veneer_porcelain', 'Smile More')}, so six would be ${h.eur(R6(h, 'veneer_porcelain', 'Smile More'))}.</li>
</ul>
<p>A package is only a saving if you wanted that many teeth done. If two would do, the set of six is the expensive option, and four healthy teeth get trimmed for it. Ask the clinic for the price of exactly the teeth that bother you.</p>
<h2>Bonding, for one chip or one gap</h2>
<p>Bonding uses the same kind of paste as a composite veneer, but on part of the tooth. The words overlap, and clinics do not agree on where one stops. We found ${h.M.cliniques(R(h, 'bonding').n)} in Australia with a price under that name: Smile Solutions (${de(h, 'bonding', 'Smile Solutions')}) and Gorgeous Smiles (${de(h, 'bonding', 'Gorgeous')}). That is too little for a range.</p>
<p>It is enough to make a point. If a single corner is broken, you should not be comparing veneer prices at all. Ask for the price of repairing that corner. Some dentists will bill it as a filling on a front tooth, which usually costs ${h.r('filling_white')} for a ${h.a('au-tooth-filling-cost', 'white filling')}.</p>
<h2>What makes one veneer quote higher than another</h2>
<p><strong>Who does it.</strong> A specialist charges more. For a full row of front teeth or a worn bite, that may be money well spent. For one tooth, ask what the extra buys.</p>
<p><strong>The laboratory.</strong> Porcelain can be made down the street, interstate or overseas. Ask where, and what happens if the shade is wrong. A clinic that will send it back at its own cost is worth more than a small discount.</p>
<p><strong>The trial.</strong> Some dentists show you the new shape first, in wax or in a temporary paste on your own teeth. Find out if that step exists and if it is charged. It is your last chance to change your mind at no great cost.</p>
<p><strong>What comes before.</strong> Gums must be healthy, and old fillings may need replacing. Those are separate lines. So is a night guard, if you grind your teeth.</p>
<h2>Three cheaper things to rule out first</h2>
${h.table(['If what bothers you is', 'Price this first', 'Usual price'], [
    ['The colour', h.a('au-teeth-whitening-cost', 'Whitening trays at home'), h.r('whitening_home')],
    ['Crooked or overlapping teeth', h.a('au-invisalign-cost', 'A short aligner course'), `${h.r('invisalign_lite')} *`],
    ['One broken corner', 'Bonding or a filling', `${h.r('bonding')} *`],
  ], 'A star means fewer than five clinics.', ['l', 'l', 'r'])}
<p>Whitening comes first in another sense too. Veneers do not change colour with gel, so they are matched to the teeth around them on the day. Whiten afterwards and the veneers will stand out. If you want both, do the whitening, wait for the shade to settle, then choose the veneers.</p>
<p>A tooth that is heavily filled or cracked may need more than a veneer. A ${h.a('au-dental-crown-cost', 'crown')} covers the whole tooth, and its usual price, ${h.r('crown')}, is not far from that of porcelain. Ask the dentist to explain which one your tooth needs and why, then compare like with like.</p>
<h2>Ask this before your teeth are touched</h2>
<ol>
<li>How much of my own tooth will you remove, and can this be undone?</li>
<li>What is the total for the set, with temporaries, fittings and the review?</li>
<li>If one breaks in the first two years, what do I pay?</li>
<li>If I dislike the shape on the day, what happens?</li>
</ol>
<p>Put the number of teeth and your quote in the calculator. If you are above the usual range, the reason should be on that list. If it is below, check question two again. Veneers are a choice and not a treatment you need by Friday, so take the quote home and sleep on it.</p>`,
});
