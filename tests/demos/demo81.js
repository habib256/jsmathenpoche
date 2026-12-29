/*
 * tests/demos/demo81.js — tableau de variations : l’élève choisit le nombre de flèches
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
    id: 'demo81',
    titre: 'Tableau de variations à construire',
    questions: 5,
    essais: 2,
    modules: ['repere'],
    remarques: { vide: 'Choisis le nombre de flèches !', incomplet: 'Il reste des cases à compléter !', ecriture: 'Un nombre est mal écrit !' },
    messages: { colonnes: 'Le nombre de flèches ne convient pas !', sens: 'Regarde bien le sens des flèches !', abscisses: 'La ligne des x est à revoir !', images: 'Les images sont à revoir !', faux: 'Il y a plusieurs erreurs !' },
    tirer: function (numero, alea) {
      const n = [2, 1, 3, 2, 3][numero - 1], x = [-5].concat(alea.parmi(n - 1, [-3, -1, 1, 3]).sort(function (a, b) { return a - b; }), 5), y = [alea.entier(-4, 4)];
      let sens = alea.signe();
      while (y.length <= n) { const v = alea.entier(-4, 4), d = v - y[y.length - 1]; if (d * sens > 1) { y.push(v); sens = -sens; } else if (Math.abs(y[y.length - 1]) > 2) sens = y[y.length - 1] > 0 ? -1 : 1; }
      return { x: x, y: y };
    },
    solution: function (q) {
      const s = { nb: String(q.x.length - 1) };
      for (let i = 0; i < 4; i++) { s['x' + i] = i in q.x ? MEP.nombreRepere(q.x[i]) : ''; s['i' + i] = i in q.y ? MEP.nombreRepere(q.y[i]) : ''; }
      for (let i = 0; i < 3; i++) s['v' + i] = i + 1 in q.y ? q.y[i + 1] > q.y[i] ? 'monte' : 'descend' : '';
      return s;
    },
    verifier: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).code; },
    fautes: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).fautes; },
    explication: function (q) { return (q.x.length > 2 ? 'La courbe change de sens ' + (q.x.length - 2) + ' fois : il faut ' : 'La courbe ne change pas de sens : il faut ') + (q.x.length - 1) + (q.x.length > 2 ? ' flèches.' : ' flèche.'); },
    consigne: 'Construis le tableau de variations de f sur l’intervalle [−5 ; 5].',
    saisie: { type: 'fonctions-et-donnees:variations', colonnes: 'libre', max: 3 },
    exemples: function (q) {
      const s = exo.solution(q), un = { nb: '1', x0: '−5', x1: '5', x2: '', x3: '', i0: s.i0, i1: '2', i2: '', i3: '', v0: 'monte', v1: '', v2: '' }, a = function (o) { return Object.assign({}, s, o); }, v = { v0: s.v0 === 'monte' ? 'constante' : 'monte' };
      return [q.x.length > 2 ? [un, 'colonnes'] : [a({ nb: '2', x2: '7', i2: '0', v1: 'monte' }), 'colonnes'], [a(v), 'sens'], [a({ x0: '0' }), 'abscisses'], [a({ i1: '8' }), 'images'], [a(Object.assign({ x0: '0' }, v)), 'faux'], [a({ v0: '' }), 'incomplet']];
    },
    figure: function (q, zone, champ) {
      const courbe = MEP.html('div', {});
      MEP.dessinerRepere(courbe, { x: { min: -6, max: 6, nom: 'x' }, y: { min: -5, max: 5, nom: 'y' }, quadrillage: true, objets: [['courbe', q.x.map(function (x, i) { return [x, q.y[i]]; })]] });
      zone.append(MEP.html('div', { 'class': 'courbe-et-tableau' }, [courbe, champ('variations')]));
    },
    aide: function (zone) {
      zone.append(MEP.html('p', {}, 'Il faut une flèche chaque fois que la courbe garde le même sens. Exemple avec une fonction constante au milieu.'), MEP.tableauVariations({ x: ['−2', '0', '3', '4,5'], images: ['1', '3', '3', '−2'], sens: ['monte', 'constante', 'descend'] }));
    }
  };
  exo.consigne = (function (t) { return function () { return t; }; })(exo.consigne);
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
