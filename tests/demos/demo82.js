/*
 * tests/demos/demo82.js — tableau de signes à compléter, à construire ou à corriger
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
    id: 'demo82',
    titre: 'Tableau de signes à compléter',
    questions: 6,
    essais: 2,
    remarques: { vide: 'Il faut compléter le tableau !', incomplet: 'Il reste des cases à compléter !', ecriture: 'Un nombre est mal écrit !', intact: 'Tu n’as rien modifié !' },
    messages: { signe: 'Les signes sont à revoir !', abscisses: 'La ligne des x est à revoir !', faux: 'Il y a plusieurs erreurs !' },
    tirer: function (numero, alea) {
      const n = numero % 2 ? 2 : 3, x = [-6].concat(alea.parmi(n - 1, [-4, -2.5, -1, 0, 1.5, 3, 5]).sort(function (a, b) { return a - b; }), 6).map(function (v) { return String(v).replace('-', '−').replace('.', ','); });
      return { x: x, premier: alea.un(['+', '−']), genre: numero < 3 ? 'signes' : numero < 5 ? 'tout' : 'corriger' };
    },
    signes: function (q) { return q.x.slice(1).map(function (x, i) { return i % 2 ? q.premier === '+' ? '−' : '+' : q.premier; }); },
    solution: function (q) {
      const s = {};
      if (q.genre === 'tout') q.x.forEach(function (x, i) { s['x' + i] = x; });
      exo.signes(q).forEach(function (x, i) { s['s' + i] = x; });
      return s;
    },
    initial: function (q) { return q.genre === 'corriger' ? { s0: '+', s1: '+', s2: '+' } : {}; },
    verifier: function (q, r) { return q.genre === 'corriger' && MEP.tableauIntact(r, Object.assign({}, q.x[3] ? { s2: '+' } : {}, { s0: '+', s1: '+' })) ? 'intact' : MEP.comparerTableau(r, exo.solution(q)).code; },
    fautes: function (q, r) { return MEP.comparerTableau(r, exo.solution(q)).fautes; },
    explication: function (q) { return 'f est ' + (q.premier === '+' ? 'positive' : 'négative') + ' entre ' + q.x[0] + ' et ' + q.x[1] + ', puis elle change de signe chaque fois qu’elle s’annule.'; },
    consigne: function (q, champ) { return ['La fonction f, définie sur [−6 ; 6], ne s’annule que pour ' + q.x.slice(1, -1).join(' et pour ') + ' et change alors de signe. Elle est ' + (q.premier === '+' ? 'positive' : 'négative') + ' au début. ' + (q.genre === 'corriger' ? 'Corrige' : 'Complète') + ' son tableau de signes.', champ('signes')]; },
    saisie: { type: 'fonctions-et-donnees:signes', colonnes: function (q) { return q.x.length - 1; }, x: function (q) { return q.genre === 'tout' ? [] : q.x; }, initial: function (q) { return exo.initial(q); } },
    exemples: function (q) {
      const s = exo.solution(q), a = function (o) { return Object.assign({}, s, o); }, v = { s0: s.s0 === '+' ? '−' : '+' };
      return q.genre === 'tout' ? [[a({ x1: '5,7' }), 'abscisses'], [a(Object.assign({ x1: '5,7' }, v)), 'faux'], [a({ s0: '' }), 'incomplet'], [a({ x1: '3−' }), 'ecriture']] : q.genre === 'corriger' ? [[a({ s0: '−', s1: '−' }), 'signe'], [Object.keys(s).reduce(function (o, n) { o[n] = '+'; return o; }, {}), 'intact']] : [[a(v), 'signe']];
    },
    aide: function (zone) {
      zone.append(MEP.html('p', {}, 'Sous chaque valeur où la fonction s’annule, il y a un 0. Exemple : g est négative entre −2 et 3.'), MEP.tableauSignes({ x: ['−∞', '−2', '3', '+∞'], lignes: [{ nom: 'g(x)', signes: ['+', '−', '+'], bornes: ['0', '0'] }] }),
        MEP.html('p', {}, 'Une double barre marque une valeur interdite.'), MEP.tableauSignes({ x: ['−∞', '−1/3', '0', '√2'], lignes: [{ nom: 'x', signes: ['−', '−', '+'], bornes: ['', '0'] }, { nom: 'h(x)', signes: ['+', '−', '+'], bornes: ['0', '||'] }] }));
    }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
