/*
 * 6G3s4ex1.js — « Inscrire les mesures sur la figure »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Longueurs de 1 cm à 9,9 cm, au dixième ; la figure est dessinée à l'échelle.
  const COTES = ['AB', 'BC', 'CD', 'AD'];

  const exo = {
    id: '6G3s4ex1',
    titre: 'Inscrire les mesures sur la figure',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures'],
    get remarques() { return MEP.g3.remarquesLongueurs; },
    messages: { faux: function (q, r) { return MEP.g3.erreurs(MEP.g3.compterLongueurs(exo.attendus(q), r)); } },
    tirer: function (numero, alea) {
      const p = MEP.g3.polygoneMesure(alea, 4, 99);
      return { lettres: MEP.g3.lettres(alea, 4, 4), longueurs: p.longueurs, points: p.points };
    },
    nom: function (q, cote) { return cote.split('').map(function (c) { return q.lettres['ABCD'.indexOf(c)]; }).join(''); },
    attendus: function (q) { const a = {}; COTES.forEach(function (c, i) { a[c] = MEP.decimal(q.longueurs[i], 1); }); return a; },
    verifier: function (q, r) { return MEP.g3.jugerLongueurs(exo.attendus(q), r); },
    solution: function (q) { const s = {}; COTES.forEach(function (c, i) { s[c] = MEP.saisi(MEP.decimal(q.longueurs[i], 1)); }); return s; },
    explication: function (q) { const n = exo.nom(q, 'AB'); return 'La longueur ' + n + ' s’écrit à côté du segment [' + n + '], qui relie ' + n[0] + ' et ' + n[1] + '.'; },
    consigne: function (q) {
      const l = COTES.map(function (c, i) { return exo.nom(q, c) + ' = ' + MEP.g3.cm(q.longueurs[i], 1); });
      return 'Le quadrilatère ' + q.lettres.join('') + ' est tel que : ' + l.slice(0, -1).join(', ') + ' et ' + l[l.length - 1] + '. Inscris chaque longueur, en cm, à côté du bon côté.';
    },
    saisie: { type: 'champs', touches: function () { return MEP.g3.touchesNombre; }, max: 4,
      champs: function (q) { const c = {}; COTES.forEach(function (n) { c[n] = { etiquette: 'Longueur ' + exo.nom(q, n) }; }); return c; } },
    exemples: function (q) {
      const s = exo.solution(q), v = function (o) { return Object.assign({}, s, o); };
      return [[v({ AB: s.BC, BC: s.AB }), 'faux'], [v({ AB: '' }), 'incomplet'], [v({ AB: '3,' }), 'ecriture'], [v({ AB: '3,50' }), 'zeros']];
    },
    figure: function (q, zone, champ) {
      const points = {}, l = q.lettres;
      l.forEach(function (n, i) { points[n] = q.points[i]; });
      const svg = MEP.g3.feuille(zone, [20, 10, 680, 385], 'Quadrilatère ' + l.join(''));
      MEP.g3.dessiner(svg, { points: points, polygones: [l.join('')] });
      COTES.forEach(function (c) { const p = MEP.g3.aCote(points[exo.nom(q, c)[0]], points[exo.nom(q, c)[1]], MEP.g3.centre(q.points), 110, 48, 8); MEP.surFigure(svg, champ(c), p[0], p[1]); });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 380, 185], 'Quadrilatère YAND', 'schema');
      MEP.g3.dessiner(svg, { points: { Y: [75, 140], A: [110, 40], N: [270, 35], D: [310, 140] }, polygones: ['YAND'], mesures: { AN: '5,1 cm' } });
      zone.append(h('p', {}, 'AN est la longueur du segment [AN] : la distance entre le point A et le point N.'),
        h('p', {}, 'Si AN = 5,1 cm, on écrit 5,1 cm à côté du segment qui relie A et N.'),
        h('p', {}, 'Avec des crochets, on parle du segment. Sans crochets, on parle de sa longueur : c’est un nombre.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
