#!/usr/bin/env python3
# catalogue.py — fabrique catalogue.js (accueil) à partir de l'inventaire et des fichiers réécrits.
# Copyright (C) 2026. Licence GNU GPL version 3 ou ultérieure.
"""Usage : python3 outils/catalogue.py   (à relancer après chaque exercice ajouté)
Un exercice est marqué réécrit si et seulement si exercices/6eme/<id>.js existe ;
son titre est alors celui de ce fichier (coquilles d'origine corrigées)."""
import html, json, os, re
import xml.etree.ElementTree as ET
JS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ESSAI = os.path.dirname(JS)
PARTIES = {'numerique': 'Nombres et calculs', 'geometrie': 'Géométrie et mesures'}

inventaire = json.load(open(os.path.join(ESSAI, 'inventaire-6eme.json'), encoding='utf-8'))
arbre = ET.parse(os.path.join(ESSAI, 'originaux', '6eme-swf', '6eme', 'pages', 'niveau6.xml')).getroot()
MAJUSCULES = re.compile(r'\bE(?=(?:chelle|crire|cri(?:s|t|ture)|l[ée]ment|galit|querre|valuer|tude|tudier|tablir|tape|nonc|quidistan|quation|quilibr)\w*)')
propre = lambda t: MAJUSCULES.sub('É', re.sub(r'\s+', ' ', html.unescape(t or '')).strip().rstrip('.').strip())
chapitres, series = {}, {}
for partie in arbre:
    if partie.tag == 'NIVEAU': continue
    for c in partie.findall('CHAPITRE'):
        for s in c.findall('SERIE'):
            code = (s.findtext('CODE') or '').strip()
            m = re.match(r'^6([A-Z])(\d+)s(\d+)$', code)
            if not m: continue
            series[code] = propre(s.findtext('TITRE'))
            chapitres['6' + m.group(1) + m.group(2)] = propre(c.findtext('TITRE'))
chapitres.setdefault('6G0', 'Instruments de géométrie')

parties, faits, total = [], 0, 0
for nom, titre in PARTIES.items():
    arbre_c = {}
    for e in inventaire:
        if e['partie'] != nom or not e['id']: continue
        c = re.match(r'^6[A-Z]\d+', e['id']).group(0)
        s = '%ss%d' % (c, e['serie'])
        f = os.path.join(JS, 'exercices', '6eme', e['id'] + '.js')
        fait = os.path.exists(f); t = propre(e['titre'])
        if fait:
            m = re.search(r"^\s*titre: (['\"])(.*?)\1,?$", open(f, encoding='utf-8').read(), re.M)
            if m: t = m.group(2)
        arbre_c.setdefault(c, {}).setdefault(s, []).append([e['id'], t, 1 if fait else 0])
        faits += fait; total += 1
    parties.append({'titre': titre, 'chapitres': [{'code': c, 'titre': chapitres.get(c, c), 'series': [
        {'code': s, 'titre': series.get(s, 'Série ' + s.split('s')[-1]), 'exercices': sorted(x, key=lambda y: int(y[0].split('ex')[1]))}
        for s, x in sorted(d.items(), key=lambda y: int(y[0].split('s')[1]))]} for c, d in sorted(arbre_c.items())]})
inconnus = [n for n in os.listdir(os.path.join(JS, 'exercices', '6eme')) if n.endswith('.js') and n[:-3] not in {e['id'] for e in inventaire}]
if inconnus: raise SystemExit('Fichiers absents de l\'inventaire : ' + ', '.join(inconnus))
with open(os.path.join(JS, 'catalogue.js'), 'w', encoding='utf-8') as f:
    f.write('// Fabriqué par outils/catalogue.py : ne pas modifier à la main. Titres d\'après Mathenpoche (GNU GPL).\n')
    f.write('window.CATALOGUE = ' + json.dumps({'reecrits': faits, 'total': total, 'parties': parties}, ensure_ascii=False, separators=(',', ':')) + ';\n')
print('%d exercices réécrits sur %d' % (faits, total))
