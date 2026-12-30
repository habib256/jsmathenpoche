/*
 * 4G1s5ex2.js — « Diagonale d’un cube d’arête a »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Charge aussi : 'exercices/communs/4G1s4mesures', 'exercices/communs/6G3figures'
  const definir = function () {
    const R = MEP.racines41;
    // Cube : ABCD face du dessus (A et B derrière), EFGH face du dessous, E sous A. Perspective : fuyantes à 45°, réduites de moitié.
    const P3 = Math.SQRT1_2 / 2, sommets = function (g, c) {
      const f = c * P3, H = [g[0] - c, g[1]], E = [H[0] + f, H[1] - f];
      return { G: g, H: H, E: E, F: [E[0] + c, E[1]], A: [E[0], E[1] - c], B: [E[0] + c, E[1] - c], D: [H[0], H[1] - c], C: [g[0], g[1] - c] };
    };
    const LETTRES = { A: [-14, -14], B: [14, -14], C: [-16, 16], D: [-18, 0], E: [16, -14], F: [18, 0], G: [14, 18], H: [-14, 18] };
    const PLEINES = ['AB', 'BC', 'CD', 'DA', 'DH', 'HG', 'GC', 'GF', 'FB'], CACHEES = ['AE', 'EF', 'EH'];
    const figure = function (q, zone) {
      const svg = MEP.g3.feuille(zone, [0, 0, 500, 400], R.nom(q, 'Cube ABCDEFGH et une diagonale')), P = sommets([330, 370], 240);
      const trait = function (r, classe) { MEP.svg('path', { 'class': classe, d: 'M' + P[r[0]].join(' ') + 'L' + P[r[1]].join(' ') }, svg); };
      PLEINES.forEach(function (r) { trait(r, 'trait'); });
      CACHEES.forEach(function (r) { MEP.svg('path', { 'class': 'trait', 'stroke-dasharray': '8 7', d: 'M' + P[r[0]].join(' ') + 'L' + P[r[1]].join(' ') }, svg); });
      const d = q.numero === 2 ? 'DG' : 'AG';
      MEP.svg('path', { d: 'M' + P[d[0]].join(' ') + 'L' + P[d[1]].join(' '), stroke: '#0b4f9e', 'stroke-width': 4, fill: 'none' }, svg);
      Object.keys(P).forEach(function (c) { MEP.lettre(P[c][0] + LETTRES[c][0], P[c][1] + LETTRES[c][1], q.n[c], svg); });
    };
    return R.exercice({
      id: '4G1s5ex2',
      titre: 'Diagonale d’un cube d’arête a',
      sommets: 'ABCDEFGH', cotes: function (alea) { const c = alea.un([2, 4, 6]); return [c, c]; }, carre: '3', rang: 2,
      consigne1: 'Pour calculer la diagonale AG de ce cube, on applique le théorème de Pythagore dans le triangle ',
      rectangles: [['ADG', 'D'], ['ABG', 'B'], ['ACG', 'C'], ['AEG', 'E'], ['AFG', 'F'], ['AHG', 'H']],
      pourquoi: 'L’arête [AD] est perpendiculaire à la face qui contient [DG] : le triangle ADG est rectangle en D. Un autre sommet du cube convient aussi.',
      calculs: [{
        intro: function (c) { return ['Le cube a pour arête ' + c + ' cm. Le triangle DHG est rectangle en H, donc, d’après le théorème de Pythagore, DG² = DH² + HG², c’est-à-dire :']; },
        lignes: function () { return ['DG²={a}²+{b}²', 'DG²={c}+{d}', 'DG²={e}', 'DG=√({f})']; },
        valeurs: function (c) { return { a: c, b: c, c: c * c, d: c * c, e: 2 * c * c, f: 2 * c * c }; },
        fin: 'Toutes les arêtes du cube ont la même longueur : DH = HG.'
      }, {
        intro: function () { return ['Le triangle ADG est rectangle en D, donc, d’après le théorème de Pythagore, AG² = AD² + DG². En reprenant le résultat de la question précédente, on obtient :']; },
        lignes: function (c) { return ['AG²={a}²+' + 2 * c * c, 'AG²={b}+' + 2 * c * c, 'AG²={c}', 'AG=√({d})']; },
        valeurs: function (c) { return { a: c, b: c * c, c: 3 * c * c, d: 3 * c * c }; },
        fin: 'AD est une arête du cube.'
      }],
      figure: figure,
      dynamique: function (q) {
        const n = function (t) { return R.nom(q, t); }, arete = n('HG'), diagonale = n('AG'), o = {
          G: ['point', 440, 385, { nom: q.n.G, lettre: LETTRES.G }], X: ['point', 200, 385, { cache: true }], l: ['segment', 'G', 'X', { style: 'fin' }], H: ['sur', 'l', q.debut / 100, { nom: q.n.H, lettre: LETTRES.H }]
        };
        'ABCDEF'.split('').forEach(function (c) { o[c] = ['calcul', function (g) { const G = g.point('G'); return sommets(G, G[0] - g.point('H')[0])[c]; }, { nom: q.n[c], lettre: LETTRES[c] }]; });
        PLEINES.forEach(function (r, i) { o['p' + i] = ['segment', r[0], r[1]]; });
        CACHEES.forEach(function (r, i) { o['t' + i] = ['segment', r[0], r[1], { style: 'tirets' }]; });
        o.dia = ['segment', 'A', 'G', { style: '1' }];
        return {
          objets: o, echelle: 15, mobiles: ['H'], pas: 3, accepte: function (g) { return g.distance('G', 'H') >= 60; },
          mesures: [{ nom: arete, valeur: function (g) { return g.distance('G', 'H'); }, unite: 'cm' }, { nom: diagonale, calcul: function (v) { return MEP.arrondiReel(MEP.saisi(v[arete]) + '×√3', 2); }, unite: 'cm', arrondi: 2 }],
          releves: { min: 4, max: 4, colonnes: [arete, diagonale], entetes: ['Arête ' + arete + ' (en cm)', 'Diagonale ' + diagonale + ' (en cm)'] }
        };
      },
      positions: [{ H: 0.3 }, { H: 0.5 }, { H: 0.7 }, { H: 1 }],
      quotient: 'AG ÷ HG', consigne4: 'La figure reste un cube. Déplace le sommet H et relève quatre cubes différents. La diagonale est calculée avec le théorème de Pythagore.',
      conjecture: 'Il semble que la diagonale soit proportionnelle à l’arête, avec un coefficient proche de 1,73. La valeur exacte de ce coefficient, qui sera démontrée en 3e, est :',
      final: 'Sans utiliser le théorème de Pythagore, tu peux maintenant calculer la longueur, en centimètres, d’une diagonale d’un cube d’arête # cm.',
      aide: function (zone) {
        MEP.mesures41.li(zone, ['Les faces d’un cube sont des carrés : elles ont quatre angles droits. Un triangle formé par trois sommets d’une même face est donc rectangle.', 'Une arête est perpendiculaire à toute droite tracée sur une face qu’elle rencontre, à son extrémité. Un triangle formé par une arête et une diagonale de cette face, avec une extrémité commune, est donc rectangle en ce point.',
          'Exemple : un triangle KLM rectangle en L, avec KL = 5 cm et LM = 5 cm. KM² = 5² + 5² = 25 + 25 = 50, donc KM = √50 ≈ 7,07 cm.', 'Pour compléter les quotients, divise la diagonale par l’arête, relevé par relevé, puis arrondis.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/4G1s5calculs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
