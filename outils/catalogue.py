#!/usr/bin/env python3
# catalogue.py — remet à jour les catalogues de l'accueil d'après les fichiers des exercices.
# Copyright (C) 2026. Licence GNU GPL version 3 ou ultérieure.
"""Usage : python3 outils/catalogue.py   (à relancer après un exercice ajouté, retiré ou renommé)
Relit catalogue-<niveau>.js, puis le récrit avec catalogue.js (la liste des niveaux, toujours chargée).
Le catalogue garde ce que les fichiers ne disent pas : titres des chapitres et des séries, nombre
d'exercices de chaque chapitre dans Mathenpoche. Ces titres se corrigent donc dans le catalogue.
Le titre d'un exercice est celui de son fichier (ou de l'exercice repris, copie_de) ; sans titre dans
le fichier, celui du catalogue reste. Un fichier nouveau est rangé d'après son identifiant ; une série
ou un chapitre nouveaux reçoivent un titre provisoire, à corriger dans le catalogue. Un exercice dont
le fichier a disparu n'est plus proposé."""
import json, os, re
JS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
NIVEAUX = [('6eme', '6e'), ('5eme', '5e'), ('4eme', '4e'), ('3eme', '3e'), ('2nde', '2nde')]   # dossier, nom affiché
PARTIES = {'N': 'Nombres et calculs', 'G': 'Géométrie et mesures'}   # lettre de l'identifiant
ID = re.compile(r'^(\d[NG]\d+)s(\d+)ex(\d+)$')
# Titres donnés d'office à un chapitre nouveau.
CHAPITRES = {'2G3': 'Vecteurs', '2G4': 'Repérage', '4G7': 'Pyramides et cônes (première version)', '4G8': 'Dictionnaire'}
# Hors menu d'origine (4G7, 4G8) ou modèle vide (2G2s3ex1) : ni proposés, ni comptés.
EXCLUS = re.compile(r'^(?:4G7|4G8|2G2s3ex1$)')

def fichier(ident): return os.path.join(JS, 'exercices', {n[0]: n for n, _ in NIVEAUX}[ident[0]], ident + '.js')
def titre_reecrit(ident):
    t = open(fichier(ident), encoding='utf-8').read()
    m = re.search(r"^\s*titre: (['\"])(.*?)\1,?$", t, re.M)
    if m: return m.group(2)
    c = re.search(r"\bcopie_de: '(\w+)'", t)
    if not c: return None
    if not os.path.exists(fichier(c.group(1))): raise SystemExit(ident + ' reprend ' + c.group(1) + ', qui n\'est pas réécrit')
    return titre_reecrit(c.group(1))

def lire(niveau):
    chemin = os.path.join(JS, 'catalogue-' + niveau + '.js')
    if not os.path.exists(chemin): return {'total': 0, 'parties': []}
    t = open(chemin, encoding='utf-8').read()
    return json.loads(t[t.index('{'):t.rindex('}') + 1])

def catalogue(niveau):
    ancien = lire(niveau); arbres = [{} for _ in PARTIES]; connus = {}; ajouts = 0
    for p, partie in enumerate(ancien['parties']):
        for c in partie['chapitres']:
            arbres[p][c['code']] = {'titre': c['titre'], 'total': c['total'], 'series': {}}
            for s in c['series']:
                numero = int(ID.match(s['exercices'][0][0]).group(2))
                arbres[p][c['code']]['series'][numero] = {'titre': s['titre'], 'exercices': {}}
                for ident, titre in s['exercices']: connus[ident] = titre
    for ident in sorted(n[:-3] for n in os.listdir(os.path.join(JS, 'exercices', niveau)) if n.endswith('.js')):
        m = ID.match(ident)
        if not m or EXCLUS.match(ident): continue
        c, s, x = m.group(1), int(m.group(2)), int(m.group(3))
        ch = arbres['NG'.index(c[1])].setdefault(c, {'titre': CHAPITRES.get(c) or c, 'total': 0, 'series': {}})
        se = ch['series'].setdefault(s, {'titre': 'Série %d' % s, 'exercices': {}})
        se['exercices'][x] = [ident, titre_reecrit(ident) or connus.get(ident) or ident]
        if ident not in connus: ajouts += 1; print('  ajouté : ' + ident)
    parties = []; faits = 0
    for titre, arbre in zip(PARTIES.values(), arbres):
        liste = []
        for c, v in sorted(arbre.items(), key=lambda y: (y[0][:2], int(y[0][2:]))):
            series = [{'titre': s['titre'], 'exercices': [s['exercices'][x] for x in sorted(s['exercices'])]} for _, s in sorted(v['series'].items()) if s['exercices']]
            nombre = sum(len(s['exercices']) for s in series); faits += nombre
            if series: liste.append({'code': c, 'titre': v['titre'], 'total': max(v['total'], nombre), 'series': series})
        if liste: parties.append({'titre': titre, 'chapitres': liste})
    for ident in sorted(set(connus) - {e[0] for p in parties for c in p['chapitres'] for s in c['series'] for e in s['exercices']}): print('  retiré : ' + ident)
    return {'niveau': niveau, 'reecrits': faits, 'total': max(ancien['total'] + ajouts, faits), 'parties': parties}

def ecrire(nom, variable, valeur):
    with open(os.path.join(JS, nom), 'w', encoding='utf-8') as f:
        f.write('// Tenu à jour par outils/catalogue.py : les titres des exercices viennent de leurs fichiers. Titres d\'après Mathenpoche (GNU GPL).\n')
        f.write('window.' + variable + ' = ' + json.dumps(valeur, ensure_ascii=False, separators=(',', ':')) + ';\n')

presents = []
for niveau, nom in NIVEAUX:
    c = catalogue(niveau); sortie = 'catalogue-' + niveau + '.js'
    print('%-5s %d exercices réécrits sur %d' % (nom, c['reecrits'], c['total']))
    if c['reecrits']: presents.append([niveau, nom, c['reecrits']]); ecrire(sortie, 'CATALOGUE', c)
    elif os.path.exists(os.path.join(JS, sortie)): os.remove(os.path.join(JS, sortie))
ecrire('catalogue.js', 'NIVEAUX', presents)
