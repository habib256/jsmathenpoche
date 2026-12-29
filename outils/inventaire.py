#!/usr/bin/env python3
# inventaire.py — recense les exercices publiés (SWF) des niveaux 5eme, 4eme, 3eme et 2nde.
# Copyright (C) 2026. Licence GNU GPL version 3 ou ultérieure. Outil d'étude : les originaux ne sont jamais modifiés.
"""Usage : python3 -I outils/inventaire.py [5eme 4eme 3eme 2nde]
Écrit ../inventaire-<niveau>.json (une entrée par identifiant) et ../inventaire-anomalies.json.
L'inventaire de 6e, fait d'après les .fla, n'est pas refait ; --essai=6eme l'écrit dans le dossier
courant sous le nom essai-6eme.json, pour comparer.

L'identifiant vient du NOM DU SWF, pas du dossier : en 2nde, geometrie/chap3/serie7/exo1 contient
G4s2ex1.swf, donc 2G4s2ex1. « dossier » garde l'emplacement, « md5 » l'empreinte du SWF.
« copie_de » : SWF identique, octet pour octet, à celui d'un niveau réécrit avant (ordre 6, 5, 4, 3, 2).

Dans inventaire-anomalies.json : dossiers sans SWF, SWF rangés deux fois, titres absents, exercices que le
menu d'origine ne montrait pas (hors_menu), et « meme_code » : SWF différents mais même programme ActionScript
qu'un exercice vu avant (les dessins ou les textes fixes peuvent différer : à vérifier avant de reprendre)."""
import concurrent.futures, hashlib, html, json, os, re, subprocess, sys, urllib.parse
ICI = os.path.dirname(os.path.abspath(__file__))
ESSAI = os.path.dirname(os.path.dirname(ICI))
NIVEAUX = ['6eme', '5eme', '4eme', '3eme', '2nde']   # ordre de réécriture
MODES = {'saisie': r'\.restrict|reponse_eleve', 'choix': r'setState|getState|FRadio|FCheck', 'glisser': r'startDrag', 'combo': r'FComboBox|getSelectedIndex',
         'rapporteur': r'rapporteur', 'equerre': r'[ée]querre', 'compas': r'compas', 'regle': r'r[èe]gle_|regle', 'crayon': r'crayon', 'tracenpoche': r'tep_|tracenpoche|tepnoyau',
         'calculatrice': r'calculatrice', 'chrono': r'chronom|getTimer', 'dominos': r'domino', 'hitTest': r'hitTest', 'son': r'new Sound'}

def pages(niveau): return os.path.join(ESSAI, 'originaux', niveau + '-swf', niveau, 'pages')
def lire(f):
    b = open(f, 'rb').read()
    try: return b.decode('utf-8')
    except UnicodeDecodeError: return b.decode('cp1252', 'replace')
def propre(t):   # titres écrits tels quels, en entités (parfois doubles) ou en %C3%A9 selon les séries
    t = html.unescape(html.unescape(urllib.parse.unquote(t))).replace(chr(0x85), '…')
    return re.sub(r'\s+', ' ', t).strip()
def titres(dossier):   # titreN va avec lienN : le numéro de la ligne n'est pas toujours celui du dossier
    for nom in ('titres.txt', 'titres.html'):
        f = os.path.join(dossier, nom)
        if not os.path.exists(f): continue
        t = lire(f)
        noms = dict(re.findall(r'&titre(\d+)=(.*?)&\s*(?=[\r\n]|&lien|$)', t)); liens = dict(re.findall(r'&lien(\d+)=\s*(\w+)/', t))
        return {liens.get(n, 'exo' + n): propre(v) for n, v in noms.items()}
    return {}

def parcourir(niveau):
    """[(identifiant, dossier, fichier)], dossiers d'exercice sans SWF, titres annoncés sans dossier"""
    racine = pages(niveau); trouves = []; sans = []; annonces = []
    for d, sous, fichiers in os.walk(racine):
        sous.sort(); rel = os.path.relpath(d, racine).replace(os.sep, '/')
        ex = sorted(f for f in fichiers if re.match(r'^[A-Z]\d+s\d+ex\d+\.swf$', f, re.I))
        trouves += [(niveau[0] + f[0].upper() + f[1:-4], rel, f) for f in ex]
        if re.match(r'^(numerique|geometrie)/chap\d+/serie\d+/exo\d+$', rel) and not ex:
            sans.append({'dossier': rel, 'titre': titres(os.path.dirname(d)).get(os.path.basename(d), ''), 'aide_seule': any(f.lower().endswith('_an.swf') for f in fichiers)})
        if re.match(r'^(numerique|geometrie)/chap\d+/serie\d+$', rel):
            annonces += [{'dossier': rel + '/' + e, 'titre': t} for e, t in titres(d).items() if not os.path.isdir(os.path.join(d, e))]
    return trouves, sans, annonces

def series_du_menu(niveau): return set(re.findall(r'<URL>\s*(\w+/chap\d+/serie\d+)/', lire(os.path.join(pages(niveau), 'niveau' + niveau[0] + '.xml'))))

