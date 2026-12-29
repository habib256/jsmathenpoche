/*
 * tests/demos/demo80.js — tableau de variations à compléter d’après une courbe
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const exo = {
    id: 'demo80',
    titre: 'Tableau de variations à compléter',
    questions: 6,
    essais: 2,
    modules: ['repere'],
    remarques: { vide: 'Il faut compléter le tableau !', incomplet: 'Il reste des cases à compléter !', ecriture: 'Un nombre est mal écrit !' },
    messages: { sens: 'Regarde bien le sens des flèches !', abscisses: 'La ligne des x est à revoir !', images: 'Les images sont à revoir !', faux: 'Il y a plusieurs erreurs !' },
    tirer: function (numero, alea) { // des hauteurs qui changent à chaque fois
      const n = numero === 1 ? 1 : numero % 2 ? 3 : 2, x = [-5].concat(alea.parmi(n - 1, [-3, -1, 1, 3]).sort(function (a, b) { return a - b; }), 5), y = [alea.entier(-4, 4)];
      while (y.length <= n) { const v = alea.entier(-4, 4); if (Math.abs(v - y[y.length - 1]) > 1 || numero === 5 && y.length === 2 && v === y[1]) y.push(v); }
      return { x: x, y: y, tout: numero > 3 };
    },
    attendu: function (q) {
      const s = {};
      if (q.tout) q.x.forEach(function (x, i) { s['x' + i] = MEP.nombreRepere(x); });
      q.y.slice(1).forEach(function (y, i) { s['v' + i] = y > q.y[i] ? 'monte' : y < q.y[i] ? 'descend' : 'constante'; });
      if (q.tout) q.y.forEach(function (y, i) { s['i' + i] = MEP.nombreRepere(y); });
      return s;
    },
    solution: function (q) { return exo.attendu(q); },
    verifier: function (q, r) { return MEP.comparerTableau(r, exo.attendu(q)).code; },
    fautes: function (q, r) { return MEP.comparerTableau(r, exo.attendu(q)).fautes; },
    explication: function (q) { return 'Sur [' + MEP.nombreRepere(q.x[0]) + ' ; ' + MEP.nombreRepere(q.x[1]) + '], la courbe ' + { monte: 'monte', descend: 'descend', constante: 'reste à la même hauteur' }[exo.attendu(q).v0] + '.'; },
    consigne: function (q) { return q.tout ? 'Complète le tableau de variations de f. Appuie sur une flèche pour la changer.' : 'Appuie sur chaque flèche pour indiquer les variations de f.'; },
    saisie: { type: 'fonctions-et-donnees:variations', colonnes: function (q) { return q.x.length - 1; },
      x: function (q) { return q.tout ? [] : q.x.map(String); }, images: function (q) { return q.tout ? [] : q.y.map(String); } },
    exemples: function (q) {
      const s = exo.attendu(q), a = function (o) { return Object.assign({}, s, o); }, v = { v0: s.v0 === 'monte' ? 'descend' : 'monte' };
      return [[a(v), 'sens']].concat(q.tout ? [[a({ x0: '5' }), 'abscisses'], [a({ i0: '9' }), 'images'], [a({ x0: '−' }), 'ecriture'], [a({ i0: '' }), 'incomplet'], [a(Object.assign({ i1: '9' }, v)), 'faux'], [a({ x0: '−5,0' }), 'juste']] : []);
    },
    figure: function (q, zone, champ) {
      const courbe = MEP.html('div', {});
      MEP.dessinerRepere(courbe, { x: { min: -6, max: 6, nom: 'x' }, y: { min: -5, max: 5, nom: 'y' }, quadrillage: true, objets: [['courbe', q.x.map(function (x, i) { return [x, q.y[i]]; })]] });
      zone.append(MEP.html('div', { 'class': 'courbe-et-tableau' }, [courbe, champ('variations')]));
    },
    aide: function (zone) {
      zone.append(MEP.html('p', {}, 'Quand la courbe monte de gauche à droite, la flèche monte. Exemple : f(−4) = 1, f(0) = 3, f(6) = −2.'), MEP.tableauVariations({ x: ['−4', '0', '6'], images: ['1', '3', '−2'], sens: ['monte', 'descend'] }));
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
