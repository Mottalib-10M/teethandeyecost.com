/** Home page text. Every amount comes from the engine or from an official fact, never typed by hand. */
import type { PageDef, Helpers } from '../lib/guide-types';
import type { Pays, Soin } from '../lib/engine/index';
type Home = Pick<PageDef, 'title' | 'description' | 'h1' | 'intro' | 'resume' | 'faqs' | 'body'> & { faits: string[] };

const lus = (h: Helpers) => h.M.PAYS.filter((p) => h.M.soinsDe(p).length);
/** Middle price in each country, in its own money; a dash when no fee page shows one. */
const croise = (h: Helpers, soins: Soin[], caption: string) => {
  const T = h.P.soins as Record<Soin, { label: string }>;
  return h.table(['Treatment', ...lus(h).map((p) => h.P.pays[p].nom)], soins.map((s) => [T[s].label, ...lus(h).map((p) => { const r = h.M.resume(s, p); return r ? `${h.M.prix(r.milieu, p)}${r.n < h.M.SEUIL_QUARTS ? '*' : ''}` : '–'; })]), caption, ['l', ...lus(h).map(() => 'r' as const)]);
};
const r = (h: Helpers, s: Soin, p: Pays) => { const x = h.M.resume(s, p)!; return h.M.plage(x.q1, x.q3, p); };
const bill = (h: Helpers, p: Pays, ...s: Array<[Soin, number]>) => { const t = h.M.total(s.map(([soin, q]) => ({ soin, q })), p)!; return h.M.plage(t.bas, t.haut, p); };
const des = (h: Helpers) => Math.round((100 * h.M.LIGNES.filter((l) => l.des).length) / h.M.LIGNES.length);

