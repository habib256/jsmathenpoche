/*
 * 6G3s3ex2.js — « Déduire les mesures de la figure »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  // Longueurs de 1 cm à 6,9 cm, au dixième ; la figure est dessinée à l'échelle.
  const COTES = ['AB', 'BC', 'AC'];

  const exo = {
    id: '6G3s3ex2',
    titre: 'Déduire les mesures de la figure',
    essais: 2,
    modules: ['nombres', 'figures', 'champs', 'exercices/communs/6G3figures'],
    get remarques() { return MEP.g3.remarquesLongueurs; },
    messages: { faux: function (q, r) { return MEP.g3.erreurs(MEP.g3.compterLongueurs(exo.attendus(q), r)); } },
    tirer: function (numero, alea) {
      const p = MEP.g3.polygoneMesure(alea, 3, 69);
      return { lettres: MEP.g3.lettres(alea, 3, 3), longueurs: p.longueurs, points: p.points };
    },
    nom: function (q, cote) { return cote.split('').map(function (c) { return q.lettres['ABCD'.indexOf(c)]; }).join(''); },
    attendus: function (q) { const a = {}; COTES.forEach(function (c, i) { a[c] = MEP.decimal(q.longueurs[i], 1); }); return a; },
    verifier: function (q, r) { return MEP.g3.jugerLongueurs(exo.attendus(q), r); },
    solution: function (q) { const s = {}; COTES.forEach(function (c, i) { s[c] = MEP.saisi(MEP.decimal(q.longueurs[i], 1)); }); return s; },
    explication: function (q) { const n = exo.nom(q, 'AB'); return '' + n + ' est la longueur du segment [' + n + '], qui relie ' + n[0] + ' et ' + n[1] + ' : elle est écrite à côté de ce segment.'; },
    consigne: function (q, champ) {
      const h = MEP.html;
      return [h('p', {}, 'Lis les longueurs sur la figure et complète :')].concat(COTES.map(function (c) { return h('p', {}, [exo.nom(q, c) + ' = ', champ(c), ' cm']); }));
    },
    saisie: { type: 'champs', touches: function () { return MEP.g3.touchesNombre; }, max: 4,
      champs: function (q) { const c = {}; COTES.forEach(function (n) { c[n] = { etiquette: 'Longueur ' + exo.nom(q, n) }; }); return c; } },
    exemples: function (q) {
      const s = exo.solution(q), v = function (o) { return Object.assign({}, s, o); };
      return [[v({ AB: s.BC, BC: s.AB }), 'faux'], [v({ AB: '' }), 'incomplet'], [v({ AB: '3,' }), 'ecriture'], [v({ AB: '3,50' }), 'zeros']];
    },
    figure: function (q, zone) {
      const points = {}, l = q.lettres;
      l.forEach(function (n, i) { points[n] = q.points[i]; });
      const svg = MEP.g3.feuille(zone, [20, 10, 680, 385], 'Triangle ' + l.join(''));
      const mesures = {};
      COTES.forEach(function (c, i) { mesures[exo.nom(q, c)] = MEP.g3.cm(q.longueurs[i], 1); });
      MEP.g3.dessiner(svg, { points: points, polygones: [l.join('')], mesures: mesures });
    },
    aide: function (zone) {
      const h = MEP.html, svg = MEP.g3.feuille(zone, [0, 0, 380, 185], 'Triangle MER', 'schema');
      MEP.g3.dessiner(svg, { points: { M: [70, 145], E: [140, 40], R: [310, 130] }, polygones: ['MER'], mesures: { ME: '3,8 cm' } });
      zone.append(h('p', {}, 'ME est la longueur du segment [ME] : la distance entre le point M et le point E.'),
        h('p', {}, 'Ici, 3,8 cm est écrit à côté du segment qui relie M et E. On note : ME = 3,8 cm.'),
        h('p', {}, 'Avec des crochets, on parle du segment. Sans crochets, on parle de sa longueur : c’est un nombre.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
