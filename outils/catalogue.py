#!/usr/bin/env python3
# catalogue.py — fabrique les catalogues de l'accueil à partir des inventaires et des fichiers réécrits.
# Copyright (C) 2026. Licence GNU GPL version 3 ou ultérieure.
"""Usage : python3 outils/catalogue.py   (à relancer après chaque exercice ajouté)
Écrit catalogue.js (la liste des niveaux, toujours chargée) et catalogue-<niveau>.js (chargé seulement
pour le niveau affiché). Un exercice est réécrit si et seulement si exercices/<niveau>/<id>.js existe ;
son titre est celui de ce fichier (coquilles d'origine corrigées), ou celui de l'exercice repris (copie_de).
Un exercice, un chapitre ou un niveau sans rien de réécrit n'est pas proposé."""
import html, json, os, re
import xml.etree.ElementTree as ET
JS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ESSAI = os.path.dirname(JS)
NIVEAUX = [('6eme', '6e'), ('5eme', '5e'), ('4eme', '4e'), ('3eme', '3e'), ('2nde', '2nde')]   # dossier, nom affiché
PARTIES = {'numerique': 'Nombres et calculs', 'geometrie': 'Géométrie et mesures'}
# Le menu d'origine de 2nde réunit 2G3 et 2G4 ; celui de 4e ne montre ni 4G7 (première version de 4G5), ni 4G8.
CHAPITRES = {'2G3': 'Vecteurs', '2G4': 'Repérage', '4G7': 'Pyramides et cônes (première version)', '4G8': 'Dictionnaire'}
# Hors menu d'origine (4G7, 4G8) ou modèle vide (2G2s3ex1) : ni proposés, ni comptés.
EXCLUS = re.compile(r'^(?:4G7|4G8|2G2s3ex1$)')
COQUILLES = {'Propriétes': 'Propriétés'}

MAJUSCULES = re.compile(r'\bE(?=(?:chelle|crire|cri(?:s|t|ture)|l[ée]ment|galit|querre|valuer|tude|tudier|tablir|tape|nonc|quidistan|quation|quilibr|nigme|tendue)\w*)')
def propre(t):
    t = re.sub(r'\s+', ' ', html.unescape(html.unescape(t or ''))).strip().rstrip('.').strip()
    return COQUILLES.get(t, MAJUSCULES.sub('É', t))
def fichier(ident): return os.path.join(JS, 'exercices', {n[0]: n for n, _ in NIVEAUX}[ident[0]], ident + '.js')
def titre_reecrit(ident):
    t = open(fichier(ident), encoding='utf-8').read()
    m = re.search(r"^\s*titre: (['\"])(.*?)\1,?$", t, re.M)
    if m: return m.group(2)
    c = re.search(r"\bcopie_de: '(\w+)'", t)
    if not c: return None
    if not os.path.exists(fichier(c.group(1))): raise SystemExit(ident + ' reprend ' + c.group(1) + ', qui n\'est pas réécrit')
    return titre_reecrit(c.group(1))

def menu(niveau):   # titres des chapitres et des séries, par dossier (chapN/serieM) : en 2nde, leurs codes ne sont pas ceux des exercices
    n = niveau[0]; arbre = ET.parse(os.path.join(ESSAI, 'originaux', niveau + '-swf', niveau, 'pages', 'niveau' + n + '.xml')).getroot(); chapitres = {}; series = {}
    for c in arbre.iter('CHAPITRE'):
        for s in c.findall('SERIE'):
            m = re.match(r'^((?:numerique|geometrie)/chap\d+)/(serie\d+)/', (s.findtext('URL') or '').strip())
            if not m: continue
            chapitres[m.group(1)] = propre(c.findtext('TITRE'))
            series[m.group(1) + '/' + m.group(2)] = re.sub(r'^Série \d+ : |^(?:Vecteurs|Repérage) - ', '', propre(s.findtext('TITRE')))
    return chapitres, series

def catalogue(niveau):
    chemin = os.path.join(ESSAI, 'inventaire-' + niveau + '.json')
    inventaire = [e for e in json.load(open(chemin, encoding='utf-8')) if e['id'] and not EXCLUS.match(e['id'])]
    chapitres, series = menu(niveau); parties = []; faits = 0
    inconnus = {n[:-3] for n in os.listdir(os.path.join(JS, 'exercices', niveau)) if n.endswith('.js')} - {e['id'] for e in inventaire}
    if inconnus: raise SystemExit('Fichiers absents de l\'inventaire : ' + ', '.join(sorted(inconnus)))
    for nom, titre in PARTIES.items():
        arbre = {}
        for e in inventaire:
            if e['partie'] != nom: continue
            c, s, x = re.match(r'^(\d[A-Z]\d+)s(\d+)ex(\d+)$', e['id']).groups()
            place = e.get('dossier') or '%s/chap%d/serie%d/exo%d' % (nom, e['chapitre'], e['serie'], e['exo'])
            ch = arbre.setdefault(c, {'titre': CHAPITRES.get(c) or chapitres.get(place.rsplit('/', 2)[0]) or c, 'total': 0, 'series': {}})
            ch['total'] += 1
            if not os.path.exists(fichier(e['id'])): continue
            se = ch['series'].setdefault(int(s), {'titre': series.get(place.rsplit('/', 1)[0]) or 'Série ' + s, 'exercices': {}})
            se['exercices'][int(x)] = [e['id'], titre_reecrit(e['id']) or propre(e['titre']) or e['id']]
            faits += 1
        liste = [{'code': c, 'titre': v['titre'], 'total': v['total'], 'series': [{'titre': s['titre'], 'exercices': [s['exercices'][x] for x in sorted(s['exercices'])]} for _, s in sorted(v['series'].items())]}
                 for c, v in sorted(arbre.items(), key=lambda y: (y[0][:2], int(y[0][2:]))) if v['series']]
        if liste: parties.append({'titre': titre, 'chapitres': liste})
    return {'niveau': niveau, 'reecrits': faits, 'total': len(inventaire), 'parties': parties}

def ecrire(nom, variable, valeur):
    with open(os.path.join(JS, nom), 'w', encoding='utf-8') as f:
        f.write('// Fabriqué par outils/catalogue.py : ne pas modifier à la main. Titres d\'après Mathenpoche (GNU GPL).\n')
        f.write('window.' + variable + ' = ' + json.dumps(valeur, ensure_ascii=False, separators=(',', ':')) + ';\n')

presents = []
for niveau, nom in NIVEAUX:
    c = catalogue(niveau); sortie = 'catalogue-' + niveau + '.js'
    print('%-5s %d exercices réécrits sur %d' % (nom, c['reecrits'], c['total']))
    if c['reecrits']: presents.append([niveau, nom, c['reecrits']]); ecrire(sortie, 'CATALOGUE', c)
    elif os.path.exists(os.path.join(JS, sortie)): os.remove(os.path.join(JS, sortie))
ecrire('catalogue.js', 'NIVEAUX', presents)