export const HOME: Home = {
  title: 'Dental and Eye Treatment Cost 2026: Add Up Your Bill',
  description: 'Dental and eye treatment cost 2026: add up crowns, implants, braces or laser eye surgery, then check your quote against prices that named clinics publish.',
  h1: 'Dental and eye treatment cost: add up your whole bill',
  faits: ['uk-eng-band1', 'uk-eng-band3', 'uk-cma-price-list', 'uk-cma-from-crowns', 'uk-gdc-2.4.1', 'uk-sco-share', 'uk-wal-cap'],
  intro: (h) => `Your dental and eye treatment cost, line by line: enter your plan and see the usual total in the UK, Ireland, Canada, Australia or New Zealand, from ${h.num(h.M.LIGNES.length)} clinic prices.`,
  resume: (h) => `A treatment plan is a list, and the total is what matters. A back tooth that needs a root canal and a crown usually costs ${bill(h, 'UK', ['root_canal_molar', 1], ['crown', 1])} at a private dentist in the United Kingdom, although neither price looks like that alone. Two eyes treated by LASIK there usually cost ${bill(h, 'UK', ['laser_lasik', 2])}, while clinics print the price of one. This site adds the lines up for you. It rests on ${h.num(h.M.LIGNES.length)} prices from the websites of dentists, laser eye clinics and opticians, each kept with the clinic’s name, its town and the day we read it. “Usual” means the middle half of the clinics: the cheapest quarter and the dearest quarter are set aside. About ${des(h)}% of the prices are marked “from”, so treat a range as a starting point and ask for a written quote. Public charges, such as NHS dental bands, are shown separately because they follow other rules.`,
  faqs: (h) => [
    { q: 'What if my clinic’s quote is above the usual range?', a: 'It may still be fair. A specialist, sedation, a bone graft or a difficult tooth all add real work. Ask for each item on its own line, and ask which ones are optional. Then take the same written plan to a second clinic. Two quotes for the same list of work tell you far more than one quote and one average.' },
    { q: 'Why is the bill higher than the price in the advert?', a: `Adverts show the lowest price, for the simplest case, and often for one tooth, one jaw or one eye. ${des(h)}% of the prices we read carry the word “from”. Scans, temporary teeth, retainers and aftercare may be charged on top. The calculator multiplies by the number you need, and the clinic list says what each price includes when the page tells us.` },
    { q: 'Can I compare a price in pounds with one in Canadian dollars?', a: 'Not from these tables. Each amount stays in the money of its country, and we convert nothing, because an exchange rate says little about what people earn or what their public scheme pays. Use the country where you will be treated. The tables side by side show which treatments cost a lot everywhere, not where it is cheapest to fly.' },
    { q: 'Does the calculator know what my insurance pays?', a: 'Only what you tell it. Open “Add what your insurance pays”, then type the share your policy refunds and the amount it will still pay this year. It shows what is left for you. Check your policy for a waiting period, a limit per tooth and treatments left out, since implants and teeth whitening often are.' },
    { q: 'Which clinics are in the list?', a: `Those whose own website shows a price we could open and read: ${lus(h).map((p) => `${new Set(h.M.LIGNES.filter((l) => l.pays === p).map((l) => l.qui)).size} in ${h.P.pays[p].dans}`).join(', ')}. We found them by searching, so it is not a random sample. None paid to be there, and being listed is not a recommendation.` },
    { q: 'Is my treatment plan sent to you?', a: 'No. The calculator runs inside your browser and there is no account. If you copy a link to your bill, the link holds the treatments, the quantities and the quote, and no name. Anyone you send it to can open the same bill, which is handy for asking a second clinic or someone in your family.' },
  ],
  body: (h) => `<h2>Dental and eye treatment cost by country: teeth first</h2>
${croise(h, ['checkup_new', 'hygienist', 'filling_white', 'extraction_simple', 'root_canal_molar', 'crown', 'implant_single', 'denture_full_arch'], 'Middle private price, in each country’s own money. A star means fewer than five clinics; a dash means we found no price.')}
<p>The order hardly changes from one country to the next. A check-up, a hygienist visit and a filling are small bills. A back-tooth root canal and a crown are several times more. An implant tops the single-tooth list, because you pay for surgery, for the part that joins the two pieces, and for a crown. In the United Kingdom the usual price with its crown is ${r(h, 'implant_single', 'UK')}; in Ireland it is ${r(h, 'implant_single', 'IE')}, and in Canada ${r(h, 'implant_single', 'CA')}.</p>
<h2>Read your quote in four steps</h2>
<ol>
<li><strong>Count.</strong> How many teeth, jaws, visits or eyes does the quote cover? A price “per unit” on a three-unit bridge is one third of the bill.</li>
<li><strong>Match the contents.</strong> An implant may be the screw alone. A root canal rarely includes the crown that goes on top afterwards. A denture may be for one jaw.</li>
<li><strong>Find the extras.</strong> Look for X-rays, a 3D scan, sedation, a temporary tooth, retainers and the follow-up visits. If they are not listed, ask whether they are free or forgotten.</li>
<li><strong>Put it in the calculator.</strong> Enter the lines, then the total you were given. Below the usual range, check what is missing. Above it, ask why.</li>
</ol>
<h2>Straight or whiter teeth: prices that are easy to misread</h2>
${croise(h, ['invisalign_full', 'braces_metal', 'veneer_porcelain', 'bonding', 'whitening_home'], 'Middle price for cosmetic and straightening work. Veneers and bonding are per tooth.')}
<p>Veneers and bonding are sold by the tooth, braces by the course. That is why a set of “cheap” veneers can cost more than straightening your teeth: six porcelain veneers in the United Kingdom usually come to ${bill(h, 'UK', ['veneer_porcelain', 6])}, when full Invisalign treatment is ${r(h, 'invisalign_full', 'UK')}. Set the quantity in the calculator before you compare the two. Ask also what happens at the end. Retainers keep teeth in place after braces, and some clinics bill them separately.</p>
<h2>Eye prices: one eye or two?</h2>
${croise(h, ['laser_lasik', 'laser_surface', 'laser_smile', 'icl', 'lens_replacement', 'eye_test'], 'Middle price per eye for surgery, per visit for an eye test.')}
<p>Laser clinics nearly always quote one eye. Most people have two treated on the same day, so the calculator offers up to two eyes and doubles the price. The cheapest adverts are for a low prescription. If you have a strong prescription or astigmatism, expect a different price from the one on the poster. An implantable lens or a lens replacement costs more than laser because the clinic also pays for the lens itself. Cataract surgery is left out of this site: it treats a disease, and public health systems cover it under their own rules.</p>
<h2>What lowers the bill</h2>
<p><strong>Public care first.</strong> In England the NHS charges ${h.o('uk-eng-band1')} to ${h.o('uk-eng-band3')} for a whole course of treatment, however many teeth are involved (${h.src('uk-eng-band1', 'NHS charges')}). In Scotland patients who pay are charged ${h.v('uk-sco-share')}% of the cost, and in Wales the total is capped at ${h.o('uk-wal-cap')}. Finding a practice with an NHS place is the hard part. Canada, Ireland, Australia and New Zealand each run schemes for some ages or incomes: the country pages say who qualifies.</p>
<p><strong>Then your own cover.</strong> Employers, extras policies and dental plans often pay a share up to a yearly limit. Splitting a long plan over two policy years can bring two limits into play. Ask your dentist whether waiting is safe before you do it.</p>
<p><strong>Then tax.</strong> Some countries give back part of what you spend on health. The rules differ for routine work, for cosmetic work and for eyes, so check the page for your country rather than a friend’s experience.</p>
<h2>Why ask for prices in writing</h2>
<p>Clinics set their own private fees. In the United Kingdom the dental regulator requires a simple price list where patients can see it (${h.src('uk-gdc-2.4.1', 'General Dental Council standards')}), and the competition authority found a price list on ${h.v('uk-cma-price-list')}% of the practice websites it checked. The same study found that ${h.v('uk-cma-from-crowns')}% of published crown prices were minimum prices only (${h.src('uk-cma-from-crowns', 'CMA study of private dentistry')}). A list gets you in the door; a written plan with a total is what you can hold a clinic to.</p>
<p>Before you agree, ask three questions. What is the most this could cost if something unexpected turns up? Who pays if the work fails within a year? Can I stop halfway, and what would I owe then? A clinic that answers in writing has made your decision easier.</p>
<h2>What these figures are, and what they are not</h2>
<p>They are prices that clinics show to everyone, read on ${h.date(h.P.retrieved_at)}. They are not what each patient paid, and they are not an average of every clinic in a country. Some regions are missing, and clinics that show no price online cannot be counted at all. Those clinics may be dearer, or they may simply prefer the phone. When a treatment has fewer than five clinics, the page says so and gives the whole spread instead of a middle half.</p>
<p>Price also says nothing about skill. The cheapest clinic on a list is not the worst, and the dearest is not the best. Use the bill to know what is normal, use a second opinion to know what is needed, and choose the person you trust to do it.</p>
<h2>When not to compare prices</h2>
<p>A swollen face, a fever with toothache, a knocked-out adult tooth, or a sudden change in your sight needs care today. Call a dentist, an eye hospital or your emergency number. Comparing quotes is for planned work, where a week’s wait changes nothing but the price.</p>`,
};
