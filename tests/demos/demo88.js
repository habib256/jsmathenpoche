/*
 * tests/demos/demo88.js — arbre de probabilités à compléter ou à lire
 * Copyright (C) 2026, réécriture en JavaScript d'après Mathenpoche (2005),
 * association Sésamath, publié sous licence GNU GPL version 2 ou ultérieure.
 * Ce fichier est un logiciel libre, distribué sous licence GNU GPL version 3
 * ou (à votre choix) toute version ultérieure, SANS AUCUNE GARANTIE.
 * https://www.gnu.org/licenses/
 */
(function (racine) {
  'use strict';
  const MEP = racine.MEP;
  const issue = function (p, nom, l) { const b = { nom: nom }; if (p) b.p = p; if (l) b.branches = l; return b; };
  const exo = {
    id: 'demo88',
    titre: 'Arbre de probabilités',
    questions: 5,
    essais: 2,
    modules: ['fonctions-et-donnees'],
    remarques: { vide: 'Il faut compléter l’arbre !', incomplet: 'Il reste des cases vides !' },
    messages: { double: 'La même issue est écrite deux fois au même endroit !', probabilites: 'Les probabilités sont à revoir !', faux: 'Faux !' },
    tirer: function (numero, alea) { return numero % 2 ? { genre: 'issues' } : { genre: 'probas', r: alea.entier(2, 4), n: alea.entier(5, 6) }; },
    modele: function (q) {
      return q.genre === 'issues' ? { branches: [issue('', '{a}', [issue('', '{a1}'), issue('', '{a2}')]), issue('', '{b}', [issue('', '{b1}'), issue('', '{b2}')])] }
        : { branches: [issue('{p}', 'R', [issue('{p1}', 'R'), issue(q.n + '/' + (q.r + q.n - 1), 'N')]), issue(q.n + '/' + (q.r + q.n), 'N', [issue(q.r + '/' + (q.r + q.n - 1), 'R'), issue('{p2}', 'N')])] };
    },
    attendu: function (q) {
      const t = q.r + q.n, d = '/' + (t - 1);
      return q.genre === 'issues' ? { branches: [issue('', 'P', [issue('', 'P'), issue('', 'F')]), issue('', 'F', [issue('', 'P'), issue('', 'F')])] }
        : { branches: [issue(q.r + '/' + t, 'R', [issue(q.r - 1 + d, 'R'), issue(q.n + d, 'N')]), issue(q.n + '/' + t, 'N', [issue(q.r + d, 'R'), issue(q.n - 1 + d, 'N')])] };
    },
    verifier: function (q, r) { return MEP.comparerArbre(exo.modele(q), r, exo.attendu(q)).code; },
    fautes: function (q, r) { return MEP.comparerArbre(exo.modele(q), r, exo.attendu(q)).fautes; },
    solution: function (q) { const t = q.r + q.n; return q.genre === 'issues' ? { a: 'P', a1: 'P', a2: 'F', b: 'F', b1: 'P', b2: 'F' } : { p: q.r + '/' + t, p1: q.r - 1 + '/' + (t - 1), p2: q.n - 1 + '/' + (t - 1) }; },
    autresJustes: function (q) { return q.genre === 'issues' ? [{ a: 'F', a1: 'P', a2: 'F', b: 'P', b1: 'F', b2: 'P' }] : []; },
    explication: function (q) { return q.genre === 'issues' ? 'De chaque nœud partent une branche P et une branche F.' : 'Au second tirage, il reste ' + (q.r + q.n - 1) + ' boules.'; },
    consigne: function (q) { return q.genre === 'issues' ? 'On lance deux fois une pièce. Complète l’arbre avec P (pile) et F (face).' : 'Une urne contient ' + q.r + ' boules rouges et ' + q.n + ' boules noires. On en tire deux, sans remise. Complète l’arbre.'; },
    saisie: function (q) { const c = {}; Object.keys(exo.solution(q)).forEach(function (n) { c[n] = {}; }); return { type: 'champs', champs: c, touches: q.genre === 'issues' ? ['P', 'F'] : '1234567890/'.split(''), max: q.genre === 'issues' ? 1 : 5, avance: q.genre === 'issues', majuscules: true }; },
    figure: function (q, zone, champ) { zone.append(MEP.arbreProbabilites(exo.modele(q), champ, { titres: ['1er tirage', '2e tirage'] })); },
    exemples: function (q) { const s = exo.solution(q); return q.genre === 'issues' ? [[Object.assign({}, s, { a2: 'P' }), 'double'], [Object.assign({}, s, { b: '' }), 'incomplet']] : [[Object.assign({}, s, { p1: '1/2' }), 'probabilites']]; },
    aide: function (zone) { zone.append(MEP.html('p', {}, 'Exemple : on tire deux fois, avec remise, un jeton A ou B parmi 1 jeton A et 2 jetons B.'), MEP.arbreProbabilites({ branches: [issue('1/3', 'A', [issue('1/3', 'A'), issue('2/3', 'B')]), issue('2/3', 'B', [issue('1/3', 'A'), issue('2/3', 'B')])] })); }
  };
  if (typeof module !== 'undefined') module.exports = exo; else MEP.lancer(exo);
})(typeof window !== 'undefined' ? window : global);
