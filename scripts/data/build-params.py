"""Rebuilds src/data/params-2026.json from the price readings in data/releves/*.tsv (one line per published price)
and the public-scheme facts in data/releves/*-officiel.json. Run it after every reading; never edit the JSON by hand."""
import csv, glob, hashlib, json, os, re, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
PAYS = {
 'UK': dict(nom='United Kingdom', dans='the United Kingdom', devise='GBP', signe='£', locale='en-GB', zone='region'),
 'AU': dict(nom='Australia', dans='Australia', devise='AUD', signe='$', locale='en-AU', zone='state'),
 'CA': dict(nom='Canada', dans='Canada', devise='CAD', signe='$', locale='en-CA', zone='province'),
 'IE': dict(nom='Ireland', dans='Ireland', devise='EUR', signe='€', locale='en-IE', zone='county'),
 'NZ': dict(nom='New Zealand', dans='New Zealand', devise='NZD', signe='$', locale='en-NZ', zone='region'),
}
# label (list), nom (in a sentence, singular), unit asked by the calculator, most units accepted
S = lambda label, nom, unite, pluriel, maxi, groupe: dict(label=label, nom=nom, unite=unite, pluriel=pluriel, max=maxi, groupe=groupe)
SOINS = {
 'checkup_new': S('Check-up, new patient', 'new patient check-up', 'visit', 'visits', 4, 'teeth'),
 'checkup_regular': S('Check-up, existing patient', 'routine check-up', 'visit', 'visits', 4, 'teeth'),
 'xray_small': S('Small dental X-ray', 'small X-ray', 'X-ray', 'X-rays', 8, 'teeth'),
 'hygienist': S('Hygienist or scale and clean', 'hygienist visit', 'visit', 'visits', 6, 'teeth'),
 'filling_white': S('White filling', 'white filling', 'filling', 'fillings', 12, 'teeth'),
 'root_canal_front': S('Root canal, front tooth', 'front-tooth root canal', 'tooth', 'teeth', 6, 'teeth'),
 'root_canal_premolar': S('Root canal, premolar (small back tooth)', 'premolar root canal', 'tooth', 'teeth', 6, 'teeth'),
 'root_canal_molar': S('Root canal, molar (large back tooth)', 'molar root canal', 'tooth', 'teeth', 6, 'teeth'),
 'crown': S('Crown', 'crown', 'crown', 'crowns', 16, 'teeth'),
 'bridge_unit': S('Bridge, per unit', 'bridge unit', 'unit', 'units', 12, 'teeth'),
 'extraction_simple': S('Tooth extraction, simple', 'simple extraction', 'tooth', 'teeth', 10, 'teeth'),
 'extraction_surgical': S('Tooth extraction, surgical', 'surgical extraction', 'tooth', 'teeth', 10, 'teeth'),
 'wisdom_tooth': S('Wisdom tooth removal', 'wisdom tooth removal', 'tooth', 'teeth', 4, 'teeth'),
 'denture_full_arch': S('Full denture, one jaw', 'full denture for one jaw', 'jaw', 'jaws', 2, 'teeth'),
 'denture_partial': S('Partial denture', 'partial denture', 'denture', 'dentures', 2, 'teeth'),
 'implant_single': S('Dental implant with its crown', 'single implant with its crown', 'tooth', 'teeth', 12, 'teeth'),
 'implant_all_on_4': S('All-on-4, one jaw', 'All-on-4 jaw', 'jaw', 'jaws', 2, 'teeth'),
 'invisalign_full': S('Invisalign, full treatment', 'full Invisalign treatment', 'course', 'courses', 1, 'smile'),
 'invisalign_lite': S('Invisalign, short treatment', 'short Invisalign treatment', 'course', 'courses', 1, 'smile'),
 'braces_metal': S('Metal braces', 'course of metal braces', 'course', 'courses', 1, 'smile'),
 'braces_ceramic': S('Ceramic (clear) braces', 'course of ceramic braces', 'course', 'courses', 1, 'smile'),
 'veneer_porcelain': S('Porcelain veneer', 'porcelain veneer', 'tooth', 'teeth', 20, 'smile'),
 'veneer_composite': S('Composite veneer', 'composite veneer', 'tooth', 'teeth', 20, 'smile'),
 'bonding': S('Composite bonding', 'bonded tooth', 'tooth', 'teeth', 20, 'smile'),
 'whitening_home': S('Teeth whitening, home trays', 'home whitening kit from a dentist', 'course', 'courses', 2, 'smile'),
 'whitening_clinic': S('Teeth whitening, in the chair', 'in-chair whitening session', 'session', 'sessions', 2, 'smile'),
 'laser_lasik': S('LASIK laser eye surgery', 'eye treated by LASIK', 'eye', 'eyes', 2, 'eyes'),
 'laser_surface': S('Surface laser (LASEK, PRK)', 'eye treated by surface laser', 'eye', 'eyes', 2, 'eyes'),
 'laser_smile': S('SMILE laser eye surgery', 'eye treated by SMILE', 'eye', 'eyes', 2, 'eyes'),
 'icl': S('Implantable contact lens (ICL)', 'eye fitted with an implantable lens', 'eye', 'eyes', 2, 'eyes'),
 'lens_replacement': S('Lens replacement surgery', 'eye with a replaced lens', 'eye', 'eyes', 2, 'eyes'),
 'eye_test': S('Eye test', 'eye test', 'test', 'tests', 4, 'eyes'),
 'oct_scan': S('OCT eye scan', 'OCT scan', 'scan', 'scans', 4, 'eyes'),
 'glasses_single': S('Glasses, single vision', 'pair of single vision glasses', 'pair', 'pairs', 4, 'eyes'),
 'glasses_varifocal': S('Glasses, varifocal', 'pair of varifocal glasses', 'pair', 'pairs', 4, 'eyes'),
 'contacts_monthly': S('Contact lenses, per month', 'month of contact lenses', 'month', 'months', 12, 'eyes'),
}
sources, prix, rejets, vus = {}, [], [], set()
# Prices that do not buy the same thing are left out of the ranges: teaching clinics, lab fee billed on top, whole bridge instead of one unit.
HORS = re.compile(r'CLINIQUE-ECOLE|laboratoire en plus|laboratoire a payer|coulee en plus|not per unit|^pont complet|^1 unite de detartrage|RANGE FOR ALL|^Teaching clinic', re.I)
EN = dict(l.rstrip('\n').split('\t') for l in open(f'{R}/data/libelles-en.tsv', encoding='utf-8') if l.strip())
def quoi(x):  # readings taken in French are shown in English; an unknown French label stops the build
    out = []
    for b in (y.strip() for y in x.split(';')):
        m = re.fullmatch(r'imagerie de la retine \+(\d+)', b)
        e = f'retina imaging {m[1]} extra' if m else EN.get(b, b)
        if re.search(r"\b(avec|sans|selon|compris\w*|prix|des|radios?|examen|couronne|non precis\w*|en plus)\b", e): sys.exit(f'label to translate in data/libelles-en.tsv: {b}')
        if e: out.append(e)
    return '; '.join(out)
