/*
 * 3N7s1ex6.js — « Reconnaître des graphiques fonctionnels »
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const F = function () { return MEP.fonctions3N7; };
  const FIN = 1e-6;
  // Chaque genre rend { objets, temoin: [x, y1, y2] ou null } ; temoin : deux points de même abscisse, si la courbe n'est pas celle d'une fonction
  const GENRES = {
    1: function (q) { return { objets: [['droite', q.a / 2, q.b]] }; },
    2: function (q) { return { objets: [['courbe', [[-5, q.a], [-2, q.b], [2, q.b], [5, q.c]], '', { lisse: false }]] }; },
    3: function (q) { // ligne qui revient en arrière, ou côté vertical
      const m = q.sens, p = q.droit ? [[-4 * m, q.a], [q.b, 3], [q.b, -2], [4 * m, q.c]] : [[3 * m, 3], [-2 * m, q.b], [4 * m, -3]];
      return { objets: [['courbe', p, '', { lisse: false }]], temoin: q.droit ? [q.b, 3, -2] : [m, 3 + (q.b - 3) * 2 / 5, q.b + (-3 - q.b) / 2] };
    },
    4: function (q) { return { objets: [['verticale', q.a]], temoin: [q.a, 2, -1] }; },
    5: function (q) { return { objets: [['horizontale', q.a]] }; },
    6: function (q) { return { objets: [['courbe', function (x) { const u = x - 1, s = Math.abs(u) < FIN ? 1 : Math.sin(u) / u; return q.a * (q.droit ? x * x * s / 2.2 : x * s) * 1.2 + q.b / 2; }]] }; },
    7: function (q) { // S couché : x = k(t³ − 3t), y = 1,6t + b
      const p = [];
      for (let i = -44; i <= 44; i++) { const t = i / 20; p.push([q.sens * (t * t * t - 3 * t) * .75, 1.6 * t + q.b / 2]); }
      return { objets: [['courbe', p, '', { lisse: false }]], temoin: [0, 1.6 * Math.sqrt(3) + q.b / 2, q.b / 2] };
    },
    8: function (q) {
      const p = [];
      for (let i = 0; i <= 72; i++) p.push([q.a + q.c * Math.cos(i * Math.PI / 36), q.b + q.c * Math.sin(i * Math.PI / 36)]);
      return { objets: [['courbe', q.droit ? [[q.a - q.c, q.b], [q.a, q.b + 2], [q.a + q.c, q.b], [q.a, q.b - 2], [q.a - q.c, q.b]] : p, '', { lisse: false }]], temoin: [q.a, q.b + (q.droit ? 2 : q.c), q.b - (q.droit ? 2 : q.c)] };
    },
    9: function (q) {
      return { objets: [['courbe', function (x) { return q.a + (x + 5) * (x + 1) / 4; }, '', { de: -5, a: -1, bornes: true }], ['courbe', function (x) { return q.b - (x - 1) * (x - 6) / 5; }, '', { de: q.c / 2, a: 5, bornes: true }]] };
    },
    10: function (q) { return { objets: [['courbe', function (x) { return q.sens * 1.7 * Math.sqrt(Math.max(0, x - q.a)) + q.b; }, '', { de: q.a, a: 6 }]] }; }
  };

  const exo = {
    id: '3N7s1ex6',
    titre: 'Reconnaître des graphiques fonctionnels',
    questions: 10,
    essais: 1,
    modules: ['repere', 'choix', 'formules', 'nombres', 'nombres-reels', 'exercices/communs/3N7s1fonctions'],
    remarques: { vide: 'Il faut cocher une case !' },
    messages: { faux: 'Non !' },
    preparer: function (alea) { return [1].concat(alea.melange([2, 3, 4, 5, 6, 7, 8, 9, 10])); },
    tirer: function (numero, alea, partie) {
      const g = partie.serie[numero - 1], n = function (a, b) { return alea.entier(a, b); }, nn = function (a, b) { return F().nonNul(alea, a, b); }, q = { genre: g };
      return Object.assign(q, {
        1: function () { return { a: nn(-4, 4), b: n(-2, 2) }; },
        2: function () { const s = alea.signe(), b = s * n(1, 2); return { a: b + s * -n(2, 4), b: b, c: b + s * -n(2, 4) }; },
        3: function () { return { sens: alea.signe(), droit: alea.un([true, false]), a: n(-1, 2), b: alea.signe(), c: n(-1, 2) }; },
        4: function () { return { a: nn(-4, 4) }; },
        5: function () { return { a: nn(-3, 3) }; },
        6: function () { return { a: alea.signe(), b: n(-1, 1), droit: alea.un([true, false]) }; },
        7: function () { return { sens: alea.signe(), b: n(-1, 1) }; },
        8: function () { return { a: n(-2, 2), b: n(-1, 1), c: n(2, 3), droit: alea.un([true, false]) }; },
        9: function () { return { a: n(-1, 2), b: n(-2, 1), c: n(0, 2) }; },
        10: function () { return { sens: alea.signe(), a: n(-4, 0), b: n(-1, 1) }; }
      }[g]());
    },
    bonne: function (q) { return GENRES[q.genre](q).temoin ? 'non' : 'oui'; },
    verifier: function (q, r) { return !r ? 'vide' : r === exo.bonne(q) ? 'juste' : 'faux'; },
    solution: function (q) { return exo.bonne(q); },
    explication: function (q) { return F().blocs(exo.bonne(q) === 'oui' ? ['Tous les points de la courbe ont une abscisse différente. Donc la courbe représente bien une fonction.'] : ['Il existe au moins deux points de la courbe qui ont la même abscisse. Donc la courbe ne représente pas une fonction.']); },
    consigne: function () { return 'Cette courbe est-elle la représentation graphique d’une fonction ?'; },
    saisie: { type: 'choix', choix: [['oui', 'OUI'], ['non', 'NON']], colonnes: 2 },
    figure: function (q, zone) {
      const g = GENRES[q.genre](q), style = function (o) { const d = o[o.length - 1]; return typeof d === 'object' && !Array.isArray(d) ? o.slice(0, -1).concat(Object.assign({ style: 1 }, d)) : o.concat(o[0] === 'horizontale' || o[0] === 'verticale' ? '' : [], { style: 1 }); };
      const d = MEP.dessinerRepere(zone, { x: { min: -6, max: 6, pas: 1, ecrire: [0, 1], nom: 'x' }, y: { min: -5, max: 5, pas: 1, ecrire: [0, 1], nom: 'y' }, norme: true, quadrillage: false, titre: 'Courbe à reconnaître', objets: g.objets.map(style) });
      return { corriger: function () { const t = g.temoin; if (t) d.ajouter([['segment', t[0], -5, t[0], 5, { style: 'tirets' }], ['point', t[0], t[1], 'A'], ['point', t[0], t[2], 'B']], 'correction'); } };
    },
    aide: function (zone) {
      const G = F(), dessin = function (objets) {
        const d = MEP.html('div', { style: 'max-width:280px;margin:0 auto' });
        MEP.dessinerRepere(d, { x: { min: -4, max: 4, ecrire: [0, 1] }, y: { min: -3, max: 3, ecrire: [0, 1] }, norme: true, quadrillage: false, objets: objets });
        return d;
      };
      zone.append(G.p('Une fonction associe à chaque nombre $x$ une seule image $y$, ou aucune. Sur sa représentation graphique, deux points différents n’ont donc jamais la même abscisse.'),
        G.p('Imagine une droite verticale qui balaie le graphique :'),
        dessin([['courbe', function (x) { return x * x / 3 - 1.5; }, '', { de: -3.5, a: 3.5, style: 1 }], ['segment', 2, -3, 2, 3, { style: 'tirets' }], ['point', 2, 4 / 3 - 1.5]]), G.p('si elle ne rencontre jamais la courbe plus d’une fois, c’est la courbe d’une fonction ;'),
        dessin([['courbe', [[3.5, 2.6], [2, 1.9], [.5, 1], [-1, 0], [.5, -1], [2, -1.9], [3.5, -2.6]], '', { lisse: false, style: 1 }], ['segment', 2, -3, 2, 3, { style: 'tirets' }], ['point', 2, 1.9], ['point', 2, -1.9]]), G.p('si elle la rencontre au moins deux fois à un endroit, ce n’est pas la courbe d’une fonction.'));
    }
  };

  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
