/*
 * 4G1s5ex1.js — « Hauteur du triangle équilatéral de côté a »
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
    // ABC équilatéral, H milieu de [AB].
    const figure = function (q, zone) {
      const G = MEP.g3, P = { A: [160, 350], B: [520, 350], C: [340, 350 - 180 * Math.sqrt(3)], H: [340, 350] }, pts = {};
      Object.keys(P).forEach(function (c) { pts[q.n[c]] = P[c]; });
      const n = function (t) { return R.nom(q, t); }, svg = G.feuille(zone, [90, 0, 500, 400], n('Triangle équilatéral ABC et sa hauteur [CH]'));
      G.dessiner(svg, { points: pts, polygones: [n('ABC')], segments: [n('CH')], droits: [n('AHC')], marques: [['AC', 2], ['BC', 2], ['AH', 1], ['HB', 1]].reduce(function (o, m) { o[n(m[0])] = m[1]; return o; }, {}) });
    };
    return R.exercice({
      id: '4G1s5ex1',
      titre: 'Hauteur du triangle équilatéral de côté a',
      sommets: 'ABCH', cotes: function (alea) { return alea.parmi(2, [2, 4, 6]); }, carre: '0,75', rang: 3,
      consigne1: 'ABC est un triangle équilatéral et H est le pied de sa hauteur issue de C. Pour trouver la hauteur CH, on applique le théorème de Pythagore dans le triangle ',
      rectangles: [['ACH', 'H'], ['BCH', 'H']],
      pourquoi: 'La hauteur [CH] est perpendiculaire à [AB] : les triangles ACH et BCH sont rectangles en H.',
      calculs: [0, 1].map(function () {
        return {
          intro: function (c) { return ['ABC est un triangle équilatéral de côté ' + c + ' cm. Le triangle ACH est rectangle en H, donc, d’après le théorème de Pythagore, AC² = AH² + HC². Autrement dit, HC² = AC² − AH², c’est-à-dire :']; },
          lignes: function () { return ['HC²={a}²−{b}²', 'HC²={c}−{d}', 'HC²={e}', 'HC=√({f})']; },
          valeurs: function (c) { return { a: c, b: c / 2, c: c * c, d: c * c / 4, e: 3 * c * c / 4, f: 3 * c * c / 4 }; },
          fin: 'La hauteur issue de C coupe [AB] en son milieu H : AH est la moitié de AB.'
        };
      }),
      figure: figure,
      dynamique: function (q) {
        const n = function (t) { return R.nom(q, t); }, cote = n('AC'), haut = n('HC');
        return {
          objets: { H: ['point', 360, 390, { nom: q.n.H, lettre: [0, 22] }], X: ['point', 150, 390, { cache: true }], l: ['segment', 'H', 'X', { style: 'fin' }], A: ['sur', 'l', q.debut / 100, { nom: q.n.A, lettre: [-14, 20] }], B: ['symetrique', 'A', 'H', { nom: q.n.B, lettre: [14, 20] }],
            C: ['calcul', function (g) { const a = g.point('A'); return [360, 390 - Math.sqrt(3) * (360 - a[0])]; }, { nom: q.n.C }], t: ['polygone', 'A', 'B', 'C'], h: ['segment', 'C', 'H', { style: '1' }] },
          mobiles: ['A'], pas: 3, accepte: function (g) { return g.distance('A', 'H') >= 45; },
          mesures: [{ nom: cote, valeur: function (g) { return 2 * g.distance('A', 'H'); }, unite: 'cm' }, { nom: haut, calcul: function (v) { return MEP.arrondiReel(MEP.saisi(v[cote]) + '×√(0,75)', 2); }, unite: 'cm', arrondi: 2 }],
          releves: { min: 4, max: 4, colonnes: [cote, haut], entetes: ['Côté ' + cote + ' (en cm)', 'Hauteur ' + haut + ' (en cm)'] }
        };
      },
      positions: [{ A: 0.3 }, { A: 0.5 }, { A: 0.7 }, { A: 1 }],
      quotient: 'HC ÷ AC', consigne4: 'Le triangle ABC reste équilatéral. Déplace le sommet A et relève quatre triangles différents. La hauteur est calculée avec le théorème de Pythagore.',
      conjecture: 'Il semble que la hauteur soit proportionnelle au côté, avec un coefficient proche de 0,866. La valeur exacte de ce coefficient, qui sera démontrée en 3e, est :',
      final: 'Sans utiliser le théorème de Pythagore, tu peux maintenant calculer la hauteur, en centimètres, d’un triangle équilatéral de côté # cm.',
      aide: function (zone) {
        const G = MEP.g3, svg = G.feuille(zone, [0, 0, 400, 210], 'Triangle équilatéral RST et sa hauteur [TI]', 'schema');
        G.dessiner(svg, { points: { R: [100, 180], S: [300, 180], T: [200, 7 + 0], I: [200, 180] }, polygones: ['RST'], segments: ['TI'], droits: ['RIT'], lettres: false });
        [['R', 82, 184], ['S', 318, 184], ['T', 222, 16], ['I', 200, 198]].forEach(function (l) { MEP.lettre(l[1], l[2], l[0], svg); });
        MEP.mesures41.li(zone, ['Si un triangle est équilatéral, la hauteur issue d’un sommet coupe le côté opposé en son milieu : ici, I est le milieu de [RS].', 'Pour calculer TI, on se place dans le triangle RIT, ou dans le triangle SIT : tous deux sont rectangles en I.',
          'Exemple avec un côté de 10 cm : RT = 10 cm et RI = 5 cm, donc TI² = 10² − 5² = 100 − 25 = 75 et TI = √75 ≈ 8,66 cm.', 'Pour compléter les quotients, divise la hauteur par le côté, relevé par relevé, puis arrondis.']);
      }
    });
  };

  if (typeof module !== 'undefined') module.exports = definir();
  else MEP.charger('exercices/communs/4G1s5calculs.js').then(function () { MEP.lancer(definir()); });
})(typeof window !== 'undefined' ? window : global);