def num(x):
    x = (x or '').replace(',', '').strip()
    return float(x) if x else None
for f in sorted(glob.glob(f'{R}/data/releves/*.tsv')):
    if 'cdcp' in f: continue
    for i, r in enumerate(csv.DictReader(open(f, encoding='utf-8'), delimiter='\t'), 2):
        ou = f'{os.path.basename(f)}:{i}'
        p, s, lo, hi = r['country'], r['treatment'], num(r['price_low']), num(r['price_high'])
        if p not in PAYS or s not in SOINS: rejets.append((ou, f'unknown {p}/{s}')); continue
        if lo is None or lo <= 0 or (hi is not None and hi < lo) or not r['url'].startswith('http'): rejets.append((ou, 'price or url')); continue
        if HORS.search(r['includes']): rejets.append((ou, 'not comparable: ' + r['includes'])); continue
        if not r['city'].strip() or r['city'].startswith('Multiple'): r['city'] = 'Several towns'
        if 'says from' in r['includes']: r['is_from'] = '1'
        k = 's' + hashlib.sha1(r['url'].encode()).hexdigest()[:8]
        sources.setdefault(k, dict(url=r['url'], label={'en': f"{r['provider']}, {r['city']}" if r['city'] else r['provider']}, published=r.get('page_date') or None, retrieved=r['read_on'], pays=p))
        cle = (p, s, r['provider'], r['city'], lo, hi, r['includes'])
        if cle in vus: rejets.append((ou, 'duplicate line')); continue
        vus.add(cle)
        n = lambda v: int(v) if v == int(v) else v
        prix.append(dict(pays=p, soin=s, qui=r['provider'], ville=r['city'], zone=r['region'], min=n(lo), max=n(hi if hi is not None else lo), des=r['is_from'].strip() == '1', quoi=quoi(r['includes']), src=k))
officiel = {}
for f in sorted(glob.glob(f'{R}/data/releves/*-officiel.json')):
    for o in json.load(open(f, encoding='utf-8')): officiel[o['id']] = o
grille = []
for f in glob.glob(f'{R}/data/releves/*cdcp*.tsv'):
    grille += list(csv.DictReader(open(f, encoding='utf-8'), delimiter='\t'))
lu = max((x['retrieved'] for x in sources.values()), default='2026-12-12')
out = dict(_lisezmoi='Built by scripts/data/build-params.py from data/releves/. Never edit by hand.', year=2026, retrieved_at=lu, valid_from=lu, valid_to='2027-06-30',
 pays=PAYS, soins=SOINS, sources=sources, prix=prix, officiel=officiel, cdcp=grille,
 exemple=dict(description={'en': 'Example: one crown and one molar root canal in the United Kingdom, no quote typed'}, valeurs=dict(pays='UK', soin='crown', quantite=1, devis=0)))
json.dump(out, open(f'{R}/src/data/params-2026.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(prix), 'prices,', len(sources), 'sources,', len(officiel), 'official facts,', len(grille), 'CDCP lines,', len(rejets), 'rejected')
for x in rejets: print('  rejected', *x)