def programme(ident):   # le fichier lu est celui que choisit lire_swf.py quand un exercice est rangé deux fois
    r = subprocess.run([sys.executable, '-I', os.path.join(ICI, 'lire_swf.py'), ident, '--brut'], cwd=ESSAI, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
    t = r.stdout.decode('utf-8', 'replace')
    if r.returncode or not t.startswith('// '): raise SystemExit('lire_swf.py ' + ident + ' : ' + r.stderr.decode('utf-8', 'replace'))
    return t.split(' scène ')[0][3:].strip(), t

def normal(ident, code):   # le programme sans l'identifiant ni les numéros internes, pour comparer
    return re.sub(r'\b(clip|bouton) \d+', r'\1', code.split('\n', 1)[1]).replace(ident, '').replace(ident[1:], '')
def md5(f): return hashlib.md5(open(f, 'rb').read()).hexdigest()

def main():
    essai = [a.split('=')[1] for a in sys.argv[1:] if a.startswith('--essai=')]
    voulus = essai or [a for a in sys.argv[1:] if not a.startswith('--')] or NIVEAUX[1:]
    for n in voulus:
        if n not in NIVEAUX or n == '6eme' and not essai: raise SystemExit('niveau inattendu : ' + n + '\n' + __doc__)
    releves = {n: parcourir(n) for n in NIVEAUX}
    premiers = {}   # empreinte -> premier identifiant, dans l'ordre des niveaux
    for n in NIVEAUX:
        for i, d, f in releves[n][0]: premiers.setdefault(md5(os.path.join(pages(n), d, f)), i)
    codes = {}; premiers_codes = {}   # programme lu, pour tous les niveaux : sert aussi à repérer les programmes identiques
    for n in NIVEAUX:
        idents = sorted({i for i, _, _ in releves[n][0]}, key=lambda i: [int(x) if x.isdigit() else x for x in re.findall(r'\d+|\D+', i)])
        with concurrent.futures.ThreadPoolExecutor(4) as groupe: codes.update(zip(idents, groupe.map(programme, idents)))
        for i in idents: premiers_codes.setdefault(normal(i, codes[i][1]), i)
    chemin_anomalies = os.path.join(ESSAI, 'inventaire-anomalies.json')
    anomalies = json.load(open(chemin_anomalies, encoding='utf-8')) if os.path.exists(chemin_anomalies) else {}
    for n in voulus:
        trouves, sans, annonces = releves[n]; places = {}
        for i, d, f in trouves: places.setdefault(i, []).append(d + '/' + f)
        liste = []; doubles = []
        for i, l in places.items():
            garde, code = codes[i]; garde = os.path.join(ESSAI, garde); rel = os.path.relpath(garde, pages(n)).replace(os.sep, '/'); d = os.path.dirname(rel)
            if rel not in l: raise SystemExit(i + ' : fichier inattendu, ' + rel)
            m = re.match(r'^\d([A-Z])(\d+)s(\d+)ex(\d+)$', i); q = re.search(r'nbre_questions\s*=\s*(\d+)', code); h = md5(garde)
            e = {'id': i, 'partie': 'numerique' if m.group(1) == 'N' else 'geometrie', 'chapitre': int(m.group(2)), 'serie': int(m.group(3)), 'exo': int(m.group(4)),
                 'titre': titres(os.path.dirname(os.path.join(pages(n), d))).get(os.path.basename(d), ''), 'source': len(code), 'questions': int(q.group(1)) if q else None,
                 'modes': [k for k, r in MODES.items() if re.search(r, code, re.I)], 'dossier': d, 'md5': h}
            if premiers[h] != i: e['copie_de'] = premiers[h]
            liste.append(e)
            for autre in l:
                if autre != rel: doubles.append({'id': i, 'garde': rel, 'ecarte': autre, 'identiques': md5(os.path.join(pages(n), autre)) == h})
        liste.sort(key=lambda e: (e['partie'], e['chapitre'], e['serie'], e['exo']))
        with open('essai-' + n + '.json' if essai else os.path.join(ESSAI, 'inventaire-' + n + '.json'), 'w', encoding='utf-8') as s: json.dump(liste, s, ensure_ascii=False, indent=0)
        if not essai: anomalies[n] = {'dossiers_sans_swf': sans, 'ranges_deux_fois': doubles, 'titres_sans_dossier': annonces, 'sans_titre': [e['id'] for e in liste if not e['titre']],
                                    'hors_menu': [e['id'] for e in liste if os.path.dirname(e['dossier']) not in series_du_menu(n)],
                                    'meme_code': {i: p for i, p in ((e['id'], premiers_codes[normal(e['id'], codes[e['id']][1])]) for e in liste if 'copie_de' not in e) if p != i}}
        chapitres = {}
        for e in liste: c = re.match(r'^\d[A-Z]\d+', e['id']).group(0); chapitres[c] = chapitres.get(c, 0) + 1
        print('%s : %d exercices, dont %d copies d\'un autre niveau ; %d dossiers sans SWF ; %d SWF rangés deux fois' % (n, len(liste), sum('copie_de' in e for e in liste), len(sans), len(doubles)))
        print('  ' + ', '.join('%s : %d' % x for x in chapitres.items()))
    if not essai:
        with open(chemin_anomalies, 'w', encoding='utf-8') as s: json.dump({n: anomalies[n] for n in NIVEAUX if n in anomalies}, s, ensure_ascii=False, indent=1)
if __name__ == '__main__': main()
