/*
 * 4G6s2ex6.js — « Centre de gravité : démonstration »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const A = [174, 38], B = [546, 156], C = [228, 384];
  const BASE = { A: ['point', 174, 38], B: ['point', 546, 156], C: ['point', 228, 384], t: ['polygone', 'A', 'B', 'C'], I: ['milieu', 'A', 'B'], J: ['milieu', 'A', 'C'] };
  const DEPART = { objets: BASE }, DEPART2 = { objets: Object.assign({}, BASE, { d1: ['droite', 'B', 'J'], d2: ['droite', 'C', 'I'], G: ['intersection', 'd1', 'd2'] }) };
  const L = ['A', 'B', 'C', 'G', 'I', 'J', 'K', 'A’'];
  // Figure : etape 1 (médianes), 2 (avec A’), 3 (avec K).
  const dessiner = function (etape) {
    return function (q, zone) {
      const F = MEP.fig4G6, P = { A: A, B: B, C: C, I: F.milieu(A, B), J: F.milieu(A, C), G: F.centre('gravite', A, B, C) }, f = { points: P, polygones: ['ABC'], segments: ['BJ', 'CI'], marques: { AI: 1, IB: 1, AJ: 2, JC: 2 }, L: 640, H: 440, titre: 'Triangle ABC, I milieu de [AB], J milieu de [AC]' };
      if (etape > 1) { P.D = F.sur(A, P.G, 2); f.noms = { D: 'A’' }; f.segments.push('AD', 'BD', 'CD'); f.legende = ['G est le milieu de [AA’].']; }
      if (etape > 2) { P.K = F.milieu(B, C); f.legende = ['G est le milieu de [AA’] ; K est le milieu de [BC] et de [GA’].']; }
      F.figure(zone, f);
    };
  };
  const exo = {
    id: '4G6s2ex6',
    titre: 'Centre de gravité : démonstration',
    essais: 2,
    modules: ['figure-dynamique', 'champs', 'deroulement', 'nombres', 'figures', 'exercices/communs/6G3figures', 'exercices/communs/4G6s1figures', 'exercices/communs/4G6s1preuve'],
    styles: ['exercices/4eme/4G6lettres'],
    tirer: function (numero) { return { rang: numero }; },
    temps: function (q) { // la construction faite, ou sa correction, reste affichée pendant la suite
      const P = MEP.preuve4G6, sous = function (t) { t.ajouter = true; return t; }, un = function (d, titre, etape, dire) { return P.temps(d, titre, etape ? dessiner(etape) : null, dire); };
      switch (q.rang) {
        case 1: return [P.construction({
          titre: '1. La figure', depart: DEPART, outils: ['segment', 'droite', 'intersection', 'nommer'], noms: ['G'],
          consigne: 'ABC est un triangle, I est le milieu de [AB] et J est le milieu de [AC]. Trace les droites (BJ) et (CI), puis nomme G leur point d’intersection.',
          condition: function (g) { return !g.existe('G') ? 'absent' : g.sur('G', 'BJ') && g.sur('G', 'CI'); },
          solution: { d1: ['droite', 'B', 'J'], d2: ['droite', 'C', 'I'], G: ['intersection', 'd1', 'd2'] },
          remarques: { absent: 'Je ne vois pas le point G !' }, messages: { faux: 'Le point G est faux !' }, explication: 'G est le point commun des droites (BJ) et (CI).'
        }), un({ phrases: ['Les droites (BJ) et (CI) sont deux {a} du triangle ABC.'], mots: { a: 'medianes' } }, '2. Nature des droites', 0, 'Chacune passe par un sommet et par le milieu du côté opposé : ce sont des médianes.')];
        case 2: return [P.construction({
          titre: '1. La figure', depart: DEPART2, outils: ['segment', 'droite', 'intersection', 'symetrique', 'nommer'], noms: ['A’'],
          consigne: 'Construis et nomme A’, le symétrique du point A par rapport au point G.',
          condition: function (g) { return !g.existe('A’') ? 'absent' : g.estMilieu('G', 'A', 'A’'); },
          solution: { 'A’': ['symetrique', 'A', 'G'] },
          remarques: { absent: 'Je ne vois pas le point A’ !' }, messages: { faux: 'Le point A’ est faux !' }, explication: 'G doit être le milieu de [AA’].'
        }), sous(un({ phrases: ['G est donc le {a} du segment [{r}].', 'Dans le triangle {s}, I est le milieu du côté [{t}] et G est le milieu du côté [{u}],', 'donc la droite (GI) est {b} à la droite ({v}).'], mots: { a: 'milieu', b: 'parallele' }, noms: { r: ['AA’'], s: ['ABA’'], t: ['AB'], u: ['AA’'], v: ['A’B'] }, lettres: L },
          '2. La droite (GI)', 2, 'Dans le triangle ABA’, la droite (GI) passe par les milieux de deux côtés : elle est parallèle au troisième côté [A’B].'))];
        case 3: return [un({ phrases: ['Dans le triangle {s}, J est le milieu du côté [{t}] et G est le milieu du côté [{u}],', 'donc la droite (GJ) est {b} à la droite ({v}).'], mots: { b: 'parallele' }, noms: { s: ['ACA’'], t: ['AC'], u: ['AA’'], v: ['A’C'] }, lettres: L },
          'La droite (GJ)', 2, 'Dans le triangle ACA’, la droite (GJ) passe par les milieux de deux côtés : elle est parallèle au troisième côté [A’C].')];
        case 4: return [un({ phrases: ['Les points I, G et C sont {a}, donc les droites (IG) et (GC) sont {b}. Or (IG) et (A’B) sont {c}. Donc (GC) et (A’B) sont {e}.', 'De même, les points J, G et B sont {f}, donc les droites (JG) et (GB) sont {g}. Or (JG) et (A’C) sont {h}. Donc (GB) et (A’C) sont {i}.'],
          mots: { a: 'alignes', b: 'confondues', c: 'paralleles', e: 'paralleles', f: 'alignes', g: 'confondues', h: 'paralleles', i: 'paralleles' } }, 'Des points et des droites', 2, 'I, G et C sont sur la même médiane : (IG) et (GC) sont la même droite. De même pour J, G et B.')];
        case 5: return [un({ phrases: ['Le quadrilatère GCA’B a ses côtés opposés parallèles deux à deux, donc c’est un {a}.'], mots: { a: 'parallelogramme' } }, 'Le quadrilatère GCA’B', 2, 'On a démontré que (GC) // (A’B) et (GB) // (A’C) : c’est la définition du parallélogramme.')];
        case 6: return [un({ phrases: ['GCA’B est un parallélogramme, donc ses diagonales se coupent en leur milieu.', 'Donc la droite (GA’) coupe la diagonale [{s}] en son {a}.'], mots: { a: 'milieu' }, noms: { s: ['BC'] }, lettres: L }, 'Les diagonales de GCA’B', 2, 'Les diagonales de GCA’B sont [GA’] et [BC].')];
        case 7: return [un({ phrases: ['On appelle K le milieu de [BC]. Les points A, G, K et A’ sont alignés.', 'Donc la droite (AG) est la troisième {a} du triangle ABC.'], mots: { a: 'mediane' } }, 'La droite (AG)', 3, 'Elle passe par le sommet A et par K, milieu du côté opposé [BC]. Les trois médianes sont donc concourantes en G.')];
        case 8: return [un({ phrases: ['K est le milieu de la diagonale [GA’], donc 2 × GK = {s}.', 'G est le milieu de [AA’], donc GA’ = {t}.'], noms: { s: ['GA’', 'AG'], t: ['AG'] }, lettres: L }, 'La position de G', 3, 'Le milieu d’un segment le partage en deux segments de même longueur.')];
        case 9: return [un({ phrases: ['On a obtenu : 2 × GK = GA’ = AG, et G est sur le segment [AK].', 'Donc GK = {n/d} AK.'], fraction: [1, 3] }, 'La longueur GK', 3, 'AK = AG + GK = 2 × GK + GK = 3 × GK, donc GK est le tiers de AK.')];
        default: return [un({ phrases: ['On a obtenu : GK = un tiers de AK, et G est sur le segment [AK].', 'Donc AG = {n/d} AK.'], fraction: [2, 3] }, 'La longueur AG', 3, 'AG = AK − GK : il reste les deux tiers de AK. Le centre de gravité est aux deux tiers de chaque médiane en partant du sommet.')];
      }
    },
    aide: function (zone) {
      const p = MEP.fig4G6.p;
      zone.append(p('On veut démontrer que les trois médianes d’un triangle passent par un même point, et trouver la position de ce point. Propriétés utiles :'),
        p('• Une médiane passe par un sommet et par le milieu du côté opposé.'), p('• Dans un triangle, si une droite passe par les milieux de deux côtés, alors elle est parallèle au troisième côté.'),
        p('• Si un quadrilatère a ses côtés opposés parallèles deux à deux, alors c’est un parallélogramme ; ses diagonales se coupent alors en leur milieu.'), p('• Des points sont alignés s’ils sont sur une même droite. Deux droites confondues sont une seule et même droite.'),
        p('Pour les longueurs, place A, G, K et A’ dans l’ordre sur une droite et compte les longueurs égales à GK.'),
        p('Pour la figure : avec « Symétrique », touche le point, puis le centre de symétrie. Avec « Nommer », donne son nom au point construit.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
