/*
 * 4G1s1ex3.js — « Démontrer qu’un triangle est rectangle »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const PROPRIETES = ['',
    'Si, dans un triangle, deux angles sont complémentaires, alors ce triangle est rectangle.',
    'Si deux droites sont perpendiculaires à une même droite, alors ces deux droites sont parallèles.',
    'Si deux droites sont parallèles et si une troisième droite est perpendiculaire à l’une, alors elle est perpendiculaire à l’autre.',
    'Si un quadrilatère a ses diagonales de même milieu et de même longueur, alors c’est un rectangle.',
    'Si un quadrilatère est un losange, alors ses diagonales sont perpendiculaires.',
    'Si un parallélogramme possède un angle droit, alors c’est un rectangle.',
    'Si un parallélogramme possède des diagonales perpendiculaires, alors c’est un losange.'];
  const BONNES = [0, 3, 1, 4, 5, 6]; // propriété attendue pour chacune des cinq figures

  // Figures 1 et 2 : même dessin. DCFG est un parallélogramme de centre E, les droites (AB) et (AE) s'ajoutent.
  const papillon = function (q) {
    const t = Math.tan(q.angle * Math.PI / 180), y = function (d) { return Math.round(d * t); };
    return { A: [100, 220 - y(250)], B: [100, 220], C: [190, 220], D: [190, 220 - y(160)], E: [350, 220], F: [510, 220 + y(160)], G: [510, 220] };
  };
  const FIGURES = {
    1: { but: 'DCE', triangle: 'papillon' }, 2: { but: 'ABE', triangle: 'papillon' },
    3: { but: 'ABC', points: { A: [160, 300], B: [560, 300], C: [560, 90], D: [160, 90], O: [360, 195] } },
    4: { but: 'AOC', points: { A: [360, 60], B: [560, 200], D: [360, 340], C: [160, 200], O: [360, 200], E: [160, 60] } },
    5: { but: 'AOC', points: { A: [360, 60], B: [560, 200], D: [360, 340], C: [160, 200], O: [360, 200], E: [160, 60] } }
  };

  const exo = {
    id: '4G1s1ex3',
    titre: 'Démontrer qu’un triangle est rectangle',
    questions: 5,
    essais: 2,
    modules: ['nombres', 'figures', 'choix', 'exercices/communs/6G3figures', 'exercices/communs/4G1commun'],
    remarques: { vide: 'Il faut choisir une réponse !' },
    messages: { faux: 'Faux !', conclusion: 'Cette propriété ne permet pas de conclure à un angle droit !', hypothese: 'La figure ne te donne pas ce que cette propriété demande !' },
    // Les cinq figures sortent une fois ; les propriétés gardent leur place pendant toute la partie.
    preparer: function (alea) { return { figures: alea.melange([1, 2, 3, 4, 5]), ordre: alea.melange([1, 2, 3, 4, 5, 6, 7]) }; },
    tirer: function (numero, alea, partie) {
      return { figure: partie.serie.figures[numero - 1], ordre: partie.serie.ordre, l: MEP.g3.lettres(alea, 7, 3), angle: 10 * alea.entier(2, 4) };
    },
    but: function (q) { return exo.lettres(q, FIGURES[q.figure].but); },
    lettres: function (q, s) { // les lettres du modèle deviennent celles de la question
      const modele = q.figure < 3 ? 'ABCDEFG' : 'ABCDOE';
      return s.split('').map(function (n) { return q.l[modele.indexOf(n)]; }).join('');
    },
    verifier: function (q, r) { return !r ? 'vide' : r === 'p' + BONNES[q.figure] ? 'juste' : r === 'p2' || r === 'p7' ? 'conclusion' : 'hypothese'; },
    solution: function (q) { return 'p' + BONNES[q.figure]; },
    explication: function (q) {
      const n = function (s) { return exo.lettres(q, s); }, fin = '. Donc le triangle ' + exo.but(q) + ' est rectangle en ' + exo.but(q)[1] + '.';
      return [null,
        n('E') + ' est le milieu des diagonales de ' + n('DCFG') + ', qui est donc un parallélogramme : (' + n('DC') + ') et (' + n('FG') + ') sont parallèles. Or (' + n('CG') + ') est perpendiculaire à (' + n('FG') + '), donc aussi à (' + n('DC') + ')' + fin,
        'Dans le triangle ' + n('ABE') + ', ' + (90 - q.angle) + '° + ' + q.angle + '° = 90° : deux angles sont complémentaires' + fin,
        'Les diagonales de ' + n('ABCD') + ' ont le même milieu et la même longueur : c’est un rectangle' + fin,
        n('ABDC') + ' a ses quatre côtés de même longueur : c’est un losange. Ses diagonales sont perpendiculaires' + fin,
        n('EAOC') + ' a ses côtés opposés de même longueur : c’est un parallélogramme. Il a un angle droit en ' + n('E') + ', donc c’est un rectangle' + fin][q.figure];
    },
    consigne: function (q) {
      const b = exo.but(q);
      return [MEP.html('p', {}, 'On veut démontrer que le triangle ' + b + ' est rectangle en ' + b[1] + '.'), MEP.html('p', {}, 'Choisis la propriété qui permet de conclure directement, d’après le codage de la figure.')];
    },
    saisie: { type: 'choix', choix: function (q) { return q.ordre.map(function (n) { return ['p' + n, MEP.html('span', {}, PROPRIETES[n])]; }); } },
    figure: function (q, zone, champ) {
      const f = FIGURES[q.figure], modele = f.points || papillon(q), P = {}, n = function (s) { return exo.lettres(q, s); }, cles = function (o) { const r = {}; Object.keys(o).forEach(function (k) { r[n(k)] = o[k]; }); return r; };
      Object.keys(modele).forEach(function (k) { P[n(k)] = modele[k]; });
      const d = [null, null, null,
        { segments: ['AB', 'BC', 'CD', 'DA', 'AC', 'BD'], marques: { AO: 2, OC: 2, BO: 2, OD: 2 }, lettres: { O: [0, -24] } },
        { segments: ['AB', 'BD', 'DC', 'CA', 'AD', 'CB', 'EA', 'EC'], marques: { AB: 1, BD: 1, DC: 1, CA: 1 }, droits: ['AEC'], lettres: { O: [18, 18] } },
        { segments: ['AB', 'BD', 'DC', 'CA', 'AD', 'CB', 'EA', 'EC'], marques: { AB: 'o', DC: 'o', BD: 3, CA: 3, EA: 2, CO: 2, EC: 1, AO: 1 }, droits: ['AEC'], lettres: { O: [18, 18] } }
      ][q.figure] || { segments: ['AF', 'BG', 'AB', 'DC', 'GF'], marques: { DE: 1, EF: 1, CE: 2, EG: 2 }, droits: ['EGF'], lettres: { B: [0, 24], C: [0, 24], E: [6, -26], G: [20, -10], D: [8, -20] },
        angles: { BAE: { texte: (90 - q.angle) + '°', rayon: 34 }, AEB: { texte: q.angle + '°', rayon: 44 } } };
      const svg = MEP.g3.feuille(zone, [60, 0, 600, 390], 'Figure à main levée avec le triangle ' + exo.but(q), 'schema');
      svg.style.maxHeight = '31vh'; // les sept propriétés restent visibles sous la figure
      MEP.g3.dessiner(svg, {
        points: P, croquis: true, segments: d.segments.map(n), marques: cles(d.marques), droits: (d.droits || []).map(n), lettres: cles(d.lettres), angles: cles(d.angles || {})
      });
      zone.append(champ('reponse'));
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 460, 170], 'Triangle KLM avec des angles de 35° et 55° ; parallélogramme RSTU avec un angle droit en R', 'schema');
      MEP.g3.dessiner(svg, { croquis: true, points: { K: [40, 30], L: [40, 135], M: [190, 135] }, polygones: ['KLM'], angles: { LKM: { texte: '55°', rayon: 22 }, KML: { texte: '35°', rayon: 34 } } });
      MEP.g3.dessiner(svg, { croquis: true, points: { R: [270, 35], S: [420, 35], T: [420, 135], U: [270, 135] }, polygones: ['RSTU'], marques: { RS: 1, UT: 1, ST: 2, RU: 2 }, droits: ['URS'] });
      zone.append(h('p', {}, 'Lis d’abord le codage, puis cherche la propriété dont le début (« Si… ») correspond à ce codage et dont la fin (« alors… ») donne un angle droit.'),
        h('p', {}, 'Deux angles sont complémentaires quand la somme de leurs mesures est 90°. Exemple : 55° + 35° = 90°, donc KLM est rectangle en L.'),
        h('p', {}, 'Un quadrilatère est un parallélogramme quand ses côtés opposés ont la même longueur, ou quand ses diagonales ont le même milieu. RSTU est un parallélogramme et il a un angle droit : c’est un rectangle, et il a donc quatre angles droits.'),
        h('p', {}, 'Un quadrilatère qui a ses quatre côtés de même longueur est un losange.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
