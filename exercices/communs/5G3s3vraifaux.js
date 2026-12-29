/*
 * exercices/communs/5G3s3vraifaux.js — propriétés vraies ou fausses : démonstrations et contre-exemples
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP = racine.MEP || {};
  const V = MEP.g5v = MEP.g5v || {};
  // Une information : la phrase de l'énoncé, puis ce qu'elle veut dire sur la figure ABCD de la correction.
  const INFOS = V.INFOS = {
    paralleles: ['a ses côtés opposés parallèles deux à deux', '(AB) est parallèle à (CD) et (BC) est parallèle à (AD)'],
    deuxPE: ['a deux de ses côtés opposés parallèles et de même longueur', '(AB) est parallèle à (CD) et AB = CD'],
    centre: ['a un centre de symétrie', 'O est son centre de symétrie'],
    milieu: ['a ses diagonales qui se coupent en leur milieu', 'O est le milieu de [AC] et de [BD]'],
    anglesOpposes: ['a ses angles opposés deux à deux de même mesure', '^DAB^ = ^BCD^ et ^ABC^ = ^CDA^'],
    droit: ['a un angle droit', '^DAB^ est un angle droit'],
    diagonalesEgales: ['a ses diagonales de même longueur', 'AC = BD'],
    consecutifs: ['a deux côtés consécutifs de même longueur', 'AB = AD'],
    perpendiculaires: ['a ses diagonales perpendiculaires', '(AC) est perpendiculaire à (BD)'],
    unParallele: ['a deux côtés opposés parallèles', '(AB) est parallèle à (CD)'],
    unEgal: ['a deux côtés opposés de même longueur', 'AD = BC'],
    unAngle: ['a deux angles opposés de même mesure', '^ABC^ = ^CDA^']
  };
  const NON_CROISE = ['deuxPE', 'centre', 'anglesOpposes']; // un quadrilatère croisé peut avoir ces propriétés
  V.PARALLELOGRAMME = ['paralleles', 'deuxPE', 'centre', 'milieu', 'anglesOpposes'];
  V.RECTANGLE = ['droit', 'diagonalesEgales'];
  V.LOSANGE = ['consecutifs', 'perpendiculaires'];

  // Contre-exemples : informations vraies sur la figure, puis sommets A, B, C, D (axe des y vers le bas).
  const CONTRE = [
    ['unParallele droit', [[0, 0], [4, 0], [7, 3], [0, 3]]],
    ['unParallele diagonalesEgales', [[2, 0], [6, 0], [8, 3], [0, 3]]],
    ['unEgal droit', [[0, 0], [5, 0], [6.8, 2.4], [0, 3]]],
    ['unEgal diagonalesEgales', [[2, 0], [6, 0], [8, 3], [0, 3]]],
    ['perpendiculaires droit', [[0, 2], [2, 0], [6, 2], [2, 4]]],
    ['perpendiculaires diagonalesEgales', [[0, 2], [1, 0], [4, 2], [1, 4]]],
    ['consecutifs droit', [[0, 2], [2, 0], [6, 2], [2, 4]]],
    ['consecutifs diagonalesEgales', [[0, 2], [1, 0], [4, 2], [1, 4]]],
    ['unParallele consecutifs', [[0, 0], [3, 0], [5, 3], [0, 3]]],
    ['unEgal consecutifs', [[3, 0], [8, 0], [11, 4], [0, 4]]],
    ['unAngle consecutifs', [[0, 2], [1.5, 0], [6, 2], [1.5, 4]]],
    ['unParallele perpendiculaires', [[2.5, 0], [4.5, 0], [7, 4.5], [0, 4.5]]],
    ['unEgal perpendiculaires', [[2.5, 0], [4.5, 0], [7, 4.5], [0, 4.5]]],
    ['unAngle perpendiculaires', [[0, 2], [1.5, 0], [6, 2], [1.5, 4]]],
    ['unParallele consecutifs droit', [[0, 0], [3, 0], [5, 3], [0, 3]]],
    ['unParallele consecutifs diagonalesEgales', [[3, 0], [8, 0], [11, 4], [0, 4]]],
    ['unParallele perpendiculaires droit', [[0, 0], [2, 0], [4.5, 3], [0, 3]]],
    ['unParallele perpendiculaires diagonalesEgales', [[2.5, 0], [4.5, 0], [7, 4.5], [0, 4.5]]],
    ['unEgal consecutifs droit', [[0, 0], [4, 0], [6.4, 3.2], [0, 4]]],
    ['unEgal consecutifs diagonalesEgales', [[3, 0], [8, 0], [11, 4], [0, 4]]],
    ['unEgal perpendiculaires droit', [[0, 1], [2, 0], [2 + Math.sqrt(19), 1], [2, 5]]],
    ['unEgal perpendiculaires diagonalesEgales', [[2.5, 0], [4.5, 0], [7, 4.5], [0, 4.5]]],
    ['unAngle consecutifs droit', [[0, 2], [2, 0], [6, 2], [2, 4]]],
    ['unAngle consecutifs diagonalesEgales', [[0, 2], [1, 0], [4, 2], [1, 4]]],
    ['unAngle perpendiculaires droit', [[0, 2], [2, 0], [6, 2], [2, 4]]],
    ['unAngle perpendiculaires diagonalesEgales', [[0, 2], [1, 0], [4, 2], [1, 4]]]
  ];
  const PARALLELOGRAMME = [[2, 0], [8, 0], [6, 3], [0, 3]], RECTANGLE = [[0, 0], [6, 0], [6, 3], [0, 3]], LOSANGE = [[0, 2], [3.2, 0], [6.4, 2], [3.2, 4]], CARRE = [[0, 0], [4, 0], [4, 4], [0, 4]];
  const cle = function (l) { return l.slice().sort().join(' '); };
  V.contre = function (infos) {
    if (infos.indexOf('milieu') >= 0) return PARALLELOGRAMME; // deux informations qui ne donnent qu'un parallélogramme
    const c = CONTRE.filter(function (x) { return cle(x[0].split(' ')) === cle(infos); })[0];
    return c ? c[1] : null;
  };
  V.CONTRE = CONTRE;

  // q : { debut: 'quadrilatère' | 'parallélogramme', infos: [], nature: 'rectangle' | 'losange' | 'carré', vrai }
  V.enonce = function (q) {
    const croise = q.debut === 'quadrilatère' && q.infos.some(function (i) { return NON_CROISE.indexOf(i) >= 0; }), l = q.infos.map(function (i) { return INFOS[i][0]; });
    return 'Si un ' + q.debut + (croise ? ' non croisé ' : ' ') + (l.length === 3 ? l[0] + ', ' + l[1] : l[0]) + (l.length > 1 ? ' et ' + l[l.length - 1] : '') + ' alors c’est un ' + q.nature + '.';
  };
  const sur = function (i) { return INFOS[i][1]; };
  V.preuve = function (q) {
    if (!q.vrai) {
      if (q.infos.indexOf('milieu') >= 0) return ['Contre-exemple : sur cette figure, ' + sur(q.infos[0]) + ' et ' + sur('milieu') + '. Ces deux informations disent la même chose : ABCD est un parallélogramme, mais ce n’est pas un ' + q.nature + '.'];
      const l = q.infos.map(sur);
      return ['Contre-exemple : sur cette figure, ' + (l.length === 3 ? l[0] + ', ' + l[1] : l[0]) + ' et ' + l[l.length - 1] + '. Pourtant, ABCD n’est pas un ' + q.nature + '.'];
    }
    const p = [], reste = q.infos.slice(), ajoute = function (nature, resultat, i) { p.push('Le ' + nature + ' ABCD ' + INFOS[i][0] + ', donc c’est un ' + resultat + '.'); };
    if (q.debut === 'quadrilatère') p.push('Le quadrilatère ABCD ' + INFOS[reste.shift()][0] + ', donc c’est un parallélogramme.');
    reste.forEach(function (i) { ajoute('parallélogramme', V.RECTANGLE.indexOf(i) >= 0 ? 'rectangle' : 'losange', i); });
    if (q.nature === 'carré') p.push('ABCD est à la fois un losange et un rectangle, donc c’est un carré.');
    return p;
  };
  V.dessin = function (zone, q) {
    const s = q.vrai ? { rectangle: RECTANGLE, losange: LOSANGE, 'carré': CARRE }[q.nature] : V.contre(q.infos), P = {}, pts = MEP.g3.cadrer(s, [50, 35, 300, 170]);
    'ABCD'.split('').forEach(function (n, i) { P[n] = pts[i]; });
    const f = { points: P, polygones: ['ABCD'], segments: [], marques: {}, droits: [], angles: {}, centre: MEP.g3.centre(pts) }, a = function (i) { return q.infos.indexOf(i) >= 0; };
    if (a('milieu') || a('centre') || a('diagonalesEgales') || a('perpendiculaires')) {
      f.segments = ['AC', 'BD'];
      if (a('milieu') || a('centre') || a('perpendiculaires')) P.O = MEP.g3.croisement(P.A, P.C, P.B, P.D);
      if (a('milieu') || a('centre')) f.marques = { AO: 1, OC: 1, BO: 2, OD: 2 };
      if (a('perpendiculaires')) f.droits.push('AOB');
      if (P.O) f.lettres = { O: q.vrai && q.nature === 'rectangle' || !q.vrai && a('milieu') ? [0, 24] : a('perpendiculaires') && Math.abs(P.A[1] - P.C[1]) > 5 ? [0, 24] : [17, 17] };
    }
    if (a('deuxPE')) { f.marques.AB = 3; f.marques.CD = 3; }
    if (a('anglesOpposes')) f.angles = { DAB: { traits: 1 }, BCD: { traits: 1 }, ABC: { traits: 2 }, CDA: { traits: 2 } };
    if (a('droit')) { f.droits.push('DAB'); delete f.angles.DAB; if (a('anglesOpposes')) { delete f.angles.BCD; f.droits.push('BCD'); } }
    if (a('unAngle')) f.angles = { ABC: { traits: 1 }, CDA: { traits: 1 } };
    if (a('consecutifs')) { f.marques.AB = f.marques.AB || 1; f.marques.DA = f.marques.AB; if (a('deuxPE')) f.marques.CD = f.marques.AB; }
    if (a('unEgal')) { f.marques.DA = 1; f.marques.BC = 1; }
    MEP.g3.dessiner(MEP.g3.feuille(zone, [-140, 0, 680, 240], q.vrai ? 'ABCD est un ' + q.nature : 'Contre-exemple : ABCD n’est pas un ' + q.nature), f);
  };

  // Exercice complet « vrai ou faux » ; exo.preparer renvoie les dix questions, exo.aide l'aide.
  V.exercice = function (exo) {
    const moi = Object.assign({
      modules: ['figures', 'choix', 'exercices/communs/6G3figures', 'exercices/communs/5G3s3vraifaux'],
      remarques: { vide: 'Il faut choisir VRAI ou FAUX !' },
      messages: { vraie: 'Cette phrase est vraie !', fausse: 'Cette phrase est fausse !' },
      tirer: function (numero, alea, partie) { return partie.serie[numero - 1]; },
      verifier: function (q, r) { return !r ? 'vide' : (r === 'vrai') === q.vrai ? 'juste' : q.vrai ? 'vraie' : 'fausse'; },
      solution: function (q) { return q.vrai ? 'vrai' : 'faux'; },
      explication: function (q) { return q.vrai ? 'Lis la démonstration sous la figure.' : 'Regarde le contre-exemple : une seule figure suffit pour prouver qu’une phrase est fausse.'; },
      consigne: function (q) { return ['Vrai ou faux ? ', MEP.html('strong', {}, V.enonce(q))]; },
      saisie: { type: 'choix', choix: [['vrai', 'VRAI'], ['faux', 'FAUX']], colonnes: 2 },
      figure: function (q, zone) { // la démonstration ou le contre-exemple se montre après toute réponse, juste ou fausse
        zone.hidden = true;
        let fait = false;
        return { bloquer: function () {
          if (fait) return;
          fait = true; zone.hidden = false;
          V.dessin(zone, q);
          V.preuve(q).forEach(function (t) { const p = MEP.g3.phrase(t, function () { return ''; }); p.className = ''; zone.append(p); });
        } };
      }
    }, exo);
    return moi;
  };
  // Comme dans l'original : chaque série de questions est tirée sans répétition, puis tout est mélangé.
  V.paires = function (a, b) { return a.reduce(function (l, x) { return l.concat(b.map(function (y) { return [].concat(x, y); })); }, []); };

  if (typeof module !== 'undefined') module.exports = MEP;
})(typeof window !== 'undefined' ? window : global);
